import { agentFrontMatter } from "@/lib/agents";
import { studyText } from "@/lib/studies";

export const dynamic = "force-static";
export function GET() {
  return new Response(agentFrontMatter() + studyText(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
