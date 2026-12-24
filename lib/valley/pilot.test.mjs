import assert from "node:assert/strict";
import test from "node:test";
import { places } from "../../content/valley.ts";
import { start, fly, closest, autopilot, trip, nextIndex } from "./pilot.ts";
import { roof } from "../chip/city/roofs.js";
import { exhibit } from "../chip/city/exhibits.js";
import * as T from "three";
test("every stop has one address and one block", () => {
  assert.equal(places.length, 30);
  for (const key of [(p) => p.id, (p) => p.x + "," + p.z, (p) => p.model]) {
    assert.equal(new Set(places.map(key)).size, 30);
  }
  for (const p of places) {
    assert.ok([-33, -11, 11, 33].includes(p.x) && p.z >= -60 && p.z <= 80 && p.z % 20 === 0);
    assert.ok(p.z !== 0 || Math.abs(p.x) > 11);
  }
});
test("the full tour reaches every place at varied frame rates", () => {
  for (const dt of [1 / 24, 1 / 60, 1 / 120]) {
    let i = 0;
    const p = start();
    for (let j = 0; j < places.length; j++) {
      const leg = trip(p, places[i], false);
      while (!autopilot(p, leg, dt)) assert.ok(leg.elapsed <= 3.25);
      assert.equal(closest(p, places)?.id, places[i].id);
      assert.equal(Math.hypot(p.vx, p.vz), 0);
      i = nextIndex(i, places.length);
    }
    assert.equal(i, 0);
  }
});
test("manual control stays in the city and brakes", () => {
  const p = start();
  for (let i = 0; i < 800; i++) fly(p, { x: 1, z: -1 }, 1 / 60);
  assert.equal(p.x, 43);
  assert.equal(p.z, -68);
  for (let i = 0; i < 120; i++) fly(p, { x: 0, z: 0 }, 1 / 60);
  assert.ok(Math.hypot(p.vx, p.vz) < 0.01);
});
test("reduced motion lands directly", () => {
  const p = start();
  assert.ok(autopilot(p, trip(p, places[4], true), 0));
  assert.equal(closest(p, places), places[4]);
});
test("all additional roof exhibits are animated, finite and fit the building", () => {
  let animated = 0,
    commissioned = 0;
  for (const p of places) {
    const kit = roof(p.model);
    if (!kit) continue;
    animated++;
    if (exhibit(T, p.model)) commissioned++;
    for (let i = 0; i < 30; i++) {
      kit.animate(i * 0.3);
      const bounds = new T.Box3().setFromObject(kit.root, true);
      const size = bounds.getSize(new T.Vector3());
      assert.ok(
        size.x < 11.8 && size.y < 5.2 && size.z < 8.2 && bounds.min.y > -0.3,
        p.name + " " + JSON.stringify(bounds),
      );
    }
  }
  assert.equal(commissioned, 6);
  assert.equal(animated, 20);
});
