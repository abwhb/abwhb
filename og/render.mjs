// Renders the share image and site icons from og/*.html with Playwright.
// Usage: node og/render.mjs   (needs Playwright with Chromium installed; not a site dependency)
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.join(here, "..", "app");
const browser = await chromium.launch();

async function shoot(file, size, out, opts = {}) {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: opts.scale ?? 1 });
  await page.goto("file://" + path.join(here, file) + (opts.query ?? ""));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: out, type: opts.type ?? "png", quality: opts.quality, omitBackground: opts.transparent });
  await page.close();
  console.log("wrote", path.relative(process.cwd(), out));
}

// Social share card: 1200x630 is what Facebook, LinkedIn, X, WhatsApp and Slack expect.
await shoot("cover.html", { width: 1200, height: 630 }, path.join(app, "opengraph-image.jpg"), { type: "jpeg", quality: 88 });
await shoot("cover.html", { width: 1200, height: 630 }, path.join(app, "twitter-image.jpg"), { type: "jpeg", quality: 88 });
// LinkedIn profile banner: 1584x396, rendered at 2x so it stays sharp.
await shoot("linkedin-banner.html", { width: 1584, height: 396 }, path.join(here, "exports", "linkedin-banner.png"), { scale: 2 });
// Icons
await shoot("icon.html", { width: 512, height: 512 }, path.join(app, "icon.png"), { transparent: true });
await shoot("icon.html", { width: 512, height: 512 }, path.join(here, "apple-icon-512.png"), { query: "?square" });

await browser.close();
console.log("Now run: python3 og/icons.py  (makes apple-icon.png 180px and favicon.ico)");
