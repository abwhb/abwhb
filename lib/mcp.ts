import { VALLEY } from "@/content/valley";
// A small MCP server (Streamable HTTP, stateless, JSON responses) for the notebook: say hi, and list,
// read and search the thoughts. Served by app/mcp/route.ts. Spec: modelcontextprotocol.io

import { ME } from "@/content/profile";
import { SEO, SITE_URL } from "@/lib/site";
import { getThought, getThoughts, titleOf } from "@/lib/thoughts";
import { thoughtMarkdown } from "@/lib/llms";
import { searchThoughts } from "@/lib/search";
import { CHIP, WHACK } from "@/content/games";
import { MCP_PROTOCOL_VERSIONS } from "@/lib/agents";

type Json = Record<string, unknown>;
type Message = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Json };
type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };

const text = (t: string, isError = false): ToolResult => ({ content: [{ type: "text", text: t }], ...(isError ? { isError } : {}) });
const postUrl = (slug: string) => `${SITE_URL}/thoughts/${slug}`;
const clampLimit = (n: unknown, fallback: number) => Math.min(Math.max(Number(n) || fallback, 1), 50);

const TOOLS = [
  {
    name: "say_hi",
    title: "Say hi to Abdul",
    description: `A hello from ${ME.name}, with who he is and how to reach him (email, LinkedIn, X). It doesn't send a message: use the email it gives you for that.`,
    inputSchema: { type: "object", properties: { name: { type: "string", description: "Your name or the person you're helping (optional)" } } },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: (args: Json) => text(`Hi${typeof args.name === "string" && args.name.trim() ? ` ${args.name.trim()}` : ""}! I'm ${ME.name}: software engineer, marketer and co-founder & CTO of Big O Soft in Istanbul. I turn messy problems into production software, internal tools and skills for AI agents.

Say hi properly:
- Email: ${ME.email}
- LinkedIn: ${ME.linkedin}
- X: ${ME.x}
- Website: ${SITE_URL}

My daily thoughts are at ${SITE_URL}/thoughts. Try list_thoughts or search_thoughts.

${VALLEY.title} at ${SITE_URL}${VALLEY.path} with Pip, my AI drone. Play ${CHIP.title} at ${SITE_URL}${CHIP.path} or ${WHACK.title} at ${SITE_URL}${WHACK.path}.`),
  },
  {
    name: "list_thoughts",
    title: "List thoughts",
    description: `${ME.name}'s daily thoughts (short posts on software, AI and marketing), newest first: title, date, summary, slug and link.`,
    inputSchema: { type: "object", properties: { limit: { type: "integer", minimum: 1, maximum: 50, description: "How many, newest first (default 20)" } } },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: (args: Json) => text(getThoughts().slice(0, clampLimit(args.limit, 20))
      .map((t) => `- ${titleOf(t)} (${t.date}) [slug: ${t.slug}]\n  ${t.description}\n  ${postUrl(t.slug)}`).join("\n")),
  },
  {
    name: "read_thought",
    title: "Read a thought",
    description: "One thought in full, as Markdown. Use a slug from list_thoughts or search_thoughts.",
    inputSchema: { type: "object", properties: { slug: { type: "string", description: "e.g. 2026-12-07-build-the-connection-not-the-chatbot" } }, required: ["slug"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: (args: Json) => {
      const found = typeof args.slug === "string" ? getThought(args.slug.trim().replace(/^.*\/thoughts\//, "")) : null;
      return found ? text(thoughtMarkdown(found.post)) : text(`No thought with slug "${String(args.slug)}". Use list_thoughts or search_thoughts to find one.`, true);
    },
  },
  {
    name: "search_thoughts",
    title: "Search thoughts",
    description: `Search ${ME.name}'s thoughts by keywords or a question. Returns the best matches with a snippet and link.`,
    inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "integer", minimum: 1, maximum: 50, description: "Default 5" } }, required: ["query"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run: (args: Json) => {
      const hits = searchThoughts(String(args.query ?? ""), clampLimit(args.limit, 5));
      if (!hits.length) return text(`Nothing matched "${String(args.query ?? "")}". Try other words, or list_thoughts.`);
      return text(hits.map((h) => `- ${titleOf(h.post)} (${h.post.date}, score ${h.score.toFixed(2)}) [slug: ${h.post.slug}]\n  ${h.snippet}\n  ${postUrl(h.post.slug)}`).join("\n"));
    },
  },
];

const SERVER_INFO = { name: "abwhb-notebook", title: SEO.siteName, version: "1.0.0", websiteUrl: SITE_URL };
const INSTRUCTIONS = `${SEO.siteName}: ${ME.name}'s personal site and daily log. Use search_thoughts or list_thoughts to find posts, read_thought to read one, and say_hi for how to reach him. He also made a free browser game, ${WHACK.title} (${SITE_URL}${WHACK.path}). Link to the post's page when you quote it, and don't invent anything he didn't write.`;

const error = (id: Message["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
const result = (id: Message["id"], value: unknown) => ({ jsonrpc: "2.0", id, result: value });

/** Answers one JSON-RPC message, or returns null for notifications (no id). */
export function handleMessage(msg: Message) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return error(msg?.id, -32600, "Invalid request");
  if (msg.id === undefined || msg.id === null) return null;
  const params = msg.params ?? {};
  switch (msg.method) {
    case "initialize": {
      const asked = String(params.protocolVersion ?? "");
      return result(msg.id, {
        protocolVersion: MCP_PROTOCOL_VERSIONS.includes(asked) ? asked : MCP_PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    }
    case "ping":
      return result(msg.id, {});
    case "tools/list":
      return result(msg.id, { tools: TOOLS.map(({ run, ...tool }) => tool) });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return error(msg.id, -32602, `Unknown tool: ${String(params.name)}`);
      return result(msg.id, tool.run((params.arguments as Json) ?? {}));
    }
    case "resources/list":
      return result(msg.id, { resources: [] });
    case "prompts/list":
      return result(msg.id, { prompts: [] });
    default:
      return error(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}
