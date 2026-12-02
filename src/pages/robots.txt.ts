import { SITE } from "../config";

export function GET() {
	const body = `User-agent: *
Allow: /

# Feeds
Sitemap: ${new URL(SITE.feedPath, SITE.url).href}
`;

	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
