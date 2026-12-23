import { agentFrontMatter } from "@/lib/agents";
import { workMarkdown } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(agentFrontMatter() + workMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
