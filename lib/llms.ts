// Plain-text versions of the site for AI assistants and crawlers: /llms.txt, /llms-full.txt
// and a Markdown copy of each thought. Format: https://llmstxt.org

import { ME } from "@/content/profile";
import { HELP, STEPS, TIMELINE, WINS } from "@/content/home";
import { PROJECTS } from "@/content/projects";
import { WHACK } from "@/content/games";
import { SEO, SITE_URL } from "@/lib/site";
import { getThoughts, longDate, titleOf, type Thought } from "@/lib/thoughts";

const absolute = (md: string) => md.replace(/\]\(\//g, `](${SITE_URL}/`).replace(/==(?=\S)(.+?)==/g, "**$1**");
const postUrl = (t: Thought) => `${SITE_URL}/thoughts/${t.slug}`;
/** Where the Markdown copy of a thought lives. */
export const markdownUrl = (t: Thought) => `/thoughts/${t.slug}/post.md`;

const SUMMARY = `${ME.name} (${ME.xHandle} on X, ${ME.handle} on Instagram, abwhb elsewhere) is a software engineer, marketer and the co-founder & CTO of Big O Soft, based in Istanbul. He turns messy problems into production software, internal tools and skills for AI agents. This is his personal site, "${SEO.siteName}", and his daily log of thoughts.`;

const LINKS = [
  `- Website: ${SITE_URL}`,
  `- Email: ${ME.email}`,
  `- LinkedIn: ${ME.linkedin}`,
  `- X: ${ME.x} (${ME.xHandle})`,
  `- Instagram: ${ME.instagram}`,
  `- YouTube: ${ME.youtube}`,
  `- Company: Big O Soft, ${ME.site}`,
].join("\n");

/** One thought as a Markdown document, with its source and date. */
export function thoughtMarkdown(t: Thought) {
  return `# ${titleOf(t)}

By ${ME.name} (${ME.handle}) · ${longDate(t.date)}${t.tags.length ? ` · ${t.tags.map((g) => `#${g}`).join(" ")}` : ""}
Source: ${postUrl(t)}

${absolute(t.markdown)}
`;
}

const gameUrl = `${SITE_URL}${WHACK.path}`;
/** Where the Markdown copy of the game's page lives. */
export const gameMarkdownUrl = `${WHACK.path}.md`;

/** /play/whack-your-ai-agent.md: the game's page as Markdown. */
export function gameMarkdown() {
  return `# ${WHACK.title}: ${WHACK.subtitle}

A free browser game by ${ME.name} (${ME.handle}) · released ${WHACK.released}
Play it: ${gameUrl}

${WHACK.description}

${WHACK.intro}

## How to play

${WHACK.howTo.map((s, i) => `${i + 1}. ${s}`).join("\n")}

## The tools

Bigger tools pay more per whack but take longer to swing.

${WHACK.tools.map((t, i) => `${i + 1}. **${t.name}**: ${t.unlock}`).join("\n")}

## Made with

${WHACK.credits}

More about it: ${SITE_URL}/thoughts/${WHACK.post}

Runs in any modern browser on desktop or phone. No sign-up, no download.
`;
}

/** /llms.txt: who Abdul is and an index of everything worth reading. */
export function llmsIndex() {
  const posts = getThoughts();
  return `# ${SEO.siteName}

> ${SUMMARY}

${ME.positioning.join(" ")} ${ME.since.map((s) => s[0].toUpperCase() + s.slice(1)).join(". ")}.

${LINKS}

## About

- [Home](${SITE_URL}/): who ${ME.name} is, what he helps with, how he works and what he has built
- [Full profile and every thought in one file](${SITE_URL}/llms-full.txt)

## Things he made

- [${WHACK.title}: ${WHACK.subtitle}](${SITE_URL}${gameMarkdownUrl}): a free browser game. ${WHACK.intro} Play it at ${gameUrl}

## Thoughts

Short daily notes on building software, AI, marketing and whatever he is curious about. Newest first.

${posts.map((t) => `- [${titleOf(t)}](${SITE_URL}${markdownUrl(t)}): ${t.date}. ${t.description}`).join("\n")}

## Optional

- [Search the thoughts](${SITE_URL}/.well-known/search?q=mcp): replace "mcp" with your words; results in Markdown
- [MCP server](${SITE_URL}/mcp): tools say_hi, list_thoughts, read_thought, search_thoughts ([server card](${SITE_URL}/mcp/server-card))
- [RSS feed](${SITE_URL}/thoughts/feed.xml)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
}

/** Who Abdul is, what he helps with, how he works, his experience and wins: shared by the Markdown versions of the site. */
function profileMarkdown() {
  return `# ${SEO.siteName}

> ${SUMMARY}

${LINKS}

## What he helps with

${HELP.map((h) => `- **${h.title}**: ${h.text}`).join("\n")}

## How he works

${STEPS.map((s) => `${s.n}. **${s.t}**: ${s.s}`).join("\n")}

## Experience

${TIMELINE.map((t) => `- ${t.when}: ${t.role}, ${t.where}. ${t.what}`).join("\n")}

## Wins

${WINS.map((w) => `- ${w.big} ${w.small}`).join("\n")}

## Personal and team projects

${PROJECTS.map(({ title, note, href }) => {
  const link = href ? `[${title}](${new URL(href, SITE_URL).href})` : title;
  return `- ${link} · ${note}`;
}).join("\n")}`;
}

const thoughtList = (posts: Thought[]) =>
  posts.map((t) => `- [${titleOf(t)}](${postUrl(t)}) (${t.date}): ${t.description}`).join("\n");

/** /index.md: the home page as Markdown, for agents that ask for it (Accept: text/markdown). */
export function homeMarkdown() {
  return `${profileMarkdown()}

## Latest thoughts

${thoughtList(getThoughts().slice(0, 5))}

All thoughts: ${SITE_URL}/thoughts · everything in one file: ${SITE_URL}/llms-full.txt
`;
}

/** /thoughts.md: the daily log as Markdown. */
export function thoughtsMarkdown() {
  return `# Thoughts: the daily log

Short daily notes from ${ME.name} on what he's building, learning and noticing in code, marketing and AI. Newest first. Add /post.md to any post's address for its Markdown.

${thoughtList(getThoughts())}
`;
}

/** /llms-full.txt: the profile and the full text of every thought. */
export function llmsFull() {
  return `${profileMarkdown()}

## Thoughts

${getThoughts().map((t) => thoughtMarkdown(t).replace(/^# /, "### ")).join("\n---\n\n")}`;
}
