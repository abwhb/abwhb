import { WORK, TIMELINE, WINS } from "@/content/home";
import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl } from "@/components/pen/Marks";
import { Icon } from "@/components/doodles";

/** note 05 · things i've made: work polaroids, wins and the timeline. */
export function Work() {
  return (
    <section id="work" className="note">
      <NoteHead {...note("work")} />
      <h2 className="title">STUFF I&apos;VE <Hl>BUILT</Hl></h2>
      <div className="work">
        {WORK.map((w) => {
          const inner = (
            <>
              <span className={`tape tape-${w.tape}`} />
              <div className="work-pic">
                {w.kind === "game" && <img className="game-art" src="games/whack/intro.webp" alt="Whack Your AI Agent: the founder swings a giant mallet at the AI agent" width={1100} height={614} loading="lazy" decoding="async" />}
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
          const own = w.href.startsWith("/"); // pages on this site open in the same tab
          return w.href ? (
            <a key={w.title} href={w.href} {...(own ? {} : { target: "_blank", rel: "noreferrer" })} className="polaroid card" style={{ rotate: `${w.tilt}deg` }}>{inner}</a>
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
  );
}
