import { agentFrontMatter } from "@/lib/agents";
import { valleyMarkdown } from "@/lib/llms";

// The tour's page as Markdown, for agents that ask for it (Accept: text/markdown, see next.config.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(agentFrontMatter() + valleyMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
