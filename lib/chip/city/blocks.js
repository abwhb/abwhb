import * as T from "three";
import {
  grp,
  part,
  box,
  round,
  pillar,
  ball,
  pine,
  beam,
  texture,
  print,
  clamp,
  smooth,
  pi,
  batch,
  combine,
  pick,
  rnd,
} from "./world.js";
const tar = 0x343438,
  white = 0xf3f0e1,
  stone = 0xd2cbc0,
  black = 0x242830,
  leaf = [0x568630, 0x468936, 0x347747, 0x76a140, 0x40752c, 0x517f38, 0x97b74c];
function tile(p, c, x, y, z, w, d, r = 1.18, h = 0.07) {
  const s = new T.Shape(),
    a = w / 2,
    b = d / 2;
  s.moveTo(a - r, b);
  s.quadraticCurveTo(a, b, a, b - r);
  s.lineTo(a, -b + r);
  s.quadraticCurveTo(a, -b, a - r, -b);
  s.lineTo(-a + r, -b);
  s.quadraticCurveTo(-a, -b, -a, -b + r);
  s.lineTo(-a, b - r);
  s.quadraticCurveTo(-a, b, -a + r, b);
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 6 });
  g.rotateX(-pi / 2);
  return part(p, g, c, x, y, z);
}
function tree(p, x, z, r = 1, narrow = false) {
  const k = pick(leaf);
  pillar(p, 0x61503a, x, 0.81 * r, z, 0.16 * r, 1.65 * r);
  if (narrow) {
    pine(p, k, x, 1.83 * r, z, 0.87 * r, 3.3 * r);
    pine(p, 0x255833, x, 1.37 * r, z, 0.95 * r, 2 * r);
  } else {
    for (let j = 0; j < 3; j++) {
      let a = j * 2.1 + x;
      ball(
        p,
        j ? pick([0x4a7827, 0x69a03b, k]) : k,
        x + Math.cos(a) * r * 0.34,
        r * (1.68 + j * 0.24),
        z + 0.35 * r * Math.sin(a),
        r * 1.39,
        r * (1.16 + rnd() * 0.86),
        r * 1.44,
        0,
      ).rotation.y = a;
    }
  }
}
function light(p, x, y, z, kind) {
  const positions = p.parent.userData.lights;
  if (positions) positions[kind].push([x + p.position.x, y + p.position.y, z + p.position.z]);
}
function lamp(p, x, z, ang = 0) {
  light(p, x + 0.71 * Math.sin(ang), 2.78, z + 0.71 * Math.cos(ang), "lamps");
  const a = grp(p, x, 0.045, z);
  a.rotation.y = ang;
  pillar(a, 0x484a48, 0, 1.27, 0, 0.088, 2.54);
  pillar(a, 0x3b3b39, 0, 0.29, 0, 0.157, 0.57);
  beam(a, 0x494c4d, [0, 2.52, 0], [0, 2.78, 0.57], 0.08);
  box(a, 0x292d2b, 0, 2.8, 0.71, 0.198, 0.106, 0.54);
  box(a, white, 0, 2.74, 0.69, 0.156, 0.06, 0.42);
}
function cross(p, x, z) {
  for (let a = 0; a < 4; a++) {
    const k = grp(p, x, 0, z);
    k.rotation.y = (pi / 2) * a;
    for (let j = -3; j <= 3; j++) box(k, 0xe8e5d3, j * 0.46, 0.003, 3.06, 0.233, 0.018, 0.84);
    box(k, 0xe8e5d3, -1.07, 0.003, 3.84, 1.82, 0.021, 0.128);
  }
}
function patio(p, x, z, n = 3) {
  for (let j = 0; j < n; j++) {
    const a = grp(p, x + j * 1.94, 0, z),
      c = pick([0xf8b123, 0xf45831, 0xb6242b, 0x287bbc]);
    pillar(a, 0x544734, 0, 0.74, 0, 0.07, 1.48);
    pillar(a, 0xe0caac, 0, 0.52, 0, 0.88, 0.11);
    pine(a, c, 0, 1.46, 0, 1.63, 0.37);
    for (let k = 0; k < 3; k++) {
      const x = 0.67 * Math.cos((2 * pi * k) / 3),
        z = 0.67 * Math.sin((2 * pi * k) / 3);
      pillar(a, 0x362d27, x, 0.17, z, 0.16, 0.32);
      pillar(a, c, x, 0.34, z, 0.38, 0.104);
    }
  }
}
function court(p, x, z) {
  box(p, 0x37896c, x, 0.115, z, 7.15, 0.054, 4.62);
  box(p, 0x276ca4, x, 0.148, z, 6.51, 0.025, 3.34);
  for (let k of [-1, 1]) {
    for (let zz of [1.64, 1.26]) box(p, white, x, 0.17, z + k * zz, 6.52, 0.02, 0.055);
    for (let xx of [3.23, 1.77]) box(p, white, x + k * xx, 0.17, z, 0.05, 0.02, 3.31);
  }
  box(p, white, x, 0.17, z, 3.58, 0.02, 0.046);
  box(p, black, x, 0.4, z, 0.044, 0.52, 3.57);
  box(p, white, x, 0.67, z, 0.06, 0.053, 3.6);
}
function solar(p, x, h, z, n = 3) {
  for (let i = 0; i < n; i++) {
    box(p, 0x7b817f, x + i * 1.39, h + 0.12, z, 1.36, 0.14, 2.41);
    for (let a = 0; a < 2; a++)
      for (let b = 0; b < 3; b++)
        box(
          p,
          pick([0x263954, 0x2a4870, 0x20375c]),
          x + i * 1.39 + (a - 0.5) * 0.64,
          h + 0.215,
          z + (b - 1) * 0.772,
          0.61,
          0.053,
          0.739,
        );
  }
}
function vents(p, x, h, z, n) {
  for (let a = 0; a < n; a++) {
    let k = x + 1.35 * a;
    box(p, 0xc8c7bf, k, h + 0.25, z, 1.13, 0.56, 1.3);
    pillar(p, 0x566369, k, h + 0.546, z, 0.93, 0.094);
    pillar(p, 0x323735, k, h + 0.608, z, 0.75, 0.05);
    pillar(p, 0x767e81, k, h + 0.63, z, 0.19, 0.06);
    for (let j = 0; j < 3; j++)
      box(p, 0x696964, k, h + 0.64, z, 0.064, 0.035, 0.72).rotation.y = (Math.PI * j) / 3;
  }
}
const info = {
  Claude: ["#1d1917", "#ffffff", "#da6d47", "Claude Code"],
  OpenAI: ["#faf9f2", "#111a1d", "#111a1d", "OpenAI"],
  DeepMind: ["#fafafa", "#244667", null, "DeepMind"],
  Gemini: ["#ffffff", "#2554b4", "#2c84dc", "Gemini"],
  Meta: ["#efefec", "#112437", "#1275e0", "Meta"],
  NVIDIA: ["#f2f3ea", "#15191a", "#6aa602", "NVIDIA"],
  Google: ["#f4f2ed", "#4285f4", "#f5b606", "Google"],
  Grok: ["#0f1315", "#f3f5f8", "#e1f5ff", "Grok"],
  Cursor: ["#f4f5ee", "#111111", "#191917", "CURSOR"],
  Vercel: ["#12141a", "#ffffff", "#ffffff", "Vercel"],
  Replit: ["#fcf8f3", "#19191b", "#ff452c", "Replit"],
  Apple: ["#dedddc", "#212329", "#1e2426", "Mac mini"],
  Mistral: ["#f2eedc", "#282728", "#ed670b", "Mistral"],
  SpaceX: ["#18242d", "#fcfcfe", "#ffffff", "S P A C E X"],
  Anthropic: ["#201e1b", "#fcf9ec", null, "ANTHROPIC"],
  Codex: ["#222c42", "#ffffff", "#4498ff", "Codex"],
  Supabase: ["#182e2c", "#fff", "#43df96", "supabase"],
  Figma: ["#fbfbf7", "#15151b", "#f84226", "Figma"],
  Waymo: ["#203449", "#fdfdfd", "#2ec7b4", "WAYMO"],
  Eleven: ["#f3f3ec", "#191919", null, "IIElevenLabs"],
  Adobe: ["#dd2421", "#ffffff", null, "Adobe"],
  Amazon: ["#172438", "#ffb529", null, "amazon"],
  Intel: ["#0674c8", "#ffffff", null, "intel"],
  Netflix: ["#17191a", "#ff2133", null, "NETFLIX"],
  Stripe: ["#5645e7", "#ffffff", null, "stripe"],
  Microsoft: ["#ffffff", "#262d41", null, "Microsoft"],
  Tesla: ["#aa142a", "#ffffff", null, "T E S L A"],
  Perplexity: ["#0b5556", "#ecffff", null, "perplexity"],
  Salesforce: ["#067db6", "#ffffff", null, "salesforce"],
  Linear: ["#282746", "#ffffff", null, "Linear"],
  GitHub: ["#211e27", "#ffffff", null, "GitHub"],
  Spotify: ["#111111", "#22d879", null, "Spotify"],
  xAI: ["#15161a", "#ffffff", null, "xAI"],
};
function mark(c, n, k) {
  c.fillStyle = c.strokeStyle = k;
  c.lineWidth = 10;
  const poly = (...pts) => {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fill();
  };
  if (n === "Claude") {
    for (let i = 0; i < 15; i++) {
      c.rotate((2 * pi) / 15);
      poly([0, -12], [61, -6], [61, 5], [0, 8]);
    }
  } else if (n === "OpenAI") {
    c.lineJoin = "round";
    c.lineWidth = 10;
    for (let j = 0; j < 6; j++) {
      c.rotate(pi / 3);
      c.beginPath();
      c.moveTo(-17, 11);
      c.lineTo(-17, -26);
      c.bezierCurveTo(-16, -71, 50, -55, 33, -17);
      c.stroke();
    }
  } else if (n === "Meta") {
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(91, -135, 85, 136, 0, 0);
    c.bezierCurveTo(-85, -136, -91, 135, 0, 0);
    c.lineWidth = 17;
    c.stroke();
  } else if (n === "Gemini" || n === "Codex") {
    const gr = c.createLinearGradient(-47, -52, 39, 50);
    gr.addColorStop(0, "#e05682");
    gr.addColorStop(0.48, "#6758ea");
    gr.addColorStop(1, "#278cff");
    c.fillStyle = gr;
    c.beginPath();
    c.moveTo(0, -63);
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo(8, -9, 63, 0);
      c.rotate(pi / 2);
    }
    c.fill();
  } else if (n === "NVIDIA") {
    c.fillRect(-65, -48, 130, 96);
    c.strokeStyle = "#fff";
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-53, 1);
    c.quadraticCurveTo(-6, -56, 49, -2);
    c.quadraticCurveTo(5, 50, -36, 3);
    c.quadraticCurveTo(-4, -34, 21, 1);
    c.lineTo(-6, 2);
    c.stroke();
  } else if (n === "Replit") {
    for (let j = 0; j < 3; j++) {
      c.beginPath();
      c.roundRect(j === 1 ? 0 : -53, (j - 1) * 38 - 19, 56, 38, 7);
      c.fill();
    }
  } else if (n === "Vercel") poly([0, -52], [59, 48], [-59, 48]);
  else if (n === "Supabase") poly([-3, -62], [-3, 0], [51, 0], [-3, 60], [-3, 10], [-54, 10]);
  else if (n === "Grok") {
    c.beginPath();
    c.arc(0, 0, 43, -1.04, 4.74);
    c.stroke();
    poly([-58, 57], [19, -40], [63, -63], [-19, 41]);
  } else if (n === "Waymo") {
    c.lineWidth = 19;
    c.beginPath();
    c.moveTo(-56, -35);
    c.lineTo(-30, 40);
    c.lineTo(0, -19);
    c.lineTo(31, 40);
    c.lineTo(59, -35);
    c.stroke();
  } else if (n === "Figma") {
    for (let i = 0; i < 5; i++) {
      c.fillStyle = ["#f14421", "#f46b69", "#874de1", "#34b0fa", "#16b777"][i];
      c.beginPath();
      c.arc(-20 + (i % 2) * 40, (Math.floor(i / 2) - 1) * 40, 20, 0, pi * 2);
      c.fill();
    }
  } else if (n === "Cursor") {
    poly([0, -60], [54, -32], [4, -3], [-48, -32]);
    poly([55, -23], [55, 34], [4, 60]);
    poly([-53, -23], [-2, 1], [-2, 58], [-53, 31]);
  } else if (n === "Apple") {
    for (let i = -1; i < 2; i += 2) {
      c.beginPath();
      c.ellipse(i * 16, 9, 28, 43, -i * 0.34, 0, pi * 2);
      c.fill();
    }
    c.beginPath();
    c.ellipse(6, -47, 10, 20, 0.74, 0, pi * 2);
    c.fill();
    c.fillStyle = "#dedddc";
    c.beginPath();
    c.arc(46, 0, 17, 0, pi * 2);
    c.fill();
  } else if (n === "Mistral") {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        if (i === 0 || i === 4 || (i === j && i < 3) || (j === 4 - i && i > 2)) {
          c.fillStyle = ["#ffd65b", "#ffaf27", "#ef8429", "#ea5a2c", "#dd391d"][j];
          c.fillRect(i * 23 - 57, j * 23 - 57, 23, 23);
        }
      }
  }
}
const plates = new Map();
function branding(n, aspect = 5) {
  let key = n + "/" + aspect.toFixed(1);
  if (plates.has(key)) return plates.get(key);
  const [bg, fg, accent, word] = info[n];
  const txt = texture(Math.round(96 * aspect), 96, (c, w, h) => {
    c.scale(0.5, 0.5);
    w *= 2;
    h *= 2;
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    const icon = !!accent && !["Google", "SpaceX"].includes(n);
    if (icon) {
      c.save();
      c.translate(96, h / 2);
      mark(c, n, accent);
      c.restore();
    }
    c.fillStyle = fg;
    c.font =
      (["Claude", "Google"].includes(n) ? "bold 139px " : "bold 148px ") +
      (n === "Claude" ? "Times New Roman" : "Helvetica Neue");
    const measured = c.measureText(word).width;
    c.translate(icon ? 175 : 36, h / 2);
    c.scale((w - (icon ? 210 : 72)) / measured, 1);
    if (n === "Google") {
      [...word].forEach((ch, i) => {
        c.fillStyle = ["#4285f4", "#db4437", "#f4b400", "#4285f4", "#0f9d58", "#db4437"][i];
        c.fillText(ch, 0, 46);
        c.translate(c.measureText(ch).width, 0);
      });
    } else c.fillText(word, 0, 51);
  });
  plates.set(key, txt);
  return txt;
}
function sign(p, n, x, y, z, w, h, turn = 0, legs = false) {
  const o = grp(p, x, y, z);
  o.rotation.y = turn;
  if (legs)
    for (let i of [-1, 1]) {
      box(o, black, i * w * 0.375, -h * 0.59, -0.06, 0.102, h * 0.64, 0.118);
      beam(o, black, [i * w * 0.375, -0.12, -0.1], [i * w * 0.375, -h * 0.88, -1], 0.078);
    }
  box(o, info[n][0], 0, 0, 0, w, h, 0.175);
  print(o, branding(n, w / h), 0, 0, 0.097, w, h);
}
function building(p, x, z, w, d, n, style = 0) {
  const a = grp(p, x, 0.126, z),
    facade = [0xf3ede3, 0x9d6349, 0xc2c1bc, 0x354956, 0xf4f0e4, 0x22262c, 0xf4f6eb][style];
  const height = n * 1.27;
  box(a, facade, 0, height * 0.5, 0, w - 0.2, height, d - 0.2);
  const bands = [0x43727e, 0x405467, 0x588796, 0x254858, 0x425e65, 0x182126, 0x39707d];
  for (let l = 0; l < n; l++) {
    let b = l * 1.27;
    for (let i = 0; i < Math.floor(w / 1.25); i++) {
      if (Math.sin((x + p.position.x + i) * 14.3 + z + 32.7 * l) > 0.14)
        light(p, x - w / 2 + ((i + 0.5) * w) / Math.floor(w / 1.25), b + 0.86, z + d / 2 + 0.035, "windows");
    }
    box(a, bands[style], 0, b + 0.71, 0, w, 0.945, d);
    box(a, l === 0 ? 0xb8b4a8 : facade, 0, b + 1.21, 0, w + 0.12, 0.213, d + 0.12);
    if (l % 2 === 0 || style === 1) box(a, 0x243637, 0, b + 0.97, 0, w + 0.014, 0.049, d + 0.014);
  }
  for (const axis of [0, 1]) {
    let span = axis ? d : w,
      m = Math.ceil(span / 1.18);
    for (let j = 0; j <= m; j++) {
      const off = -span * 0.5 + (j * span) / m;
      box(
        a,
        j % 4 === 0 || style === 1 ? facade : 0x85928b,
        axis ? w * 0.5 : off,
        height * 0.5,
        axis ? off : d * 0.5,
        axis ? 0.082 : style === 1 ? 0.17 : 0.082,
        height,
        axis ? (style === 1 ? 0.19 : 0.089) : 0.072,
      );
    }
  }
  box(a, style === 5 ? 0x292b32 : 0xcbc9bf, 0, height + 0.107, 0, w + 0.21, 0.232, d + 0.21);
  box(a, style === 5 ? 0x1d232c : 0xa8a8a3, 0, height + 0.235, 0, w - 0.39, 0.032, d - 0.39);
  box(a, 0x151f29, 0, 0.64, d * 0.5 + 0.09, 1.96, 1.23, 0.16);
  box(a, facade, 0, 1.36, d * 0.5 + 0.42, 2.48, 0.16, 1.24);
  for (let i of [-1, 1]) box(a, facade, 0.963 * i, 0.624, d * 0.5 + 0.852, 0.089, 1.23, 0.089);
  return grp(a, 0, height + 0.249, 0);
}
import { observatory, vehicle } from "./miniatures.js";
import { rig } from "./world.js";
const fleet = new Map();
export function model(kind, color) {
  const key = kind + color;
  if (!fleet.has(key)) {
    const v = vehicle(T, kind, color);
    rig(v);
    fleet.set(key, v);
  }
  return fleet.get(key).clone();
}
function pads(p, x, z, turn = 0, count = 6) {
  const a = grp(p, x, 0.135, z);
  a.rotation.y = turn;
  box(a, 0x525455, 0, 0, 0, 1.35 * count + 0.52, 0.06, 2.72);
  for (let i = 0; i <= count; i++) {
    const off = (i - count / 2) * 1.35;
    box(a, white, off, 0.048, 0, 0.039, 0.018, 2.53);
    if (i < count && rnd() > 0.27) {
      let c = pick([0xeee9de, 0xc53937, 0x76818e, 0x237f89, 0x4d7896, 0xcdad2e, 0x3f5659]);
      let v = model("sedan", c);
      a.add(v);
      v.position.set(off + 0.67, 0.04, 0);
      v.rotation.y = pi / 2;
    }
  }
}
function pin(p, x, z, size = 1) {
  let base = grp(p, x, 0, z);
  base.scale.setScalar(size);
  for (let i = 0; i < 6; i++) {
    const a = (pi * i) / 3;
    box(base, 0x37342e, Math.cos(a) * 0.28, 0.25, Math.sin(a) * 0.28, 0.08, 0.43, 0.084);
  }
  pillar(base, 0xe8ebd8, 0, 0.5, 0, 1.16, 0.15);
}
function newPark(p) {
  for (let i = 0; i < 19; i++) tree(p, rnd() * 15 - 7.5, rnd() * 11 - 5.5, 0.65 + rnd() * 0.86, i % 3 === 0);
  pillar(p, 0xe8e4d4, 0, 0.14, 0, 6.72, 0.32, 4.25);
  pillar(p, 0x499bbe, 0, 0.327, 0, 6.17, 0.18, 3.91);
  box(p, 0xe6d4b5, 0, 0.11, 0, 1.12, 0.07, 14.46);
}
function special(p, name, scene, fx) {
  function grow(obj, t0, duration, squash = false) {
    const parent = obj.parent;
    parent.updateWorldMatrix(true, false);
    const o = grp(scene);
    o.position.setFromMatrixPosition(parent.matrixWorld);
    obj.removeFromParent();
    o.add(obj);

    fx.push((t) => {
      const u = clamp((t - t0) / duration),
        k = smooth(u);
      let rise = k + 0.079 * Math.sin(pi * u * 3) * Math.sin(pi * u);
      o.scale.y = 0.001 + 0.999 * rise;
      if (squash) {
        o.scale.x = o.scale.z = 0.005 + 0.995 * rise;
      }
      o.visible = rise > 0.001;
    });
  }

  if (name === "NVIDIA") {
    const a = building(p, 0, -1.9, 13.6, 6.69, 3, 4);
    for (let i = 0; i < 5; i++) {
      const roof = part(a, new T.ConeGeometry(2.1, 1.7, 4), 0xfdfdf9, (i - 2) * 2.71, 0.8, -0.69);
      roof.rotation.y = pi / 4;
      roof.scale.z = 1.48;
      grow(roof, 0.23 + i * 0.077, 0.43);
    }
    sign(a, name, 0, 1.25, 2.5, 10.8, 2.48);
    pads(p, 0.6, 4.61, 0, 8);
  } else if (name === "Claude") {
    const a = building(p, -0.58, -0.9, 12.4, 8, 3, 1);
    sign(a, name, 0, 1.99, 2.1, 12.28, 2.45, 0, true);
    sign(a, "Anthropic", 0, -0.38, 4.15, 11.66, 1.44);
    solar(a, -4.5, 0, -1.38, 3);
    vents(a, 2, 0, -1.55, 3);
    pads(p, -2.7, 5.4, 0, 5);
    patio(p, 3.3, 4.78, 3);
  } else if (name === "Gemini") {
    const m = observatory(T);
    rig(m.root);
    p.updateWorldMatrix(true, false);
    const group = grp(scene, p.position.x, 0.176, p.position.z - 1);
    group.add(m.root);
    const sig = m.root.userData.sign;
    print(group, branding("DeepMind", 4.4), sig.x, sig.y, sig.z + 0.012, sig.width, sig.height);
    sign(group, "Gemini", 0, 3.75, 3.65, 7.02, 1.64, 0, true);
    fx.push((t) => m.animate(t * 2.29));
    for (let x of [-7, 7]) for (let z of [-4, -1, 2, 5]) tree(p, x, z, 0.9, true);
    pads(p, -1, 5.38, 0, 6);
  } else if (name === "OpenAI") {
    const a = building(p, -0.2, 0.77, 12.4, 5.21, 3, 0);
    building(p, -4.65, -3.6, 3.5, 4.33, 3, 0);
    building(p, 4.25, -3.6, 3.5, 4.33, 3, 0);
    sign(a, name, 0, 1.7, 1.26, 10.88, 2.77, 0, true);
    vents(a, -5, 0, -1.32, 2);
    solar(a, 1.23, 0, -1.08, 3);
    patio(p, -1.1, 5.55, 4);
    for (let j = 0; j < 6; j++) tree(p, -6.83 + 1.3 * j, -5.83, 0.65);
    let speech = grp(scene, p.position.x, 0, p.position.z - 3.92);
    for (let j = 0; j < 2; j++) {
      let x = j ? 3 : -3.8,
        y = j ? 7.5 : 6.3,
        clr = j ? 0x268571 : white;
      round(speech, clr, x, y, 0, 5.84, 2.76, 0.53, 0.24);
      for (let k = 0; k < 3; k++) {
        if (j) box(speech, white, x - 0.28 + k * 0.17, y - 0.6 + k * 0.56, 0.282, 3.46 + 0.69 * k, 0.177, 0.07);
        else ball(speech, 0x383a38, x + (k - 1) * 1.31, y, 0.33, 0.58, 0.58, 0.23);
      }
      pine(speech, clr, x - 0.8, y - 1.66, 0, 1.17, 1.13).rotation.x = pi;
    }
    fx.push((t) => (speech.position.y = 0.28 * Math.sin(2 * t)));
  } else if (name === "Google") {
    const a = building(p, 0, -0.86, 13.05, 8, 3, 4);
    sign(a, name, 0, -0.47, 4.12, 11.35, 2.25);
    for (let i = 0; i < 4; i++) {
      const cols = [0xf1432b, 0xfabe25, 0x38a263, 0x4278e3];
      box(a, cols[i], 6.6, -2, (i - 1.5) * 1.66, 0.28, 4.26, 1.29);
    }
    for (let i = 0; i < 4; i++) {
      const colors = [0x4285f4, 0x32a853, 0xfabb05, 0xea4437];
      const bar = part(a, new T.TorusGeometry(1.64, 0.43, 10, 14, pi / 2), colors[i], -2.87, 2.08, 0);
      bar.rotation.z = (i * pi) / 2;
    }
    box(a, 0x4285f4, -2.04, 2.14, 0.2, 2, 0.69, 0.54);
    round(a, 0xe43b2d, 2.27, 1.58, -0.72, 4.31, 3.18, 0.9, 0.4);
    box(a, 0xe5e8ec, 2.27, 1.24, -0.21, 3.22, 2.38, 0.24);
    for (let s of [-1, 1]) beam(a, 0xcc3026, [2.25, 1.46, 0.045], [2.3 + s * 1.75, 2.84, 0.045], 0.49, 0.34);
    vents(a, 2.37, 0, 2.5, 3);
    patio(p, 2.13, 5.24, 3);
    tree(p, -5, 4.9, 1.12);
  } else if (name === "Meta") {
    let a = building(p, 0, 0, 13.7, 9.22, 3, 6);
    sign(a, name, 0, -0.64, 4.74, 11.3, 2.67);
    box(a, 0x81b350, 0, 0.12, 0, 13.34, 0.24, 8.93);
    for (let i = 0; i < 9; i++) tree(a, rnd() * 11.2 - 5.5, rnd() * 4 - 3.5, 0.6 + rnd() * 0.41);
    patio(a, -2, 2, 3);
    const pts = Array.from(
      { length: 49 },
      (_, i) =>
        new T.Vector3(
          3.35 * Math.cos((2 * pi * i) / 48),
          2.1 + 1.38 * Math.sin((4 * pi * i) / 48),
          -0.28 * Math.sin((2 * pi * i) / 48),
        ),
    );
    part(a, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 64, 0.335, 10, true), 0x0176ec);
  } else if (name === "Supabase") {
    const a = building(p, -1, 0, 10.85, 7.7, 2, 4);
    sign(a, name, 0, -0.72, 4, 10.4, 2.14);
    for (let x of [-2.58, 2.2]) {
      const tube = grp(a);
      let h = x > 0 ? 2.15 : 4.48;
      pillar(tube, 0x153d39, x, h * 0.5, -0.36, 4.24, h);
      for (let y = 0; y < h; y += 0.79) pillar(tube, 0x429a81, x, y, -0.36, 4.33, 0.124);
      pillar(tube, 0x11271d, x, h, -0.36, 4.38, 0.32);
      print(
        tube,
        texture(256, 256, (c) => {
          c.translate(128, 128);
          c.scale(1.72, 1.72);
          mark(c, "Supabase", "#4aed9f");
        }),
        x,
        h + 0.175,
        -0.36,
        4.09,
        4.09,
        0,
        true,
      );
      grow(tube, x > 0 ? 0.84 : 0.47, 1.5);
    }
    pads(p, -0.54, 5.61);
  } else if (name === "Replit") {
    const a = building(p, -1, -2, 11.8, 6.68, 3, 2);
    sign(a, name, -1, 2.08, 0.33, 10.9, 3.12, 0, true);
    vents(a, 1, 0, 2.12, 3);
    court(p, 0.75, 4.18);
    for (let i = 0; i < 3; i++) {
      const x = i === 1 ? -3.96 : -6.38;
      const cube = round(p, 0xef4023, x, 1.06 + i * 1.59, 3.81, 2.52, 1.63, 2.52, 0.12);
      if (i > 0) grow(cube, 0.28 * i, 0.52, true);
    }
  } else if (name === "Vercel") {
    const a = building(p, 0, 0, 12, 8.61, 4, 5);
    const pyr = part(a, new T.ConeGeometry(6.1, 3.28, 4), 0x171b24, 0, 1.55, 0);
    pyr.rotation.y = pi / 4;
    pyr.scale.x = 1.39;
    const tr = part(a, new T.ConeGeometry(1.62, 2.34, 3), white, 0, 1.09, 2.94);
    tr.rotation.x = 0.92;
    sign(a, name, 0, -1.06, 4.5, 9.45, 2.25);
  } else if (name === "Apple") {
    const a = building(p, 0, -0.96, 13, 7.41, 3, 0);
    sign(a, name, 0, -0.77, 3.82, 10.74, 1.86);
    for (let i = 0; i < 3; i++) {
      round(a, 0xdedee0, 0, i * 1.3 + 0.75, 0, 6.8, 1.24, 5.99, 0.39);
      for (let x of [-2.4, -1.78, 2.36]) box(a, 0x1a1d1f, x, i * 1.3 + 0.68, 2.98, 0.48, 0.159, 0.15);
    }
    print(
      a,
      texture(256, 256, (c) => {
        c.translate(128, 128);
        c.scale(1.7, 1.7);
        mark(c, "Apple", "#35363a");
      }),
      0,
      4.01,
      0,
      4,
      4,
      0,
      true,
    );
    pads(p, -2.2, 4.9, 0, 7);
  } else return false;
  return true;
}
function display(p, name, scene, fx, kit) {
  const colors = ["Cursor", "Grok", "Codex", "Netflix", "Eleven", "Spotify", "GitHub", "SpaceX"].includes(name)
    ? 5
    : pick([0, 2, 4, 6]);
  const roof = building(p, 0, -0.66, 12, 8.35, 3, colors);
  sign(roof, name, 0, -0.42, 4.31, 11.2, 2.38);
  sign(roof, name, 6.16, -0.68, 0.18, 6.3, 1.62, pi / 2);
  const holder = grp(scene, p.position.x, 4.22, p.position.z - 1.12);
  holder.add(kit.root);
  fx.push(kit.animate);
  if (rnd() > 0.5) patio(p, -3, 5.41, 4);
  else pads(p, 0, 5.36, 0, 7);
  for (let n = 0; n < 4; n++) tree(p, 6.95, -4.5 + 2.45 * n, 0.83, true);
}
function campus(p, name) {
  const w = 10.4 + rnd() * 2.4,
    d = 7.4 + rnd() * 1.8;
  const n = name === "Codex" ? 4 : name === "Grok" || name === "Cursor" ? 4 : pick([2, 3, 3, 4, 4, 5]);
  const s = ["Cursor", "Grok", "SpaceX"].includes(name) ? 5 : pick([0, 1, 2, 3, 4, 6]);
  const a = building(p, -0.52, -0.5, w, d, n, s);
  if (name) {
    sign(a, name, 0, 1.97, 1.98, w * 0.94, 2.64, 0, true);
    sign(a, name, w / 2 + 0.079, -1.31, 0, d * 0.87, 1.64, pi / 2);
  }
  solar(a, -w * 0.4, 0, -1.31, 4);
  vents(a, 0.98, 0, -2, 3);
  if (rnd() > 0.49) patio(p, -1.86, 5.24, 4);
  else pads(p, 0, 5.69);
  for (let j = 0; j < 5; j++) tree(p, 6.74, -5 + j * 2.15, 0.6 + rnd() * 0.4, true);
}
export function blocks(scene, district) {
  scene.userData.lights = { lamps: [], windows: [] };
  const a = grp(scene),
    fx = [];
  box(a, tar, 0, -0.195, 0, 260, 0.366, district ? 340 : 260);
  const rows = [
    [null, "Codex", "Figma", "Waymo", "Eleven", "Grok", "Apple", null],
    ["Google", "Meta", "Waymo", "Mistral", "Codex", "Replit", "Figma", "NVIDIA"],
    ["Grok", "Apple", "Codex", "Meta", "Google", "Waymo", "Claude", "Eleven"],
    ["Meta", "Figma", "OpenAI", null, null, "Grok", "Mistral", "Replit"],
    ["Apple", "SpaceX", "Codex", "NVIDIA", "Gemini", "Cursor", "Apple", "Grok"],
    ["Supabase", "Grok", "Eleven", "Claude", "Replit", "Supabase", "Vercel", "Apple"],
    ["Apple", "Cursor", "Figma", "SpaceX", "Apple", "Vercel", "Mistral", "Google"],
    [null, "Eleven", "Replit", "Cursor", "Codex", "Grok", "Supabase", null],
    [null, "Mistral", "Google", "Apple", "Replit", "Meta", "Vercel", null],
  ];
  for (let j = district ? -3 : -1; j < rows.length + (district ? 2 : 0); j++)
    for (let i = district ? -1 : 0; i < (district ? 9 : 8); i++) {
      const x = -77 + i * 22,
        z = (j - 3) * 20,
        main = z === 0 && Math.abs(x) === 11;
      if (main && x > 0) continue;
      const w = main ? 39.45 : 17.45;
      const p = grp(scene, main ? 0 : x, 0, z);
      tile(p, 0xb9b7ac, 0, -0.021, 0, w + 0.64, 16.1, 1.67, 0.081);
      tile(p, main ? 0xc1c2b6 : 0xe1dfd7, 0, 0.06, 0, w, 15.68, 1.39, 0.04);
      if (main) continue;
      tile(p, pick([0x75a44b, 0x97bb56, 0x659742, 0x7eab51]), 0, 0.1, 0, 16.11, 14.52, 1.2, 0.04);
      box(p, stone, 0, 0.136, 0.25, 12.81, 0.033, 10.39);
      const place = district?.places.find((stop) => stop.x === x && stop.z === z);
      if (place) {
        const kit = district.roof(place.model);
        if (kit) display(p, place.model, scene, fx, kit);
        else if (!special(p, place.model, scene, fx)) campus(p, place.model);
      } else if (district || Math.abs(x) > 48 || z < -40 || z > 60) {
        if ((i + j) % 3 === 2) newPark(p);
        else {
          const a = building(p, 0, 0, 13, 9.41, pick([2, 3, 5, 6]), pick([0, 2, 4, 5]));
          solar(a, -4, 0, -2, 4);
          vents(a, 1, 0, 2, 3);
        }
      } else if (!special(p, rows[j][i], scene, fx)) campus(p, rows[j][i]);
      for (let k = 0; k < 5; k++) tree(p, -7.37, -4.65 + 2.38 * k, 0.64 + rnd() * 0.51, k % 4 === 0);
      for (let k = 0; k < 4; k++) tree(p, -6.84 + k * 4.6, -6.31, 0.61 + rnd() * 0.56);
      for (let sign of [-1, 1]) {
        lamp(p, sign * 6.14, 7.57);
        lamp(p, 8.34, sign * 4, pi / 2);
      }
      batch(p);
    }
  for (let x = district ? -110 : -88; x <= (district ? 110 : 88); x += 22) {
    for (let z = district ? -130 : -90; z <= (district ? 150 : 110); z += 20) {
      if (x !== 0 || Math.abs(z) > 11) cross(a, x, z);
      for (let j = 0; j < 6; j++) {
        box(a, 0xefeada, x + 4.56 + j * 2.6, 0.003, z, 1.21, 0.019, 0.087);
        if (!(z === -10 && x === 0)) box(a, 0xe8e4d8, x, 0.003, z + 4.5 + j * 2.22, 0.089, 0.019, 1.04);
      }
    }
  }
  batch(a);
  return (t) => fx.forEach((f) => f(t));
}
