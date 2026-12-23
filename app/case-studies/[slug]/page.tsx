import { notFound } from "next/navigation";
import { Book } from "@/components/notebook";
import { JsonLd } from "@/components/seo/JsonLd";
import { FollowStudies, PassAlong, ReadingSignals } from "@/components/studies/Distribution";
import { caseMarkdownPath, casePath, findStudy } from "@/content/studies";
import { caseParams, studyGraph, studyMeta } from "@/lib/studies";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = caseParams;

export async function generateMetadata({ params }: Props) {
  const study = findStudy((await params).slug);
  if (!study) notFound();
  return studyMeta(study);
}

export default async function Case({ params }: Props) {
  const s = findStudy((await params).slug);
  if (!s) notFound();
  const next = findStudy(s.next);
  return (
    <Book active="work">
      <JsonLd data={studyGraph(s)} />
      <article className="case-page">
        <nav className="case-nav" aria-label="Series"><a href="/case-studies">← all case studies</a><FollowStudies slug={s.slug} /></nav>
        <header className="case-lead">
          <div>
            <div className="case-kicker"><b>case {s.number}</b> {s.topic}</div>
            <h1 className="title"><span className="ink-highlight">{s.headline}</span></h1>
            <p className="hand muted">by <a href="/">Abdul</a> · Big O Soft</p>
          </div>
          <img src={`/studies/${s.slug}.svg`} width="320" height="246" alt={s.alt} fetchPriority="high" />
        </header>
        <div className="case-copy">
          <p className="hand case-intro">{s.intro}</p>
          <h2 className="marker-sm">{s.question}</h2>
          {s.paragraphs.map(p => <p className="hand" key={p}>{p}</p>)}
          <section className="case-try" aria-label="Worked example">
            <span className="tape tape-blue" />
            <span className="case-sample">worked example · open each line</span>
            <h2 className="marker-sm">{s.exercise}</h2>
            {s.branches.map(([step, outcome]) => <details key={step}>
              <summary>{step}</summary><p className="hand">{outcome}</p>
            </details>)}
          </section>
          <h2 className="marker-sm">{s.lesson}</h2>
          <p className="hand">{s.result}</p>
          {s.link && <a className="hand project-link" href={s.link[1]}>{s.link[0]} ↗</a>}
          <ReadingSignals slug={s.slug} />
          <h2 className="marker-sm"><span className="ink-highlight">{s.prompt}</span></h2>
          <PassAlong slug={s.slug} title={s.headline} topic={s.topic} />
        </div>
        <nav className="case-nav case-end" aria-label="Further reading">
          {next && <a href={casePath(next)}>next · {next.topic} →</a>}
          <a href={caseMarkdownPath(s)} type="text/markdown">plain text</a>
        </nav>
      </article>
    </Book>
  );
}
