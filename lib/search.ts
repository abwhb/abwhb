// Keyword search over the thoughts, for agents: /.well-known/search and the MCP server's search_thoughts.

import { getThoughts, titleOf, toPlainText, type Thought } from "@/lib/thoughts";

export type SearchHit = { post: Thought; score: number; snippet: string };

const STOP = new Set("a an and are as at be by for from how i in is it of on or that the this to was what when where which who why with you your about does do did".split(" "));

/** Lowercase words worth matching in a query. */
const terms = (q: string) => [...new Set(q.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])].filter((t) => t.length > 1 && !STOP.has(t));

const count = (text: string, term: string) => text.split(term).length - 1;

/** The post as readable text: headings end with a colon, lines that are only a link are dropped. */
const prose = (t: Thought) => toPlainText(t.markdown.replace(/^\s{0,3}#{1,6}\s+(.*)$/gm, "$1:").replace(/^\s*\[[^\]]*\]\([^)]*\)\s*$/gm, ""));

/** A short piece of the post around the first matching word. */
function snippetOf(text: string, words: string[]) {
  const lower = text.toLowerCase();
  const at = Math.min(...words.map((w) => lower.indexOf(w)).filter((i) => i >= 0), text.length);
  const start = Math.max(0, text.lastIndexOf(" ", Math.max(0, at - 80)) + 1);
  const piece = text.slice(start, start + 240).replace(/\s+\S*$/, "");
  return `${start > 0 ? "…" : ""}${piece}${start + piece.length < text.length ? "…" : ""}`;
}

/** Thoughts that match the query, best first, with a 0–1 score and a snippet. */
export function searchThoughts(query: string, limit = 10): SearchHit[] {
  const words = terms(query);
  if (!words.length) return [];
  const scored = getThoughts().map((post) => {
    const title = titleOf(post).toLowerCase();
    const tags = post.tags.join(" ").toLowerCase();
    const description = post.description.toLowerCase();
    const body = prose(post).toLowerCase();
    let raw = 0;
    let matched = 0;
    for (const w of words) {
      const s = 5 * count(title, w) + 4 * count(tags, w) + 2 * count(description, w) + Math.min(count(body, w), 5);
      if (s > 0) matched++;
      raw += s;
    }
    // reward posts that match more of the query's words
    return { post, raw: raw * (matched / words.length) };
  }).filter((r) => r.raw > 0).sort((a, b) => b.raw - a.raw).slice(0, limit);
  const top = scored[0]?.raw ?? 1;
  return scored
    .map(({ post, raw }) => ({ post, score: raw / top, snippet: snippetOf(prose(post), words) }))
    .filter((h) => h.score >= 0.05); // drop passing mentions

}
