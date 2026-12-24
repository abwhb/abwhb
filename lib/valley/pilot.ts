import type { Place } from "../../content/valley";
export type Vector = { x: number; z: number };
export const bound = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const start = () => ({ x: 0, z: 15, vx: 0, vz: 0 });
export type Pilot = ReturnType<typeof start>;
export function closest(p: Pilot, places: Place[]) {
  return places.find((o) => Math.hypot(p.x - o.x, p.z - o.z) < 6);
}
export function fly(p: Pilot, input: Vector, dt: number) {
  const mag = Math.max(1, Math.hypot(input.x, input.z));
  const speed = 18 / mag,
    blend = 1 - Math.exp(-dt * 12);
  p.vx += (input.x * speed - p.vx) * blend;
  p.vz += (input.z * speed - p.vz) * blend;
  p.x = bound(p.x + p.vx * dt, -43, 43);
  p.z = bound(p.z + p.vz * dt, -68, 88);
}
export function trip(from: Vector, to: Vector, still: boolean) {
  return {
    from: { x: from.x, z: from.z },
    to,
    elapsed: 0,
    seconds: still ? 0 : bound(0.62 + Math.hypot(to.x - from.x, to.z - from.z) / 32, 0.72, 3.25),
  };
}
export type Trip = ReturnType<typeof trip>;
export function autopilot(p: Pilot, leg: Trip, dt: number) {
  leg.elapsed += dt;
  const u = leg.seconds === 0 ? 1 : bound(leg.elapsed / leg.seconds, 0, 1);
  const k = u * u * (3 - 2 * u),
    v = (6 * u * (1 - u)) / (leg.seconds || 1);
  const dx = leg.to.x - leg.from.x,
    dz = leg.to.z - leg.from.z;
  p.x = leg.from.x + k * dx;
  p.z = leg.from.z + k * dz;
  p.vx = v * dx;
  p.vz = v * dz;
  return u === 1;
}
export function nextIndex(current: number, n: number) {
  return (current + 1) % n;
}
