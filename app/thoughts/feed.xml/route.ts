import { getThoughts, titleOf } from "@/lib/thoughts";
import { SEO, SITE_URL } from "@/lib/site";
import { ME } from "@/content/profile";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;

/** RSS feed of the daily log, so people can follow along in a reader. */
export function GET() {
  const posts = getThoughts().slice(0, 50);
  const items = posts.map((t) => {
    const url = `${SITE_URL}/thoughts/${t.slug}`;
    return `    <item>
      <title>${esc(titleOf(t))}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${t.date}T09:00:00Z`).toUTCString()}</pubDate>
${t.tags.map((g) => `      <category>${esc(g)}</category>`).join("\n")}
      <description>${cdata(t.html)}</description>
    </item>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`Thoughts · ${SEO.siteName}`)}</title>
    <link>${SITE_URL}/thoughts</link>
    <atom:link href="${SITE_URL}/thoughts/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(`Daily notes from ${ME.name}: building, learning and noticing.`)}</description>
    <language>en</language>
${posts[0] ? `    <lastBuildDate>${new Date(`${posts[0].date}T09:00:00Z`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
