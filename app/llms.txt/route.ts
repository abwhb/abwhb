import { llmsIndex } from "@/lib/llms";

// /llms.txt: a plain-text map of the site for AI assistants.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
