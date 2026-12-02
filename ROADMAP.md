# Roadmap

## Shipped in the MVP

**Design system** — "warm technical": ink + sage palette, Fraunces display + IBM Plex Sans/Mono, mono labels carrying the structure. Light-first with a working dark alternate.

**IA** — Home · Work · Field notes · About, plus `/resume`, `/now`, `/uses`, `/reading`, `/colophon`. The old 7-item nav and resume-dump pages were archived (`archive/pre-redesign/`).

**Content**
- Case studies at `/work` (index + per-project pages).
- Field notes at `/notes` (Markdown + MDX, reading time) with `/rss.xml`.
- **Drafts** — `draft: true` on a work entry, note, or page hides it from production builds and shows it on the dev server with a "Draft" badge (`SHOW_DRAFTS=true` previews drafts in a full build).

**Résumé** — `/resume` renders from `src/resume.json`, a committed snapshot synced from the private résumé repo (the source of truth) with `bun run sync:resume`. It drives the résumé page, About, the home page, and the site's name/title/description.

**Identity layer**
- **Personal taxonomy** — "Field notes" (not "Writing") at `/notes`; `/uses` and `/reading`.
- **Colophon** — `/colophon` on how and why the site is built.
- **Micro-copy voice** — 404, footer sign-off, RSS and index copy.
- **Principles** — a "How I work" block on About.
- **Margin notes** — Tufte-style sidenotes (`<Sidenote>` component), demonstrated in an essay.
- **Custom monogram** — a constructed "E" used in the nav and as the favicon.

**Platform** — dark mode (no flash), view transitions, canonical/OG tags, `robots.txt`, skip link, AA-contrast accent.

## Deferred — v1.1 (structure is ready)

- **Command palette (⌘K)** — fuzzy navigation over pages + content.
- **Automatic OG images** — `astro-og-canvas` is installed; add `src/pages/open-graph/[...route].ts` and point `<Head image=…>` at it. Needs custom font files.
- **Analytics** — privacy-friendly (Plausible/Umami), gated behind an env var.
- **Theme / accent switcher** — tokens are already CSS variables; expose accent options (sage / rust / blueprint).
- **Sitemap** — add `@astrojs/sitemap`.
- **Search** — pagefind once there's enough writing.

## Later / ideas

- **Photography** — `work` frontmatter already accepts optional `img` / `img_alt`.
- **Delete `src/pages/styleguide.astro`** — the dev design board, once fully settled.
- **Curate `/reading` and `/uses`** — the current entries are starter lists.
- **More identity** — a sign-off per essay, a small "currently reading" list, or a real artifact (a sketch/whiteboard photo) once photography is in.

## CI note

The résumé source repo is private, but the build never touches it — the site
reads the committed `src/resume.json`. To catch drift, add `bun run check:resume`
as a CI step (it fails if `src/resume.json` is stale).
