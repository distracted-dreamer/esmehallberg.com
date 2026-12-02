const prettyDate = (date?: string) =>
	date
		? new Date(date).toLocaleDateString("en-US", {
				month: "short",
				year: "numeric",
			})
		: "Present";

const period = (startDate?: string, endDate?: string) =>
	`${prettyDate(startDate)} to ${prettyDate(endDate)}`;

/** e.g. "2026-03-04" for <time datetime>. */
const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** e.g. "Mar 2026" for compact meta lines. */
const formatMonth = (date: Date) =>
	date.toLocaleDateString("en-US", { month: "short", year: "numeric" });

/** e.g. "March 4, 2026" for article headers. */
const formatLongDate = (date: Date) =>
	date.toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric",
	});

/** Rough reading time from raw Markdown/MDX body. */
const readingTime = (body?: string) => {
	if (!body) return null;
	const words = body.trim().split(/\s+/).length;
	return Math.max(1, Math.round(words / 200));
};

export {
	formatLongDate,
	formatMonth,
	isoDate,
	period,
	prettyDate,
	readingTime,
};
