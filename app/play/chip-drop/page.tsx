import type { Metadata } from "next";
import { CHIP } from "@/content/games";
import { Hl } from "@/components/pen/Marks";
import { JsonLd } from "@/components/seo/JsonLd";
import { ChipDrop } from "@/components/toys/ChipDrop";
import { videoGame } from "@/lib/structured-data";
import { X_CARD } from "@/lib/site";

const title = CHIP.title + " · " + CHIP.subtitle;
const cover = { ...CHIP.art, url: CHIP.art.src };
export const metadata: Metadata = {
  title,
  description: CHIP.description,
  keywords: CHIP.keywords,
  alternates: { canonical: CHIP.path, types: { "text/markdown": CHIP.path + ".md" } },
  openGraph: { type: "website", url: CHIP.path, title, description: CHIP.description, images: [cover] },
  twitter: { ...X_CARD, card: "summary_large_image", title, description: CHIP.description, images: [cover] },
};

export default function ChipPage() {
  return (
    <main className="arcade chip-page">
      <JsonLd data={videoGame(CHIP)} />
      <section className="arcade-screen" id="top">
        <header className="arcade-bar">
          <a href="/play/silicon-valley" className="arcade-link hand">← explore</a>
          <h1 className="arcade-title">CHIP <Hl>DROP</Hl></h1>
          <a href="#how-to-play" className="arcade-link hand">how to play ↓</a>
        </header>
        <ChipDrop />
        <noscript><p className="hand arcade-link">Turn on JavaScript and reload to fly.</p></noscript>
      </section>
      <section id="how-to-play" className="arcade-about">
        <h2 className="marker-sm">HOW TO PLAY</h2>
        <p className="hand">{CHIP.intro}</p>
        <ol className="hand">{CHIP.howTo.map(s => <li key={s}>{s}</li>)}</ol>
        <h2 className="marker-sm">BEHIND THE CITY</h2>
        <p className="hand">{CHIP.credits}</p>
        <p className="hand">Take your time and <a href="/play/silicon-valley">explore Silicon Valley</a> with Pip.</p>
        <p className="hand"><a href="/work#games">More games</a> · <a href="#top">Back to the game ↑</a></p>
      </section>
    </main>
  );
}
