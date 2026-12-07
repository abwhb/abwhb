import { aiCatalog } from "@/lib/agents";

// The site's catalog of resources for AI agents (AI Catalog / ARD).
export const dynamic = "force-static";

export function GET() {
  return Response.json(aiCatalog());
}
