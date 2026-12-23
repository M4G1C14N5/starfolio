# Starfolio Portfolio

A clean, minimalist developer portfolio built with Astro and React, adapted from [webrating/starfolio](https://github.com/webrating/starfolio).

## Features

- **Minimalist & Fast**: Built with Astro and React for a lightweight SSR/static footprint.
- **Single-Source Profile Data**: Site data (`src/data/profile-generated.json`, `src/data/projects-generated.json`) and the public 1-page resume PDF (`public/Thomas_Tsangou_Resume.pdf`, without phone number) are synced from the canonical private `profile.json` via `scripts/sync-profile.mjs`.
- **Standalone CI/Coolify Builds**: Generated public artifacts are committed in git; `prebuild` syncs automatically when a local `profile.json` is present and falls back cleanly to the committed public files during remote container builds.
- **Docker/Coolify Ready**: Runs on `@astrojs/node` standalone (`pnpm start`).

## Updating Portfolio & Resume Data

Edit the canonical `config/profile.json` in the private `career-ops` repository, then run:

```bash
# From career-ops (updates cv.md, application resume HTML/PDF, starfolio data, and public PDF):
npm run profile:sync:all

# Or directly from starfolio (pulls public subset + regenerates public PDF):
pnpm run sync:profile:strict
```

Set `CAREER_OPS_PROFILE=/path/to/profile.json` (or pass `--profile <path>`) if `career-ops` is not checked out as a sibling directory.

## Local Development

```bash
pnpm install
pnpm dev
```

## Deployment (Docker / Coolify)

```bash
pnpm build
pnpm start
```

## Credits

This portfolio template is adapted from [Starfolio by webrating](https://github.com/webrating/starfolio).
