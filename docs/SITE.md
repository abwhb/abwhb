# Abdul's notebook: how the site works

[← back to the profile](../README.md)

Next.js 16 + Motion. A personal site styled as a lined journal: notebook cover that swings open, spiral binding, index tabs, Permanent Marker titles with a yellow highlighter, Kalam handwriting, and SVG doodles that draw themselves as you scroll.

## Run it
```
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into out/ (upload anywhere: Vercel, Netlify, Cloudflare Pages)
```

## Edit the words
Almost all copy is in `content.ts` (name, positioning line, services, process steps, work cards, timeline, wins).
Section titles and paragraphs are in `app/page.tsx`.

## Swap in real stuff
- `public/me.jpg`: profile photo (currently a frame from the 4 Dec selfie video; replace with a proper photo, 4:5).
- 3D work: add renders to `public/work/` and replace the spinning wireframe card in `app/page.tsx`.

## Where things live
- `lib/sketch.ts`: hand-drawn path generator (wobbly lines, loops, arrows, clouds), seeded so it renders the same every time.
- `components/Draw.tsx`: `<Sketch>`/`<Stroke>`/`<Word>`, an SVG that draws itself when scrolled into view.
- `components/Doodles.tsx`: the doodles (bulb, process flow, AI skills diagram, icons, ticks).
- `components/Marks.tsx`: highlighter, pen circles/underlines, and write-in text.
- `components/Toys.tsx`: notebook cover, draggable 3D wireframe, doodle pad.
- `components/Tabs.tsx`: index tabs (side on desktop, bottom bar on phones).

Respects "reduce motion" (everything shows instantly, cover skipped).

## SEO & share image
- Title, description and share text: `lib/site.ts`. Page metadata: `app/layout.tsx`. Structured data (Person/WebSite): `components/JsonLd.tsx`.
- `robots.txt`, `sitemap.xml` and the web manifest are generated from `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`.
- The site address comes from `NEXT_PUBLIC_SITE_URL`; on Vercel it defaults to the production domain. Set it when you add a custom domain.
- Share image (1200×630) and icons are made from `og/cover.html` and `og/icon.html`. After editing those, run `node og/render.mjs && python3 og/icons.py`.

## Analytics
Google Tag Manager is loaded in `app/layout.tsx`. The container ID (`GTM_ID`) is in `lib/site.ts`; set it to `""` to turn tracking off.

## Deploy
Import the repo at vercel.com/new and click Deploy (Next.js is detected automatically). Every push then goes live.
