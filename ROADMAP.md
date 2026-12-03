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
- **Visual timeline of my path** — a timeline (work + education + projects) rendered from `src/resume.json` so it stays in sync with the résumé. Parked 2026-12-02.
- **Delete `src/pages/styleguide.astro`** — the dev design board, once fully settled.
- **Curate `/reading` and `/uses`** — the current entries are starter lists.
- **More identity** — a sign-off per essay, a small "currently reading" list, or a real artifact (a sketch/whiteboard photo) once photography is in.

## CI note

The résumé source repo is private, but the build never touches it — the site
reads the committed `src/resume.json`. To catch drift, add `bun run check:resume`
as a CI step (it fails if `src/resume.json` is stale).

## Divergent `origin/main`: infra to port later

Local and `origin/main` forked from the same scaffold (`68d94f9`). Local holds the
redesign (`81bce97`, committed); `origin/main` is 11 commits ahead on **infra only**
and still carries the old pages. Nothing is lost, so the commits below can be
cherry-picked or merged when convenient.

Files that exist only on `origin/main`: `.github/workflows/ci.yml`, `CHANGELOG.md`,
`pnpm-lock.yaml`, `pnpm-workspace.yaml`.

Commits on `origin/main` not in local (newest first):

- `af4053e` Document build-script flag as a known issue; TODO switch to Pages
- `eb1d809` Allow dependency build scripts (fixes Cloudflare `ERR_PNPM_IGNORED_BUILDS`)
- `eccb1a3` Add project README and CHANGELOG
- `ba7fbf2` Add CI workflow for building the project
- `2153add` Add pnpm build-script allowlist so esbuild/workerd can run at install
- `396ff4a` Regenerate pnpm lockfile with `packageManager` field
- `ba7850a` Switch package manager from bun to pnpm
- `58bddae` Update contact email
- `44c0fc1` Sync resume: stronger FIRST Robotics mentor entry
- `10c4af4` Sync resume: remove em dashes / AI-tell punctuation
- `c0666dd` Sync resume content: new name, broadened summary, hardware-integration, Bechtel digital-twin project

Likely worth porting later:

- **pnpm migration**: `packageManager: pnpm@12.15.0` plus `pnpm-lock.yaml` and
  `pnpm-workspace.yaml`. Local still uses bun; decide which to standardize on.
- **CI workflow** (`.github/workflows/ci.yml`): adapt to also run the `check:resume`
  step noted above.
- **CHANGELOG.md**: start keeping a running changelog.
- **Resume content syncs**: `origin/main` has its own `src/resume.json` edits (new
  name, broader summary, Bechtel digital-twin project). Local took a different path
  (human-AI framing). Re-run `bun run sync:resume` from the résumé repo so
  `resume.json` keeps a single source of truth.

Compare anytime with: `git fetch origin && git log --oneline HEAD..origin/main`.
