"use client";

import { useEffect } from "react";

type Post = { slug: string; title: string; date: string; description: string };
type Contact = Record<string, string>;
type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  execute: (input: Record<string, unknown>) => Promise<{ content: { type: "text"; text: string }[] }>;
};
type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => unknown };

const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });

/**
 * WebMCP: offers the notebook's key actions as tools to an AI agent working in the browser
 * (list, search and read thoughts, get contact details). Does nothing in browsers without WebMCP.
 */
export function AgentTools({ posts, contact }: { posts: Post[]; contact: Contact }) {
  useEffect(() => {
    const mc = ((navigator as unknown as { modelContext?: ModelContext }).modelContext
      ?? (document as unknown as { modelContext?: ModelContext }).modelContext);
    if (!mc?.registerTool) return;
    const ctrl = new AbortController();
    const tools: Tool[] = [
      {
        name: "list_thoughts",
        description: "List Abdul's daily thoughts (blog posts), newest first, with title, date, summary and link.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => text(posts.map((p) => `- ${p.title} (${p.date}): ${p.description} ${location.origin}/thoughts/${p.slug}`).join("\n")),
      },
      {
        name: "read_thought",
        description: "Read one of Abdul's thoughts in full, as Markdown. Use a slug from list_thoughts.",
        inputSchema: { type: "object", properties: { slug: { type: "string", description: "The post's slug, like 2026-12-07-build-the-connection-not-the-chatbot" } }, required: ["slug"] },
        execute: async ({ slug }) => {
          if (!posts.some((p) => p.slug === slug)) return text(`No thought called "${String(slug)}". Use list_thoughts for the slugs.`);
          const res = await fetch(`/thoughts/${slug}/post.md`);
          return text(await res.text());
        },
      },
      {
        name: "search_thoughts",
        description: "Search Abdul's thoughts by keywords or a question. Returns the best matches in Markdown.",
        inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
        execute: async ({ query }) => text(await (await fetch(`/.well-known/search?q=${encodeURIComponent(String(query ?? ""))}`)).text()),
      },
      {
        name: "get_contact",
        description: "How to contact or hire Abdul: email, LinkedIn, X and his company.",
        inputSchema: { type: "object", properties: {} },
        execute: async () => text(Object.entries(contact).map(([k, v]) => `${k}: ${v}`).join("\n")),
      },
    ];
    for (const tool of tools) {
      try { Promise.resolve(mc.registerTool(tool, { signal: ctrl.signal })).catch(() => {}); } catch { /* already registered */ }
    }
    return () => ctrl.abort();
  }, [posts, contact]);
  return null;
}
