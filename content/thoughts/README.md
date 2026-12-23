# Thoughts: the daily log

Short notes, posted most days, on what I'm building, learning and noticing. Each file in this folder is one post on the site's `/thoughts` page.

## Post one

1. **Create a file** here named `YYYY-MM-DD-short-slug.md`, using today's date and a few lowercase words with dashes, like `2026-12-05-agents-that-run-ads.md`. On GitHub: **Add file → Create new file**. Copying [`_template.md`](_template.md) is the easiest start.
2. **Write.** Front matter at the top is optional:

   ```markdown
   ---
   title: Agents that run ads
   tags: [ai, marketing]
   ---
   Your post here.
   ```

   - `title`: leave it out for a quick untitled note; it shows by date.
   - An optional `searchTitle` gives a long or cryptic headline a clearer browser title while keeping the original on the page and share card.
   - `tags`: a few lowercase words.
   - `description: …`: optional, about 150 characters for Google results and link previews. Worth writing for longer posts; without it, the first lines are used.
   - `highlight: the distraction`: optional, which words of the title get the yellow highlighter on the share image. Without it, the last word or two.
   - `time: 18:30`: optional, Istanbul time. Only needed when you post more than once a day, so the newest shows first.
   - `draft: true` keeps it off the site.
3. **Commit to `main`.** Vercel publishes it in about a minute. It also goes into the RSS feed (`/thoughts/feed.xml`), the sitemap, the home page's "daily log" section and `/llms.txt`.

## Writing

Markdown works, with a notebook look:

| You write | It shows as |
|---|---|
| `**bold**`, `*italic*` | bold, italic handwriting |
| `==text==` | the yellow highlighter |
| `[text](https://…)` | a blue link (other sites open in a new tab) |
| `> a line` | a tilted sticky note |
| `` `code` `` and ```` ``` ```` blocks | code on an index card |
| `- item` | a list with red dashes |
| `---` | a blue squiggle divider |
| `![what it shows](/media/thoughts/photo.jpg "caption")` | a taped-in polaroid with a handwritten caption |

Put images in `public/media/thoughts/`, named with the post's date so they're easy to find.

Posts of 140 words or fewer show in full on the log; longer ones show an excerpt and a "keep reading" link.

**For search:** a post under about 150 words is "thin" to Google and SEO tools. Fine for a quick note, but for anything you want found, write a few short sections (`## a heading` each), link your sources, and add a `description`. The [MCP post](2026-12-07-build-the-connection-not-the-chatbot.md) is a good example.

Keep it in my voice: short, direct, concrete, no buzzwords, no em dashes. See [BRAND_IDENTITY.md](../../BRAND_IDENTITY.md#4-voice).

## Sharing it

Every post gets, automatically:

- **Its own share image** (1200×630) at `/thoughts/<file name>/cover.png`: the title in marker with the highlighter, the first lines, the date stamp and the polaroid. X, LinkedIn, WhatsApp and Slack show it when the link is pasted.
- **A tall image to post** (1080×1350) at `/thoughts/<file name>/card.png`: the same page with more of the text. Upload it with the post on LinkedIn, X or Instagram; the portrait shape takes up the most room in the feed.
- **"pass it on" links** under the post, to share it on X or LinkedIn.
- **A "keep reading" list** under the post: up to three other posts, the ones sharing the most tags first.
- **A plain-text copy** at `/thoughts/<file name>/post.md`, listed in `/llms.txt`, so AI assistants (ChatGPT, Claude, Perplexity) can read and quote it.

When cross-posting, link back to the post on abwhb.com so it stays the original.

## Rules

- **Don't rename a published post.** The file name is its web address (`/thoughts/2026-12-04-init`). If you must, add a redirect from the old address to the new one in `next.config.ts` so shared links keep working.
- Files starting with `_` (like the template) and this README are never published.
- A file without a date at the start of its name stops the build, so mistakes are caught before they go live.
