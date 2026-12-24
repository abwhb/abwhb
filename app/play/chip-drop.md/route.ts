import { agentFrontMatter } from "@/lib/agents";
import { chipMarkdown } from "@/lib/llms";

// The game's page as Markdown, for agents that ask for it (Accept: text/markdown, see next.config.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(agentFrontMatter() + chipMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
