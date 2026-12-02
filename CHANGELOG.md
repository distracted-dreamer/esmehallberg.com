# Changelog

Notable changes to this project. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- GitHub Actions CI (`.github/workflows/ci.yml`) that runs install and build on pushes and pull requests to `main`.
- `pnpm-workspace.yaml` enabling dependency build scripts (`dangerouslyAllowAllBuilds: true`) so the deploy toolchain (`workerd`, `esbuild`) can fetch its binaries.

### Changed

- Switched the package manager from bun to pnpm. Removed `bun.lock`, added `pnpm-lock.yaml`, and pinned `packageManager` in `package.json`.
- Deployed through Cloudflare Pages from the `main` branch.

## [0.1.0] - 2026-12-01

### Added

- Astro and Tailwind portfolio site with Home, About, Projects, Publications, Awards, and Volunteer pages.
- `src/resume.json` (JSON Resume) as the single source for most page content.
- Markdown case studies in `src/content/work`.
- Light and dark themes with a toggle.
