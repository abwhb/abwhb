import { ME, HELP, STEPS, WORK, TIMELINE, WINS } from "@/content";
import { Hl, Mark, Write } from "@/components/Marks";
import { BulbDoodle, ProcessDoodle, SkillsDoodle, Icon, Tick, MarginArrow, Squiggle, Star, WorkDoodle } from "@/components/Doodles";
import { DoodlePad, Cover } from "@/components/Toys";
import { Book, NoteHead } from "@/components/Notebook";
import { getThoughts } from "@/lib/thoughts";
import { Entry } from "@/components/Thoughts";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  const latest = getThoughts().slice(0, 3);
  return (
    <Book before={<><JsonLd /><Cover name={ME.name} /></>}>

        {/* ---------------- 00 · hi ---------------- */}
        <section id="hi" className="note hero">
          <div className="hero-text">
            <NoteHead n="00" label="first page" />
            <h1 className="title huge">
              <Write dur={0.7}>HI, I&apos;M</Write>{" "}
              <Hl delay={0.9}><Write delay={0.55} dur={0.6}>{ME.name.toUpperCase()}.</Write></Hl>
            </h1>
            <p className="positioning">
              <Write delay={1.3} dur={0.8} as="span" className="pos-1">{ME.positioning[0]}</Write>
              <br />
              <Mark kind="underline" color="var(--red)" delay={2.8} width={3}>
                <Write delay={1.9} dur={1} as="span" className="pos-2">{ME.positioning[1]}</Write>
              </Mark>
            </p>
            <p className="hand intro">{ME.intro}</p>
            <div className="sticky yellow" style={{ rotate: "-3deg" }}>
              {ME.since.map((s) => <span key={s}>✓ {s}</span>)}
            </div>
          </div>
          <figure className="polaroid hero-photo" style={{ rotate: "3deg" }}>
            <span className="tape" />
            <img src="me.jpg" alt={`Portrait of ${ME.name}, co-founder and CTO of Big O Soft, at a desk`} width={640} height={800} fetchPriority="high" />
            <figcaption>that&apos;s me 👋 <span className="muted">{ME.handle}</span></figcaption>
          </figure>
          <Star className="hero-star" />
        </section>

        <Squiggle className="divider" />

        {/* ---------------- 01 · who ---------------- */}
        <section id="me" className="note">
          <NoteHead n="01" label="who i am" />
          <h2 className="title">
            I CAN&apos;T STAY IN MY LANE. <Hl>THAT&apos;S THE POINT.</Hl>
          </h2>
          <div className="two-col">
            <div className="hand body">
              <p>
                I write code for a living, but I&apos;ve never stayed in my lane. I love <Mark kind="circle" color="var(--blue)">marketing</Mark>,
                I love building new tools, and honestly, I&apos;m <Mark kind="underline">curious about everything</Mark>.
              </p>
              <p>
                I&apos;m the co-founder and CTO of <b>Big O Soft</b>, where I lead a team of <Mark kind="circle"><b>20+</b></Mark> engineers.
                Before that I led engineering at a gaming company in Dubai, built startup MVPs in the US and Türkiye, and freelanced websites since 2014.
              </p>
              <p>
                Over the years I&apos;ve worked with <b>300+</b> engineers, marketers and brands, and learned how every part fits:
                the UI, the backend, the ads, the content, and the messy handoffs in between.
              </p>
              <p>
                That bird&apos;s-eye view is my unfair advantage, <Hl color="var(--yel-soft)">especially now, with AI.</Hl>
              </p>
            </div>
            <aside className="margin-note">
              <BulbDoodle className="bulb" />
              <div className="aside-row">
                <MarginArrow className="m-arrow" />
                <span className="hand red">yes, <i>everything</i>.<br />it&apos;s a problem.</span>
              </div>
            </aside>
          </div>
        </section>

        {/* ---------------- 02 · help ---------------- */}
        <section id="help" className="note">
          <NoteHead n="02" label="what i help with" />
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

        {/* ---------------- 03 · how ---------------- */}
        <section id="how" className="note">
          <NoteHead n="03" label="how i think" />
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

        {/* ---------------- 04 · ai ---------------- */}
        <section id="ai" className="note">
          <NoteHead n="04" label="why now" />
          <h2 className="title">WHAT 300+ PEOPLE TAUGHT ME, <Hl>NOW AI CAN USE</Hl></h2>
          <div className="scroll-x"><SkillsDoodle className="skills" /></div>
          <span className="swipe">swipe →</span>
          <p className="hand body narrow">
            Watching hundreds of people work showed me where things move fast and where they get stuck.
            With AI, that knowledge is suddenly worth a lot. I package it into <Mark kind="circle" color="var(--green)">skills</Mark> that
            AI agents use to do real work, like managing ad accounts, so a small team can move like a big one.
          </p>
        </section>

        {/* ---------------- 05 · work ---------------- */}
        <section id="work" className="note">
          <NoteHead n="05" label="things i've made" />
          <h2 className="title">STUFF I&apos;VE <Hl>BUILT</Hl></h2>
          <div className="work">
            {WORK.map((w) => {
              const inner = (
                <>
                  <span className={`tape tape-${w.tape}`} />
                  <div className="work-pic">
                    {w.kind === "3d" && <WorkDoodle className="work-doodle" />}
                    {w.kind === "reels" && (
                      <div className="fan">
                        {["01", "02", "03"].map((n, i) => <img key={n} src={`work/${n}.jpg`} alt={`Notebook Reels video frame ${i + 1}`} width={360} height={640} loading="lazy" decoding="async" style={{ rotate: `${(i - 1) * 9}deg` }} />)}
                      </div>
                    )}
                    {w.kind === "bigosoft" && <img className="logo" src="bigosoft_logo_dark.png" alt="Bigosoft logo" width={1941} height={473} loading="lazy" decoding="async" />}
                    {w.kind === "agents" && <Icon name="agent" className="agent-big" />}
                  </div>
                  <b className="marker-sm">{w.title}</b>
                  <span className="hand muted">{w.note}</span>
                </>
              );
              return w.href ? (
                <a key={w.title} href={w.href} target="_blank" rel="noreferrer" className="polaroid card" style={{ rotate: `${w.tilt}deg` }}>{inner}</a>
              ) : (
                <div key={w.title} className="polaroid card" style={{ rotate: `${w.tilt}deg` }}>{inner}</div>
              );
            })}
          </div>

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

        {/* ---------------- 06 · thoughts ---------------- */}
        <section id="thoughts" className="note">
          <NoteHead n="06" label="the daily log" />
          <h2 className="title">STUFF ON MY MIND, <Hl>ONE DAY AT A TIME</Hl></h2>
          {latest.length ? (
            <ol className="log">
              {latest.map((t) => <Entry key={t.slug} t={t} compact />)}
            </ol>
          ) : (
            <p className="hand muted">first entry coming soon.</p>
          )}
          <Link href="/thoughts" className="link-big log-more">
            <Mark kind="underline" color="var(--blue)">read the whole log</Mark> <span className="hand muted">→</span>
          </Link>
        </section>

        {/* ---------------- 07 · say hi ---------------- */}
        <section id="say-hi" className="note last">
          <NoteHead n="07" label="say hi" />
          <h2 className="title">GOT A <Mark kind="scribble" color="var(--red)">MESSY</Mark> PROBLEM? <Hl>SEND IT MY WAY.</Hl></h2>
          <div className="contact">
            <div className="links">
              <a className="link-big" href={`mailto:${ME.email}`}><Hl>{ME.email}</Hl> <span className="hand muted">as in git init</span></a>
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
    </Book>
  );
}
