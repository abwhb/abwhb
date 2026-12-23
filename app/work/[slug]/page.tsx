import { notFound } from "next/navigation";
import { Book, NoteHead } from "@/components/notebook";
import { JsonLd } from "@/components/seo/JsonLd";
import { findNote, projectNotes, workImages } from "@/content/work";
import { projectGraph } from "@/lib/structured-data";
import { workMetadata } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projectNotes.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }: Props) {
  const entry = findNote((await params).slug);
  if (!entry) notFound();
  return workMetadata(entry);
}

/** A closer look at one decision in the project, with the original screens. */
export default async function ProjectPage({ params }: Props) {
  const entry = findNote((await params).slug);
  if (!entry) notFound();
  const related = findNote(entry.related);
  const [cover, second] = workImages(entry);
  return (
    <Book active="work">
      <JsonLd data={projectGraph(entry)} />
      <article className="work-story">
        <a className="back hand" href={`/work#${entry.id}`}>← all projects</a>
        <NoteHead n="05" label={`project notes · ${entry.category.toLowerCase()}`} />
        <h1 className="title"><span className="ink-highlight">{entry.title}</span></h1>
        <p className="hand muted">{entry.subject} · by <a href="/">Abdul</a></p>
        <section className="story-intro">
          <div>
            <h2 className="marker-sm">{entry.question}</h2>
            <p className="hand">{entry.intro}</p>
            <a href={entry.href} className="project-link">visit {entry.title} ↗</a>
          </div>
          <figure className="polaroid">
            <span className="tape tape-blue" />
            <a href={cover} aria-label={`Open full-size image of ${entry.title}`}>
              <img src={cover} alt={entry.cover} width={1120} height={700} fetchPriority="high" />
            </a>
          </figure>
        </section>
        <h2 className="marker-sm">{entry.heading}</h2>
        <p className="hand">{entry.paragraph}</p>
        {second && entry.second && <figure className="polaroid story-detail">
          <span className="tape" />
          <a href={second}><img src={second} alt={entry.second} width={1120} height={700} loading="lazy" /></a>
          <figcaption>{entry.detail}</figcaption>
        </figure>}
        <section className="story-example">
          <h2 className="marker-sm">{entry.example.title}</h2>
          {entry.example.copy.map((paragraph) => <p className="hand" key={paragraph}>{paragraph}</p>)}
        </section>
        <nav className="story-links" aria-label="More projects">
          <a href="/work">← project index</a>
          <a href="/case-studies">case studies →</a>
          {related && <a href={related.path}>next up · {related.title} →</a>}
        </nav>
      </article>
    </Book>
  );
}
