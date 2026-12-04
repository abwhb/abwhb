import { HELP } from "@/content/home";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl } from "@/components/pen/Marks";
import { Icon, Tick } from "@/components/doodles";

/** note 02 · what i help with: ticked list with icons (copy in content/home.ts). */
export function Help() {
  return (
    <section id="help" className="note">
      <NoteHead {...note("help")} />
      <h2 className="title">THINGS I CAN <Hl>HELP YOU</Hl> WITH</h2>
      <ul className="help">
        {HELP.map((h, i) => (
          <li key={h.title}>
            <Tick at={i * 0.08} />
            <div>
              <h3 className="marker-sm">{h.title}</h3>
              <p className="hand">{h.text}</p>
            </div>
            <Icon name={h.icon} className="help-icon" />
          </li>
        ))}
      </ul>
    </section>
  );
}
