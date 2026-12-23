const { Octokit } = require("@octokit/rest");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

const blogDir = path.resolve(__dirname, "../src/content/blog");

async function fetchReadme(owner, repo) {
  try {
    const { data } = await octokit.repos.getReadme({ owner, repo });
    const rawContent = Buffer.from(data.content, "base64").toString("utf8");
    const content = rawContent.replace(
      /!\[([^\]]*)\]\((?!https?:\/\/|\/|#|data:)([^)]+)\)/g,
      (_, alt, relPath) =>
        `![${alt}](https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${relPath.replace(/^\.\//, "")})`
    );

    const frontmatter = `---
title: "${repo} README"
publishedAt: "${new Date().toISOString().split("T")[0]}"
updatedAt: "${new Date().toISOString().split("T")[0]}"
author: "Thomas Tsangou"
summary: "Auto-fetched README from ${owner}/${repo}"
---
`;

    fs.writeFileSync(path.join(blogDir, `${repo}-readme.md`), frontmatter + content);
    console.log(`Successfully fetched and saved ${repo} README.`);
  } catch (error) {
    console.error(`Error fetching README for ${owner}/${repo}:`, error.message);
  }
}

// Repos fetched for blog README posts.
// Note: src/data/projects-generated.json is now synced from canonical profile.json
// via `pnpm run sync:profile` (scripts/sync-profile.mjs).
const repos = [
  { owner: "M4G1C14N5", repo: "starfolio" },
  { owner: "M4G1C14N5", repo: "Football-Analytics-Engine" },
  { owner: "M4G1C14N5", repo: "scouting-report" },
  { owner: "M4G1C14N5", repo: "Multi-tenant-RAG-Engine" },
];

async function run() {
  for (const { owner, repo } of repos) {
    await fetchReadme(owner, repo);
  }
}

run();
