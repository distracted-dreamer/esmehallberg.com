import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Authored content that *injects* into the résumé. The résumé (src/resume.json,
 * synced from its own repo) is the source of truth for facts; these files
 * reference a résumé item by key and add narrative + presentation.
 *
 * Find keys with: `bun run resume:keys`
 */
const work = defineCollection({
	loader: glob({ base: "./src/content/work", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		/** Key into the résumé, e.g. "projects/crdp-react-component-library". */
		resumeRef: z.string(),
		/** Optional overrides; default to the résumé item's fields. */
		title: z.string().optional(),
		summary: z.string().optional(),
		tags: z.array(z.string()).default([]),
		/** Presentation only. */
		featured: z.boolean().default(false),
		order: z.number().optional(),
		img: z.string().optional(),
		img_alt: z.string().optional(),
		links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
		draft: z.boolean().default(false),
	}),
});

/** Standalone essays, not résumé-linked. */
const writing = defineCollection({
	loader: glob({ base: "./src/content/writing", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishDate: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

/**
 * Static page copy (home, about, now, uses, reading, colophon, 404). Edit these
 * files, not the .astro templates. Structured bits go in frontmatter; prose
 * goes in the Markdown body.
 */
const pages = defineCollection({
	loader: glob({ base: "./src/content/pages", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		eyebrow: z.string().optional(),
		title: z.string().optional(),
		lede: z.string().optional(),
		// home
		hero: z.string().optional(),
		currently: z.string().optional(),
		contact: z.object({ heading: z.string(), body: z.string() }).optional(),
		workLabel: z.string().optional(),
		notesLabel: z.string().optional(),
		// about
		principles: z
			.array(z.object({ title: z.string(), body: z.string() }))
			.default([]),
		// now
		updated: z.string().optional(),
		// uses
		groups: z
			.array(z.object({ heading: z.string(), items: z.array(z.string()) }))
			.default([]),
		// reading
		shelf: z
			.array(
				z.object({
					title: z.string(),
					author: z.string(),
					note: z.string(),
				}),
			)
			.default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { work, writing, pages };
