import { thoughtMarkdown } from "@/lib/llms";
import { agentFrontMatter } from "@/lib/agents";
import { getThought, getThoughts } from "@/lib/thoughts";

// Each thought as plain Markdown (/thoughts/<slug>/post.md), easy for AI assistants to read and quote.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getThoughts().map((t) => ({ slug: t.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const found = getThought((await params).slug);
  if (!found) return new Response("Not found", { status: 404 });
  return new Response(agentFrontMatter() + thoughtMarkdown(found.post), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
