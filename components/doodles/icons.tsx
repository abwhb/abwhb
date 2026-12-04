"use client";
// Small hand-drawn icons (code, tool, agent, megaphone, cube).
import { Sketch, Stroke, RED, BLUE } from "@/components/pen/Draw";
import { line, rect, ellipse, poly, smooth } from "@/lib/sketch";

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
