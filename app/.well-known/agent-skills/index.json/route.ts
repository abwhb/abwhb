import { skillsIndex } from "@/lib/agents";

// /.well-known/agent-skills/index.json: the Agent Skills discovery index.
export const dynamic = "force-static";

export function GET() {
  return Response.json(skillsIndex());
}
