/**
 * Draft visibility.
 *
 * Any authored entry (a work case study, a field note, or a page) can be
 * flagged with `draft: true` in its frontmatter. Drafts are excluded from
 * production builds (`astro build`) but render on the dev server (`astro dev`)
 * with a "Draft" badge, so unreviewed content can be previewed without going
 * live.
 *
 * To preview drafts in a full production build (e.g. before deploying):
 *
 *   SHOW_DRAFTS=true bun run build && bun run preview
 */
export const SHOW_DRAFTS =
	import.meta.env.DEV ||
	(typeof process !== "undefined" && process.env.SHOW_DRAFTS === "true");

/** Whether an item with this `draft` flag should render in the current mode. */
export const isVisible = (draft?: boolean): boolean => SHOW_DRAFTS || !draft;
