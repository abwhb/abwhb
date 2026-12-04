// Loads the daily posts in /thoughts at build time.
//
// One Markdown file per post, named YYYY-MM-DD-some-slug.md. Front matter is optional:
//   ---
//   title: My title          (optional: untitled posts show the date instead)
//   tags: [ai, code]         (optional)
//   draft: true              (optional: hidden from the site)
//   ---
// Files starting with "_" (like _template.md) are ignored.

import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export type Thought = {
  slug: string;
  date: string; // YYYY-MM-DD
  title: string | null;
  tags: string[];
  html: string;
  excerpt: string; // plain text, ~160 chars
  words: number;
  short: boolean; // short enough to show in full on the list
};

const DIR = path.join(process.cwd(), "thoughts");
const SHORT_WORDS = 140;

// Markdown with one notebook extra: ==text== draws a yellow highlighter.
const md = new Marked({ gfm: true, breaks: true });
md.use({
  extensions: [{
    name: "highlight",
    level: "inline",
    start: (src: string) => src.indexOf("=="),
    tokenizer(src: string) {
      const m = /^==(?=\S)([\s\S]*?\S)==/.exec(src);
      if (m) return { type: "highlight", raw: m[0], tokens: this.lexer.inlineTokens(m[1]) };
    },
    renderer(token) {
      return `<mark class="hl">${this.parser.parseInline(token.tokens ?? [])}</mark>`;
    },
  }],
  renderer: {
    // Links to other sites open in a new tab.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:\/\//.test(href);
      const t = title ? ` title="${escapeAttr(title)}"` : "";
      return `<a href="${escapeAttr(href)}"${t}${ext ? ' target="_blank" rel="noreferrer"' : ""}>${text}</a>`;
    },
    image({ href, title, text }) {
      const cap = title || "";
      return `<figure class="snap"><img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" decoding="async" />${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
    },
  },
});

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function frontMatter(src: string): { data: Record<string, string>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) return { data: {}, body: src };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_]+)\s*:\s*(.*)$/.exec(line.trim());
    if (kv) data[kv[1].toLowerCase()] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: src.slice(m[0].length) };
}

function plain(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/^\s*([-*_]\s*){3,}$/gm, " ")
    .replace(/[*`~]|==/g, "")
    .replace(/(^|\s)_+|_+(?=\s|[.,!?;:]|$)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

let cache: Thought[] | null = null;

/** All published posts, newest first. */
export function getThoughts(): Thought[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const posts: Thought[] = [];
  for (const file of fs.readdirSync(DIR)) {
    if (!file.endsWith(".md") || file.startsWith("_")) continue;
    const m = /^(\d{4}-\d{2}-\d{2})-?(.*)\.md$/.exec(file);
    if (!m) throw new Error(`thoughts/${file}: name it YYYY-MM-DD-some-slug.md`);
    const { data, body } = frontMatter(fs.readFileSync(path.join(DIR, file), "utf8"));
    if (data.draft === "true") continue;
    const text = plain(body);
    const words = text ? text.split(" ").length : 0;
    posts.push({
      slug: file.replace(/\.md$/, ""),
      date: data.date || m[1],
      title: data.title || null,
      tags: (data.tags || "").replace(/^\[|\]$/g, "").split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean),
      html: md.parse(body) as string,
      excerpt: text.length > 160 ? text.slice(0, 157).replace(/\s+\S*$/, "") + "…" : text,
      words,
      short: words <= SHORT_WORDS,
    });
  }
  posts.sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)));
  return (cache = posts);
}

export function getThought(slug: string) {
  const all = getThoughts();
  const i = all.findIndex((t) => t.slug === slug);
  if (i < 0) return null;
  return { post: all[i], newer: all[i - 1] ?? null, older: all[i + 1] ?? null };
}

const d = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(d(iso));

export const dateParts = (iso: string) => ({
  day: fmt(iso, { day: "numeric" }),
  month: fmt(iso, { month: "short" }).toLowerCase(),
  weekday: fmt(iso, { weekday: "short" }).toLowerCase(),
  year: fmt(iso, { year: "numeric" }),
});
export const longDate = (iso: string) => fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const monthLabel = (iso: string) => fmt(iso, { month: "long", year: "numeric" }).toLowerCase();
export const readTime = (words: number) => `${Math.max(1, Math.round(words / 220))} min read`;
/** What to call a post when it has no title. */
export const titleOf = (t: Thought) => t.title ?? longDate(t.date);
