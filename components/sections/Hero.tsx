import { ME } from "@/content/profile";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl, Mark, Write } from "@/components/pen/Marks";
import { Star } from "@/components/doodles";

/** note 00 · hi: name, tagline, sticky note and the polaroid. */
export function Hero() {
  return (
    <section id="hi" className="note hero">
      <div className="hero-text">
        <NoteHead {...note("hi")} />
        <h1 className="title huge">
          <Write dur={0.7}>HI, I&apos;M</Write>{" "}
          <Hl delay={0.9}><Write delay={0.55} dur={0.6}>{ME.name.toUpperCase()}.</Write></Hl>
        </h1>
        <p className="positioning">
          <Write delay={1.3} dur={0.8} as="span" className="pos-1">{ME.positioning[0]}</Write>
          <br />
          <Mark kind="underline" color="var(--red)" delay={2.8} width={3}>
            <Write delay={1.9} dur={1} as="span" className="pos-2">{ME.positioning[1]}</Write>
          </Mark>
        </p>
        <p className="hand intro">{ME.intro}</p>
        <a className="study-invite" href="/case-studies">read the case studies →</a>
        <div className="sticky yellow" style={{ rotate: "-3deg" }}>
          {ME.since.map((s) => <span key={s}>✓ {s}</span>)}
        </div>
      </div>
      <figure className="polaroid hero-photo" style={{ rotate: "3deg" }}>
        <span className="tape" />
        <img src="me.jpg" alt={`Portrait of ${ME.name}, co-founder and CTO of Big O Soft, at a desk`} width={640} height={800} fetchPriority="high" />
        <figcaption>that&apos;s me 👋 <span className="muted">{ME.handle}</span></figcaption>
      </figure>
      <Star className="hero-star" />
    </section>
  );
}
