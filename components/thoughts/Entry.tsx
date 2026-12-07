import Link from "next/link";
import { type Thought, readTime } from "@/lib/thoughts";
import { DateStamp } from "./DateStamp";
import { Tags } from "./Tags";

/**
 * One entry in the log. Short posts show in full (they're daily notes, not articles);
 * longer ones, and every entry in `compact` mode, show an excerpt and a link.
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
          <p className="hand entry-excerpt">{t.description}</p>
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
