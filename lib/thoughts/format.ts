// Dates and labels for thoughts, always in UTC so the build machine's time zone never shifts a day.

import type { Thought } from "./load";

const at = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(at(iso));

/** Pieces for the date stamp: "4", "dec", "fri", "2026". */
export const dateParts = (iso: string) => ({
  day: fmt(iso, { day: "numeric" }),
  month: fmt(iso, { month: "short" }).toLowerCase(),
  weekday: fmt(iso, { weekday: "short" }).toLowerCase(),
  year: fmt(iso, { year: "numeric" }),
});

/** "Friday, 4 December 2026" */
export const longDate = (iso: string) => fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** "december 2026", for grouping the log by month. */
export const monthLabel = (iso: string) => fmt(iso, { month: "long", year: "numeric" }).toLowerCase();

/** When a post went up: its date and `time` in Istanbul (midday if no time is given). */
export const publishedAt = (t: Thought) => new Date(`${t.date}T${t.time ?? "12:00"}:00+03:00`);

export const readTime = (words: number) => `${Math.max(1, Math.round(words / 220))} min read`;

/** The post's own share image and its alt text (see app/thoughts/[slug]/cover.png). */
export const coverOf = (t: Thought) => ({
  url: `/thoughts/${t.slug}/cover.png`,
  width: 1200,
  height: 630,
  alt: `"${titleOf(t)}", a thought by Abdul, written on a notebook page`,
});

/** What to call a post when it has no title: its date. */
export const titleOf = (t: Thought) => t.title ?? longDate(t.date);
