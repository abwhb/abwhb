import { ME } from "@/content/profile";
import { SITE_URL } from "@/lib/site";
import { markdownUrl } from "@/lib/llms";
import { titleOf, type Thought } from "@/lib/thoughts";

/** "pass it on" links under a post: share to X or LinkedIn, or read it as plain text. */
export function Share({ post }: { post: Thought }) {
  const url = `${SITE_URL}/thoughts/${post.slug}`;
  const q = encodeURIComponent;
  const links = [
    { label: "on X", href: `https://x.com/intent/post?text=${q(titleOf(post))}&url=${q(url)}&via=${q(ME.xHandle.replace(/^@/, ""))}` },
    { label: "on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${q(url)}` },
  ];
  return (
    <p className="share hand">
      <span className="muted">pass it on: </span>
      {links.map((l, i) => (
        <span key={l.label}>
          {i > 0 && <span className="muted"> · </span>}
          <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
        </span>
      ))}
      <span className="muted"> · </span>
      <a href={markdownUrl(post)} type="text/markdown">as plain text</a>
    </p>
  );
}
