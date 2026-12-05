import { ME } from "@/content/profile";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl, Mark } from "@/components/pen/Marks";
import { DoodlePad } from "@/components/toys/DoodlePad";

/** note 07 · say hi: contact links, doodle pad and footer. */
export function SayHi() {
  return (
    <section id="say-hi" className="note last">
      <NoteHead {...note("say-hi")} />
      <h2 className="title">GOT A <Mark kind="scribble" color="var(--red)">MESSY</Mark> PROBLEM? <Hl>SEND IT MY WAY.</Hl></h2>
      <div className="contact">
        <div className="links">
          <a className="link-big" href={`mailto:${ME.email}`}><Hl>{ME.email}</Hl> <span className="hand muted">as in git init</span></a>
          <a className="link-big" href={ME.x} target="_blank" rel="noreferrer"><Mark kind="underline" color="var(--blue)">{ME.xHandle}</Mark> <span className="hand muted">on X</span></a>
          <a className="link-big" href={ME.instagram} target="_blank" rel="noreferrer"><Mark kind="underline" color="var(--green)">{ME.handle}</Mark> <span className="hand muted">on Instagram</span></a>
          <a className="link-big" href={ME.linkedin} target="_blank" rel="noreferrer"><Mark kind="circle" color="var(--blue)">LinkedIn</Mark> <span className="hand muted">/in/abwhb</span></a>
          <a className="link-big" href={ME.site} target="_blank" rel="noreferrer"><Mark kind="underline" color="var(--red)">{ME.siteLabel}</Mark></a>
          <p className="hand muted">Or leave me a doodle →</p>
        </div>
        <DoodlePad />
      </div>
      <footer className="foot">
        <img src="bigosoft_logo_dark.png" alt="Bigosoft" width={1941} height={473} loading="lazy" decoding="async" />
        <span className="hand red">{ME.siteLabel}</span>
      </footer>
    </section>
  );
}
