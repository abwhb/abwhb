import { ME } from "@/content/profile";
import { Book } from "@/components/notebook";
import { Cover } from "@/components/toys/Cover";
import { Squiggle } from "@/components/doodles";
import { PersonJsonLd } from "@/components/seo/JsonLd";
import { Hero, Who, Help, How, WhyAi, Work, LatestThoughts, SayHi } from "@/components/sections";

/** The home page: the notebook, one section per note (order and numbers in content/sections.ts). */
export default function Home() {
  return (
    <Book before={<><PersonJsonLd /><Cover name={ME.name} /></>}>
      <Hero />
      <Squiggle className="divider" />
      <Who />
      <Help />
      <How />
      <WhyAi />
      <Work />
      <LatestThoughts />
      <SayHi />
    </Book>
  );
}
