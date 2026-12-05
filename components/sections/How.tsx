import { STEPS } from "@/content/home";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl } from "@/components/pen/Marks";
import { StepDoodle } from "@/components/doodles";

/** note 03 · how i think: four steps, each with its own drawing. */
export function How() {
  return (
    <section id="how" className="note">
      <NoteHead {...note("how")} />
      <h2 className="title">SOLVING PROBLEMS IS THE PART <Hl>I&apos;D DO FOR FREE</Hl></h2>
      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <StepDoodle n={Number(s.n)} className="step-doodle" />
            <div className="step-text">
              <span className="step-n">{s.n}</span>
              <div><b className="marker-sm">{s.t}</b><p className="hand">{s.s}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
