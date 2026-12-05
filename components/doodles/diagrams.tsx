"use client";
import type React from "react";
// Big drawings that tell a little story: bulb, the four steps, skills funnel, work card art.
import { Sketch, Stroke, Word, INK, RED, BLUE, GREEN, GREY } from "@/components/pen/Draw";
import { line, rect, ellipse, arrow, poly, cloud, scribble, smooth } from "@/lib/sketch";

/** Light bulb with rays + "?" — curiosity. */
export function BulbDoodle({ className }: { className?: string }) {
  return (
    <Sketch w={220} h={240} className={className} label="Light bulb doodle">
      <Stroke d={smooth([[80, 150], [62, 118], [58, 82], [80, 50], [110, 40], [140, 50], [162, 82], [158, 118], [140, 150]])} dur={0.9} />
      <Stroke d={line(80, 150, 140, 150)} at={0.8} dur={0.2} />
      <Stroke d={`${line(84, 165, 136, 165)} ${line(88, 180, 132, 180)}`} at={0.95} dur={0.3} />
      <Stroke d={smooth([[98, 190], [110, 198], [122, 190]])} at={1.2} dur={0.2} />
      <Stroke d={smooth([[95, 145], [96, 110], [104, 96], [112, 110], [118, 96], [126, 110], [125, 145]])} c={RED} w={2.6} at={1.3} dur={0.6} />
      <Stroke d={`${line(110, 26, 110, 6)} ${line(58, 44, 42, 30)} ${line(162, 44, 178, 30)} ${line(40, 92, 18, 92)} ${line(180, 92, 202, 92)}`} c={BLUE} w={3} at={1.8} dur={0.5} />
      <Word x={186} y={170} c={RED} size={46} at={2.2} rotate={12}>?</Word>
    </Sketch>
  );
}

/** One drawing per step of "how i think" (1-4), shown above that step. */
export function StepDoodle({ n, className }: { n: number; className?: string }) {
  const art: Record<number, { label: string; draw: React.ReactNode }> = {
    1: {
      label: "A messy problem under a magnifying glass",
      draw: (
        <>
          <Stroke d={cloud(92, 82, 62, 44)} dur={0.8} />
          <Stroke d={smooth([[56, 88], [74, 64], [96, 102], [110, 60], [128, 94], [114, 110], [78, 102], [70, 74], [108, 78]])} c={RED} w={2.4} at={0.6} dur={0.6} />
          <Stroke d={ellipse(160, 102, 30, 30, 1.05, 0)} at={1.1} dur={0.5} />
          <Stroke d={line(182, 124, 212, 158)} w={7} at={1.5} dur={0.25} />
          <Stroke d={smooth([[142, 90], [152, 81], [166, 84]])} c={BLUE} w={2.4} at={1.7} dur={0.2} />
          <Word x={204} y={52} c={BLUE} size={28} font="hand" at={1.9} rotate={8}>why?</Word>
        </>
      ),
    },
    2: {
      label: "A small system sketch with an arrow showing it grows ten times",
      draw: (
        <>
          <Stroke d={rect(20, 34, 52, 34)} dur={0.4} />
          <Stroke d={rect(110, 34, 52, 34)} at={0.2} dur={0.4} />
          <Stroke d={rect(65, 112, 52, 34)} at={0.4} dur={0.4} />
          <Stroke d={`${line(46, 70, 80, 110)} ${line(136, 70, 102, 110)} ${line(74, 51, 108, 51)}`} c={BLUE} w={2.6} at={0.7} dur={0.4} />
          <Stroke d={arrow(150, 150, 214, 40, -18)} c={RED} w={3} at={1.1} dur={0.5} />
          <Word x={206} y={168} c={RED} size={30} at={1.6}>10×</Word>
        </>
      ),
    },
    3: {
      label: "Pieces of growing size, with the smallest circled as the place to start",
      draw: (
        <>
          <Stroke d={rect(20, 128, 26, 26)} at={0} dur={0.3} />
          <Stroke d={rect(64, 108, 40, 46)} at={0.2} dur={0.3} />
          <Stroke d={rect(122, 86, 46, 68)} at={0.35} dur={0.35} />
          <Stroke d={rect(186, 60, 36, 94)} at={0.5} dur={0.35} />
          <Stroke d={ellipse(33, 141, 25, 25, 1.12, -4)} c={GREEN} w={3} at={0.9} dur={0.45} />
          <Word x={70} y={46} c={GREEN} size={26} font="hand" at={1.3} rotate={-4}>start here</Word>
          <Stroke d={arrow(46, 58, 34, 108, 12, 10)} c={GREEN} w={2.4} at={1.4} dur={0.35} />
        </>
      ),
    },
    4: {
      label: "A rocket taking off, with a green tick: shipped",
      draw: (
        <>
          <Stroke d={smooth([[100, 140], [95, 80], [115, 20], [135, 80], [130, 140]])} dur={0.6} />
          <Stroke d={line(100, 140, 130, 140)} at={0.5} dur={0.15} />
          <Stroke d={`${poly([[97, 100], [80, 135], [99, 132]])} ${poly([[133, 100], [150, 135], [131, 132]])}`} at={0.6} dur={0.3} />
          <Stroke d={ellipse(115, 70, 9, 9, 1, 0)} c={BLUE} w={2.6} at={0.8} dur={0.25} />
          <Stroke d={smooth([[105, 148], [110, 175], [115, 160], [120, 180], [125, 148]])} c={RED} w={3} at={1.0} dur={0.35} />
          <Stroke d={smooth([[172, 96], [186, 112], [216, 70]])} c={GREEN} w={4} at={1.4} dur={0.35} />
          <Word x={194} y={146} c={GREEN} size={24} at={1.7}>LIVE</Word>
        </>
      ),
    },
  };
  const a = art[n];
  if (!a) return null;
  return (
    <Sketch w={240} h={190} className={className} label={a.label} amount={0.5}>
      {a.draw}
    </Sketch>
  );
}

function Stick({ x, y, at, c = INK }: { x: number; y: number; at: number; c?: string }) {
  return (
    <>
      <Stroke d={ellipse(x, y, 9, 9, 1, 0)} c={c} w={2.4} at={at} dur={0.25} />
      <Stroke d={`${line(x, y + 9, x, y + 34)} ${line(x - 11, y + 20, x + 11, y + 20)} ${line(x, y + 34, x - 9, y + 50)} ${line(x, y + 34, x + 9, y + 50)}`} c={c} w={2.4} at={at + 0.15} dur={0.3} />
    </>
  );
}

/** 300+ people's know-how -> funnel -> an AI agent with skills. */
export function SkillsDoodle({ className }: { className?: string }) {
  const crowd: [number, number, string][] = [
    [40, 40, INK], [80, 30, BLUE], [120, 44, INK], [160, 32, RED], [200, 42, INK],
    [60, 110, INK], [100, 100, GREEN], [140, 112, INK], [180, 104, BLUE],
  ];
  const skills = ["MANAGE ADS", "WRITE REPORTS", "PLAN CONTENT", "RUN OPS"];
  return (
    <Sketch w={790} h={300} className={className} label="Team know-how turned into skills for AI agents" amount={0.3}>
      {crowd.map(([x, y, c], i) => <Stick key={i} x={x} y={y} c={c} at={i * 0.12} />)}
      <Word x={120} y={205} at={1.2} size={20}>300+ ENGINEERS,</Word>
      <Word x={120} y={232} at={1.35} size={20}>MARKETERS & BRANDS</Word>
      <Stroke d={arrow(240, 100, 300, 120, -14)} at={1.5} dur={0.35} />
      {/* funnel */}
      <Stroke d={poly([[310, 60], [430, 60], [385, 135], [385, 185], [355, 200], [355, 135]], true)} at={1.8} dur={0.8} />
      <Stroke d={`${line(330, 80, 410, 80)} ${line(345, 100, 395, 100)}`} c={GREY} w={2} at={2.4} dur={0.3} />
      <Word x={370} y={240} at={2.6} size={18} font="hand">what actually works</Word>
      <Stroke d={arrow(400, 170, 470, 150, 14)} at={2.8} dur={0.35} />
      {/* robot */}
      <Stroke d={rect(490, 80, 90, 80)} at={3.1} dur={0.6} />
      <Stroke d={`${line(535, 80, 535, 55)}`} at={3.5} dur={0.15} />
      <Stroke d={ellipse(535, 48, 7, 7, 1, 0)} c={RED} w={3} at={3.6} dur={0.2} />
      <Stroke d={`${ellipse(515, 110, 9, 9, 1, 0)} ${ellipse(555, 110, 9, 9, 1, 0)}`} c={BLUE} w={3} at={3.7} dur={0.4} />
      <Stroke d={smooth([[515, 138], [535, 146], [555, 138]])} at={4.0} dur={0.25} />
      <Stroke d={rect(500, 165, 70, 50)} at={4.1} dur={0.5} />
      <Word x={535} y={198} at={4.4} size={20}>AI</Word>
      {skills.map((s, i) => (
        <g key={s}>
          <Stroke d={rect(612, 40 + i * 56, 168, 40)} c={GREEN} w={2.4} at={4.6 + i * 0.25} dur={0.35} />
          <Stroke d={poly([[620, 60 + i * 56], [626, 68 + i * 56], [636, 52 + i * 56]])} c={GREEN} w={3} at={4.8 + i * 0.25} dur={0.2} />
          <Word x={644} y={66 + i * 56} anchor="start" size={15} at={4.85 + i * 0.25}>{s}</Word>
        </g>
      ))}
      <Stroke d={arrow(582, 120, 608, 120, 0, 9)} c={GREEN} at={4.5} dur={0.2} />
    </Sketch>
  );
}

/** "Work" card art: a laptop with code on screen, a coffee mug and sparkles. */
export function WorkDoodle({ className }: { className?: string }) {
  return (
    <Sketch w={240} h={200} className={className} label="Laptop doodle" amount={0.5}>
      {/* screen + base */}
      <Stroke d={rect(52, 40, 136, 92)} dur={0.6} />
      <Stroke d={poly([[34, 146], [206, 146], [192, 132], [48, 132]], true)} at={0.5} dur={0.5} />
      <Stroke d={line(104, 140, 136, 140)} c={GREY} w={2.4} at={0.9} dur={0.15} />
      {/* code on screen */}
      <Stroke d={poly([[82, 70], [68, 86], [82, 102]])} c={BLUE} at={1.0} dur={0.3} />
      <Stroke d={poly([[158, 70], [172, 86], [158, 102]])} c={BLUE} at={1.2} dur={0.3} />
      <Stroke d={line(128, 66, 112, 106)} c={RED} at={1.4} dur={0.25} />
      {/* mug */}
      <Stroke d={poly([[200, 104], [226, 104], [222, 144], [204, 144]], true)} at={1.6} dur={0.4} />
      <Stroke d={smooth([[225, 112], [236, 116], [234, 130], [223, 132]])} at={1.9} dur={0.25} />
      <Stroke d={`${smooth([[208, 96], [204, 88], [210, 80], [206, 72]])} ${smooth([[218, 96], [214, 88], [220, 80], [216, 72]])}`} c={GREY} w={2.2} at={2.1} dur={0.4} />
      {/* sparkles */}
      <Stroke d={`${line(30, 30, 30, 54)} ${line(18, 42, 42, 42)}`} c={RED} w={2.8} at={2.3} dur={0.3} />
      <Stroke d={`${line(196, 14, 196, 32)} ${line(187, 23, 205, 23)}`} c={GREEN} w={2.6} at={2.5} dur={0.3} />
      <Stroke d={scribble(70, 166, 100, 2)} c={RED} w={2.4} at={2.7} dur={0.4} />
    </Sketch>
  );
}
