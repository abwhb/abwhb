/** Green handwritten #tags. Inline (`span`) in log entries, its own line (`p`) under a post. */
export function Tags({ tags, as: Tag = "span", className = "entry-tags" }: { tags: string[]; as?: "span" | "p"; className?: string }) {
  if (!tags.length) return null;
  return <Tag className={className}>{tags.map((t) => <span key={t}>#{t}</span>)}</Tag>;
}
