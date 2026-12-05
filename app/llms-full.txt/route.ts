import { llmsFull } from "@/lib/llms";

// /llms-full.txt: the profile and every thought in one file, for AI assistants.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFull(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
