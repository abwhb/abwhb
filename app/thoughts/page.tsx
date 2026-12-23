import type { Metadata } from "next";
import Link from "next/link";
import { ME } from "@/content/profile";
import { note } from "@/content/sections";
import { Book, NoteHead } from "@/components/notebook";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogGraph } from "@/lib/structured-data";
import { Entry } from "@/components/thoughts";
import { Hl, Mark } from "@/components/pen/Marks";
import { Squiggle } from "@/components/doodles";
import { getThoughts, monthLabel } from "@/lib/thoughts";
import { SHARE_IMAGE, X_CARD } from "@/lib/site";

const DESCRIPTION = `Daily notes from ${ME.name}: what I'm building, learning and noticing in code, marketing and AI. Written fast, posted daily-ish.`;

export const metadata: Metadata = {
  title: "Notes on code, marketing and AI",
  description: DESCRIPTION,
  alternates: { canonical: "/thoughts", types: { "application/rss+xml": "/thoughts/feed.xml", "text/markdown": "/thoughts.md" } },
  openGraph: { type: "website", url: "/thoughts", title: `Thoughts · ${ME.name}'s notebook`, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { ...X_CARD, card: "summary_large_image", title: `Thoughts · ${ME.name}'s notebook`, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

export default function ThoughtsPage() {
  const posts = getThoughts();
  // group by month, keeping newest first
  const months: { label: string; posts: typeof posts }[] = [];
  for (const p of posts) {
    const label = monthLabel(p.date);
    if (months.at(-1)?.label !== label) months.push({ label, posts: [] });
    months.at(-1)!.posts.push(p);
  }
  return (
    <Book active="thoughts">
      <JsonLd data={blogGraph(posts, DESCRIPTION)} />
      <section className="note log-head">
        <Link href="/" className="back hand">← back to the notebook</Link>
        <NoteHead {...note("thoughts")} />
        <h1 className="title">THOUGHTS, <Hl>DAILY-ISH</Hl></h1>
        <p className="hand body narrow">
          Short notes on what I&apos;m building, learning and noticing. Written fast, posted most days,{" "}
          <Mark kind="underline" color="var(--red)">not edited much</Mark>.
        </p>
        <p className="hand muted">
          {posts.length} {posts.length === 1 ? "entry" : "entries"} so far ·{" "}
          <a href="/thoughts/feed.xml" className="rss">follow by RSS</a> · <a href="/case-studies" className="rss">case studies →</a>
        </p>
      </section>

      {months.length ? months.map((m) => (
        <section key={m.label} className="note month">
          <h2 className="month-label"><Hl color="var(--yel-soft)">{m.label}</Hl></h2>
          <ol className="log">
            {m.posts.map((t) => <Entry key={t.slug} t={t} />)}
          </ol>
        </section>
      )) : (
        <p className="hand muted">first entry coming soon.</p>
      )}

      <Squiggle className="divider" />
      <p className="hand muted log-end">
        that&apos;s the start of the notebook. got thoughts on any of this? <a href={`mailto:${ME.email}`}>{ME.email}</a>
      </p>
    </Book>
  );
}
