import { STEPS } from "@/content/home";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl } from "@/components/pen/Marks";
import { ProcessDoodle } from "@/components/doodles";

/** note 03 · how i think: the process doodle and four steps. */
export function How() {
  return (
    <section id="how" className="note">
      <NoteHead {...note("how")} />
      <h2 className="title">SOLVING PROBLEMS IS THE PART <Hl>I&apos;D DO FOR FREE</Hl></h2>
      <div className="scroll-x"><ProcessDoodle className="process" /></div>
      <span className="swipe">swipe to see the rest →</span>
      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <span className="step-n">{s.n}</span>
            <div><b className="marker-sm">{s.t}</b><p className="hand">{s.s}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
