import type { Flight, Point } from "../flight";
export type Drop = Point & { age: number };
export function steer(x: number, y: number): Point;
export function screen(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, onLoss: () => void): {
  draw(flight: Flight, menu: boolean, t: number, still: boolean, drop?: Drop): void;
  is3D(): boolean;
  destroy(): void;
};
