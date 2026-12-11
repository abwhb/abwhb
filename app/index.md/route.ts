import { homeMarkdown } from "@/lib/llms";
import { agentFrontMatter } from "@/lib/agents";

// /index.md: the home page as Markdown. next.config.ts serves it for "/" to agents that send Accept: text/markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response(agentFrontMatter() + homeMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
