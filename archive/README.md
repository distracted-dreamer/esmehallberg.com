# Archived: pre-redesign site

These files are the original Astro "Portfolio" starter pages and components,
superseded by the "warm technical" redesign (ink + sage, Fraunces + IBM Plex).

They were **moved here, not deleted**, so nothing is lost. Nothing in `src/`
imports them, and `archive/` is excluded from type-checking (see `tsconfig.json`).

To bring any of it back, move the file into `src/` and rewire its imports
(note the archived files have one extra level of nesting, so relative import
paths differ).

Once you're confident you don't need them, deleting this folder is safe.

## `resume.json`

An older, hand-copied version of the résumé data (from the previous "Kelley"
era). The live file is now `src/resume.json`, regenerated from the private
résumé repo with `bun run sync:resume`. Kept here for reference only.
