/**
 * Nav/footer link visibility.
 *
 * Chrome links point at a route key (see `src/routes.ts`). Some of those routes
 * are backed by a `src/content/pages/*.md` entry that can be flagged
 * `draft: true`; a draft page 404s in production, so its link must not render.
 * Routes without a page entry (e.g. `/resume`, `/rss.xml`) are always kept.
 */
import { getCollection } from "astro:content";

import { isVisible } from "./drafts";

export interface SiteLink {
	label: string;
	/** Route key, e.g. "colophon" (see `src/routes.ts`). */
	route: string;
	href: string;
}

export async function visibleLinks(links: SiteLink[]): Promise<SiteLink[]> {
	const pages = await getCollection("pages");
	const draftById = new Map(pages.map((p) => [p.id, p.data.draft]));

	return links.filter((link) => {
		const draft = draftById.get(link.route);
		return draft === undefined ? true : isVisible(draft);
	});
}
