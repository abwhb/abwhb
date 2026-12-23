// Reads the daily posts in content/thoughts at build time. How to write one: content/thoughts/README.md.

import fs from "node:fs";
import path from "node:path";
import { frontMatter, toHtml, toPlainText } from "./markdown";

export type Thought = {
  slug: string;
  date: string; // YYYY-MM-DD
  time: string | null; // HH:MM, Istanbul time; orders posts written on the same day
  title: string | null;
  searchTitle?: string;
  highlight: string | null; // words of the title to highlight on the share image
  tags: string[];
  markdown: string; // the post as written, without front matter
  html: string;
  excerpt: string; // plain text, about 160 characters
  description: string; // for search results and link previews: front matter `description`, else the excerpt
  words: number;
  short: boolean; // short enough to show in full on the log
};

const DIR = path.join(process.cwd(), "content", "thoughts");
const SHORT_WORDS = 140;
const FILE = /^(\d{4}-\d{2}-\d{2})-?(.*)\.md$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Files that live in the folder but aren't posts: the template, drafts kept aside, the folder's README. */
const isPost = (file: string) => file.endsWith(".md") && !file.startsWith("_") && file.toLowerCase() !== "readme.md";

function parse(file: string): Thought | null {
  const m = FILE.exec(file);
  if (!m) throw new Error(`content/thoughts/${file}: name it YYYY-MM-DD-some-slug.md`);
  const { data, body } = frontMatter(fs.readFileSync(path.join(DIR, file), "utf8"));
  if (data.draft === "true") return null;
  if (data.time && !TIME.test(data.time)) throw new Error(`content/thoughts/${file}: write time as HH:MM, like 18:30`);
  const text = toPlainText(body);
  const words = text ? text.split(" ").length : 0;
  // the excerpt skips headings and lines that are only a link ("▶ Watch it on YouTube"), so it reads as prose
  const intro = toPlainText(body.replace(/^\s{0,3}#{1,6}\s.*$/gm, "").replace(/^\s*\[[^\]]*\]\([^)]*\)\s*$/gm, ""));
  const excerpt = intro.length > 160 ? intro.slice(0, 157).replace(/\s+\S*$/, "") + "…" : intro;
  return {
    slug: file.replace(/\.md$/, ""),
    date: data.date || m[1],
    time: data.time || null,
    title: data.title || null,
    searchTitle: data.searchtitle || undefined,
    highlight: data.highlight || null,
    tags: (data.tags || "").replace(/^\[|\]$/g, "").split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean),
    markdown: body.trim(),
    html: toHtml(body),
    excerpt,
    description: data.description || excerpt,
    words,
    short: words <= SHORT_WORDS,
  };
}

let cache: Thought[] | null = null;

/** All published posts, newest first. */
export function getThoughts(): Thought[] {
  if (cache) return cache;
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(isPost) : [];
  cache = files.map(parse).filter((t): t is Thought => t !== null);
  const key = (t: Thought) => `${t.date} ${t.time ?? "12:00"} ${t.slug}`;
  cache.sort((a, b) => key(b).localeCompare(key(a)));
  return cache;
}

/** One post plus its neighbours, or null. `number` counts from the first post (1). */
export function getThought(slug: string) {
  const all = getThoughts();
  const i = all.findIndex((t) => t.slug === slug);
  if (i < 0) return null;
  return { post: all[i], number: all.length - i, newer: all[i - 1] ?? null, older: all[i + 1] ?? null };
}

/** Up to `n` other posts to read next: the ones sharing the most tags first, then the newest. Skips `except` (e.g. the pager's links). */
export function relatedThoughts(post: Thought, n = 3, except: (string | undefined)[] = []): Thought[] {
  const shared = (t: Thought) => t.tags.filter((tag) => post.tags.includes(tag)).length;
  return getThoughts()
    .filter((t) => t.slug !== post.slug && !except.includes(t.slug))
    .map((t, i) => ({ t, score: shared(t), i }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, n)
    .map((x) => x.t);
}
