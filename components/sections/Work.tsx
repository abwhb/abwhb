import { VALLEY } from "@/content/valley";
import { casePath, studies } from "@/content/studies";
import { TIMELINE, WINS } from "@/content/home";
import { PROJECTS } from "@/content/projects";
import { projectNotes } from "@/content/work";
import { WHACK } from "@/content/games";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl } from "@/components/pen/Marks";
import { ProjectGallery } from "./ProjectGallery";

/** note 05 · things i've made: project index, wins and the timeline. */
export function Work() {
  return (
    <section id="work" className="note">
      <NoteHead {...note("work")} />
      <div className="work-heading">
        <h2 className="title">STUFF I&apos;VE <Hl>BUILT</Hl></h2>
        <p className="hand">Some on my own. Some with the teams I’ve worked with.</p>
        <img src="/work/companion.svg#work" width="152" height="119" alt="" loading="lazy" />
      </div>
      <ProjectGallery notes={Object.fromEntries([
        ...projectNotes.map(entry => [entry.id, entry.path]),
        ...studies.filter(s => s.slug !== s.project).map(s => [s.project, casePath(s)]),
      ])} />
      <noscript>
        <ul className="hand">
          {projectNotes.map((entry) => <li key={entry.id}><a href={entry.path}>{entry.title}</a> · {entry.subject}</li>)}
        </ul>
      </noscript>
      <nav className="work-shortcuts" aria-label="More ways to explore my work">
        <a href="/work">see all {PROJECTS.length} projects →</a>
        <a href="/case-studies">read the case studies →</a>
        <a href={VALLEY.path}>{VALLEY.title} ↗</a>
        <a href={WHACK.path}>play {WHACK.title} ↗</a>
      </nav>

      <div className="wins">
        {WINS.map((w) => (
          <div key={w.big} className={`sticky ${w.color}`} style={{ rotate: `${w.tilt}deg` }}>
            <b className="win-big">{w.big}</b>
            <span>{w.small}</span>
          </div>
        ))}
      </div>

      <h3 className="sub-title">WHERE I&apos;VE BEEN</h3>
      <ol className="timeline">
        {TIMELINE.map((t, i) => (
          <li key={t.where}>
            <span className="t-when">{t.when}</span>
            <span className={`t-dot ${i === 0 ? "now" : ""}`} />
            <div>
              <b className="marker-sm">{t.role} <span className="t-where">@ {t.where}</span></b>
              <p className="hand">{t.what}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="hand muted">Studied Computer Science at Özyeğin University, Istanbul.</p>
    </section>
  );
}
