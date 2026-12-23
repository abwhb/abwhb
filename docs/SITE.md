# Abdul's notebook: editing the site

[← back to the profile](../README.md) · brand: [BRAND_IDENTITY.md](../BRAND_IDENTITY.md) · code structure and rules: [CLAUDE.md](../CLAUDE.md)

A personal site styled as a lined journal: a cover that swings open, spiral binding, index tabs, marker titles with a yellow highlighter, handwriting, and doodles that draw themselves as you scroll. Built with Next.js 16 and Motion, prerendered and hosted on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # checks everything and builds the site
```

## Change the words

Everything you'd normally edit is in [`content/`](../content):

| File | What's in it |
|---|---|
| `content/profile.ts` | Name, handle, email, links, tagline, intro line, the sticky-note facts |
| `content/home.ts` | "What I help with", the four steps, timeline, wins |
| `content/work.ts` | Project notes, related projects and image descriptions |
| `content/projects.ts` | Project order, categories, descriptions, search terms and public links |
| `content/sections.ts` | The sections in order, their note labels and tab colours |
| `content/games.ts` | The game page's words: description, how to play, tools, credits |
| `content/thoughts/` | Daily posts (see its [README](../content/thoughts/README.md)) |

Section titles and paragraphs are in `components/sections/`, one file per section (`Hero.tsx`, `Who.tsx`, …).

## The game

Whack Your AI Agent lives at `/play/whack-your-ai-agent`, linked from Games in the Work section. It has its own full-screen view, and the game picks a layout from the screen: on a computer, the whole scene with its toolbar; on a phone held upright, a closer scene with big tool buttons and a WHACK button under it; on a phone held sideways, the stats beside the scene. The mute button in the top bar (or the M key) silences everything; the setting is remembered. The game itself is `lib/whack/game.ts` (plain JavaScript, no build step); its music, sounds and card art are in `public/games/whack/`. To tune it, edit `TOOLS` (pay, cooldown, unlock), `TIERS` and `burnRate()` (how fast it burns), `MILES` (milestones) and the joke lists (`IDLE`, `SPEND`, `CHEER`, `WORRY`, `PRODUCTS`) in that file. If you change a tool's name or unlock amount, change it in `content/games.ts` too, so the page, llms.txt and the Markdown copy match.

## Post a thought

Add a Markdown file to `content/thoughts/` and commit to `main`. The full guide is in [content/thoughts/README.md](../content/thoughts/README.md).

## Swap in real stuff

- **Your photo:** replace `public/me.jpg` (4:5). Re-render the share image afterwards (below).
- Edit `PROJECTS` in `content/projects.ts` to change the Work index. The first eight projects form the opening spread. Add a screenshot at `public/work/{id}.webp` (ideally 8∶5). For a second view, supply `{id}-detail.webp` and set `detail` to a short caption. Only use public links and screenshots. The game, reels and pen drawing reuse the original artwork.

## Add a section to the home page

1. Add it to `SECTIONS` in `content/sections.ts` where it should appear. Its note number and tab come from its position.
2. Create `components/sections/YourSection.tsx`, starting with `<section id="…" className="note">` and `<NoteHead {...note("…")} />`.
3. Export it from `components/sections/index.ts` and place it in `app/page.tsx`.
4. Add its styles in `styles/sections/your-section.css` and import that in `app/globals.css`.

## Share image and icons

The link preview (1200×630), the icons and the LinkedIn banner (`og/exports/linkedin-banner.png`) are drawn from HTML in `og/`. After editing `og/cover.html`, `og/icon.html` or `og/linkedin-banner.html`, or replacing your photo, run:

```bash
node og/render.mjs && python3 og/icons.py
```

## SEO

- Edit the home page title, description and share text in `lib/site.ts`.
- Every entry in `content/projects.ts` appears on `/work` and in its Markdown copy. Keep the project ID stable so saved links still work. To add a project page at `/work/<id>`, add a note under that ID in `content/work.ts`. Include one concrete design decision, descriptive image text and a related note ID. The gallery, index, sitemap and search endpoint pick it up on the next build.
- `robots.txt`, `sitemap.xml`, the RSS feed and the manifest are generated on build.
- Each thought gets its own share image (`/thoughts/<slug>/cover.png`), a tall image to post (`/thoughts/<slug>/card.png`), both drawn in `components/og/ThoughtCover.tsx`, and a Markdown copy (`/thoughts/<slug>/post.md`).
- For AI assistants: `/llms.txt` (who you are and a list of every thought) and `/llms-full.txt` (everything in one file), built from `lib/llms.ts`. `robots.txt` welcomes the AI crawlers by name.
- The site lives at **https://www.abwhb.com** (the primary domain in Vercel; `abwhb.com` redirects there). Canonical links, the sitemap and share images use Vercel's primary domain automatically. `NEXT_PUBLIC_SITE_URL` overrides it; if you set it, it must be `https://www.abwhb.com`, the address that loads without a redirect.

## Analytics

Google Tag Manager is loaded in `app/layout.tsx`. The container ID (`GTM_ID`) is in `lib/site.ts`; set it to `""` to turn tracking off.

## Deploy

Import the repo at vercel.com/new and click Deploy (Next.js is detected automatically). Every push to `main` then goes live.

## Case studies and distribution

Edit `content/studies.ts`. Keep the slug, project ID and number stable. Use a public example or illustrative inputs and make the difference clear. Put a matching drawing in `public/studies/<slug>.svg`. A new entry gets HTML, a Markdown copy, both share images, a search result, a sitemap entry and a feed item automatically. Update the count and links in the introduction, README and AI catalog when the series changes.

Each page has a 1200 × 630 link preview at `/case-studies/<slug>/cover.png` and a 1080 × 1350 portrait image at `/case-studies/<slug>/card.png`. Follow the dedicated feed at `/case-studies/feed.xml`. The feed uses the canonical URL as a stable identifier. Add new entries to the front. The reader controls all social sharing.

Use `utm_campaign=case_studies` on links from other sites. Use a lowercase source such as github, linkedin, instagram, x or rss. Keep internal links clean. Compare visits by landing path, traffic source and campaign content over the same number of days since sharing. Keep the page path as the primary way to identify articles.

| Browser event | What it records |
| --- | --- |
| study_example_open | First expansion per example per page load |
| study_end_view | The marker after the conclusion first enters the viewport |
| study_share_click | Opening a social composer or successfully copying the link |
| study_card_click | Clicking the portrait download |
| study_contact_click | Clicking the email link |
| study_follow_click | Clicking the RSS link |

These use the existing site tag. Parameters are `study_slug` and a fixed `method` where applicable. Never send the visitor’s email, message or other form values. Views and clicks measure intent. Check the inbox, publishing account or feed service separately to confirm a message, post or subscription.
