import { Book } from "@/components/notebook";
import { JsonLd } from "@/components/seo/JsonLd";
import { FollowStudies } from "@/components/studies/Distribution";
import { casePath, studies } from "@/content/studies";
import { studyGraph, studyMeta } from "@/lib/studies";

export const metadata = studyMeta();

export default function Cases() {
  return (
    <Book active="work">
      <JsonLd data={studyGraph()} />
      <section className="case-page">
        <nav className="case-nav" aria-label="Case study links"><a href="/#work">← the notebook</a><FollowStudies /></nav>
        <header>
          <h1 className="title">CASE <span className="ink-highlight">STUDIES</span></h1>
          <p className="hand narrow">I’m Abdul, co-founder of Big O Soft. Here’s a closer look at the software we’ve built. Pick a problem and try a few things that could go wrong.</p>
        </header>
        <ol className="case-grid">
          {studies.map((s) => (
            <li key={s.slug}>
              <a href={casePath(s)}>
                <span className="case-kicker"><b>{s.number}</b> {s.topic}</span>
                <img src={`/studies/${s.slug}.svg`} alt="" width="320" height="246" />
                <h2 className="marker-sm">{s.headline} <span aria-hidden="true">↗</span></h2>
                <p className="hand">{s.description}</p>
              </a>
            </li>
          ))}
        </ol>
        <aside className="case-footer">
          <h2 className="marker-sm">Where should I start?</h2>
          <p className="hand">If you run a shop, try the <a href="/case-studies/retail-pos">checkout example</a> first. If you buy ads, follow <a href="/case-studies/lead-automation">a quote request</a> into the sales inbox. And if you build bots, see how <a href="/case-studies/strikebot">Strikebot</a> handles two orders in one chat.</p>
          <p className="hand">I’ve used sample numbers and situations throughout so you can try the decisions without seeing anyone’s private records.</p>
        </aside>
        <nav className="case-nav" aria-label="Explore the notebook">
          <a href="/work">all projects →</a><a href="/thoughts">my daily notes →</a><a href="/#say-hi">say hi →</a>
        </nav>
      </section>
    </Book>
  );
}
