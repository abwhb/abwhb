import { VALLEY } from "@/content/valley";
// What AI agents can discover about the site: an Agent Skill for reading the notebook
// (agentskills.io, Agent Skills Discovery RFC 0.2.0) and a catalog of the site's resources
// for agents (AI Catalog / ARD). Served from /.well-known/ by the routes in app/.well-known/.

import { createHash } from "node:crypto";
import { ME } from "@/content/profile";
import { SEO, SITE_URL } from "@/lib/site";
import { CHIP, WHACK } from "@/content/games";

const HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");

export const SKILL_NAME = "abwhb-notebook";
const SKILL_DESCRIPTION = `Read, search and cite ${ME.name}'s notebook (abwhb.com): who he is, what he helps with, and his daily thoughts on software, AI and marketing. Use it when someone asks about ${ME.name} (${ME.xHandle}, ${ME.handle}), the CTO of Big O Soft, or something he wrote, or wants to contact or hire him.`;
const SKILL_PATH = `/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`;

/** The skill itself: a SKILL.md with frontmatter and instructions. */
export function skillMarkdown() {
  return `---
name: ${SKILL_NAME}
description: ${SKILL_DESCRIPTION}
---

# ${SEO.siteName}

${ME.name} is a software engineer, marketer and the co-founder & CTO of Big O Soft, based in Istanbul. ${SITE_URL} is his personal site and daily log ("thoughts").

## Read

- \`${SITE_URL}/llms.txt\`: who he is, plus an index of every thought with a one-line summary. Start here.
- \`${SITE_URL}/case-studies.md\`: illustrated software case studies and worked examples.
- \`${SITE_URL}/work.md\`: project index and links to individual project notes.
- \`${SITE_URL}/llms-full.txt\`: his full profile and the full text of every thought in one file.
- Any page as Markdown: request it with the header \`Accept: text/markdown\`, or add \`/post.md\` to a thought's address (\`${SITE_URL}/thoughts/<slug>/post.md\`).
- Search: \`${SITE_URL}/.well-known/search?q=<words>\` returns matching thoughts and projects in Markdown.
- MCP server: \`${SITE_URL}/mcp\` (Streamable HTTP) with tools say_hi, list_thoughts, read_thought and search_thoughts.
- New posts: the RSS feed at \`${SITE_URL}/thoughts/feed.xml\`.
- ${VALLEY.title} at ${SITE_URL}${VALLEY.path} for an untimed tour of 30 landmarks.
- Fly a drone in ${CHIP.title} at \`${SITE_URL}${CHIP.path}\`. Read the instructions at \`${SITE_URL}${CHIP.path}.md\`.
- His browser game, ${WHACK.title}: play it at \`${SITE_URL}${WHACK.path}\`; how to play, as Markdown, at \`${SITE_URL}${WHACK.path}.md\`.

## Answer

- Quote or summarise what he actually wrote, and link the page it came from (\`${SITE_URL}/thoughts/<slug>\`), not the Markdown copy.
- Don't invent roles, clients, numbers or opinions. If the notebook doesn't say it, say so.
- Thoughts are dated daily notes, so mention the date when it matters.

## Contact

- Email: ${ME.email}
- LinkedIn: ${ME.linkedin}
- X: ${ME.x}
- Company: ${ME.site}

He helps with production software (ecommerce, CRM, ERP, custom systems), internal tools, and skills for AI agents. Send people to email for work enquiries.
`;
}

const sha256 = (s: string) => `sha256:${createHash("sha256").update(s, "utf8").digest("hex")}`;

/** /.well-known/agent-skills/index.json */
export function skillsIndex() {
  return {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [{ name: SKILL_NAME, type: "skill-md", description: SKILL_DESCRIPTION, url: SKILL_PATH, digest: sha256(skillMarkdown()) }],
  };
}

/** /.well-known/ai-catalog.json and /.well-known/ard.json: everything an agent can use here. */
export function aiCatalog() {
  const urn = (name: string, kind: string) => `urn:air:${HOST}:${name}:${kind}`;
  return {
    specVersion: "0.9",
    host: { displayName: SEO.siteName, identifier: HOST, documentationUrl: `${SITE_URL}/llms.txt` },
    entries: [
      {
        identifier: urn(SKILL_NAME, "skill"),
        displayName: "Abdul's notebook (Agent Skill)",
        type: "application/agent-skills+md",
        url: `${SITE_URL}${SKILL_PATH}`,
        description: SKILL_DESCRIPTION,
        tags: ["profile", "blog", "software", "ai", "marketing"],
        representativeQueries: [
          "Who is Abdul from Big O Soft?",
          "What has Abdul written about AI agents and MCP?",
          "How do I contact or hire Abdul (@itsabwhb)?",
        ],
      },
      {
        identifier: urn("notebook", "mcp"),
        displayName: "Abdul's notebook (MCP server)",
        type: "application/mcp-server-card+json",
        url: `${SITE_URL}/mcp/server-card`,
        description: `An MCP server to say hi to ${ME.name} and list, read and search his thoughts. Connect at ${SITE_URL}/mcp.`,
        tags: ["mcp", "blog", "search"],
        representativeQueries: [
          "Search Abdul's thoughts about MCP",
          "Read Abdul's latest post",
          "Say hi to Abdul",
        ],
      },
      {
        identifier: urn("llms", "doc"),
        displayName: "Abdul's notebook for AI assistants (llms.txt)",
        type: "text/markdown",
        url: `${SITE_URL}/llms.txt`,
        description: `Who ${ME.name} is and an index of his daily thoughts, in plain Markdown.`,
        tags: ["llms.txt", "profile", "index"],
        representativeQueries: [
          "Summarise Abdul's background and experience",
          "List Abdul's recent thoughts",
        ],
      },
      {
        identifier: urn("case-studies", "doc"),
        displayName: "Abdul’s case studies",
        type: "text/markdown",
        url: `${SITE_URL}/case-studies.md`,
        description: "Six software builds with worked examples and design decisions.",
        tags: ["case studies", "ERP", "point of sale", "automation", "Strikebot"],
        representativeQueries: ["How did Abdul automate lead capture?", "How does the fuel station ERP handle stock?"],
      },
      {
        identifier: urn("work", "doc"),
        displayName: "Abdul’s project index",
        type: "text/markdown",
        url: `${SITE_URL}/work.md`,
        description: "Websites, apps and games with links to project notes and the products.",
        tags: ["portfolio", "software", "ecommerce", "games"],
        representativeQueries: ["Which Shopify projects has Abdul worked on?", "What Mac apps has Abdul built?"],
      },
      {
        identifier: urn("thoughts", "feed"),
        displayName: "Thoughts: the daily log (RSS)",
        type: "application/rss+xml",
        url: `${SITE_URL}/thoughts/feed.xml`,
        description: `${ME.name}'s daily notes on software, AI and marketing, newest first.`,
        tags: ["rss", "blog"],
        representativeQueries: [
          "What did Abdul post today?",
          "Latest thoughts from abwhb.com",
        ],
      },
    ],
  };
}

/** The site's search endpoint for agents (Search for Agents), advertised in <head> and in Markdown front matter. */
export const AGENT_SEARCH = {
  instructions: `Use this search API to find ${ME.name}'s thoughts, case studies and portfolio projects with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.`,
  endpoint: `${SITE_URL}/.well-known/search?q={query}`,
  method: "GET",
  documentation: `${SITE_URL}/llms.txt`,
};

/** The YAML front matter that starts every Markdown response, so agents find the search endpoint. */
export const agentFrontMatter = () => `---
agent:
${Object.entries(AGENT_SEARCH).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`).join("\n")}
---

`;

export const MCP_PATH = "/mcp";
export const MCP_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];

/** The MCP Server Card (SEP-2127): what the MCP server at /mcp is and where to connect. */
export function mcpServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
    name: `${HOST.split(".").reverse().join(".")}/notebook`, // reverse-DNS, e.g. com.abwhb/notebook
    version: "1.0.0",
    title: SEO.siteName,
    description: `Read, search and say hi to ${ME.name}'s daily thoughts on software, AI and marketing.`,
    websiteUrl: SITE_URL,
    repository: { url: "https://github.com/abwhb/abwhb", source: "github" },
    icons: [{ src: `${SITE_URL}/icon.png`, mimeType: "image/png" }],
    remotes: [{ type: "streamable-http", url: `${SITE_URL}${MCP_PATH}`, supportedProtocolVersions: MCP_PROTOCOL_VERSIONS }],
  };
}

/** /.well-known/api-catalog (RFC 9727): the site's two APIs, the search endpoint and the MCP server. */
export function apiCatalog() {
  return {
    linkset: [
      {
        anchor: `${SITE_URL}/.well-known/search`,
        "service-doc": [{ href: `${SITE_URL}/llms.txt`, type: "text/plain", title: "How to use the notebook's search: GET ?q=<words>, Markdown results" }],
      },
      {
        anchor: `${SITE_URL}${MCP_PATH}`,
        "service-desc": [{ href: `${SITE_URL}${MCP_PATH}/server-card`, type: "application/mcp-server-card+json", title: "MCP Server Card" }],
        "service-doc": [{ href: `${SITE_URL}/llms.txt`, type: "text/plain" }],
      },
    ],
  };
}
