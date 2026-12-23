import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ME } from "@/content/profile";
import { Book, NoteHead } from "@/components/notebook";
import { DateStamp, Entry, Share, Tags } from "@/components/thoughts";
import { Squiggle } from "@/components/doodles";
import { JsonLd } from "@/components/seo/JsonLd";
import { coverOf, getThought, getThoughts, longDate, publishedAt, readTime, relatedThoughts, titleOf } from "@/lib/thoughts";
import { blogPosting } from "@/lib/structured-data";
import { markdownUrl } from "@/lib/llms";
import { SEO, X_CARD } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getThoughts().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getThought((await params).slug);
  if (!found) return {};
  const { post } = found;
  const title = titleOf(post);
  const url = `/thoughts/${post.slug}`;
  // Google shows about 60 characters: long titles drop the " · Abdul's notebook" ending
  const searchTitle = post.searchTitle ?? title;
  const full = `${searchTitle} · ${SEO.siteName}`;
  return {
    title: full.length > 60 ? { absolute: searchTitle } : searchTitle,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url, types: { "application/rss+xml": "/thoughts/feed.xml", "text/markdown": markdownUrl(post) } },
    openGraph: {
      type: "article", url, title, description: post.description,
      publishedTime: publishedAt(post).toISOString(), authors: [ME.linkedin], tags: post.tags, images: [coverOf(post)],
    },
    twitter: { ...X_CARD, card: "summary_large_image", title, description: post.description, images: [coverOf(post)] },
  };
}

export default async function ThoughtPage({ params }: Props) {
  const found = getThought((await params).slug);
  if (!found) notFound();
  const { post, number, newer, older } = found;
  const related = relatedThoughts(post, 3, [newer?.slug, older?.slug]);
  return (
    <Book active="thoughts">
      <JsonLd data={blogPosting(post)} />
      <article className="note post">
        <Link href="/thoughts" className="back hand">← all thoughts</Link>
        <NoteHead n={String(number).padStart(2, "0")} label={`${longDate(post.date).toLowerCase()} · ${readTime(post.words)}`} />
        <div className="post-head">
          <DateStamp iso={post.date} />
          <h1 className="title post-title">{titleOf(post)}</h1>
        </div>
        <div className="prose post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        <Tags tags={post.tags} as="p" className="entry-tags post-tags" />
        <Share post={post} />
      </article>

      <Squiggle className="divider" />
      <nav className="pager" aria-label="More thoughts">
        {older ? <Link href={`/thoughts/${older.slug}`} className="pager-link"><span className="hand muted">{older.date === post.date ? "← earlier that day" : "← the note before"}</span><b className="marker-sm">{titleOf(older)}</b></Link> : <span />}
        {newer ? <Link href={`/thoughts/${newer.slug}`} className="pager-link next"><span className="hand muted">{newer.date === post.date ? "later that day →" : "the next note →"}</span><b className="marker-sm">{titleOf(newer)}</b></Link> : <span />}
      </nav>
      {related.length > 0 && (
        <section className="note more-thoughts" aria-labelledby="more-thoughts">
          <h2 id="more-thoughts" className="marker-sm">keep reading</h2>
          <ol className="log">
            {related.map((t) => <Entry key={t.slug} t={t} compact />)}
          </ol>
        </section>
      )}
      <p className="hand muted log-end">
        reply? <a href={`mailto:${ME.email}?subject=${encodeURIComponent(`Re: ${titleOf(post)}`)}`}>{ME.email}</a>
      </p>
    </Book>
  );
}
