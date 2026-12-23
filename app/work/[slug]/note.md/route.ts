import { findNote, projectNotes } from "@/content/work";
import { agentFrontMatter } from "@/lib/agents";
import { projectMarkdown } from "@/lib/llms";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => projectNotes.map(({ id }) => ({ slug: id }));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const entry = findNote((await params).slug);
  if (!entry) return new Response(null, { status: 404 });
  return new Response(agentFrontMatter() + projectMarkdown(entry), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
