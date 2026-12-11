# CLAUDE.md

How to work in this repo. Read it before changing anything.

| Read | For |
|---|---|
| [BRAND_IDENTITY.md](BRAND_IDENTITY.md) | How everything looks and sounds: voice, colour, type, the notebook look. **The source of truth for any visual or copy decision.** |
| [content/thoughts/README.md](content/thoughts/README.md) | Writing and publishing daily posts |
| [docs/SITE.md](docs/SITE.md) | Plain-language guide to editing the site |

## What this repo is

1. **Abdul's GitHub profile.** `README.md` is shown on github.com/abwhb, so it's written for people, not developers.
2. **Abdul's notebook**, his personal site: Next.js 16 (App Router), every page prerendered at build time, deployed on Vercel from `main`. Only the MCP server and agent search run on request.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # type-checks and prerenders every page; must pass before every commit
```

There are no tests or linter, so a passing build is the minimum bar. For visual changes, also look at the page (below).

## Project structure

```
app/                    Routes only: thin files that compose components
  layout.tsx              fonts, metadata, Google Tag Manager
  page.tsx                home: <Book> + one component per section
  thoughts/               the daily log: list, feed.xml (RSS), and per post [slug]/: page,
                          cover.png (link preview), card.png (tall image to post) and post.md (Markdown copy)
  play/                   games: whack-your-ai-agent/ (page + cover.png) and whack-your-ai-agent.md (Markdown copy)
  llms.txt llms-full.txt  plain-text site for AI assistants (built from lib/llms.ts)
  index.md thoughts.md    Markdown home and log, served for Accept: text/markdown (rewrites in next.config.ts)
  mcp/                    the notebook's MCP server (lib/mcp.ts) and its server-card
  .well-known/            for AI agents: search (lib/search.ts), agent-skills/ (index + SKILL.md), ai-catalog.json, ard.json,
                          api-catalog, mcp/server-card.json (lib/agents.ts)
  robots.txt/             robots.txt with AI bot rules and Content Signals
  sitemap.ts manifest.ts  generated on build
  opengraph-image.jpg icon.png …     share image and icons (made from og/)
  globals.css             imports styles/ in order, nothing else

content/                Everything Abdul edits: words, data, posts
  profile.ts              name, links, tagline (ME)
  home.ts                 help list, steps, work cards, timeline, wins
  games.ts                the game's words: title, description, how to play, tools, credits (WHACK)
  sections.ts             section order, note labels, tab colours; note() helper
  thoughts/*.md           daily posts (+ README.md, _template.md)

components/
  notebook/               Book (desk, paper, rings, tabs), NoteHead, Rings, Tabs
  pen/                    Marks (Hl, Mark, Write) and Draw (Sketch, Stroke, Word): animated ink
  doodles/                diagrams, icons, scribbles (tick, arrow, squiggle, star)
  toys/                   Cover, DoodlePad, WhackAgent (mounts the game), MuteButton (the game's mute switch)
  sections/               one file per home section: Hero, Who, Help, How, WhyAi, Work, LatestThoughts, SayHi
  thoughts/               Entry, DateStamp, Tags, Share
  og/                     ThoughtCover: a thought as an image, wide or tall; GameCover (next/og, inline styles only)
  seo/                    JsonLd, AgentTools (WebMCP tools for agents in the browser)

lib/
  site.ts                 site URL, SEO copy, share image, GTM_ID
  sketch.ts               seeded hand-drawn path generator
  structured-data.ts      schema.org builders (person, blog post)
  llms.ts                 llms.txt, llms-full.txt and the Markdown versions of pages and thoughts
  agents.ts               Agent Skill, skills index, AI catalog, MCP server card, agent search metadata
  mcp.ts                  MCP server: JSON-RPC handling and the tools (say_hi, list/read/search thoughts)
  search.ts               keyword search over the thoughts and the game page
  whack/game.ts           Whack Your AI Agent: framework-free canvas game, mountWhack(root, options) (// @ts-nocheck)
  og.ts                   share-image size, brand fonts, portrait
  thoughts/               load.ts (read posts), markdown.ts (render), format.ts (dates); import from "@/lib/thoughts"

styles/                 One CSS file per area, imported in order by app/globals.css
  tokens base type notebook marks paper toys cover
  sections/               hero who help how work say-hi
  thoughts prose

og/                     Sources and scripts for the share image, icons and LinkedIn banner; fonts/ (TTF for next/og);
                        exports/ (rendered assets used off the site, like linkedin-banner.png)
public/                 Photos (me.jpg, work/, media/thoughts/), logos, and games/whack/ (game music, sounds, card art)
```

### Where does new code go?

- **New words or data:** `content/`. Components read from it; don't hard-code copy that Abdul will want to change.
- **A new home section:** add it to `SECTIONS` in `content/sections.ts`, build it in `components/sections/`, export it from the folder's `index.ts`, place it in `app/page.tsx`, and style it in `styles/sections/`. Its note number and tab follow from its position.
- **A new page:** a route in `app/` wrapped in `<Book active="…">`, built from components; logic goes in `lib/`. The exception is a game under `/play`: it gets the whole screen on the desk (`.arcade` in `styles/play.css`), with how to play in a paper note below it.
- **Something reused:** a component in the matching folder, exported from its `index.ts`.
- **Styles:** the matching file in `styles/`. A new file needs an `@import` in `app/globals.css`; order matters (shared pieces before sections before pages).

### Code conventions

- TypeScript, strict. Components are PascalCase files, one main component per file. Folders have an `index.ts` that re-exports.
- Import with the `@/` alias (`@/components/notebook`), never long relative paths across folders.
- Server components by default. Add `"use client"` only for real interaction or animation (`pen/`, `doodles/`, `toys/`, `notebook/Tabs`).
- Plain CSS with plain class names. No Tailwind, CSS-in-JS, UI kits or icon libraries.
- Keep dependencies few. Ask before adding one.
- Short doc comments on exported components and functions: what it is, not how it works.

## Branches and commits

- `main` is live: Vercel deploys it and GitHub shows its README on the profile.
- Branches are `type/short-topic` in lowercase kebab-case:
  - `feat/daily-log-search` (new things on the site)
  - `fix/tab-overflow` (bugs)
  - `content/hero-copy` (words, photos, work cards)
  - `docs/brand-colours` (README, docs, BRAND_IDENTITY.md, CLAUDE.md)
  - `refactor/split-styles` (restructuring with no visible change)
  - `chore/upgrade-next` (dependencies, config, tooling)
- Never use tool- or person-generated names like `claude/…`, `codex/…` or `patch-1`.
- Daily thoughts posts can go straight to `main`. Everything else goes on a branch and is merged once `npm run build` passes.
- Commit messages follow Conventional Commits: `feat: add RSS feed for thoughts`, `fix: keep email caption on one line`, `content: …`, `docs: …`, `refactor: …`, `chore: …`. Imperative, lowercase after the colon, 72 characters or fewer on the first line.
- Never commit `out/`, `.next/`, `node_modules/` or `.env*`.

## The brand in code

BRAND_IDENTITY.md says *what*; this is *how*:

| Brand element | In code |
|---|---|
| Colours | CSS variables in `styles/tokens.css` (`--ink`, `--red`, `--blue`, `--green`, `--yel`, `--yel-soft`, `--paper`, `--desk`, `--muted`). Never new hex values for ink |
| Ruled-line rhythm | `--lh` (34px). Vertical spacing is `var(--lh)` or a multiple |
| Marker title | `.title` (`.title.huge` for the hero), UPPERCASE text |
| Handwriting | `.hand`; `.marker-sm` for small marker headings |
| Highlighter | `<Hl>`; in Markdown `==text==` |
| Pen marks | `<Mark kind="underline \| circle \| scribble \| box \| strike" color="var(--red)">` |
| Tick | `<Tick>` from `@/components/doodles` |
| Note chip | `<NoteHead {...note("help")} />` |
| Sticky / polaroid / tape | `.sticky yellow\|pink\|blue`, `.polaroid` + `<span className="tape" />` |
| Tilt | inline `style={{ rotate: "-3deg" }}` on objects, never on text |
| Doodles | build from `lib/sketch.ts` shapes inside `<Sketch>` / `<Stroke>` |
| Draw-in motion | `Sketch`, `Mark`, `Hl`, `Write`; each reads `useReducedMotion()` and shows the final state at once. Keep that in anything new |

## Technical rules

- **Prerendered by default.** Pages and files are built once at deploy time: route handlers use `export const dynamic = "force-static"` (like `feed.xml`). Only `/mcp` and `/.well-known/search` are `force-dynamic` (Vercel Functions). No middleware or cookies; keep anything new static unless it truly needs a request.
- Images are plain `<img>` with `width`, `height` and real alt text; `loading="lazy"` below the fold. Decorative doodles are `aria-hidden`.
- Home page images use relative paths (`me.jpg`); other pages use absolute paths (`/media/…`).
- Every page: one `<h1>`, then `h2`/`h3` in order.

### SEO checklist for a new page

- Export `metadata` (or `generateMetadata`) with `title` (the layout adds "· Abdul's notebook"), `description` (about 155 characters), `alternates.canonical`, and `openGraph`/`twitter` with `images: [SHARE_IMAGE]` from `lib/site.ts` (thoughts use their own `coverOf(post)`).
- Add it to `app/sitemap.ts`.
- Add schema.org data via `lib/structured-data.ts` and `<JsonLd>` if it's a new kind of page.
- If it has words worth quoting, add it to `lib/llms.ts` so AI assistants can read it as plain text, and give it a Markdown version for `Accept: text/markdown` (a route plus a rewrite in `next.config.ts`, like `/thoughts`).
- Redirects (e.g. a renamed thought), response headers and the `Accept: text/markdown` rewrites live in `next.config.ts`. Copy the find-your-taiwan redirect for a new one.
- Never hard-code a domain: use `SITE_URL` (from `NEXT_PUBLIC_SITE_URL`, falling back to Vercel's production domain).

### Analytics

Google Tag Manager (`GTM_ID` in `lib/site.ts`) is loaded in `app/layout.tsx`. Don't remove or change it without asking.

## Before you finish

1. `npm run build` passes.
2. For anything visual: look at it at desktop width and on a phone (about 390px), with and without reduced motion. For refactors, compare screenshots before and after; they should match.
3. Copy and visuals pass the checklist at the end of BRAND_IDENTITY.md.
4. If you changed `og/` sources or `public/me.jpg`, re-render with `node og/render.mjs && python3 og/icons.py`.
5. Commit on a properly named branch with a Conventional Commit message.
