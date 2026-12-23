import type { Metadata } from "next";
import { ME } from "@/content/profile";
import { WHACK } from "@/content/games";
import { Hl } from "@/components/pen/Marks";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhackAgent } from "@/components/toys/WhackAgent";
import { MuteButton } from "@/components/toys/MuteButton";
import { videoGame } from "@/lib/structured-data";
import { X_CARD } from "@/lib/site";
import { getThought, titleOf } from "@/lib/thoughts";

const TITLE = `${WHACK.title}: ${WHACK.subtitle}`;
const COVER = { url: `${WHACK.path}/cover.png`, width: 1200, height: 630, alt: `${WHACK.title}, a tiny browser game by ${ME.name}` };

export const metadata: Metadata = {
  title: TITLE,
  description: WHACK.description,
  keywords: WHACK.keywords,
  alternates: { canonical: WHACK.path, types: { "text/markdown": `${WHACK.path}.md` } },
  openGraph: { type: "website", url: WHACK.path, title: TITLE, description: WHACK.description, images: [COVER] },
  twitter: { ...X_CARD, card: "summary_large_image", title: TITLE, description: WHACK.description, images: [COVER] },
};

/** Whack Your AI Agent: the game on its own screen, with how to play and credits below it. */
export default function WhackPage() {
  const story = getThought(WHACK.post)?.post;
  return (
    <main className="arcade">
      <JsonLd data={videoGame()} />
      <section className="arcade-screen" id="top">
        <header className="arcade-bar">
          <a href="/#work" className="arcade-link hand">← notebook</a>
          <h1 className="arcade-title">WHACK YOUR <Hl>AI AGENT</Hl></h1>
          <div className="arcade-right">
            <a href="#how-to-play" className="arcade-link arcade-help hand">how to play</a>
            <MuteButton />
          </div>
        </header>
        <WhackAgent />
        <noscript><p className="hand arcade-link">The game needs JavaScript. Turn it on and reload to play.</p></noscript>
      </section>

      <section id="how-to-play" className="arcade-about">
        <h2 className="marker-sm">HOW TO PLAY</h2>
        <p className="hand">{WHACK.intro}</p>
        <ol className="hand">
          {WHACK.howTo.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <h2 className="marker-sm">THE TOOLS</h2>
        <p className="hand">{WHACK.tools.map((t) => `${t.name} (${t.unlock})`).join(" · ")}</p>
        <h2 className="marker-sm">MADE WITH</h2>
        <p className="hand">{WHACK.credits}</p>
        {story && <p className="hand">More about it in the daily log: <a href={`/thoughts/${story.slug}`}>{titleOf(story)}</a>.</p>}
        <p className="hand muted">
          Made by {ME.name}. Beat $100K? Tell me your time on <a href={ME.x}>X ({ME.xHandle})</a> or <a href={ME.instagram}>Instagram ({ME.handle})</a>.
          {" "}<a href="/work#games">More games</a> · <a href="#top">Back to the game ↑</a>
        </p>
      </section>
    </main>
  );
}
