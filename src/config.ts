import pkg from "../package.json" with { type: "json" };

import site from "./data/site.json" with { type: "json" };
import { ROUTES } from "./routes";
import { basics, email } from "./variables";

/**
 * Site chrome, driven by `src/data/site.json` (nav, footer, socials, sign-off).
 * Identity (name, label, description) is derived from the résumé, so the site
 * and the résumé never disagree.
 */

type RouteKey = keyof typeof ROUTES;

const routeHref = (route: string): string => {
	const entry = (ROUTES as Record<string, { href: () => string }>)[route];
	return entry ? entry.href() : "/";
};

type NavItem = { label: string; route: string };
type Social = { label: string; href?: string; route?: string; email?: boolean };

export const SITE = {
	name: basics.name,
	url: "https://esmehallberg.com",
	title: `${basics.name} · ${basics.label}`,
	description: basics.summary,
	version: pkg.version,
	feedPath: ROUTES.rss.href(),
	builtWith: site.builtWith,
	signOff: site.signOff,
} as const;

export const NAV = (site.nav as NavItem[]).map((n) => ({
	label: n.label,
	route: n.route,
	href: routeHref(n.route),
}));

export const FOOTER_LINKS = (site.footer as NavItem[]).map((f) => ({
	label: f.label,
	route: f.route,
	href: routeHref(f.route),
}));

export const SOCIALS = (site.socials as Social[]).map((s) => ({
	label: s.label,
	href: s.email ? `mailto:${email}` : s.route ? routeHref(s.route) : (s.href ?? "#"),
}));

export type { RouteKey };
