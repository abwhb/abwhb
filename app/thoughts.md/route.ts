import { thoughtsMarkdown } from "@/lib/llms";
import { agentFrontMatter } from "@/lib/agents";

// /thoughts.md: the daily log as Markdown. vercel.json serves it for "/thoughts" to agents that send Accept: text/markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response(agentFrontMatter() + thoughtsMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
