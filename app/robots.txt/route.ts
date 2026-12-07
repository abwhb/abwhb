import { SITE_URL } from "@/lib/site";

// /robots.txt, written by hand so it can carry Content Signals (contentsignals.org),
// which Next's robots.ts can't express.
export const dynamic = "force-static";

/** AI assistants and their search crawlers, named so it's clear they're welcome. */
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Meta-ExternalAgent", "CCBot",
];

/** How the content may be used: in search, as input to AI answers, and for training. */
const SIGNALS = "search=yes, ai-input=yes, ai-train=yes";

export function GET() {
  const body = `# Content Signals (contentsignals.org): search = search engines and links; ai-input = AI answers
# that use these pages (with a link back, please); ai-train = training AI models.
User-Agent: *
Content-Signal: ${SIGNALS}
Allow: /

${AI_BOTS.map((b) => `User-Agent: ${b}`).join("\n")}
Content-Signal: ${SIGNALS}
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
