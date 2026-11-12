type RouteInfo = {
    href: () => string;
    title: string;
};

const ROUTE_IDS = {
    HOME: "home",
    ABOUT: "about",
    PORTFOLIO: "portfolio",
    AWARDS: "awards",
    PUBLICATIONS: "publications",
} as const;
type RouteId = (typeof ROUTE_IDS)[keyof typeof ROUTE_IDS];

const ROUTES = {
    home: {
        href: () => "/",
        title: "Home",
    },
    about: {
        href: () => "/about",
        title: "About",
    },
    portfolio: {
        href: (id?: string) => (id ? `/portfolio/${id}` : "/portfolio"),
        title: "Portfolio",
    },
    awards: {
        href: (id?: string) => (id ? `/awards/${id}` : "/awards"),
        title: "Awards",
    },
    publications: {
        href: (id?: string) => (id ? `/publications/${id}` : "/publications"),
        title: "Publications",
    },
} satisfies Record<RouteId, RouteInfo>;

export { ROUTE_IDS, ROUTES };