// Run with: node --test flight.test.mjs   (needs a Node version that strips TypeScript types)
import test from "node:test";
import assert from "node:assert/strict";
import { startFlight, stepFlight } from "./flight.ts";

const IDLE = { x: 0, z: 0 };
const NORTH = { x: 0, z: -1 };
const FRAME = 1 / 60;

const stop = (x, z) => ({ name: `${x},${z}`, x, z });
const ROUTE = [stop(0, 8), stop(-20, 0), stop(-8, -20), stop(18, -14), stop(24, 14)];
const FAR = [stop(38, -24)]; // out of the way for tests that only care about movement

const speedOf = (f) => Math.hypot(f.vx, f.vz);
const near = (actual, expected, tolerance, label) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${label}: ${actual} is not within ${tolerance} of ${expected}`,
  );

function run(flight, input, seconds, dt = FRAME) {
  for (let i = Math.round(seconds / dt); i > 0; i--) stepFlight(flight, input, dt);
}
// Steps until done(flight) or the limit; returns whether it happened.
function runUntil(flight, input, done, limit = 10, dt = FRAME) {
  for (let i = Math.round(limit / dt); i > 0 && !done(flight); i--) {
    stepFlight(flight, typeof input === "function" ? input(flight) : input, dt);
  }
  return done(flight);
}
const autopilot = (f) => {
  const target = f.route[f.delivered];
  return { x: target.x - f.x, z: target.z - f.z };
};

test("starts at the pad with a full clock and one cell on the first leg", () => {
  const f = startFlight(ROUTE, true);
  assert.deepEqual(f, {
    x: 0,
    z: 32,
    vx: 0,
    vz: 0,
    elapsed: 0,
    timeLeft: 45,
    score: 0,
    delivered: 0,
    dwell: 0,
    boost: 0,
    cells: [{ x: 0, z: 20 }],
    route: ROUTE,
    status: "playing",
    timed: true,
    night: false,
  });
});

test("30 Hz, 60 Hz and 4 Hz frames fly the same path", () => {
  const legs = [
    [NORTH, 1.5],
    [{ x: -1, z: -1 }, 1],
    [IDLE, 0.5],
    [{ x: 0.4, z: 0.2 }, 1],
  ];
  const fly = (dt) => {
    const f = startFlight(ROUTE, true);
    for (const [input, seconds] of legs) run(f, input, seconds, dt);
    return f;
  };
  const reference = fly(1 / 60);
  assert.ok(reference.score > 0, "path should exercise scoring");
  for (const dt of [1 / 30, 1 / 4]) {
    const f = fly(dt);
    for (const key of ["x", "z", "vx", "vz", "elapsed", "timeLeft", "boost", "dwell"])
      near(f[key], reference[key], 1e-6, key);
    assert.equal(f.score, reference.score);
    assert.equal(f.delivered, reference.delivered);
  }
});

test("accelerates quickly, caps diagonals at top speed and brakes on release", () => {
  const f = startFlight(FAR, true);
  run(f, { x: -1, z: -1 }, 0.35);
  assert.ok(speedOf(f) > 11, `slow launch: ${speedOf(f)}`);
  run(f, { x: -1, z: -1 }, 1);
  assert.ok(speedOf(f) <= 12 + 1e-9);
  near(f.vx, f.vz, 1e-9, "diagonal");
  run(f, IDLE, 0.3);
  assert.ok(speedOf(f) < 0.5, `slow brake: ${speedOf(f)}`);
});

test("partial analog input flies proportionally slower", () => {
  const f = startFlight(FAR, true);
  run(f, { x: -0.5, z: 0 }, 1.5);
  near(speedOf(f), 6, 0.01, "half stick");
});

test("a cell gives 25 points and a 2.1 s speed boost, never time", () => {
  const f = startFlight([stop(0, -24)], true); // cell at z = 4
  assert.ok(runUntil(f, NORTH, (s) => s.boost > 0));
  assert.equal(f.score, 25);
  assert.deepEqual(f.cells, []);
  near(f.boost, 2.1, 0.02, "boost");
  near(f.timeLeft + f.elapsed, 45, 1e-6, "clock");

  run(f, NORTH, 0.7);
  assert.ok(speedOf(f) > 17 && speedOf(f) <= 18 + 1e-9, `boosted speed: ${speedOf(f)}`);

  run(f, IDLE, 1.5);
  assert.equal(f.boost, 0);
  assert.equal(f.score, 25);
});

test("delivery takes 0.33 s in the ring and opens the next cell", () => {
  const f = startFlight([stop(0, 32), stop(20, 12)], true);
  run(f, IDLE, 0.3);
  assert.equal(f.delivered, 0);
  near(f.dwell, 0.3 / 0.33, 0.01, "dwell");
  run(f, IDLE, 0.05);
  assert.equal(f.delivered, 1);
  assert.equal(f.dwell, 0);
  assert.equal(f.score, 125); // the cell for a zero-length leg sits on the pad
  assert.deepEqual(f.cells, [{ x: 10, z: 22 }]);
});

test("leaving the ring resets dwell", () => {
  const f = startFlight([stop(0, 32)], true);
  run(f, IDLE, 0.2);
  assert.ok(f.dwell > 0);
  f.x = -30;
  stepFlight(f, IDLE, FRAME);
  assert.equal(f.dwell, 0);
  assert.equal(f.delivered, 0);
});

test("an uncollected cell is replaced by the next leg's cell", () => {
  const f = startFlight([stop(0, 0), stop(20, 0)], true);
  f.x = 0;
  f.z = 0; // skip straight to the stop
  assert.ok(runUntil(f, IDLE, (s) => s.delivered === 1, 1));
  assert.equal(f.score, 100);
  assert.deepEqual(f.cells, [{ x: 10, z: 0 }]);
});

test("holding a key through a stop still delivers, centered or offset, boosted or not", () => {
  for (const offset of [0, 2, -3.5]) {
    for (const boosted of [true, false]) {
      const f = startFlight([stop(offset, 0), stop(offset, -26)], true);
      if (!boosted) f.cells = [];
      assert.ok(
        runUntil(f, NORTH, (s) => s.dwell > 0),
        "reaches the ring",
      );
      assert.equal(f.boost > 0, boosted);
      assert.ok(
        runUntil(f, NORTH, (s) => s.delivered === 1, 0.4),
        `offset ${offset}, boosted ${boosted}`,
      );
      assert.ok(Math.hypot(f.x - offset, f.z) <= 3.8);
    }
  }
});

test("stays inside the map and slides along its edges", () => {
  const corners = [
    [1, 1, 42, 48],
    [-1, -1, -42, -28],
    [-1, 1, -42, 48],
  ];
  for (const [x, z, edgeX, edgeZ] of corners) {
    const f = startFlight([stop(30, 0)], true);
    run(f, { x, z }, 12);
    assert.deepEqual([f.x, f.z, f.vx, f.vz], [edgeX, edgeZ, 0, 0]);
  }
  const f = startFlight(FAR, true);
  run(f, { x: 0, z: 1 }, 3);
  run(f, { x: -1, z: 1 }, 1);
  assert.equal(f.z, 48);
  assert.equal(f.vz, 0);
  assert.ok(f.vx < -8, "keeps moving along the wall");
});

test("loses exactly when the clock runs out", () => {
  for (const dt of [1 / 60, 1 / 30, 0.25]) {
    const f = startFlight(FAR, true);
    run(f, IDLE, 44.5, dt);
    assert.equal(f.status, "playing");
    run(f, IDLE, 1, dt);
    assert.equal(f.status, "lost");
    assert.equal(f.timeLeft, 0);
    near(f.elapsed, 45, 1e-6, "elapsed");
    assert.equal(f.score, 0);
  }
});

test("untimed play never expires and pays no time bonus", () => {
  const f = startFlight([stop(0, 0)], false);
  run(f, IDLE, 60);
  assert.equal(f.status, "playing");
  assert.equal(f.timeLeft, 45);
  near(f.elapsed, 60, 1e-6, "elapsed");
  assert.ok(runUntil(f, NORTH, (s) => s.status === "won"));
  assert.equal(f.score, 125);
});

test("a full route wins at once with a single time bonus", () => {
  const f = startFlight(ROUTE, true);
  let cells = 0;
  while (f.status === "playing") {
    const before = f.boost;
    stepFlight(f, autopilot(f), FRAME);
    if (f.boost > before) cells++;
  }
  assert.equal(f.status, "won");
  assert.equal(f.delivered, 5);
  assert.ok(f.timeLeft > 0);
  assert.deepEqual(f.cells, []);
  assert.equal(f.score, 500 + 25 * cells + Math.floor(f.timeLeft * 10));
});

test("finished flights never change", () => {
  const won = startFlight([stop(0, 32)], true);
  run(won, IDLE, 1);
  assert.equal(won.status, "won");
  const lost = startFlight(FAR, true);
  run(lost, IDLE, 46);
  assert.equal(lost.status, "lost");
  for (const f of [won, lost]) {
    const snapshot = structuredClone(f);
    run(f, { x: 1, z: 1 }, 2);
    assert.deepEqual(f, snapshot);
  }
});

test("the night shift gives exactly 30 seconds and its own route", () => {
  const f = startFlight(FAR, true, true);
  assert.equal(f.night, true);
  assert.equal(f.timeLeft, 30);
  run(f, IDLE, 29.5);
  assert.equal(f.status, "playing");
  run(f, IDLE, 1);
  assert.equal(f.status, "lost");
  const practice = startFlight(FAR, false, true);
  run(practice, IDLE, 31);
  assert.equal(practice.status, "playing");
});
