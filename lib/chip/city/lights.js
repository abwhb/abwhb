import * as T from "three";
import { texture } from "./world.js";

function vignette(opacity) {
  return texture(96, 96, (c, w, h) => {
    const glow = c.createRadialGradient(48, 48, 0, 48, 48, 48);
    glow.addColorStop(0, "rgba(255,255,255," + opacity + ")");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);
  });
}

export function droneShade(body) {
  const shade = new T.Mesh(
    new T.PlaneGeometry(7, 7),
    new T.MeshBasicMaterial({ map: vignette(0.85), transparent: true, depthWrite: false, color: 0x181424 }),
  );
  shade.rotation.x = -Math.PI / 2;
  shade.position.y = -0.84;
  body.add(shade);
}

export function streetLights(scene, body, sun, sky, bounce) {
  const group = new T.Group();
  scene.add(group);
  const { windows, lamps } = scene.userData.lights;
  const matrix = new T.Matrix4();
  const lights = (geometry, material, list) => {
    const mesh = new T.InstancedMesh(geometry, material, list.length);
    list.forEach(([x, y, z], i) => mesh.setMatrixAt(i, matrix.makeTranslation(x, y, z)));
    group.add(mesh);
  };
  lights(new T.PlaneGeometry(0.8, 0.52), new T.MeshBasicMaterial({ color: 0xffcc75 }), windows);
  lights(new T.SphereGeometry(0.155, 6, 4), new T.MeshBasicMaterial({ color: 0xfff3c3 }), lamps);
  const glow = new T.MeshBasicMaterial({
    map: vignette(0.7),
    transparent: true,
    color: 0xffb949,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  lights(new T.PlaneGeometry(2, 2).rotateX(-0.74).rotateY(0.44), glow, lamps);
  lights(
    new T.PlaneGeometry(5.5, 5.5).rotateX(-Math.PI / 2),
    glow,
    lamps.map(([x, , z]) => [x, 0.25, z]),
  );
  const signs = new Set(),
    drone = new Map();
  scene.traverse((o) => {
    if (o.material?.map && o.material.alphaTest > 0) signs.add(o.material);
  });
  body.traverse((o) => {
    if (o.material?.isMeshStandardMaterial)
      drone.set(o.material, [o.material.emissive.clone(), o.material.emissiveIntensity]);
  });
  let dark;
  return (night) => {
    if (night === dark) return;
    dark = night;
    group.visible = night;
    scene.userData.redRoof.emissive.set(night ? 0xd62443 : 0x000000);
    sun.color.set(night ? 0x9aabff : 0xffefdc);
    sun.intensity = night ? 0.85 : 2.93;
    sky.color.set(night ? 0x8a8cfe : 0xfffaff);
    sky.groundColor.set(night ? 0xc56892 : 0xd2c6ba);
    sky.intensity = night ? 0.59 : 1.72;
    bounce.color.set(night ? 0xa75699 : 0xb8dfff);
    bounce.intensity = night ? 0.5 : 0.54;
    for (const m of signs) {
      m.emissiveMap = m.map;
      m.emissive.setScalar(night ? 0.65 : 0);
      m.needsUpdate = true;
    }
    for (const [m, [color, intensity]] of drone) {
      m.emissive.copy(night ? m.color : color);
      m.emissiveIntensity = night ? 0.82 : intensity;
    }
  };
}
