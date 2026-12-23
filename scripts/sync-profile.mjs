#!/usr/bin/env node

/**
 * sync-profile.mjs — Build-time sync from canonical private profile.json
 * into starfolio's public site data and public 1-page resume PDF (no phone).
 *
 * Outputs:
 *   - src/data/profile-generated.json   (imported by src/data/resume.tsx)
 *   - src/data/projects-generated.json  (imported by src/data/resume.tsx)
 *   - public/Thomas_Tsangou_Resume.pdf  (1-page Times New Roman PDF, no phone)
 *
 * Locating profile.json (in priority order):
 *   1. --profile <path>
 *   2. CAREER_OPS_PROFILE env var
 *   3. ../career-ops/config/profile.json (sibling workspace checkout)
 *
 * When --if-present is set (e.g. during `prebuild` in CI/Coolify where the
 * private profile repo is absent), a missing profile.json cleanly skips sync
 * and builds from the committed sanitized public artifacts.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..");
const PROFILE_OUT_PATH = join(REPO_ROOT, "src", "data", "profile-generated.json");
const PROJECTS_OUT_PATH = join(REPO_ROOT, "src", "data", "projects-generated.json");
const PUBLIC_PDF_OUT_PATH = join(REPO_ROOT, "public", "Thomas_Tsangou_Resume.pdf");

const GENERIC_US_PHONE_RE = /\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/;

function parseArgs(argv) {
  const opts = {
    profilePath: null,
    ifPresent: false,
    strict: false,
    checkOnly: false,
    skipPdf: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--if-present") opts.ifPresent = true;
    else if (arg === "--strict") opts.strict = true;
    else if (arg === "--check") opts.checkOnly = true;
    else if (arg === "--skip-pdf") opts.skipPdf = true;
    else if (arg === "--profile" && argv[i + 1]) opts.profilePath = resolve(argv[++i]);
    else if (arg.startsWith("--profile=")) opts.profilePath = resolve(arg.slice("--profile=".length));
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function resolveProfilePath(explicitPath) {
  const candidates = [
    explicitPath,
    process.env.CAREER_OPS_PROFILE ? resolve(process.env.CAREER_OPS_PROFILE) : null,
    resolve(REPO_ROOT, "..", "career-ops", "config", "profile.json"),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function assertPublicPrivacy(text, profile, label) {
  const content = String(text ?? "");
  const violations = [];

  const phone = profile?.person?.phone || "";
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (content.includes(phone) || (digits.length >= 10 && content.includes(digits))) {
      violations.push(`Phone number leaked in ${label}`);
    }
  }
  if (GENERIC_US_PHONE_RE.test(content)) {
    violations.push(`Phone-like pattern found in ${label}`);
  }

  for (const term of profile?.privacy?.forbiddenPublicPatterns || []) {
    if (!term) continue;
    const re = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (re.test(content)) {
      violations.push(`Forbidden private term "${term}" found in ${label}`);
    }
  }

  for (const proj of profile?.projects || []) {
    if (proj.visibility !== "public" && proj.title) {
      if (content.toLowerCase().includes(proj.title.toLowerCase())) {
        violations.push(`Non-public project "${proj.title}" found in ${label}`);
      }
    }
    for (const link of proj.links || []) {
      if (link.visibility !== "public" && link.href && content.includes(link.href)) {
        violations.push(`Non-public link "${link.href}" found in ${label}`);
      }
    }
  }

  if (violations.length > 0) {
    throw new Error(`Privacy check failed for ${label}:\n  - ${violations.join("\n  - ")}`);
  }
}

function buildPublicSubset(profile) {
  if (!profile || profile.schemaVersion !== 1) {
    throw new Error(`Unsupported profile.json schemaVersion: ${profile?.schemaVersion}`);
  }

  const { person, summaries, skills, experience = [], projects = [], education = [] } = profile;

  const publicWork = experience
    .filter((role) => role.visibility === "public")
    .map((role) => ({
      company: role.company,
      href: role.href || "",
      badges: role.badges || [],
      location: role.location,
      title: role.role,
      logoUrl: role.logoUrl || "",
      start: role.start,
      end: role.end,
      description: role.siteDescription || (role.bullets || []).join(" "),
    }));

  const publicEducation = education.map((edu) => ({
    school: edu.school,
    href: edu.href || "",
    degree: edu.siteDegree,
    logoUrl: edu.logoUrl || "",
    start: edu.start,
    end: edu.end,
  }));

  const publicProjects = projects
    .filter((proj) => proj.visibility === "public")
    .sort((a, b) => (a.siteOrder ?? 999) - (b.siteOrder ?? 999))
    .map((proj) => {
      const publicLinks = (proj.links || [])
        .filter((link) => link.visibility === "public")
        .map(({ type, href }) => ({ type, href }));

      const allowedHrefs = new Set(publicLinks.map((l) => l.href));
      const safeHref = proj.href && allowedHrefs.has(proj.href) ? proj.href : (publicLinks[0]?.href || "");

      return {
        title: proj.title,
        href: safeHref,
        dates: proj.dates || "",
        active: Boolean(proj.active),
        description: proj.siteDescription || proj.cvSummary || (proj.cvBullets || []).join(" "),
        technologies: proj.technologies || [],
        links: publicLinks,
        image: proj.image || "",
        video: proj.video || "",
      };
    });

  const siteProfile = {
    name: person.name,
    initials: person.initials,
    url: person.portfolioUrl,
    location: person.location,
    locationLink: person.locationLink || "",
    description: summaries.headline,
    summary: summaries.siteAbout,
    avatarUrl: person.avatarUrl || "/avatar.webp",
    ogImage: person.ogImage || "/og_image.png",
    contact: {
      email: person.email,
      githubUrl: person.github.url,
      linkedinUrl: `${person.linkedin.url.replace(/\/$/, "")}/`,
      resumeUrl: person.resumePdfPath || "/Thomas_Tsangou_Resume.pdf",
    },
    skills: skills.site || [],
    work: publicWork,
    education: publicEducation,
  };

  const siteProfileJson = `${JSON.stringify(siteProfile, null, 2)}\n`;
  const projectsJson = `${JSON.stringify(publicProjects, null, 2)}\n`;

  assertPublicPrivacy(siteProfileJson, profile, "src/data/profile-generated.json");
  assertPublicPrivacy(projectsJson, profile, "src/data/projects-generated.json");

  return { siteProfileJson, projectsJson };
}

function renderPublicPdf(profilePath, { strict, ifPresent }) {
  const careerOpsRoot = resolve(dirname(profilePath), "..");
  const careerOpsSyncScript = join(careerOpsRoot, "scripts", "sync-profile.mjs");

  if (!existsSync(careerOpsSyncScript)) {
    const msg = `Public PDF renderer not found next to profile.json (${careerOpsSyncScript})`;
    if (strict) throw new Error(msg);
    console.log(`ℹ ${msg}; keeping existing ${PUBLIC_PDF_OUT_PATH}`);
    return;
  }

  try {
    execFileSync(
      process.execPath,
      [careerOpsSyncScript, "--profile", profilePath, "--public-pdf", PUBLIC_PDF_OUT_PATH],
      { cwd: careerOpsRoot, stdio: "inherit" }
    );
  } catch (err) {
    if (ifPresent && !strict) {
      console.warn(`⚠ Could not regenerate public PDF (${err.message}); keeping committed PDF.`);
      return;
    }
    throw err;
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(`Usage:
  node scripts/sync-profile.mjs [options]

Options:
  --profile <path>   Explicit path to canonical profile.json
  --if-present       Skip cleanly if profile.json is not available (used by prebuild)
  --strict           Fail if profile.json or PDF renderer is missing
  --check            Verify generated JSON files match profile.json without writing
  --skip-pdf         Sync JSON data only without regenerating public PDF`);
    return;
  }

  const profilePath = resolveProfilePath(opts.profilePath);
  if (!profilePath) {
    if (opts.strict) {
      throw new Error(
        "Canonical profile.json not found. Pass --profile <path> or set CAREER_OPS_PROFILE."
      );
    }
    console.log("ℹ No local profile.json found; using committed public artifacts.");
    return;
  }

  const profile = JSON.parse(readFileSync(profilePath, "utf8"));
  const { siteProfileJson, projectsJson } = buildPublicSubset(profile);

  if (opts.checkOnly) {
    const diffs = [];
    if (!existsSync(PROFILE_OUT_PATH) || readFileSync(PROFILE_OUT_PATH, "utf8") !== siteProfileJson) {
      diffs.push("src/data/profile-generated.json");
    }
    if (!existsSync(PROJECTS_OUT_PATH) || readFileSync(PROJECTS_OUT_PATH, "utf8") !== projectsJson) {
      diffs.push("src/data/projects-generated.json");
    }
    if (diffs.length > 0) {
      throw new Error(`Public data out of sync with ${profilePath}:\n  - ${diffs.join("\n  - ")}`);
    }
    console.log("✓ starfolio public data matches profile.json");
    return;
  }

  mkdirSync(dirname(PROFILE_OUT_PATH), { recursive: true });
  writeFileSync(PROFILE_OUT_PATH, siteProfileJson);
  console.log(`✓ Synced ${PROFILE_OUT_PATH}`);

  mkdirSync(dirname(PROJECTS_OUT_PATH), { recursive: true });
  writeFileSync(PROJECTS_OUT_PATH, projectsJson);
  console.log(`✓ Synced ${PROJECTS_OUT_PATH}`);

  if (!opts.skipPdf) {
    renderPublicPdf(profilePath, { strict: opts.strict, ifPresent: opts.ifPresent });
  }
}

try {
  main();
} catch (err) {
  console.error(`✗ ${err.message}`);
  process.exit(1);
}
