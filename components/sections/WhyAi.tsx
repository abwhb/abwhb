import { ME } from "@/content/profile";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl, Mark } from "@/components/pen/Marks";
import { SkillsDoodle } from "@/components/doodles";

/** note 04 · why now: the skills funnel doodle. */
export function WhyAi() {
  return (
    <section id="ai" className="note">
      <NoteHead {...note("ai")} />
      <h2 className="title">WHAT 300+ PEOPLE TAUGHT ME, <Hl>NOW AI CAN USE</Hl></h2>
      <div className="scroll-x"><SkillsDoodle className="skills" /></div>
      <span className="swipe">swipe →</span>
      <p className="hand body narrow">
        Watching hundreds of people work showed me where things move fast and where they get stuck.
        With AI, that knowledge is suddenly worth a lot. I package it into <Mark kind="circle" color="var(--green)">skills</Mark> that
        AI agents use to do real work, like managing ad accounts, so a small team can move like a big one.
      </p>
    </section>
  );
}
