import type { NextConfig } from "next";

// Pages are prerendered at build time. Only /mcp and /.well-known/search run on request (Vercel Functions).
// Redirects, headers and the "Accept: text/markdown" rewrites for AI agents live here.

/** Requests from agents that ask for Markdown instead of HTML. */
const WANTS_MARKDOWN = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }];

/** On the home page, point agents to everything made for them (RFC 8288). */
const AGENT_LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</case-studies/feed.xml>; rel="alternate"; type="application/rss+xml"',
  '</thoughts/feed.xml>; rel="alternate"; type="application/rss+xml"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"',
  '</.well-known/ard.json>; rel="ard"; type="application/json"',
  '</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"',
  '</mcp/server-card>; rel="mcp-server-card"; type="application/mcp-server-card+json"',
  '</.well-known/search?q={query}>; rel="search"; type="text/markdown"',
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
].join(", ");

const CORS = { key: "Access-Control-Allow-Origin", value: "*" };
const NOINDEX = { key: "X-Robots-Tag", value: "noindex" };
const VARY = { key: "Vary", value: "Accept" };

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      // renamed thoughts: old address → new one, so shared links keep working
      { source: "/thoughts/2026-12-05-find-your-taiwan/:path*", destination: "/thoughts/2026-12-05-civilizational-jenga/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: WANTS_MARKDOWN, destination: "/index.md" },
        { source: "/case-studies", has: WANTS_MARKDOWN, destination: "/case-studies.md" },
        { source: "/case-studies/:slug([a-z0-9-]+)", has: WANTS_MARKDOWN, destination: "/case-studies/:slug/note.md" },
        { source: "/work", has: WANTS_MARKDOWN, destination: "/work.md" },
        { source: "/work/:slug([a-z0-9-]+)", has: WANTS_MARKDOWN, destination: "/work/:slug/note.md" },
        { source: "/thoughts", has: WANTS_MARKDOWN, destination: "/thoughts.md" },
        { source: "/thoughts/:slug", has: WANTS_MARKDOWN, destination: "/thoughts/:slug/post.md" },
        { source: "/play/silicon-valley", has: WANTS_MARKDOWN, destination: "/play/silicon-valley.md" },
        { source: "/play/chip-drop", has: WANTS_MARKDOWN, destination: "/play/chip-drop.md" },
        { source: "/play/whack-your-ai-agent", has: WANTS_MARKDOWN, destination: "/play/whack-your-ai-agent.md" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: "/", headers: [{ key: "Link", value: AGENT_LINKS }, VARY] },
      { source: "/case-studies", headers: [VARY] },
      { source: "/case-studies/:slug([a-z0-9-]+)", headers: [VARY] },
      { source: "/case-studies/:slug/note.md", headers: [NOINDEX] },
      { source: "/work", headers: [VARY] },
      { source: "/work/:slug([a-z0-9-]+)", headers: [VARY] },
      { source: "/work/:slug/note.md", headers: [NOINDEX] },
      { source: "/thoughts", headers: [VARY] },
      { source: "/thoughts/:slug", headers: [VARY] },
      { source: "/thoughts/:slug/post.md", headers: [NOINDEX] },
      { source: "/play/silicon-valley", headers: [VARY] },
      { source: "/play/chip-drop", headers: [VARY] },
      { source: "/play/whack-your-ai-agent", headers: [VARY] },
      { source: "/play/silicon-valley.md", headers: [NOINDEX] },
      { source: "/play/chip-drop.md", headers: [NOINDEX] },
      { source: "/play/whack-your-ai-agent.md", headers: [NOINDEX] },
      { source: "/:file(index|thoughts|work|case-studies).md", headers: [NOINDEX] },
      { source: "/.well-known/:path*", headers: [CORS] },
      { source: "/:file(llms|llms-full).txt", headers: [CORS] },
    ];
  },
};

export default nextConfig;
