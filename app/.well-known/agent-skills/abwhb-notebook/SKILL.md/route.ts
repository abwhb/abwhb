import { skillMarkdown } from "@/lib/agents";

// The notebook's Agent Skill. Its folder name must match SKILL_NAME in lib/agents.ts.
export const dynamic = "force-static";

export function GET() {
  return new Response(skillMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
