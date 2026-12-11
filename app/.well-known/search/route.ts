import { ME } from "@/content/profile";
import { SITE_URL } from "@/lib/site";
import { titleOf } from "@/lib/thoughts";
import { searchPages, searchThoughts } from "@/lib/search";

// /.well-known/search?q=…: search the thoughts, results in Markdown (Search for Agents).
export const dynamic = "force-dynamic";

const HEADERS = { "Content-Type": "text/markdown; charset=utf-8", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" };

export function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 200);
  if (!q) {
    return new Response(`# Search results for: ""\n\nAdd a query: ${SITE_URL}/.well-known/search?q=your+words. It searches ${ME.name}'s thoughts and pages.\n`, { status: 400, headers: HEADERS });
  }
  const hits = searchThoughts(q);
  const pages = searchPages(q).map((p) => `## [${p.title}](${p.url})

${p.snippet}

Full text: ${p.markdownUrl}`);
  const body = hits.length || pages.length
    ? [...hits.map((h) => `## [${titleOf(h.post)}](${SITE_URL}/thoughts/${h.post.slug}) (score: ${h.score.toFixed(3)})

${h.post.date} · ${h.post.tags.map((t) => `#${t}`).join(" ")}

${h.snippet}

Full text: ${SITE_URL}/thoughts/${h.post.slug}/post.md`), ...pages].join("\n\n---\n\n")
    : `No thoughts matched. All of them: ${SITE_URL}/thoughts.md`;
  return new Response(`# Search results for: ${JSON.stringify(q)}\n\n${body}\n`, { headers: HEADERS });
}
