// Chip Drop flight and scoring rules. Pure state in, state mutated: no DOM, clocks or randomness.
// The active stop is always route[delivered]; cells holds the active leg's bonus, or nothing.

export type Point = { x: number; z: number };
export type Stop = Point & { name: string };
export type Flight = Point & {
  vx: number;
  vz: number;
  elapsed: number;
  timeLeft: number;
  score: number;
  delivered: number;
  dwell: number;
  boost: number;
  cells: Point[];
  route: Stop[];
  status: "playing" | "won" | "lost";
  timed: boolean;
  night: boolean;
};

const START: Point = { x: 0, z: 32 };
const CLOCK = 45;
const MIN_X = -42,
  MAX_X = 42,
  MIN_Z = -28,
  MAX_Z = 48;

// Long frames are cut into slices this size, so 30 Hz and 60 Hz fly the same path.
const SLICE = 1 / 120;
const MAX_FRAME = 0.25;

// Response rates are in 1/s: velocity closes the gap to its target exponentially, never overshooting.
const TOP_SPEED = 12;
const ACCELERATE = 8;
const BRAKE = 12;

const DELIVERY_RADIUS = 3.8;
const DELIVERY_SECONDS = 0.33;
const DELIVERY_POINTS = 100;

const CELL_RADIUS = 2.6;
const CELL_POINTS = 25;
const BOOST_SECONDS = 2.1;
const BOOST_FACTOR = 1.5;

// The magnet fades in from ASSIST_RADIUS and is at full strength across the delivery ring.
// There, held input at top boost asks for 18 * 0.35 = 6.3 units/s, less than the 7 the magnet
// can pull, so a drone that enters the ring stays until the drop completes.
const ASSIST_RADIUS = 6.5;
const DOCK_RESPONSE = 14;
const DOCK_PULL = DOCK_RESPONSE / 4; // critical damping for a velocity-tracking spring
const DOCK_PULL_SPEED = 7;
const DOCK_INPUT = 0.35;

const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 });

export function startFlight(route: Stop[], timed: boolean, night = false): Flight {
  const stops = route.map((stop) => ({ ...stop }));
  return {
    ...START,
    vx: 0,
    vz: 0,
    elapsed: 0,
    timeLeft: night ? 30 : CLOCK,
    score: 0,
    delivered: 0,
    dwell: 0,
    boost: 0,
    cells: stops.slice(0, 1).map((stop) => midpoint(START, stop)),
    route: stops,
    status: "playing",
    timed,
    night,
  };
}

/** Advances the flight in place. Frames longer than 0.25 s count as 0.25 s. */
export function stepFlight(state: Flight, input: Point, dt: number): void {
  if (state.status !== "playing" || !(dt > 0)) return;

  const length = Math.hypot(input.x, input.z);
  const scale = length > 1 ? 1 / length : 1;
  const inputX = input.x * scale;
  const inputZ = input.z * scale;

  const frame = Math.min(dt, MAX_FRAME);
  const slices = Math.ceil(frame / SLICE - 1e-6);
  for (let i = 0; i < slices && state.status === "playing"; i++) {
    advance(state, inputX, inputZ, frame / slices);
  }
}

function advance(state: Flight, inputX: number, inputZ: number, slice: number): void {
  const h = state.timed ? Math.min(slice, state.timeLeft) : slice;

  steer(state, inputX, inputZ, h);
  state.elapsed += h;
  if (state.timed) state.timeLeft = Math.max(0, state.timeLeft - h);
  state.boost = Math.max(0, state.boost - h);

  collectCell(state);
  deliver(state, h);

  // Checked after delivery: a drop that lands on the buzzer counts.
  if (state.status === "playing" && state.timed && state.timeLeft <= 0) finish(state, "lost");
}

function steer(state: Flight, inputX: number, inputZ: number, h: number): void {
  const speed = TOP_SPEED * (state.boost > 0 ? BOOST_FACTOR : 1);
  let targetX = inputX * speed;
  let targetZ = inputZ * speed;
  let response = mix(BRAKE, ACCELERATE, Math.min(1, Math.hypot(inputX, inputZ)));

  const stop = state.route[state.delivered];
  if (stop) {
    const dx = stop.x - state.x;
    const dz = stop.z - state.z;
    const distance = Math.hypot(dx, dz);
    const near = clamp((ASSIST_RADIUS - distance) / (ASSIST_RADIUS - DELIVERY_RADIUS), 0, 1);
    if (near > 0) {
      const assist = near * near * (3 - 2 * near);
      const pull = assist * Math.min(DOCK_PULL, DOCK_PULL_SPEED / Math.max(distance, 1e-6));
      const authority = mix(1, DOCK_INPUT, assist);
      targetX = targetX * authority + dx * pull;
      targetZ = targetZ * authority + dz * pull;
      response = mix(response, DOCK_RESPONSE, assist);
    }
  }

  // Exact solution of v' = response * (target - v) over the slice.
  const decay = Math.exp(-response * h);
  const glide = (1 - decay) / response;
  state.x += targetX * h + (state.vx - targetX) * glide;
  state.z += targetZ * h + (state.vz - targetZ) * glide;
  state.vx = targetX + (state.vx - targetX) * decay;
  state.vz = targetZ + (state.vz - targetZ) * decay;

  // Walls stop only the blocked axis, so the drone slides along the edge.
  const x = clamp(state.x, MIN_X, MAX_X);
  const z = clamp(state.z, MIN_Z, MAX_Z);
  if (x !== state.x) state.vx = 0;
  if (z !== state.z) state.vz = 0;
  state.x = x;
  state.z = z;
}

function collectCell(state: Flight): void {
  const cell = state.cells[0];
  if (!cell || Math.hypot(cell.x - state.x, cell.z - state.z) > CELL_RADIUS) return;
  state.cells = [];
  state.score += CELL_POINTS;
  state.boost = BOOST_SECONDS;
}

function deliver(state: Flight, h: number): void {
  const stop = state.route[state.delivered];
  if (!stop) return;
  if (Math.hypot(stop.x - state.x, stop.z - state.z) > DELIVERY_RADIUS) {
    state.dwell = 0;
    return;
  }

  state.dwell = Math.min(1, state.dwell + h / DELIVERY_SECONDS);
  if (state.dwell < 1) return;

  state.dwell = 0;
  state.delivered += 1;
  state.score += DELIVERY_POINTS;

  const next = state.route[state.delivered];
  state.cells = next ? [midpoint(stop, next)] : [];
  if (!next) {
    if (state.timed) state.score += Math.floor(state.timeLeft * 10);
    finish(state, "won");
  }
}

function finish(state: Flight, status: "won" | "lost"): void {
  state.status = status;
  state.vx = 0;
  state.vz = 0;
}
