import { casePath, studyFor } from "@/content/studies";
import { Book, NoteHead } from "@/components/notebook";
import { JsonLd } from "@/components/seo/JsonLd";
import { findNote, sections, workImages, workIndex } from "@/content/work";
import { note } from "@/content/sections";
import { workGraph } from "@/lib/structured-data";
import { workMetadata } from "@/lib/work";

export const metadata = workMetadata();

/** A permanent, readable index for every project, independent of the interactive gallery. */
export default function WorkIndex() {
  let row = 0;
  return (
    <Book active="work">
      <JsonLd data={workGraph()} />
      <div className="work-index">
        <a className="back hand" href="/#work">← back to the gallery</a>
        <header className="work-heading">
          <NoteHead {...note("work")} />
          <h1 className="title">THE <span className="ink-highlight">PROJECT INDEX</span></h1>
          <p className="hand">I’m Abdul, co-founder of Big O Soft. Here are {workIndex.length} things I’ve worked on, from online shops we built as a team to the Mac apps I use to make videos.</p>
          <a className="study-invite" href="/case-studies">case studies · ERP, point of sale and automation →</a>
          <img src="/work/companion.svg#work" width="152" height="119" alt="" />
        </header>
        <nav className="work-jump" aria-label="Jump to a category">
          {sections.map(({ category, id, entries }) =>
            <a href={`#${id}`} key={id}>{category.toLowerCase()} <small>{entries.length}</small></a>
          )}
        </nav>
        {sections.map(({ category, id, entries }) =>
          <section key={id} id={id} aria-labelledby={`group-${id}`} className="work-group">
            <div className="work-group-top">
              <h2 className="marker-sm" id={`group-${id}`}>{category.toUpperCase()}</h2>
              <a href="#top">back to top ↑</a>
            </div>
            <ol start={row + 1}>
              {entries.map((project) => {
                const entry = findNote(project.id);
                const study = studyFor(project.id);
                const image = workImages(project)[0];
                const link = entry?.path ?? project.href;
                const number = String(++row).padStart(2, "0");
                return (
                  <li key={project.id} id={project.id}>
                    <span className="work-number" aria-hidden="true">{number}</span>
                    {image ? <img className="index-thumb" src={image} width="144" height="90" alt={entry?.cover ?? ""} loading="lazy" decoding="async" /> :
                      <span className="index-thumb work-sketch" aria-hidden="true">✎</span>}
                    <div>
                      <h3>{link ? <a href={link}>{project.title}<span aria-hidden="true">{link.startsWith("/") ? "\u00a0→" : "\u00a0↗"}</span></a> : project.title}</h3>
                      <p>{project.note}</p>
                      {study && <a className="work-note-link" href={casePath(study)}>{study.headline}&nbsp;→</a>}
                      {entry && <a className="work-note-link" href={entry.path}>{entry.subject}&nbsp;→</a>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
        <p className="hand">Got something in mind? <a className="project-link" href="/#say-hi">say hi →</a></p>
      </div>
    </Book>
  );
}
