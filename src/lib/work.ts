/**
 * Merges a résumé item (facts) with its authored injection file (narrative +
 * presentation). Résumé values are the defaults; the injection may override
 * `title` / `summary` and add `tags`, `links`, `img`, and flags.
 */
import { getCollection, type CollectionEntry } from "astro:content";

import { isVisible } from "./drafts";
import { getResumeItem } from "./resume";
import type { ResumeSection } from "./resume-keys";

export interface WorkView {
	id: string;
	ref: string;
	section: ResumeSection;
	title: string;
	summary: string;
	start?: string;
	end?: string;
	org?: string;
	role?: string;
	url?: string;
	tags: string[];
	highlights: string[];
	links: { label: string; href: string }[];
	img?: string;
	imgAlt?: string;
	featured: boolean;
	order: number;
	draft: boolean;
	body: string;
}

const dedupe = (values: (string | undefined)[]) =>
	[...new Set(values.filter((v): v is string => Boolean(v)))];

export function toWorkView(entry: CollectionEntry<"work">): WorkView {
	const { section, item } = getResumeItem(entry.data.resumeRef);
	const d = entry.data;

	const title =
		d.title ?? item.name ?? item.title ?? item.position ?? entry.id;
	const summary = d.summary ?? item.description ?? item.summary ?? "";

	return {
		id: entry.id,
		ref: d.resumeRef,
		section,
		title,
		summary,
		start: item.startDate ?? item.date ?? item.releaseDate,
		end: item.endDate,
		org: item.entity ?? item.company ?? item.organization ?? item.institution,
		role:
			section === "projects" || section === "publications"
				? undefined
				: item.position,
		url: item.url,
		tags: dedupe([...(item.keywords ?? []), ...(d.tags ?? [])]),
		highlights: item.highlights ?? [],
		links: d.links,
		img: d.img,
		imgAlt: d.img_alt,
		featured: d.featured,
		order: d.order ?? 0,
		draft: d.draft,
		body: entry.body ?? "",
	};
}

const recency = (v: WorkView) => (v.start ? Date.parse(v.start) : 0);

export const byRecency = (a: WorkView, b: WorkView) =>
	recency(b) - recency(a) || a.order - b.order;

/** Work views visible in the current mode, newest first. */
export async function getWork(): Promise<WorkView[]> {
	const entries = await getCollection("work", ({ data }) => isVisible(data.draft));
	return entries.map(toWorkView).sort(byRecency);
}
