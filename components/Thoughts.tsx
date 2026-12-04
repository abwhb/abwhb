import Link from "next/link";
import { type Thought, dateParts, readTime } from "@/lib/thoughts";

/** The date written in the margin, journal style: big day, small month and weekday. */
export function DateStamp({ iso }: { iso: string }) {
  const p = dateParts(iso);
  return (
    <time className="stamp" dateTime={iso}>
      <span className="stamp-day">{p.day}</span>
      <span className="stamp-month">{p.month}</span>
      <span className="stamp-week">{p.weekday}</span>
    </time>
  );
}

function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return <span className="entry-tags">{tags.map((t) => <span key={t}>#{t}</span>)}</span>;
}

/**
 * One entry in the log. Short posts are shown in full (they're daily notes, not articles);
 * longer ones show an excerpt and a "keep reading" link.
 */
export function Entry({ t, compact = false }: { t: Thought; compact?: boolean }) {
  const href = `/thoughts/${t.slug}`;
  const full = !compact && t.short;
  return (
    <li className={`entry ${compact ? "compact" : ""}`}>
      <DateStamp iso={t.date} />
      <div className="entry-body">
        {/* untitled notes skip the heading: the date stamp already says when */}
        {t.title && <h3 className="entry-title"><Link href={href}>{t.title}</Link></h3>}
        {full ? (
          <div className="prose" dangerouslySetInnerHTML={{ __html: t.html }} />
        ) : (
          <p className="hand entry-excerpt">{t.excerpt}</p>
        )}
        <div className="entry-meta">
          <Tags tags={t.tags} />
          {!full && <span>{readTime(t.words)}</span>}
          <Link href={href} className="entry-link">{full ? "link ↗" : "keep reading →"}</Link>
        </div>
      </div>
    </li>
  );
}
