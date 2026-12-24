import * as T from "three";
import { blocks } from "./blocks.js";
import { title } from "./title.js";
import { mobility } from "./motion.js";
import { resetSeed } from "./world.js";
import { streetLights, droneShade } from "./lights.js";
import { courier } from "./drone.js";
import { yaw, sn, cs, sinE, cosE, height } from "./view.js";

// A fixed sun lets us bake the streets' shadows only once per WebGL context.
export function makeCity(canvas, district) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 280);
  scene.background = new T.Color(0xa6c6dc);
  const sun = new T.DirectionalLight(0xffefdc, 2.93);
  sun.position.set(-35, 67, 39);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -74, right: 74, bottom: -74, top: 74, near: 1, far: 180 });
  if (district) {
    sun.target.position.z = 10;
    Object.assign(sun.shadow.camera, { left: -106, right: 106, bottom: -106, top: 106, far: 205 });
  }
  sun.shadow.camera.updateProjectionMatrix();
  const res = Math.min(renderer.capabilities.maxTextureSize, window.innerWidth < 800 ? 2048 : 4096);
  sun.shadow.mapSize.set(res, res);
  sun.shadow.bias = -0.00016;
  sun.shadow.normalBias = 0.036;
  sun.shadow.radius = 1.6;
  const bounce = new T.DirectionalLight(0xb8dfff, 0.54);
  bounce.position.set(30, 27, -10);
  const sky = new T.HemisphereLight(0xfffaff, 0xd2c6ba, 1.72);
  scene.add(sun, sun.target, bounce, sky);
  resetSeed();
  const animate = blocks(scene, district);
  title(scene, district?.skyline);
  const traffic = mobility(scene);
  const drone = courier(T);
  const body = new T.Group();
  body.add(drone.root);
  droneShade(body);
  const shift = streetLights(scene, body, sun, sky, bounce);
  scene.add(body);
  drone.root.traverse((o) => {
    o.castShadow = false;
  });
  const packageMesh = new T.Group();
  const parcel = new T.Mesh(new T.BoxGeometry(1.18, 0.86, 1.05), new T.MeshLambertMaterial({ color: 0xf5b151 }));
  const band = new T.Mesh(new T.BoxGeometry(0.24, 0.89, 1.07), new T.MeshLambertMaterial({ color: 0x754435 }));
  packageMesh.add(parcel, band);
  scene.add(packageMesh);
  let heading = yaw - 0.29,
    prior = 0,
    width = 0,
    high = 0;
  function draw(v, s, t, still, drop) {
    const { x, y, z, w, h, span, pilot, menu } = v;
    if (w !== width || h !== high) {
      const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2100000 / (w * h)));
      renderer.setSize(Math.round(w * scale), Math.round(h * scale), false);
      width = w;
      high = h;
    }
    camera.position.set(x + 129 * sn * cosE, y + 129 * sinE, z + 129 * cs * cosE);
    camera.lookAt(x, y, z);
    Object.assign(camera, {
      left: -span / 2,
      right: span / 2,
      top: (span * h) / w / 2,
      bottom: (-span * h) / w / 2,
    });
    camera.updateProjectionMatrix();
    shift(s.night);
    const speed = Math.hypot(s.vx, s.vz);
    if (menu) heading = yaw - 0.37 + (still ? 0 : 0.16 * Math.sin(t * 0.88));
    else if (speed > 0.3) {
      const r = Math.atan2(s.vx, s.vz) - heading;
      heading += Math.atan2(Math.sin(r), Math.cos(r)) * (1 - Math.exp(-17 * Math.min(0.2, t - prior)));
    }
    prior = t;
    if (district && speed < 0.3) {
      const delta = yaw - 0.37 - heading;
      heading += Math.atan2(Math.sin(delta), Math.cos(delta)) * (still ? 1 : 0.08);
    }
    body.rotation.y = heading;
    body.scale.setScalar(
      v.size ?? (menu ? Math.min(3.5, span * (w / h > 1.12 ? 0.042 : 0.063)) : Math.max(1.22, 14 / v.px)),
    );
    body.position.set(pilot.x, height + (still ? 0 : Math.sin(3.5 * t) * (menu ? 0.39 : 0.12)), pilot.z);
    drone.animate(still ? 0 : t, menu ? 0.16 : Math.min(speed / 16, 1), !menu && s.boost > 0, menu ? 0 : s.dwell);
    packageMesh.visible = !!drop;
    if (drop) {
      packageMesh.position.set(drop.x, height - 1.2 - drop.age ** 2 * 17, drop.z);
      packageMesh.rotation.y = drop.age * 4;
    }
    animate(10 + (still ? 0 : t));
    traffic(still ? 0 : t);
    renderer.render(scene, camera);
  }
  function dispose() {
    const resources = new Set();
    scene.traverse((o) => {
      if (o.isInstancedMesh) resources.add(o);
      if (o.geometry) resources.add(o.geometry);
      if (o.material)
        for (const m of [o.material].flat()) {
          resources.add(m);
          if (m.map) resources.add(m.map);
        }
    });
    resources.forEach((r) => r.dispose());
    sun.shadow.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
