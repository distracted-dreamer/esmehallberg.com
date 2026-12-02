import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

import { SITE } from "../config";
import { isVisible } from "../lib/drafts";

export async function GET(context: { site: URL }) {
	const notes = (
		await getCollection("writing", ({ data }) => isVisible(data.draft))
	).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());

	return rss({
		title: `${SITE.name} · Writing`,
		description: SITE.description,
		site: context.site,
		items: notes.map((note) => ({
			title: note.data.title,
			description: note.data.description,
			pubDate: note.data.publishDate,
			link: `/notes/${note.id}/`,
		})),
		customData: "<language>en-us</language>",
	});
}
