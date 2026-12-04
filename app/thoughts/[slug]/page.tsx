import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Book, NoteHead } from "@/components/Notebook";
import { DateStamp } from "@/components/Thoughts";
import { Squiggle } from "@/components/Doodles";
import { getThought, getThoughts, longDate, readTime, titleOf } from "@/lib/thoughts";
import { SHARE_IMAGE, SITE_URL } from "@/lib/site";
import { ME } from "@/content";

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
  return {
    title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: url, types: { "application/rss+xml": "/thoughts/feed.xml" } },
    openGraph: {
      type: "article", url, title, description: post.excerpt,
      publishedTime: post.date, authors: [ME.linkedin], tags: post.tags, images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description: post.excerpt, images: [SHARE_IMAGE] },
  };
}

export default async function ThoughtPage({ params }: Props) {
  const found = getThought((await params).slug);
  if (!found) notFound();
  const { post, newer, older } = found;
  const index = getThoughts().length - getThoughts().indexOf(post);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: titleOf(post),
    datePublished: post.date,
    description: post.excerpt,
    url: `${SITE_URL}/thoughts/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/thoughts/${post.slug}`,
    keywords: post.tags.join(", "),
    wordCount: post.words,
    author: { "@id": `${SITE_URL}/#person`, "@type": "Person", name: ME.name, url: SITE_URL },
    isPartOf: { "@type": "Blog", name: "Thoughts", url: `${SITE_URL}/thoughts` },
  };
  return (
    <Book active="thoughts">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <article className="note post">
        <Link href="/thoughts" className="back hand">← all thoughts</Link>
        <NoteHead n={String(index).padStart(2, "0")} label={`${longDate(post.date).toLowerCase()} · ${readTime(post.words)}`} />
        <div className="post-head">
          <DateStamp iso={post.date} />
          <h1 className="title post-title">{titleOf(post)}</h1>
        </div>
        <div className="prose post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.tags.length > 0 && (
          <p className="entry-tags post-tags">{post.tags.map((t) => <span key={t}>#{t}</span>)}</p>
        )}
      </article>

      <Squiggle className="divider" />
      <nav className="pager" aria-label="More thoughts">
        {older ? <Link href={`/thoughts/${older.slug}`} className="pager-link"><span className="hand muted">← the day before</span><b className="marker-sm">{titleOf(older)}</b></Link> : <span />}
        {newer ? <Link href={`/thoughts/${newer.slug}`} className="pager-link next"><span className="hand muted">the next day →</span><b className="marker-sm">{titleOf(newer)}</b></Link> : <span />}
      </nav>
      <p className="hand muted log-end">
        reply? <a href={`mailto:${ME.email}?subject=${encodeURIComponent(`Re: ${titleOf(post)}`)}`}>{ME.email}</a>
      </p>
    </Book>
  );
}
