"use client";
import { Sketch, Stroke, Word, INK, RED, BLUE, GREEN, GREY } from "./Draw";
import { line, rect, ellipse, arrow, poly, cloud, wave, scribble, smooth } from "@/lib/sketch";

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

/** Problem cloud -> understand -> system -> v0.1 -> production rocket. */
export function ProcessDoodle({ className }: { className?: string }) {
  return (
    <Sketch w={1000} h={300} className={className} label="My process: problem, understand, system, start small, production" amount={0.3}>
      {/* 1. messy problem */}
      <Stroke d={cloud(95, 120, 80, 55)} dur={0.8} />
      <Stroke d={smooth([[55, 125], [75, 100], [100, 140], [115, 95], [135, 130], [120, 150], [80, 140], [70, 110], [110, 112]])} c={RED} w={2.4} at={0.6} dur={0.6} />
      <Word x={95} y={225} at={0.9}>PROBLEM</Word>
      <Stroke d={arrow(185, 120, 245, 120, -16)} at={1.1} dur={0.4} />
      {/* 2. understand */}
      <Stroke d={ellipse(305, 108, 40, 40, 1.05, 0)} at={1.4} dur={0.5} />
      <Stroke d={line(334, 138, 368, 176)} w={7} at={1.85} dur={0.25} />
      <Stroke d={smooth([[285, 95], [300, 85], [318, 90]])} c={BLUE} w={2.4} at={2.05} dur={0.2} />
      <Word x={315} y={225} at={2.1}>UNDERSTAND</Word>
      <Stroke d={arrow(395, 120, 455, 120, 16)} at={2.3} dur={0.4} />
      {/* 3. system */}
      <Stroke d={rect(480, 62, 60, 40)} at={2.6} dur={0.4} />
      <Stroke d={rect(560, 62, 60, 40)} at={2.8} dur={0.4} />
      <Stroke d={rect(520, 140, 60, 40)} at={3.0} dur={0.4} />
      <Stroke d={`${line(510, 104, 540, 138)} ${line(590, 104, 560, 138)} ${line(542, 82, 558, 82)}`} c={BLUE} w={2.6} at={3.3} dur={0.4} />
      <Word x={550} y={225} at={3.5}>SYSTEM</Word>
      <Stroke d={arrow(640, 120, 700, 120, -16)} at={3.7} dur={0.4} />
      {/* 4. start small */}
      <Stroke d={smooth([[760, 180], [758, 140], [762, 105]])} c={GREEN} w={4} at={4.0} dur={0.4} />
      <Stroke d={smooth([[762, 130], [735, 118], [722, 95], [748, 100], [762, 125]])} c={GREEN} at={4.3} dur={0.4} />
      <Stroke d={smooth([[761, 115], [785, 95], [805, 85], [795, 110], [762, 118]])} c={GREEN} at={4.5} dur={0.4} />
      <Stroke d={line(725, 182, 795, 180)} at={4.7} dur={0.25} />
      <Word x={760} y={225} at={4.8}>START SMALL</Word>
      <Stroke d={arrow(820, 120, 860, 100, -12)} at={5.0} dur={0.35} />
      {/* 5. production rocket */}
      <Stroke d={smooth([[905, 170], [900, 110], [920, 50], [940, 110], [935, 170]])} at={5.3} dur={0.6} />
      <Stroke d={line(905, 170, 935, 170)} at={5.8} dur={0.15} />
      <Stroke d={`${poly([[902, 130], [885, 165], [904, 162]])} ${poly([[938, 130], [955, 165], [936, 162]])}`} at={5.9} dur={0.3} />
      <Stroke d={ellipse(920, 100, 9, 9, 1, 0)} c={BLUE} w={2.6} at={6.1} dur={0.25} />
      <Stroke d={smooth([[910, 178], [915, 205], [920, 190], [925, 210], [930, 178]])} c={RED} w={3} at={6.3} dur={0.35} />
      <Word x={920} y={250} c={RED} at={6.5}>PRODUCTION</Word>
      <Stroke d={scribble(860, 262, 120, 2)} c={RED} w={2.4} at={6.7} dur={0.4} />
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

/** Small icons used next to the "how I help" list. */
export function Icon({ name, className }: { name: "code" | "tool" | "agent" | "megaphone" | "cube"; className?: string }) {
  const body = {
    code: <>
      <Stroke d={poly([[30, 25], [10, 45], [30, 65]])} c={BLUE} />
      <Stroke d={poly([[70, 25], [90, 45], [70, 65]])} c={BLUE} at={0.25} />
      <Stroke d={line(58, 20, 42, 70)} c={RED} at={0.5} />
    </>,
    tool: <>
      <Stroke d={line(25, 70, 62, 33)} w={6} />
      <Stroke d={smooth([[55, 40], [52, 22], [66, 10], [82, 12], [72, 24], [76, 32], [88, 30], [88, 46], [72, 52], [58, 44]])} at={0.3} />
    </>,
    agent: <>
      <Stroke d={rect(22, 28, 56, 44)} />
      <Stroke d={`${ellipse(40, 48, 5, 5, 1, 0)} ${ellipse(60, 48, 5, 5, 1, 0)}`} c={BLUE} at={0.3} />
      <Stroke d={line(50, 28, 50, 14)} at={0.45} />
      <Stroke d={ellipse(50, 10, 4, 4, 1, 0)} c={RED} at={0.55} />
      <Stroke d={line(40, 62, 60, 62)} at={0.6} />
    </>,
    megaphone: <>
      <Stroke d={poly([[20, 40], [60, 20], [60, 70], [20, 52]], true)} />
      <Stroke d={line(28, 54, 34, 76)} at={0.4} />
      <Stroke d={`${line(70, 34, 84, 26)} ${line(72, 45, 88, 45)} ${line(70, 56, 84, 64)}`} c={RED} at={0.5} />
    </>,
    cube: <>
      <Stroke d={poly([[30, 30], [62, 30], [62, 62], [30, 62]], true)} />
      <Stroke d={poly([[44, 18], [76, 18], [76, 50], [44, 50]], true)} c={BLUE} at={0.3} />
      <Stroke d={`${line(30, 30, 44, 18)} ${line(62, 30, 76, 18)} ${line(62, 62, 76, 50)} ${line(30, 62, 44, 50)}`} at={0.55} />
    </>,
  }[name];
  return <Sketch w={100} h={90} className={className}>{body}</Sketch>;
}

/** Tick that draws in a checkbox. */
export function Tick({ at = 0 }: { at?: number }) {
  return (
    <Sketch w={40} h={40} className="tick" amount={1}>
      <Stroke d={rect(6, 10, 24, 24)} w={2.4} dur={0.3} at={at} />
      <Stroke d={smooth([[10, 20], [17, 30], [36, 4]])} c={GREEN} w={4} dur={0.35} at={at + 0.3} />
    </Sketch>
  );
}

/** Loose arrow for margin notes. */
export function MarginArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <Sketch w={120} h={70} className={className} amount={1}>
      <g transform={flip ? "translate(120 0) scale(-1 1)" : undefined}>
        <Stroke d={arrow(110, 12, 14, 52, 22, 12)} c={RED} w={2.6} dur={0.6} />
      </g>
    </Sketch>
  );
}

/** Hand-written signature-ish squiggle. */
export function Squiggle({ className, c = BLUE }: { className?: string; c?: string }) {
  return (
    <Sketch w={300} h={40} className={className} amount={1}>
      <Stroke d={wave(4, 20, 292, 7, 6)} c={c} w={3} dur={1} />
    </Sketch>
  );
}

/** Star burst sticker. */
export function Star({ className, c = RED }: { className?: string; c?: string }) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 16 : 38;
    pts.push([50 + Math.cos(a) * r, 50 + Math.sin(a) * r]);
  }
  return (
    <Sketch w={100} h={100} className={className} amount={1}>
      <Stroke d={poly(pts, true)} c={c} w={3} dur={0.8} />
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
