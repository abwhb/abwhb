import { caseIntro, casePath, studies, feedPath } from "@/content/studies";
import { SEO, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Stable GUIDs let readers subscribe without re-receiving old posts after edits. */
export function GET() {
  const items = studies.map((s) => {
    const url = SITE_URL + casePath(s);
    const tracking = "?utm_source=rss&utm_medium=feed&utm_campaign=case_studies&utm_content=" + s.slug;
    return `    <item>
      <title>${esc(s.topic + " · " + s.headline)}</title>
      <link>${esc(url + tracking)}</link>
      <guid isPermaLink="true">${url}</guid>
      <category>${esc(s.topic)}</category>
      <description>${esc(s.intro)}</description>
    </item>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc("Case studies · " + SEO.siteName)}</title>
    <link>${SITE_URL}${casePath()}</link>
    <atom:link href="${SITE_URL}${feedPath}" rel="self" type="application/rss+xml" />
    <description>${esc(caseIntro)}</description>
    <language>en</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
