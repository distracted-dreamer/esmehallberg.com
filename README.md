# esmehallberg.com

Source for my personal site: a small static portfolio built with Astro and Tailwind, deployed to Cloudflare Pages.

## Pages

Home, About, Projects, Publications, Awards, and Volunteer, plus a case-study section under `/work`. Most pages render from a single JSON Resume file, so the content lives in one place.

## Stack

- [Astro](https://astro.build) with static output
- [Tailwind CSS](https://tailwindcss.com) through `@tailwindcss/vite`
- TypeScript
- pnpm

## Layout

```
src/
  pages/            route files (index, about, work, projects, publications, awards, volunteer)
  pages/work/       case-study detail pages
  components/       Astro components (Hero, Nav, Grid, Skills, ...)
  layouts/          base layout and document head
  styles/           global styles and theme tokens
  content/work/     Markdown case studies
  content.config.ts
  resume.json       JSON Resume that drives most pages
  variables.ts      sorts and exposes the resume sections
  utils.ts          date helpers
  routes.ts
public/assets/      images and background art
```

## Run it

```bash
pnpm install
pnpm dev        # dev server at http://localhost:4321
pnpm build      # static output to dist/
pnpm preview    # serve the production build locally
```

Node 22.12 or newer is required (see `engines` in `package.json`). The pnpm version is pinned through the `packageManager` field.

## Content

Pages read from `src/resume.json`, which follows the [JSON Resume](https://jsonresume.org/schema/) schema. Update that file to change experience, education, skills, projects, awards, volunteer work, and publications. Case studies are Markdown files in `src/content/work/` and appear in reverse chronological order by their `publishDate`.

## Deployment

Cloudflare Pages builds this repo from the `main` branch. Each push runs `pnpm build` and publishes `dist/`; pull requests get their own preview deployment. A GitHub Actions workflow (`.github/workflows/ci.yml`) runs install and build on pushes and pull requests to `main` as a check.

## Known issue: the build-script flag

`pnpm-workspace.yaml` sets `dangerouslyAllowAllBuilds: true`. It exists **only** because the Cloudflare deploy installs `wrangler`, whose native dependencies (`workerd`, `esbuild`) fetch platform binaries in install scripts that pnpm blocks by default. Letting *every* dependency run install scripts **weakens the supply-chain posture and should not stay long-term**.

**TODO: move this project from a Cloudflare Worker to a Pages project.** Pages uploads `dist/` directly, needs no wrangler, and hits none of this. After migrating, delete `pnpm-workspace.yaml` and keep pnpm's strict default.

## Notes

- Dependency build scripts are enabled in `pnpm-workspace.yaml` (`dangerouslyAllowAllBuilds: true`). pnpm skips them by default, and the deploy toolchain (`workerd`, `esbuild`) needs them to fetch platform binaries.
- `dist/`, `node_modules/`, and `.astro/` are generated and not tracked.
