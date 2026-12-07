import { mcpServerCard } from "@/lib/agents";

// The MCP Server Card (SEP-2127) for /mcp.
export const dynamic = "force-static";

export function GET() {
  return Response.json(mcpServerCard(), {
    headers: { "Content-Type": "application/mcp-server-card+json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}
