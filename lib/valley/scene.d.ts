import type { Place } from "@/content/valley";
import type { Pilot, Vector } from "./pilot";
export function steer(x: number, y: number): Vector;
export function makeScene(
  canvas: HTMLCanvasElement,
  overlay: HTMLCanvasElement,
  places: Place[],
  lost: () => void,
): {
  draw(
    p: Pilot,
    t: number,
    still: boolean,
    night: boolean,
    home: number,
    focus: number,
    zoom: number,
    hover?: Place,
    going?: Place,
  ): void;
  hit(x: number, y: number): Place | undefined;
  three(): boolean;
  dispose(): void;
};
