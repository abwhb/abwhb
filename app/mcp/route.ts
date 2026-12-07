import { handleMessage } from "@/lib/mcp";

// /mcp: the notebook's MCP server (Streamable HTTP, stateless). Logic and tools: lib/mcp.ts.
export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: CORS });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400);
  }
  const messages = Array.isArray(body) ? body : [body];
  const replies = messages.map(handleMessage).filter((r) => r !== null);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS }); // only notifications
  return json(Array.isArray(body) ? replies : replies[0]);
}

// No server-to-client stream: this server only answers requests.
export function GET() {
  return new Response("This is an MCP server: POST JSON-RPC messages here. Card: /mcp/server-card", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
