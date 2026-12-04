import Link from "next/link";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl, Mark } from "@/components/pen/Marks";
import { Entry } from "@/components/thoughts";
import { getThoughts } from "@/lib/thoughts";

/** note 06 · the daily log: the three newest thoughts. */
export function LatestThoughts() {
  const latest = getThoughts().slice(0, 3);
  return (
    <section id="thoughts" className="note">
      <NoteHead {...note("thoughts")} />
      <h2 className="title">STUFF ON MY MIND, <Hl>ONE DAY AT A TIME</Hl></h2>
      {latest.length ? (
        <ol className="log">
          {latest.map((t) => <Entry key={t.slug} t={t} compact />)}
        </ol>
      ) : (
        <p className="hand muted">first entry coming soon.</p>
      )}
      <Link href="/thoughts" className="link-big log-more">
        <Mark kind="underline" color="var(--blue)">read the whole log</Mark> <span className="hand muted">→</span>
      </Link>
    </section>
  );
}
