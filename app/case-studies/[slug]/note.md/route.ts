import { agentFrontMatter } from "@/lib/agents";
import { caseParams, studyText } from "@/lib/studies";
import { findStudy } from "@/content/studies";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = caseParams;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const entry = findStudy((await params).slug);
  if (!entry) return new Response(null, { status: 404 });
  return new Response(agentFrontMatter() + studyText(entry), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
