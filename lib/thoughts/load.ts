// Reads the daily posts in content/thoughts at build time. How to write one: content/thoughts/README.md.

import fs from "node:fs";
import path from "node:path";
import { frontMatter, toHtml, toPlainText } from "./markdown";

export type Thought = {
  slug: string;
  date: string; // YYYY-MM-DD
  time: string | null; // HH:MM, Istanbul time; orders posts written on the same day
  title: string | null;
  highlight: string | null; // words of the title to highlight on the share image
  tags: string[];
  markdown: string; // the post as written, without front matter
  html: string;
  excerpt: string; // plain text, about 160 characters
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
  return {
    slug: file.replace(/\.md$/, ""),
    date: data.date || m[1],
    time: data.time || null,
    title: data.title || null,
    highlight: data.highlight || null,
    tags: (data.tags || "").replace(/^\[|\]$/g, "").split(",").map((t) => t.trim().replace(/^#/, "")).filter(Boolean),
    markdown: body.trim(),
    html: toHtml(body),
    excerpt: text.length > 160 ? text.slice(0, 157).replace(/\s+\S*$/, "") + "…" : text,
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
