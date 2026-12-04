import { note } from "@/content/sections";
import { NoteHead } from "@/components/notebook";
import { Hl, Mark } from "@/components/pen/Marks";
import { BulbDoodle, MarginArrow } from "@/components/doodles";

/** note 01 · who i am: the story, with a bulb doodle in the margin. */
export function Who() {
  return (
    <section id="me" className="note">
      <NoteHead {...note("me")} />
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
  );
}
