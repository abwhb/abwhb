import type { Metadata } from "next";
import { VALLEY, places } from "@/content/valley";
import { CHIP } from "@/content/games";
import { Hl } from "@/components/pen/Marks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Valley } from "@/components/toys/Valley";
import { SITE_URL, X_CARD } from "@/lib/site";

const { title, path, description, art } = VALLEY;
const cover = { url: art.src, width: art.width, height: art.height, alt: art.alt };
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path, types: { "text/markdown": path + ".md" } },
  openGraph: { type: "website", url: path, title, description, images: [cover] },
  twitter: { ...X_CARD, card: "summary_large_image", title, description, images: [cover] },
};
export default function ValleyPage() {
  return (
    <main className="arcade chip-page valley-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: title,
          description,
          url: SITE_URL + path,
          image: SITE_URL + art.src,
          applicationCategory: "EntertainmentApplication",
          operatingSystem: "Web browser",
          isAccessibleForFree: true,
          author: { "@id": SITE_URL + "/#person" },
        }}
      />
      <section className="arcade-screen" id="top">
        <header className="arcade-bar">
          <a href="/#work" className="arcade-link hand">
            ← notebook
          </a>
          <h1 className="arcade-title">
            <span>EXPLORE </span>
            <Hl>SILICON VALLEY</Hl>
          </h1>
          <a href="#how-to-fly" className="arcade-link hand">
            how to fly ↓
          </a>
        </header>
        <Valley />
        <noscript>
          <p className="hand arcade-link">Enable JavaScript to fly through the city.</p>
        </noscript>
      </section>
      <section id="how-to-fly" className="arcade-about">
        <h2 className="marker-sm">HOW TO FLY</h2>
        <p className="hand">{VALLEY.intro}</p>
        <ol className="hand">
          {VALLEY.howTo.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <h2 className="marker-sm">ALL 30 STOPS</h2>
        <p className="hand">
          {places.map((p, i) => (
            <span key={p.id}>
              {i > 0 ? " · " : ""}
              <a href={"#" + p.id}>{p.name}</a>
            </span>
          ))}
        </p>
        <h2 className="marker-sm">RACE THE CLOCK</h2>
        <p className="hand">
          Want to try a delivery? <a href={CHIP.path}>Play Chip Drop</a> in the same city.
        </p>
        <p className="hand muted">
          Made with Codex, Claude Opus 5.6 and Three.js. <a href="#top">Back to the city ↑</a>
        </p>
      </section>
    </main>
  );
}
