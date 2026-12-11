import type { Metadata } from "next";
import { ME } from "@/content/profile";
import { WHACK } from "@/content/games";
import { note } from "@/content/sections";
import { Book, NoteHead } from "@/components/notebook";
import { Hl, Mark } from "@/components/pen/Marks";
import { Squiggle } from "@/components/doodles";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhackAgent } from "@/components/toys/WhackAgent";
import { videoGame } from "@/lib/structured-data";
import { X_CARD } from "@/lib/site";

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

/** Whack Your AI Agent: the game, how to play, and who made it. */
export default function WhackPage() {
  return (
    <Book active="work">
      <JsonLd data={videoGame()} />
      <section className="note play-head">
        <a href="/#work" className="back hand">← back to the notebook</a>
        <NoteHead {...note("work")} />
        <h1 className="title">WHACK YOUR <Hl>AI AGENT</Hl></h1>
        <p className="hand body narrow">
          <b>{WHACK.subtitle}.</b> {WHACK.intro} A tiny game, free, <Mark kind="underline" color="var(--red)">right here in your browser</Mark>.
        </p>
      </section>

      <section className="note play-game" aria-label={`${WHACK.title}, the game`}>
        <p className="hand muted play-tip">Tip: turn your phone sideways for a bigger desk.</p>
        <WhackAgent />
        <noscript><p className="hand muted">The game needs JavaScript. Turn it on and reload to play.</p></noscript>
      </section>

      <section className="note play-notes">
        <h2 className="sub-title">HOW TO PLAY</h2>
        <ol className="hand play-list">
          {WHACK.howTo.map((s) => <li key={s}>{s}</li>)}
        </ol>

        <h2 className="sub-title">THE TOOLS</h2>
        <p className="hand">Bigger tools pay more per whack but take longer to swing.</p>
        <ul className="hand play-list">
          {WHACK.tools.map((t, i) => <li key={t.name}><b>{i + 1}. {t.name}</b>: {t.unlock}</li>)}
        </ul>

        <h2 className="sub-title">MADE WITH</h2>
        <p className="hand">{WHACK.credits}</p>
        <Squiggle className="divider" />
        <p className="hand muted">
          Made by {ME.name}. Beat $100K? Tell me your time on <a href={ME.x}>X ({ME.xHandle})</a> or <a href={ME.instagram}>Instagram ({ME.handle})</a>.
        </p>
      </section>
    </Book>
  );
}
