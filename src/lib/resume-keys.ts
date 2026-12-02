/**
 * Pure helpers for turning résumé items into stable keys, so authored content
 * can reference them. No imports of the résumé data here, so this module is safe
 * to use from both Astro pages and plain scripts (e.g. `bun run resume:keys`).
 */

export type ResumeSection =
	| "projects"
	| "work"
	| "education"
	| "awards"
	| "publications"
	| "volunteer"
	| "skills"
	| "interests";

export interface ResumeItem {
	name?: string;
	title?: string;
	position?: string;
	company?: string;
	organization?: string;
	institution?: string;
	studyType?: string;
	area?: string;
	description?: string;
	summary?: string;
	url?: string;
	entity?: string;
	startDate?: string;
	endDate?: string;
	date?: string;
	releaseDate?: string;
	keywords?: string[];
	highlights?: string[];
	courses?: string[];
}

export type ResumeData = Partial<Record<ResumeSection, ResumeItem[]>>;

export const RESUME_SECTIONS: ResumeSection[] = [
	"projects",
	"work",
	"education",
	"awards",
	"publications",
	"volunteer",
	"skills",
	"interests",
];

export const slugify = (value: string): string =>
	value
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 72);

const month = (date?: string) => (date ? date.slice(0, 7) : "");

/** A short, human-readable label for an item, used in listings/errors. */
export function resumeLabel(section: ResumeSection, item: ResumeItem): string {
	switch (section) {
		case "projects":
		case "publications":
		case "skills":
		case "interests":
			return item.name ?? "(untitled)";
		case "awards":
			return item.title ?? "(untitled)";
		case "work":
			return [item.position, item.company].filter(Boolean).join(" · ");
		case "education":
			return [item.studyType, item.area].filter(Boolean).join(" ");
		case "volunteer":
			return [item.position, item.organization].filter(Boolean).join(" · ");
	}
}

/** Deterministic, stable key for a résumé item, e.g. `projects/crdp-react-component-library`. */
export function resumeKey(section: ResumeSection, item: ResumeItem): string {
	let slug = "";
	switch (section) {
		case "projects":
		case "publications":
		case "skills":
		case "interests":
			slug = slugify(item.name ?? "");
			break;
		case "awards":
			slug = slugify(item.title ?? "");
			break;
		case "work":
			slug = slugify(
				[item.company, item.position, month(item.startDate)]
					.filter(Boolean)
					.join(" "),
			);
			break;
		case "education":
			slug = slugify(
				[item.institution, item.studyType, item.area]
					.filter(Boolean)
					.join(" "),
			);
			break;
		case "volunteer":
			slug = slugify(
				[item.organization, item.position].filter(Boolean).join(" "),
			);
			break;
	}
	return `${section}/${slug}`;
}

export interface ResumeEntry {
	section: ResumeSection;
	item: ResumeItem;
	index: number;
	key: string;
}

export function buildResumeIndex(resume: ResumeData): Map<string, ResumeEntry> {
	const index = new Map<string, ResumeEntry>();
	for (const section of RESUME_SECTIONS) {
		(resume[section] ?? []).forEach((item, i) => {
			const key = resumeKey(section, item);
			index.set(key, { section, item, index: i, key });
		});
	}
	return index;
}

export function listResumeKeys(
	resume: ResumeData,
): { key: string; label: string; section: ResumeSection }[] {
	const rows: { key: string; label: string; section: ResumeSection }[] = [];
	for (const section of RESUME_SECTIONS) {
		for (const item of resume[section] ?? []) {
			rows.push({ key: resumeKey(section, item), label: resumeLabel(section, item), section });
		}
	}
	return rows;
}

/** Look up a ref, throwing a helpful error (with near-matches) when missing. */
export function resolveRef(
	index: Map<string, ResumeEntry>,
	ref: string,
): ResumeEntry {
	const entry = index.get(ref);
	if (entry) return entry;

	const section = ref.split("/")[0];
	const candidates = [...index.keys()].filter((k) => k.startsWith(`${section}/`));
	const hint = candidates.length
		? `\n  Available in "${section}":\n    - ${candidates.join("\n    - ")}`
		: `\n  (No keys found for section "${section}".)`;
	throw new Error(
		`Unresolved resumeRef: "${ref}". Run \`bun run resume:keys\` for the full list.${hint}`,
	);
}
