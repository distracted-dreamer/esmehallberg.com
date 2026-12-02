/**
 * Central route table. Keep href helpers here so navigation, feeds, and
 * canonical links never drift apart.
 */

const ROUTES = {
	home: { href: () => "/", title: "Home" },
	work: { href: () => "/work/", title: "Work" },
	workEntry: { href: (slug: string) => `/work/${slug}/`, title: "Case study" },
	notes: { href: () => "/notes/", title: "Field notes" },
	noteEntry: { href: (slug: string) => `/notes/${slug}/`, title: "Note" },
	about: { href: () => "/about/", title: "About" },
	resume: { href: () => "/resume/", title: "Résumé" },
	now: { href: () => "/now/", title: "Now" },
	uses: { href: () => "/uses/", title: "Uses" },
	reading: { href: () => "/reading/", title: "Reading" },
	colophon: { href: () => "/colophon/", title: "Colophon" },
	rss: { href: () => "/rss.xml", title: "RSS" },
} as const;

export { ROUTES };
