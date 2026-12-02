# esmehallberg.com

Personal site for Esmé Kelley — a frontend-focused research engineer.
Text-first and minimal by design: strong type, mono labels, one restrained
accent. Built with [Astro](https://astro.build/) + Tailwind, with Markdown/MDX
content collections.

## Stack

- **Astro 7** — static output, content collections, view transitions
- **Tailwind v4** — via the Vite plugin; used lightly (most styling is scoped CSS on design tokens)
- **`@astrojs/mdx`** — MDX support for content
- **`@astrojs/rss`** — the `/rss.xml` feed
- **`astro-og-canvas`** — installed for future OG image generation (see `ROADMAP.md`)

## Commands

```bash
bun install        # install deps
bun run dev        # dev server at http://localhost:4321
bun run build      # build to ./dist
bun run preview    # preview the production build
```

> The dev server may be running in the background. `astro dev status` /
> `astro dev stop` control it.

## Structure

```
src/
  config.ts           # site identity, nav, socials
  routes.ts           # central route table (hrefs)
  variables.ts        # loads src/resume.json + sorted collections
  styles/global.css   # design tokens + base + prose styles
  content.config.ts   # content collection schemas
  components/         # Nav, Footer, Head, EntryRow, PageHeader, Tag, ThemeToggle
  layouts/BaseLayout.astro
  pages/
    index.astro       # home
    work/             # index + [...slug] case studies
    writing/          # index + [...slug] notes/essays
    about.astro
    resume.astro
    now.astro
    rss.xml.ts
    404.astro
    robots.txt.ts
    styleguide.astro  # dev-only design board (noindex) — delete when done
  content/
    work/             # case studies (Markdown)
    writing/          # notes & essays (Markdown / MDX)
  resume.json         # synced snapshot of the private résumé repo (source of truth)
archive/pre-redesign/ # the old Astro "Portfolio" starter, kept for reference
scripts/
  sync-resume.ts      # copies the private résumé into src/resume.json
```

## Design system

Tokens live in `src/styles/global.css` as CSS custom properties, themed via a
`.theme-dark` class on `<html>`.

- **Palette** — ink + sage (light and dark variants)
- **Type** — Fraunces (display), IBM Plex Sans (body), IBM Plex Mono (labels/meta/code)
- **Utility classes** — `.shell`, `.measure`, `.eyebrow`, `.rule-list`, `.prose`, `.stack`

## How content relates to the résumé

The résumé (`src/resume.json`) is the **single source of truth for facts** —
titles, dates, orgs, descriptions, highlights, keywords, and URLs. Authored
files *inject* narrative and presentation into a résumé item by referencing its
key:

```bash
bun run resume:keys     # list every key, e.g. projects/crdp-react-component-library
```

**A work entry** — drop a `.md` file in `src/content/work/` and point it at a
résumé item. Facts default to the résumé; you add only what isn't there:

```md
---
resumeRef: projects/crdp-react-component-library   # required; must exist
# optional overrides (e.g. a role-based entry that isn't a named project):
title: "…"
summary: "…"
tags: [React]
featured: true          # show on the home page
links:
  - label: "Storybook"
    href: "https://storybook.js.org/"
---

## The problem
…narrative…
```

An unknown `resumeRef` **fails the build**, listing the valid keys — so the site
can never drift from the résumé.

**A note** (essay — not résumé-linked) — drop a `.md`/`.mdx` file in
`src/content/writing/`:

```md
---
title: "Title"
description: "One-line summary."
publishDate: 2026-02-01
tags: [frontend]
---
```

## Drafts

Set `draft: true` in an entry's frontmatter — a work case study, a note, **or** a
`src/content/pages/*.md` file — to keep unreviewed content out of the published
site. Drafts are:

- **excluded from production builds** (`bun run build`) — the entry isn't
  generated and never appears in listings, the feed, or the page itself; and
- **shown on the dev server** (`bun run dev`) with a dashed "Draft" badge, so you
  can read and review them before publishing.

Flip `draft: true` → `draft: false` (or remove the line) as you approve each
piece. To preview drafts in a full production build before deploying:

```bash
SHOW_DRAFTS=true bun run build && bun run preview
```

## Editing page copy

No page copy is hardcoded in the `.astro` templates. It lives in editable files:

- **`src/content/pages/*.md`** — one file per page (`home`, `about`, `now`, `uses`, `reading`, `colophon`, `notfound`). Structured bits go in the YAML frontmatter; prose goes in the Markdown body. `## Headings` in the body become sections.
- **`src/data/site.json`** — nav, footer links, socials, and the footer sign-off. Nav/footer entries reference a route key (see `src/routes.ts`) so hrefs stay single-sourced.

Résumé-derived facts (name, title, summary, and the Work/About content) are **not**
in these files — they come from the résumé (below).

## Editing the résumé

The résumé isn't authored in this repo. It lives in a separate, **private** repo
(the source of truth, kept locally at `~/repos/resume` by default). This repo
holds committed snapshots of both `src/resume.json` and the rendered
`public/esme-hallberg-resume.pdf`, so builds on any host work without private
access **or LaTeX**. The `/resume` page renders from the JSON and its
"Download PDF" button serves the committed PDF.

```bash
# after changing the résumé in its own repo:
bun run sync:resume        # base.json → src/resume.json
                           # pdf/base.pdf → public/esme-hallberg-resume.pdf
git add src/resume.json public/esme-hallberg-resume.pdf
git commit -m "Sync résumé"

# verify both are up to date (e.g. in CI):
bun run check:resume
```

The PDF is produced by the résumé repo's `json_to_latex.py`, not here, so CI
never needs a TeX install.

The source path defaults to `~/repos/resume/base.json`; override with the
`RESUME_PATH` env var or `bun run sync:resume --source <path>`.

`src/resume.json` drives `/resume`, `/about`, the home page, and the site's
name/title/description (see `src/config.ts`).
