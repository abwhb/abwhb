# CLAUDE.md

Guide for working in this repo. Read it before changing anything.

## What this repo is

Two things in one place:

1. **Abdul's GitHub profile.** `README.md` is shown on github.com/abwhb, so it's written for people, not developers.
2. **Abdul's notebook**, his personal site: a Next.js 16 static site styled like a lined journal, deployed on Vercel from `main`.

Abdul (@ab_whb) is an engineer and marketer, co-founder & CTO of Big O Soft, based in Istanbul. Contact: init@abwhb.com.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/; must pass before every commit
```

There are no tests or linter. `npm run build` type-checks and prerenders every page; treat a failed build as a broken site.

## Branches and commits

- `main` is live: Vercel deploys it and GitHub shows its README on the profile.
- Name branches `type/short-topic` in lowercase kebab-case:
  - `feat/daily-log-search` (new things on the site)
  - `fix/tab-overflow` (bugs)
  - `content/hero-copy` (words, photos, work cards)
  - `docs/readme-tools` (README, CLAUDE.md, docs/)
  - `chore/upgrade-next` (deps, config, tooling)
- Never use tool- or person-generated names like `claude/…`, `codex/…` or `patch-1`.
- Daily thoughts posts can go straight to `main`. Everything else goes on a branch and is merged once `npm run build` passes.
- Commit messages follow Conventional Commits: `feat: add RSS feed for thoughts`, `fix: keep email caption on one line`, `content: new post on agent skills`, `docs: …`, `chore: …`. Imperative, lowercase after the colon, 72 characters or fewer on the first line.
- Never commit `out/`, `.next/`, `node_modules/` or `.env*`.

## Where things live

| Path | What |
|---|---|
| `content.ts` | Almost all copy: name, tagline, services, steps, work cards, timeline, wins, email |
| `app/page.tsx` | Home page sections (`note 00` to `note 07`) |
| `app/thoughts/` | The daily log: list page, one page per post (`[slug]`), `feed.xml` RSS |
| `thoughts/*.md` | Daily posts, one Markdown file each (see below) |
| `lib/thoughts.ts` | Loads and renders posts at build time |
| `lib/site.ts` | Site URL, SEO title/description, share image, `GTM_ID` |
| `lib/sketch.ts` | Seeded hand-drawn path generator (wobbly lines, loops, arrows) |
| `components/Notebook.tsx` | `Book` (desk + paper + rings + tabs), `NoteHead`, `TABS` |
| `components/Marks.tsx` | `Hl` highlighter, `Mark` pen marks, `Write` write-in text |
| `components/Draw.tsx` | `Sketch` / `Stroke` / `Word`: SVG that draws itself on scroll |
| `components/Doodles.tsx` | Doodles: bulb, process flow, skills diagram, icons, tick, star, squiggle |
| `components/Toys.tsx` | Notebook cover, spinning wireframe, doodle pad |
| `components/Thoughts.tsx` | Log entry and date stamp |
| `components/JsonLd.tsx` | Person / WebSite / ProfilePage structured data |
| `app/globals.css` | All styles (one file, grouped by section) |
| `og/` | Sources for the share image and icons (`node og/render.mjs && python3 og/icons.py`) |
| `docs/SITE.md` | Longer notes on how the site works |

## Posting a thought

1. Copy `thoughts/_template.md` to `thoughts/YYYY-MM-DD-short-slug.md`, using today's date.
2. Front matter is optional: `title`, `tags: [a, b]`, `draft: true`. Untitled posts show only the date.
3. Write Markdown. `==text==` draws the yellow highlighter. Images go in `public/media/thoughts/` and are shown as taped-in polaroids; the image title becomes the caption.
4. Posts of 140 words or fewer show in full on the log; longer ones show an excerpt.
5. The file name is the URL (`/thoughts/2026-12-04-init`), so don't rename a published post.

When writing a post for Abdul, keep his voice (below), keep it short, and never invent facts about him or his work.

## Notebook style guide

### The one rule

Everything looks like it's on paper, done by hand. If something couldn't exist in a real notebook (a gradient button, a drop-down, a stock icon, a glassy card), it doesn't belong.

### Paper and layout

- The page is ruled: blue lines every `--lh` (34px) and a red margin line. Text sits on the lines, so vertical spacing uses `--lh` or a multiple of it (`calc(var(--lh) * 2)`), never random pixel values.
- Every page is wrapped in `<Book>` (rings on the left, tabs on the right). The home page has the cover; other pages pass `active="…"` so their tab is marked.
- Content is a stack of `<section className="note">` blocks. Each opens with `<NoteHead n="03" label="how i think" />`: a black chip with a two-digit number and a lowercase handwritten label.
- New home sections get the next note number and a tab in `TABS` (`components/Notebook.tsx`) with a new pastel colour.

### Colour

Use the CSS variables, never new hex values for ink:

| Variable | Colour | Use it for |
|---|---|---|
| `--ink` | #222 | Text, doodle lines |
| `--red` | #d63c34 | Emphasis underlines, dates, arrows, "messy" scribbles, the margin |
| `--blue` | #325ac8 | Links, circling names and things, squiggle dividers |
| `--green` | #289646 | Ticks, tags, anything positive or done |
| `--yel` | #ffde3c | The highlighter |
| `--yel-soft` | #ffe98a | Softer highlight inside body text |
| `--paper` | #f4efe0 | The page |
| `--desk` | #2e2823 | Behind the notebook |
| `--muted` | #6b665c | Labels, captions, meta text |

Sticky notes are yellow `#fff3a0`, pink `#ffc9c2` or blue `#c9daff`. Tabs and tape use soft pastels.

### Type

- **Permanent Marker** (`--font-marker`) for titles, numbers and big links. Titles are UPPERCASE: `.title`, or `.title.huge` for the hero.
- **Kalam** (`--font-hand`) for everything you'd write by hand: body copy (21px), labels, captions. Bold Kalam for sticky notes and polaroid captions.
- Monospace only inside code.
- No other fonts.

### Pen marks (and what they mean)

Use marks sparingly. One or two per paragraph is plenty.

- `<Hl>` yellow highlighter: the one phrase that matters. **At most one per title**, usually the second half: `THINGS I CAN <Hl>HELP YOU</Hl> WITH`.
- `<Mark kind="underline" color="var(--red)">`: emphasis.
- `<Mark kind="circle" color="var(--blue)">`: names, numbers, things (`marketing`, `20+`).
- `<Mark kind="circle" color="var(--green)">`: the good idea.
- `<Mark kind="scribble" color="var(--red)">`: the problem word (`MESSY`).
- `<Tick>`: a green check drawn into a box, for lists of things done or offered.

### Objects on the page

- **Sticky notes** (`.sticky yellow|pink|blue`): short facts and numbers. Rotated, with a clipped corner and a soft shadow.
- **Polaroids** (`.polaroid` + `.tape`): photos and work cards. White frame, handwritten caption, a strip of coloured tape.
- **Index cards**: code blocks (red top edge).
- **Date stamps**: big red marker day, small month and weekday, tilted a little.
- **Doodles**: built from `lib/sketch.ts` and drawn with `<Sketch>` / `<Stroke>`, ink-coloured with one accent colour. Seeded, so they look the same on every render.

### Tilt

Real paper is never straight. Objects (stickies, polaroids, stamps, tape) get a small rotation between -4° and 4°, alternating direction between neighbours. Body text and titles stay straight.

### Motion

- Things are *drawn* or *written in* when they scroll into view, once (`Sketch`, `Mark`, `Hl`, `Write`). Nothing loops forever except the wireframe toy.
- Durations of 0.3–1s. Hovers use the springy `cubic-bezier(.3,1.6,.5,1)`: a small lift or a 1–2° turn.
- Always respect reduced motion: every animated component reads `useReducedMotion()` and shows the final state at once. Keep that in anything new.

### Voice

How Abdul writes:

- First person, plain and direct. Short sentences. A bit funny, never try-hard ("yes, *everything*. it's a problem.").
- Section labels, captions and margin notes are lowercase. Titles are UPPERCASE marker.
- Concrete over clever: "dashboards that save a team hours every week", not "streamlined solutions".
- No buzzwords (leverage, synergy, cutting-edge, game-changer, unlock, seamless).
- No em dashes. Use a colon, a comma or a full stop.
- Never invent facts, clients, numbers or roles. Use what's in `content.ts` or ask.

### Don't

- Don't add UI kits, icon libraries, Tailwind or CSS-in-JS. Styles go in `app/globals.css` with plain class names.
- Don't use emoji as icons on the site (one 👋 in the hero caption is the exception). Draw a doodle instead.
- Don't use stock photos. Use real photos as polaroids, or a doodle.
- Don't add gradients, glassmorphism, neon or dark mode. The notebook is always paper on a desk.

## Technical rules

- **Static export** (`output: "export"`): no server runtime. No middleware, cookies, headers or API routes, except routes marked `export const dynamic = "force-static"` (like `feed.xml`). Images are plain `<img>` with `width`/`height` and `loading="lazy"` below the fold.
- Server components by default. Add `"use client"` only for real interaction or animation (the components in `Marks`, `Draw`, `Toys` and `Tabs`).
- Home page images use relative paths (`me.jpg`); other pages use absolute paths (`/media/…`).
- Keep dependencies few. Ask before adding one.

## SEO checklist for new pages

- Export `metadata` (or `generateMetadata`) with `title` (the layout adds "· Abdul's notebook"), `description` (around 155 characters), `alternates.canonical`, and `openGraph`/`twitter` with `images: [SHARE_IMAGE]` from `lib/site.ts`.
- Add the page to `app/sitemap.ts`.
- Use one `<h1>` per page, then `h2`/`h3` in order.
- Give every meaningful image real alt text; decorative doodles are `aria-hidden`.
- The site address comes from `NEXT_PUBLIC_SITE_URL`, falling back to Vercel's production domain. Never hard-code a domain.

## Analytics

Google Tag Manager (`GTM_ID` in `lib/site.ts`) is loaded in `app/layout.tsx`. Don't remove or change it without asking.

## Before you finish

1. Run `npm run build`; it must pass.
2. If you changed something visual, look at it at desktop width and on a phone (about 390px wide), with and without reduced motion.
3. If you changed the cover or icon sources in `og/`, re-render them.
4. Commit on a properly named branch with a Conventional Commit message.
