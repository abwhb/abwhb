import { homeMarkdown } from "@/lib/llms";

// /index.md: the home page as Markdown. vercel.json serves it for "/" to agents that send Accept: text/markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response(homeMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
