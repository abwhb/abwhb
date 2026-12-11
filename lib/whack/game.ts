// @ts-nocheck
/* Whack Your AI Agent: Road to $100K. Plain JS kept in a .ts file so it needs no build step of its own. */
// Whack Your AI Agent: Road to $100K.
// A hand-drawn clicker: your AI agent burns tokens every second. Whack it and it ships products
// that make money. Reach $100K before you go broke.
// Framework-free: mountWhack(rootElement, options) builds everything inside rootElement and
// returns a destroy() function. Used by the Next.js site and by the standalone page.

export function mountWhack(root, opts = {}) {
  const W = 1280, H = 720;
  const FM = opts.markerFont || "'Permanent Marker', 'Comic Sans MS', cursive";
  const FH = opts.handFont || "'Kalam', 'Comic Sans MS', cursive";
  const NAME = opts.name || "Abdul Wahab";
  const HANDLE = opts.handle || "@ab_whb";
  const IG = "https://instagram.com/" + HANDLE.replace("@", "");
  const X_HANDLE = opts.xHandle || HANDLE; // tagged in the "Share it" post on X
  const SHOW_TITLE = opts.showTitle !== false; // pages with their own <h1> hide the game's title
  // no screen shake for people who ask for less motion
  const CALM = opts.reducedMotion ?? (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

  const C = {
    paper: "#f4efe0", line: "#cdd8e4", margin: "#e8a0a0", ink: "#222222", red: "#d63c34",
    green: "#289646", blue: "#325ac8", yel: "#ffde3c", yelSoft: "#ffe98a", muted: "#6b665c",
    wood: "#c99a66", woodDark: "#6b4a2e", grey: "#9aa3ad", greyDark: "#5f6770", skin: "#f1c9a0",
    screen: "#26303a", pink: "#f2a7b4", brown: "#7a4a24", cream: "#fffaf0", kraft: "#d9b07a",
  };

  // ---------------------------------------------------------------- DOM
  // Three layouts, picked from the screen: "full" (desktop: the whole scene with its toolbar),
  // "compact" (phone upright: the scene without the toolbar, big tool buttons and a WHACK pad below)
  // and "side" (phone sideways: stats in a column next to the scene).
  const style = document.createElement("style");
  style.textContent = `
  .wya{--ink:${C.ink};position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:${FH};color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
  .wya *{box-sizing:border-box}
  .wya-title{font-family:${FM};font-size:clamp(22px,3.4vw,36px);line-height:1.05;margin:0;letter-spacing:.5px;text-align:center}
  .wya-title span{background:linear-gradient(transparent 55%,${C.yel} 55% 92%,transparent 92%);padding:0 .12em}
  .wya-title small{display:block;font-family:${FH};font-size:17px;letter-spacing:0;color:${C.muted};margin-top:6px}
  .wya-hud{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;width:100%}
  .wya-stat{border:2.5px solid ${C.ink};border-radius:12px 9px 13px 10px;background:${C.cream};padding:2px 12px 3px;min-width:104px;display:flex;flex-direction:column;align-items:center;line-height:1.1;box-shadow:2px 3px 0 rgba(0,0,0,.18)}
  .wya-stat span{font-size:13px;color:${C.muted};white-space:nowrap}
  .wya-stat b{font-family:${FM};font-weight:400;font-size:20px;white-space:nowrap}
  .wya-stat.bal{background:${C.yelSoft};min-width:140px}
  .wya-stat.bal b{color:${C.green};font-size:26px}
  .wya-stat.bal.low b,.wya-stat.burn b{color:${C.red}}
  .wya-stage{position:relative;width:100%;flex:none;border:3px solid ${C.ink};border-radius:10px 14px 9px 12px;overflow:hidden;background:${C.paper};box-shadow:5px 6px 0 rgba(0,0,0,.2);touch-action:manipulation}
  .wya-stage canvas{display:block;width:100%;height:100%;cursor:crosshair}
  .wya-pad{display:none;width:100%;flex-direction:column;gap:10px}
  .wya-tl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .wya-tool{position:relative;overflow:hidden;font:inherit;color:${C.ink};border:2.5px solid ${C.ink};border-radius:12px 8px 13px 9px;background:${C.cream};box-shadow:2px 3px 0 ${C.ink};padding:6px 4px 8px;min-height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;cursor:pointer;touch-action:manipulation}
  .wya-tool b{font-family:${FM};font-weight:400;font-size:16px}
  .wya-tool small{font-size:15px;color:${C.green}}
  .wya-tool.sel{background:${C.yel};transform:translate(2px,2px);box-shadow:0 1px 0 ${C.ink}}
  .wya-tool.off{background:#e3ddcc;border-style:dashed;box-shadow:none;color:${C.muted}}
  .wya-tool.off small{color:${C.muted}}
  .wya-tool i{position:absolute;left:0;bottom:0;height:5px;width:100%;background:${C.ink};opacity:.35;transform-origin:left;transform:scaleX(var(--cd,0))}
  .wya-whack{font-family:${FM};font-size:38px;letter-spacing:1px;min-height:96px;border:3px solid ${C.ink};border-radius:16px 12px 18px 13px;background:${C.red};color:#fff;box-shadow:4px 5px 0 ${C.ink};cursor:pointer;touch-action:manipulation}
  .wya-whack:active,.wya-whack.hit{transform:translate(3px,4px);box-shadow:1px 1px 0 ${C.ink}}
  .wya-whack small{display:block;font-family:${FH};font-size:15px;letter-spacing:0;opacity:.9}
  .wya-opts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .wya-btn{font-family:${FM};font-size:17px;padding:8px 16px;min-height:44px;border:2.5px solid ${C.ink};border-radius:12px 8px 13px 9px;background:${C.cream};color:${C.ink};box-shadow:3px 3px 0 ${C.ink};cursor:pointer;transition:transform .12s;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
  .wya-btn:hover{transform:translate(-1px,-1px) rotate(-1deg)}
  .wya-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 ${C.ink}}
  .wya-btn:focus-visible,.wya-tool:focus-visible,.wya-whack:focus-visible{outline:3px solid ${C.blue};outline-offset:2px}
  .wya-btn.y{background:${C.yel}}
  .wya-btn.sm{font-size:14px;padding:4px 12px;min-height:38px;box-shadow:2px 2px 0 ${C.ink}}
  .wya-btn.sm.mute{color:${C.muted};text-decoration:line-through}
  .wya-foot{font-size:16px;color:${C.muted};text-align:center}
  .wya-foot a{color:${C.ink}}
  .wya.compact .wya-pad{display:flex}
  .wya.compact .wya-hud{gap:6px;flex-wrap:nowrap}
  .wya.compact .wya-stat{min-width:0;flex:1 1 0;padding:2px 4px 3px}
  .wya.compact .wya-stat span{font-size:12px}
  .wya.compact .wya-stat b{font-size:17px}
  .wya.compact .wya-stat.bal{flex:1.4 1 0}
  .wya.compact .wya-stat.bal b{font-size:22px}
  .wya.compact .wya-stage{border-width:2.5px;box-shadow:3px 4px 0 rgba(0,0,0,.2)}
  .wya.side{display:grid;grid-template-columns:150px auto;grid-template-rows:auto auto;gap:8px 12px;align-content:center;justify-content:center;height:100%}
  .wya.side .wya-hud{grid-column:1;grid-row:1;flex-direction:column;flex-wrap:nowrap;align-self:end}
  .wya.side .wya-stat{min-width:0;width:100%}
  .wya.side .wya-stat.bal b{font-size:22px}
  .wya.side .wya-stage{grid-column:2;grid-row:1/3}
  .wya.side .wya-opts{grid-column:1;grid-row:2;flex-direction:column;align-self:start}
  .wya.side .wya-title,.wya.side .wya-foot{display:none}
  .wya-ov{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;background:rgba(34,34,34,.55);padding:10px;border-radius:12px}
  .wya-ov.show{display:flex}
  .wya-card{background:${C.paper};border:3px solid ${C.ink};border-radius:14px 10px 16px 12px;padding:clamp(14px,3vw,30px);max-width:600px;width:100%;max-height:100%;overflow:auto;text-align:center;transform:rotate(-1.2deg);box-shadow:6px 7px 0 rgba(0,0,0,.35)}
  .wya-card img{display:block;width:100%;max-height:clamp(110px,26vh,220px);object-fit:contain;margin:0 auto 6px}
  @media (min-width:880px) and (min-height:561px){.wya-card{max-width:900px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:22px;align-items:center;text-align:left}.wya-card img{max-height:none}.wya-card .wya-tools{justify-content:flex-start}}
  .wya.side .wya-card{max-width:760px;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:16px;align-items:center;text-align:left}
  .wya.side .wya-card img{max-height:none}
  .wya.side .wya-card{padding:12px 20px;transform:rotate(-.6deg)}
  .wya.side .wya-card h2{font-size:30px}
  .wya.side .wya-card p{font-size:15px;margin:3px 0}
  .wya.side .wya-card ul{font-size:14px;margin:2px 0 4px;line-height:1.25}
  .wya.side .wya-card .wya-tools{margin:6px 0 0;justify-content:flex-start}
  .wya-card a:not(.wya-btn){color:${C.ink}}
  .wya-card h2{font-family:${FM};font-weight:400;font-size:clamp(26px,4.6vw,44px);margin:0 0 6px;line-height:1.05}
  .wya-card p{font-size:clamp(15px,2.1vw,19px);margin:5px 0;line-height:1.35}
  .wya-card ul{text-align:left;display:inline-block;margin:4px 0 8px;padding-left:20px;font-size:clamp(15px,1.8vw,17px);line-height:1.3}
  .wya-card li{margin:2px 0}
  .wya-tools{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 4px;justify-content:center}
  .wya-stamp{display:inline-block;font-family:${FM};color:${C.red};border:3px solid ${C.red};padding:2px 12px;border-radius:6px;transform:rotate(-6deg);margin:4px 0 8px;font-size:clamp(16px,2.6vw,22px)}
  .wya-stamp.g{color:${C.green};border-color:${C.green}}
  `;
  root.innerHTML = "";
  root.classList.add("wya");
  root.appendChild(style);

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const title = SHOW_TITLE ? el("h2", "wya-title", "<span>Whack Your AI Agent</span><small>Road to $100K. Whack it to ship. Stop and it burns your cash.</small>") : null;
  const hud = el("div", "wya-hud");
  const stat = (cls, label, value) => { const d = el("div", "wya-stat " + cls, `<span>${label}</span><b>${value}</b>`); hud.appendChild(d); return { box: d, label: d.querySelector("span"), value: d.querySelector("b") }; };
  const balS = stat("bal", "Balance", "$300"), burnS = stat("burn", "Burn", "-$0/s"), shipS = stat("", "Shipped", "0"), bestS = stat("", "Best", "-");
  const stage = el("div", "wya-stage");
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-label", "Office scene: an AI agent at a desk and a founder next to it. Click to whack the agent with the selected tool.");
  cv.setAttribute("role", "img");
  stage.appendChild(cv);
  const pad = el("div", "wya-pad");
  const toolGrid = el("div", "wya-tl");
  const whackBtn = el("button", "wya-whack", "WHACK!<small>tap fast, it ships faster</small>");
  whackBtn.type = "button";
  pad.append(toolGrid, whackBtn);
  const opts2 = el("div", "wya-opts");
  const soundBtn = el("button", "wya-btn sm", "mute");
  if (opts.soundButton === false) soundBtn.hidden = true; // the page has its own mute button (see setMuted)
  const musicBtn = el("button", "wya-btn sm", "music");
  const resetBtn = el("button", "wya-btn sm", "restart");
  opts2.append(soundBtn, musicBtn, resetBtn);
  const foot = opts.footer === false ? null : el("div", "wya-foot", `A tiny game by ${NAME} · <a href="${IG}" target="_blank" rel="noreferrer">${HANDLE}</a>. No AI agents were harmed. They just shipped faster.`);
  const ov = el("div", "wya-ov");
  root.append(...[title, hud, stage, pad, opts2, foot, ov].filter(Boolean));

  // the part of the 1280×720 scene on screen: all of it, or (upright phones) founder to crate, above the toolbar
  let VX = 0, VW = W, VH = H, mode = "";
  const TOUCH = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  function pickMode() {
    const vw = window.innerWidth, vh = window.innerHeight;
    if (vw < vh && vw <= 820) return "compact";
    if (vh <= 560 && vw > vh) return "side";
    return "full";
  }
  // size the scene to the space it has: the parent's height when opts.fitParent, else the window
  function fit() {
    const m = pickMode();
    if (m !== mode) { mode = m; root.classList.toggle("compact", m === "compact"); root.classList.toggle("side", m === "side"); }
    const small = m === "compact";
    VX = small ? 140 : 0; VW = small ? 1075 : W; VH = small ? 600 : H; // the tools become buttons below
    stage.style.aspectRatio = `${VW} / ${VH}`;
    const rw = root.clientWidth;
    const rh = opts.fitParent ? root.clientHeight : window.innerHeight - 24;
    let w = rw;
    if (m === "side") w = Math.min(rw - 162, (rh - 6) * VW / VH);
    else if (m === "full") {
      const used = [title, hud, opts2, foot].reduce((s, e) => s + (e ? e.offsetHeight + 10 : 0), 0) + 8;
      w = Math.min(rw, Math.max(480, (rh - used) * VW / VH));
    }
    stage.style.width = Math.floor(w) + "px";
    resize();
  }

  const ctx = cv.getContext("2d");
  function resize() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.max(320, Math.round(r.width * dpr));
    const ph = Math.round(pw * VH / VW);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  }
  let fitQueued = false;
  const queueFit = () => { if (fitQueued) return; fitQueued = true; requestAnimationFrame(() => { fitQueued = false; fit(); }); };
  const ro = new ResizeObserver(queueFit); ro.observe(root);
  window.addEventListener("resize", queueFit);
  fit();

  // ---------------------------------------------------------------- utils
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const eio = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const eout = t => 1 - Math.pow(1 - t, 3);
  const ein = t => t * t * t;
  const back = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  function R(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(a, b, c) { let h = 2166136261; for (const v of [a, b, c]) { h ^= (v * 97) | 0; h = Math.imul(h, 16777619); } return h >>> 0; }
  let rnd = R(1), boil = 0;
  const jit = a => (rnd() - .5) * 2 * a;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------------------------------------------------------------- sketchy drawing
  function subdiv(pts, close, step = 26) {
    const out = [], n = pts.length, m = close ? n : n - 1;
    for (let i = 0; i < m; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n];
      const k = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / step));
      for (let s = 0; s < k; s++) out.push([lerp(x1, x2, s / k), lerp(y1, y2, s / k)]);
    }
    if (!close) out.push(pts[n - 1]);
    return out;
  }
  function shape(pts, o = {}) {
    const fill = o.fill || null, stroke = o.stroke === undefined ? C.ink : o.stroke, w = o.w || 3, close = o.close !== false, j = o.j == null ? 1.4 : o.j;
    rnd = R(hash(pts[0][0], pts[0][1], pts.length * 31 + boil * 7 + (o.seed || 0)));
    const s = o.dense ? pts : subdiv(pts, close, o.step || 26);
    if (fill && close) {
      ctx.fillStyle = fill; ctx.beginPath();
      s.forEach(([x, y], i) => { const X = x + jit(j) + 1.2, Y = y + jit(j) + 1.2; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.closePath(); ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke; ctx.lineJoin = "round"; ctx.lineCap = "round";
      for (let p = 0; p < (o.passes || 2); p++) {
        ctx.lineWidth = p ? w * .5 : w;
        ctx.beginPath();
        s.forEach(([x, y], i) => { const X = x + jit(j), Y = y + jit(j); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        if (close) { const [x, y] = s[0], [x1, y1] = s[1] || s[0]; ctx.lineTo(x + jit(j), y + jit(j)); ctx.lineTo(lerp(x, x1, .3) + jit(j), lerp(y, y1, .3) + jit(j)); }
        ctx.stroke();
      }
    }
  }
  const rectP = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  function rrectP(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); const p = [];
    const cs = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
    for (const [cx, cy, a0] of cs) for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    return p;
  }
  function ellP(cx, cy, rx, ry, n) { n = n || Math.max(10, Math.round((rx + ry) / 5)); const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }
  const rect = (x, y, w, h, o) => shape(rectP(x, y, w, h), o);
  const rrect = (x, y, w, h, r, o) => shape(rrectP(x, y, w, h, r), o);
  const ell = (cx, cy, rx, ry, o) => shape(ellP(cx, cy, rx, ry), Object.assign({ dense: true }, o));
  const ln = (x1, y1, x2, y2, o = {}) => shape([[x1, y1], [x2, y2]], Object.assign({ close: false }, o));
  const pl = (pts, o = {}) => shape(pts, Object.assign({ close: false }, o));
  function txt(s, x, y, o = {}) {
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.font = `${o.weight || ""} ${o.size || 22}px ${o.font || FH}`;
    ctx.fillStyle = o.color || C.ink; ctx.textAlign = o.align || "center"; ctx.textBaseline = o.base || "middle";
    if (o.outline) { ctx.lineWidth = o.outline; ctx.strokeStyle = o.ocolor || C.paper; ctx.lineJoin = "round"; ctx.strokeText(s, 0, 0); }
    ctx.fillText(s, 0, 0); ctx.restore();
  }
  function star(x, y, r, col) { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } shape(p, { fill: col || C.yel, w: 2.2, step: 40 }); }
  const T = (x, y, r, s, fn) => { ctx.save(); ctx.translate(x, y); if (r) ctx.rotate(r); if (s != null) { if (typeof s === "number") ctx.scale(s, s); else ctx.scale(s[0], s[1]); } fn(); ctx.restore(); };

  // ---------------------------------------------------------------- sound
  let actx = null, soundOn = true;
  // soundOn is the mute switch: off silences everything, music included
  try { soundOn = localStorage.getItem("wya-mute") !== "on" && localStorage.getItem("wya-sound") !== "off"; } catch (e) { }
  // the on/off buttons: struck through when off
  const showOpt = (btn, on, name) => { btn.classList.toggle("mute", !on); btn.setAttribute("aria-pressed", String(on)); btn.title = name + (on ? " on" : " off"); };
  function au() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (actx && actx.state === "suspended") actx.resume(); return actx; }
  function tone(type, f1, f2, dur, vol = .25, delay = 0) {
    if (!soundOn) return; const a = au(); if (!a) return;
    const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, vol = .25, freq = 1200, delay = 0, q = 1) {
    if (!soundOn) return; const a = au(); if (!a) return;
    const t = a.currentTime + delay, n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start(t);
  }
  const SFX = {
    bonk: () => { tone("sine", 260, 70, .25, .5); noise(.08, .3, 900); },
    thud: () => { tone("sine", 120, 40, .4, .6); noise(.2, .4, 300); },
    squeak: () => { tone("square", 900, 1500, .12, .12); tone("square", 1500, 1000, .12, .12, .12); },
    zap: () => { noise(.35, .35, 3000, 0, 4); tone("sawtooth", 140, 60, .35, .12); },
    click: () => { noise(.04, .5, 2500, 0, 2); tone("square", 1800, 600, .04, .12); },
    whoosh: () => noise(.35, .3, 700, 0, .7),
    boing: () => { tone("sine", 200, 600, .18, .3); tone("sine", 600, 180, .25, .25, .18); },
    slap: () => { noise(.12, .7, 1800, 0, .8); tone("sine", 300, 90, .1, .3); },
    pop: () => tone("sine", 500, 1100, .09, .25),
    beep: () => { tone("square", 1000, 1000, .1, .1); tone("square", 750, 750, .1, .1, .14); },
    down: () => tone("sawtooth", 400, 40, 1.1, .15),
    rub: () => noise(.12, .2, 1500, 0, 1.5),
    ding: () => { tone("sine", 1320, 1320, .5, .2); tone("sine", 1760, 1760, .6, .15, .08); },
    type: () => noise(.03, .25, 4000, 0, 3),
    boot: () => { tone("sine", 440, 440, .12, .15); tone("sine", 660, 660, .12, .15, .12); tone("sine", 880, 880, .25, .15, .24); },
  };

  // ---------------------------------------------------------------- the agent
  const AX = 780, AY = 470;
  function pose() { return { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1, face: "idle", alpha: 1, gone: false, wrap: 0, wet: 0, staple: false, sticky: false, hands: "lid", shiver: 0, droop: 0, screenTxt: "", dizzy: 0, bootP: 0, typing: true }; }
  let P = pose();

  function drawAgent(P) {
    if (P.gone || P.alpha <= 0.01) return;
    ctx.save(); ctx.globalAlpha = clamp(P.alpha);
    const sh = P.shiver ? Math.sin(time * 60) * P.shiver : 0;
    ctx.translate(AX + P.dx + sh, AY + P.dy); ctx.rotate(P.rot); ctx.scale(P.sx, P.sy);
    const typ = P.typing ? Math.sin(time * 14) * 4 : 0;
    // arms
    const hy = P.hands === "deck" ? -2 : -40, hx = P.hands === "deck" ? 42 : 60;
    pl([[-76, -108], [-112, -62 + typ], [-hx, hy]], { w: 9, stroke: C.ink });
    pl([[-76, -108], [-112, -62 + typ], [-hx, hy]], { w: 5, stroke: C.yel, passes: 1, j: .6 });
    pl([[76, -108], [112, -62 - typ], [hx, hy]], { w: 9, stroke: C.ink });
    pl([[76, -108], [112, -62 - typ], [hx, hy]], { w: 5, stroke: C.yel, passes: 1, j: .6 });
    if (P.hands === "deck") { ell(-hx, hy - 4, 14, 10, { fill: P.face === "shock" ? C.red : C.greyDark }); ell(hx, hy - 4, 14, 10, { fill: P.face === "shock" ? C.red : C.greyDark }); }
    // body
    rrect(-78, -128, 156, 136, 26, { fill: C.yel });
    ln(-50, -98, -30, -98, { w: 2 }); ln(30, -98, 50, -98, { w: 2 });
    txt("AGENT", 0, -110, { font: FM, size: 15 });
    ell(0, -82, 9, 9, { fill: C.red, w: 2 });
    rect(-20, -142, 40, 16, { fill: C.grey });
    // head (droops forward when unplugged)
    ctx.save(); ctx.translate(0, -142); ctx.rotate(P.droop * .35); ctx.translate(0, 142 + P.droop * 18);
    rect(-114, -238, 16, 42, { fill: C.grey }); rect(98, -238, 16, 42, { fill: C.grey });
    const bob = Math.sin(time * 3) * 3;
    pl([[0, -292], [Math.sin(time * 2.2) * 6 + P.droop * 30, -330 + bob + P.droop * 18]], { w: 3 });
    ell(Math.sin(time * 2.2) * 6 + P.droop * 30, -338 + bob + P.droop * 18, 11, 11, { fill: P.face === "off" ? C.grey : C.red, w: 2.5 });
    rrect(-100, -292, 200, 156, 34, { fill: C.yel });
    // screen + face
    rrect(-80, -274, 160, 120, 22, { fill: P.face === "off" ? "#151a1f" : C.screen });
    drawFace(P);
    if (P.wet) { ctx.globalAlpha = clamp(P.alpha) * P.wet; for (let i = 0; i < 6; i++) { const x = -80 + i * 32; pl([[x, -292], [x + 4, -262 + (i % 3) * 18 + Math.sin(time * 3 + i) * 4]], { w: 7, stroke: C.brown, passes: 1 }); } ctx.globalAlpha = clamp(P.alpha); }
    if (P.sticky) { T(0, -214, -.06, null, () => { rect(-70, -62, 140, 124, { fill: C.cream }); rect(-70, -62, 140, 30, { fill: C.red }); txt("FRIDAY", 0, -46, { font: FM, size: 20, color: "#fff" }); txt("4:59 PM", 0, -4, { font: FM, size: 28 }); txt("deploy? :)", 0, 34, { size: 22 }); }); }
    ctx.restore();
    // paper wrap (todo list)
    if (P.wrap > 0) {
      const n = Math.floor(P.wrap * 11);
      for (let i = 0; i < n; i++) {
        const y = 10 - i * 30, tilt = (i % 2 ? 1 : -1) * 14;
        shape([[-122, y - 16 + tilt], [122, y - 16 - tilt], [122, y + 12 - tilt], [-122, y + 12 + tilt]], { fill: C.cream, w: 2.2 });
        rect(-90, y - 8, 11, 11, { w: 1.6, j: .5 }); ln(-70, y - 2, 40 + (i * 37) % 60, y - 2 - tilt * .3, { w: 1.5, stroke: C.blue, passes: 1 });
      }
    }
    ctx.restore();
  }

  function drawFace(P) {
    const cy = -214, lookX = clamp((mouse.x - AX) / 60, -8, 8), lookY = clamp((mouse.y - 260) / 60, -5, 5);
    const f = P.face, W2 = "#e9fff1";
    ctx.save(); ctx.beginPath(); ctx.rect(-80, -274, 160, 120); ctx.clip();
    if (f === "idle" || f === "happy" || f === "sweat") {
      const blink = (time % 4.2) < .13;
      if (f === "happy") { pl([[-46, cy - 4], [-34, cy - 18], [-22, cy - 4]], { w: 5, stroke: W2 }); pl([[22, cy - 4], [34, cy - 18], [46, cy - 4]], { w: 5, stroke: W2 }); }
      else if (blink) { ln(-46, cy - 8, -22, cy - 8, { w: 5, stroke: W2 }); ln(22, cy - 8, 46, cy - 8, { w: 5, stroke: W2 }); }
      else { ell(-34 + lookX, cy - 10 + lookY, 11, 15, { fill: W2, stroke: null }); ell(34 + lookX, cy - 10 + lookY, 11, 15, { fill: W2, stroke: null }); }
      if (f === "sweat") { pl([[-28, cy + 34], [-12, cy + 26], [4, cy + 34], [20, cy + 26], [32, cy + 34]], { w: 4, stroke: W2 }); ell(62, cy - 30 + (time * 30 % 30), 6, 9, { fill: "#8fd3ff", stroke: null }); }
      else pl([[-24, cy + 26], [-10, cy + 36], [10, cy + 36], [24, cy + 26]], { w: 4.5, stroke: W2 });
      if (f !== "sweat") { ell(-56, cy + 22, 9, 5, { fill: "#ff8a8a", stroke: null }); ell(56, cy + 22, 9, 5, { fill: "#ff8a8a", stroke: null }); }
    } else if (f === "x") {
      for (const sx of [-34, 34]) { ln(sx - 12, cy - 22, sx + 12, cy + 2, { w: 5, stroke: W2 }); ln(sx + 12, cy - 22, sx - 12, cy + 2, { w: 5, stroke: W2 }); }
      pl([[-26, cy + 32], [-13, cy + 24], [0, cy + 32], [13, cy + 24], [26, cy + 32]], { w: 4, stroke: W2 });
    } else if (f === "shock") {
      ell(-34, cy - 10, 15, 18, { fill: W2, stroke: null }); ell(34, cy - 10, 15, 18, { fill: W2, stroke: null });
      ell(-34, cy - 8, 5, 6, { fill: C.screen, stroke: null }); ell(34, cy - 8, 5, 6, { fill: C.screen, stroke: null });
      ell(0, cy + 32, 10, 13, { fill: null, stroke: W2, w: 4 });
    } else if (f === "zap") {
      for (const sx of [-34, 34]) pl([[sx - 14, cy - 14], [sx - 5, cy - 2], [sx + 3, cy - 18], [sx + 14, cy - 4]], { w: 5, stroke: "#9ff" });
      pl([[-30, cy + 30], [-15, cy + 20], [0, cy + 32], [15, cy + 20], [30, cy + 30]], { w: 4, stroke: "#9ff" });
      if (Math.random() < .5) ctx.fillStyle = "rgba(160,255,255,.18)", ctx.fillRect(-80, -274, 160, 120);
    } else if (f === "dizzy") {
      for (const sx of [-34, 34]) { const p = []; for (let i = 0; i < 26; i++) { const a = i * .5 + time * 8, r = i * .6; p.push([sx + Math.cos(a) * r, cy - 8 + Math.sin(a) * r]); } pl(p, { w: 3.5, stroke: W2, dense: true, j: .3 }); }
      pl([[-20, cy + 30], [0, cy + 24], [20, cy + 32]], { w: 4, stroke: W2 });
    } else if (f === "stapled") {
      ln(-46, cy - 10, -22, cy - 6, { w: 5, stroke: W2 }); ln(22, cy - 6, 46, cy - 10, { w: 5, stroke: W2 });
      ln(-30, cy + 30, 30, cy + 30, { w: 4, stroke: W2 });
      for (const x of [-16, 0, 16]) rect(x - 4, cy + 20, 8, 20, { stroke: "#cfd6dd", w: 2.5, j: .4 });
    } else if (f === "text") {
      const lines = P.screenTxt.split("\n");
      lines.forEach((l, i) => txt(l, -70, cy - 40 + i * 24, { size: 17, color: "#7dffa6", align: "left", font: "ui-monospace, Menlo, monospace" }));
    } else if (f === "boot") {
      txt("REBOOTING", 0, cy - 14, { size: 20, color: "#7dffa6", font: "ui-monospace, Menlo, monospace" });
      rect(-56, cy + 12, 112, 16, { stroke: "#7dffa6", w: 2 });
      ctx.fillStyle = "#7dffa6"; ctx.fillRect(-52, cy + 16, 104 * P.bootP, 8);
    } else if (f === "sad") {
      ell(-34, cy - 8, 10, 13, { fill: W2, stroke: null }); ell(34, cy - 8, 10, 13, { fill: W2, stroke: null });
      pl([[-22, cy + 36], [0, cy + 24], [22, cy + 36]], { w: 4.5, stroke: W2 });
      ell(-36, cy + 14 + (time * 40 % 30), 4, 7, { fill: "#8fd3ff", stroke: null });
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- props (drawn around 0,0)
  function drawHand(x, y, rot = 0, s = 1, grip = true) {
    T(x, y, rot, s, () => {
      shape([[-26, 30], [26, 30], [34, 140], [-34, 140]], { fill: C.blue, w: 3 }); // sleeve
      rect(-30, 22, 60, 16, { fill: C.cream, w: 2.5 });
      rrect(-28, -26, 56, 52, 20, { fill: C.skin, w: 3 });
      if (grip) for (let i = 0; i < 3; i++) ln(-14 + i * 14, -26, -14 + i * 14, -6, { w: 2 });
      ell(-30, 0, 10, 14, { fill: C.skin, w: 2.5 });
    });
  }
  function drawKeyboard(x, y, r = 0, s = 1) {
    T(x, y, r, s, () => {
      rrect(-100, -28, 200, 56, 8, { fill: "#3a3f46" });
      for (let row = 0; row < 3; row++) for (let k = 0; k < 10; k++) rect(-90 + k * 18, -20 + row * 15, 14, 11, { fill: (row === 1 && k === 8) ? C.red : "#e9e4d6", w: 1.4, j: .4, passes: 1 });
      rect(-50, 24 - 6, 100, 0.1, { w: 0.1, stroke: null });
    });
  }
  function drawMug(x, y, r = 0, s = 1) {
    T(x, y, r, s, () => {
      ell(30, 0, 16, 18, { fill: null, w: 6 });
      rrect(-28, -32, 56, 64, 8, { fill: C.cream });
      ell(0, -32, 28, 7, { fill: C.brown, w: 2.5 });
      txt("{ }", 0, 4, { font: FM, size: 22, color: C.red });
      if (r === 0) for (let i = 0; i < 2; i++) pl([[-8 + i * 16, -44], [-14 + i * 16, -58 + Math.sin(time * 3 + i) * 3], [-6 + i * 16, -72]], { w: 2, stroke: C.grey, passes: 1 });
    });
  }
  function drawDuck(x, y, s = 1, r = 0) {
    T(x, y, r, s, () => {
      ell(0, 8, 38, 24, { fill: C.yel });
      ell(18, -22, 20, 19, { fill: C.yel });
      shape([[34, -22], [52, -18], [34, -12]], { fill: "#f08a24", w: 2.5 });
      ell(22, -27, 3.5, 3.5, { fill: C.ink, stroke: null });
      pl([[-24, 4], [-8, 14], [8, 6]], { w: 2.5 });
    });
  }
  function drawBook(x, y, r = 0, s = 1, big = false) {
    T(x, y, r, s, () => {
      rect(-60, -10, 120, 22, { fill: C.cream });
      for (let i = 0; i < 4; i++) ln(-56, -5 + i * 5, 56, -5 + i * 5, { w: 1, stroke: C.grey, passes: 1, j: .3 });
      rect(-62, -32, 124, 24, { fill: C.blue });
      txt("THE DOCS", 0, -20, { font: FM, size: 14, color: "#fff" }); if (big) txt("vol. 1 of 9", 0, 1, { size: 9, color: C.muted });
    });
  }
  function drawStapler(x, y, r = 0, open = 0) {
    T(x, y, r, null, () => {
      rrect(-48, 4, 96, 14, 5, { fill: C.greyDark });
      T(40, 4, -open * .5, null, () => rrect(-88, -18, 96, 20, 8, { fill: C.red }));
    });
  }
  function drawEraser(x, y, r = 0, s = 1) {
    T(x, y, r, s, () => { shape([[-40, -16], [40, -16], [44, 16], [-36, 16]], { fill: C.pink }); rect(-6, -16, 26, 32, { fill: C.blue, w: 2.5 }); });
  }
  function drawPad(x, y) {
    T(x, y, -.05, null, () => {
      rect(-38, -30, 76, 64, { fill: "#f7d94a" }); rect(-36, -36, 76, 64, { fill: C.yelSoft });
      txt("TODO:", -4, -22, { font: FM, size: 14 });
      for (let i = 0; i < 3; i++) { rect(-28, -10 + i * 13, 8, 8, { w: 1.4, j: .3, passes: 1 }); ln(-14, -6 + i * 13, 26, -6 + i * 13, { w: 1.5, stroke: C.blue, passes: 1 }); }
    });
  }
  function drawInvoice(x, y, r = 0) {
    T(x, y, r, null, () => {
      shape([[-46, -40], [46, -40], [46, 38], [30, 46], [14, 38], [-2, 46], [-18, 38], [-34, 46], [-46, 38]], { fill: "#fff", w: 2.5 });
      txt("TOKENS", 0, -26, { font: FM, size: 14 });
      for (let i = 0; i < 3; i++) ln(-34, -10 + i * 10, 34, -10 + i * 10, { w: 1.3, stroke: C.grey, passes: 1, j: .4 });
      txt("$48K", 0, 30, { font: FM, size: 18, color: C.red });
    });
  }
  function drawCyl(x, y, r = 0, s = 1) {
    T(x, y, r, s, () => {
      shape([[-28, -36], [28, -36], [28, 36], [-28, 36]], { fill: "#cfe1f5", stroke: null });
      ell(0, 36, 28, 9, { fill: "#cfe1f5" });
      ln(-28, -36, -28, 36); ln(28, -36, 28, 36);
      pl(ellP(0, 0, 28, 9).slice(0, 11).concat([[-28, 0]]), { w: 2, dense: true });
      ell(0, -36, 28, 9, { fill: "#e6f0fb" });
      txt("PROD", 0, 18, { font: FM, size: 15, color: C.red });
    });
  }
  function drawSwatter(x, y, r = 0, s = 1, squashedBug = false) {
    T(x, y, r, s, () => {
      ln(0, 0, 0, 150, { w: 7, stroke: C.ink }); ln(0, 0, 0, 150, { w: 3, stroke: C.green, passes: 1 });
      rrect(-34, -76, 68, 80, 14, { fill: "#6ec27e" });
      for (let i = 1; i < 4; i++) { ln(-34 + i * 17, -74, -34 + i * 17, 2, { w: 1.2, passes: 1, j: .3 }); ln(-32, -76 + i * 20, 32, -76 + i * 20, { w: 1.2, passes: 1, j: .3 }); }
      if (squashedBug) { ell(0, -36, 14, 9, { fill: C.ink }); for (let i = 0; i < 3; i++) { ln(-10, -40 + i * 5, -22, -46 + i * 8, { w: 1.5 }); ln(10, -40 + i * 5, 22, -46 + i * 8, { w: 1.5 }); } }
    });
  }
  function drawBug(x, y, r = 0) {
    T(x, y, r, null, () => {
      const f = Math.sin(time * 70) * .6;
      ell(-8, -12, 9, 5 + f * 3, { fill: "rgba(200,230,255,.8)", w: 1.5, step: 10 }); ell(8, -12, 9, 5 - f * 3, { fill: "rgba(200,230,255,.8)", w: 1.5 });
      ell(0, 0, 11, 8, { fill: C.ink, stroke: null });
      txt("bug", 0, 20, { size: 14 });
    });
  }
  function drawCalendar(x, y, torn = false) {
    T(x, y, .02, null, () => {
      rect(-66, -70, 132, 148, { fill: C.cream });
      rect(-66, -70, 132, 34, { fill: C.red });
      ell(-34, -72, 6, 6, { fill: C.grey }); ell(34, -72, 6, 6, { fill: C.grey });
      if (!torn) { txt("FRIDAY", 0, -53, { font: FM, size: 20, color: "#fff" }); txt("4:59 PM", 0, -4, { font: FM, size: 28 }); txt("deploy? :)", 0, 36, { size: 20 }); }
      else { txt("SATURDAY", 0, -53, { font: FM, size: 18, color: "#fff" }); txt("incident", 0, -2, { size: 22 }); txt("review", 0, 26, { size: 22 }); }
    });
  }
  function drawGlove(x, y, r = 0) {
    T(x, y, r, null, () => { rrect(-38, -30, 66, 60, 26, { fill: C.red }); ell(-6, -24, 16, 12, { fill: C.red }); rect(26, -18, 20, 36, { fill: C.cream, w: 2.5 }); });
  }
  function drawWeight(x, y) {
    T(x, y, 0, null, () => {
      ell(0, -102, 16, 14, { fill: null, w: 6 });
      shape([[-110, -90], [110, -90], [150, 60], [-150, 60]], { fill: "#4a4f57" });
      txt("TOKEN BILL", 0, -48, { font: FM, size: 30, color: "#fff" });
      txt("$48,210.77", 0, 4, { font: FM, size: 36, color: C.yel });
      txt("for one bug fix", 0, 40, { size: 18, color: "#e9e4d6" });
    });
  }
  function drawCaptcha(cx, cy, s, t) { // s: 0 = small frame, 1 = popup
    const w = lerp(150, 560, s), h = lerp(112, 360, s);
    T(cx, cy, lerp(-.04, 0, s), null, () => {
      rect(-w / 2, -h / 2, w, h, { fill: "#fff", w: lerp(5, 3.5, s) });
      if (s < .5) {
        rect(-w / 2 + 16, -12, 22, 22, { fill: "#fff", w: 2.5 });
        txt("I'm not a robot", -w / 2 + 46, -1, { size: 16, align: "left" });
        txt("reCAPTCHA-ish", w / 2 - 12, h / 2 - 14, { size: 12, align: "right", color: C.muted });
      } else {
        rect(-w / 2 + 14, -h / 2 + 14, w - 28, 62, { fill: C.blue, w: 2.5 });
        txt("Select all squares with", -w / 2 + 30, -h / 2 + 34, { size: 18, align: "left", color: "#fff" });
        txt("TRAFFIC LIGHTS", -w / 2 + 30, -h / 2 + 58, { font: FM, size: 22, align: "left", color: "#fff" });
        const gs = 66, gx = -w / 2 + 40, gy = -h / 2 + 92;
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
          const x = gx + c * (gs + 6), y = gy + r * (gs + 6), sel = ((r * 3 + c + Math.floor(t * 5)) % 4 === 0) && t > .9;
          rect(x, y, gs, gs, { fill: sel ? C.yelSoft : "#e8eef5", w: 2 });
          if ((r + c) % 3 !== 1) { rect(x + 26, y + 8, 14, 34, { fill: C.ink, w: 1.5, j: .5, passes: 1 }); ell(x + 33, y + 15, 4, 4, { fill: C.red, stroke: null }); ell(x + 33, y + 25, 4, 4, { fill: C.yel, stroke: null }); ell(x + 33, y + 35, 4, 4, { fill: C.green, stroke: null }); ln(x + 33, y + 42, x + 33, y + 64, { w: 3 }); }
        }
        const tx = gx + 3 * (gs + 6) + 20;
        if (t > 1.4) txt("Please try", tx, -10, { size: 22, color: C.red, align: "left" }), txt("again.", tx, 16, { size: 22, color: C.red, align: "left" });
        if (t > 2.2) txt("(attempt " + Math.min(99, 2 + Math.floor((t - 2.2) * 12)) + ")", tx, 48, { size: 17, color: C.muted, align: "left" });
      }
    });
  }


  // ---------------------------------------------------------------- extra sounds
  SFX.cash = () => { noise(.06, .4, 5000, 0, 2); tone("sine", 1568, 1568, .12, .18, .03); tone("sine", 2093, 2093, .35, .18, .12); };
  SFX.fanfare = () => { [523, 659, 784, 1047].forEach((f, i) => tone("triangle", f, f, .22, .2, i * .1)); tone("triangle", 1047, 1047, .6, .2, .42); };
  SFX.sad = () => { [392, 370, 349, 330].forEach((f, i) => tone("triangle", f, f * .98, .4, .2, i * .35)); };
  SFX.nope = () => tone("square", 180, 150, .08, .08);

  // ---------------------------------------------------------------- recorded audio (ElevenLabs music + sfx)
  const ASSETS = opts.assets || "assets/";
  const imgOf = n => (opts.images && opts.images[n]) || ASSETS + n + ".webp";
  const srcOf = n => (opts.audio && opts.audio[n]) || ASSETS + n + ".mp3";
  const SAMPLES = {};
  let musicOn = true, loadedAudio = false;
  try { musicOn = localStorage.getItem("wya-music") !== "off"; } catch (e) { }
  showOpt(musicBtn, musicOn, "Music");
  async function loadSample(n) { try { const a = au(); if (!a) return; const r = await fetch(srcOf(n)); SAMPLES[n] = await a.decodeAudioData(await r.arrayBuffer()); } catch (e) { } }
  function loadAudio() { if (loadedAudio) return; loadedAudio = true; ["bonk", "cash", "squeak", "cheer"].forEach(loadSample); ["intro", "loop", "win", "broke"].forEach(n => track(n)); }
  function sample(n, vol = .6, rate = 1) { if (!soundOn || !SAMPLES[n] || !actx) return false; const s = actx.createBufferSource(), g = actx.createGain(); s.buffer = SAMPLES[n]; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(actx.destination); s.start(); return true; }
  const tracks = {};
  function track(n) { if (!tracks[n]) { const a = new Audio(); a.src = srcOf(n); a.preload = "auto"; a.loop = n === "loop"; tracks[n] = a; } return tracks[n]; }
  function playMusic(n, vol = .4) { if (!musicOn || !soundOn) return; const a = track(n); a.volume = vol; try { a.currentTime = 0; } catch (e) { } const p = a.play(); if (p && p.catch) p.catch(() => { }); }
  // Mute or unmute everything. Pages can drive it from outside: dispatch "wya:mute" on window
  // (detail.muted true/false, or no detail to toggle); the game answers with "wya:state" { muted }.
  function setMuted(m) {
    soundOn = !m;
    try { localStorage.setItem("wya-mute", m ? "on" : "off"); localStorage.removeItem("wya-sound"); } catch (e) { }
    soundBtn.textContent = m ? "unmute" : "mute"; soundBtn.classList.toggle("y", m); soundBtn.setAttribute("aria-pressed", String(m));
    if (m) stopMusic(); else { SFX.pop(); if (G && G.phase === "play") playMusic("loop", .32); }
    window.dispatchEvent(new CustomEvent("wya:state", { detail: { muted: m } }));
  }
  function setMutedLabel() { // initial state, without sounds or events' side effects
    soundBtn.textContent = soundOn ? "mute" : "unmute"; soundBtn.classList.toggle("y", !soundOn); soundBtn.setAttribute("aria-pressed", String(!soundOn));
    window.dispatchEvent(new CustomEvent("wya:state", { detail: { muted: !soundOn } }));
  }
  const onMuteEvent = e => setMuted(e.detail && typeof e.detail.muted === "boolean" ? e.detail.muted : soundOn);
  window.addEventListener("wya:mute", onMuteEvent);
  function stopMusic() { Object.values(tracks).forEach(a => a.pause()); }
  const _bonk = SFX.bonk, _cash = SFX.cash, _squeak = SFX.squeak;
  SFX.bonk = () => { if (!sample("bonk", .8, rand(.9, 1.12))) _bonk(); };
  SFX.cash = () => { if (!sample("cash", .35, rand(.95, 1.08))) _cash(); };
  SFX.squeak = () => { if (!sample("squeak", .6, rand(.9, 1.15))) _squeak(); };
  SFX.cheer = () => sample("cheer", .55);

  // ---------------------------------------------------------------- tools & economy
  const GOAL = 100000, START_BAL = 300;
  const TOOLS = [
    { id: "keyboard", name: "Keyboard", pay: 15, cd: .2, unlock: 0, dur: .32, impact: .1, hit: [345, 512, 210, 70] },
    { id: "duck", name: "Rubber duck", pay: 45, cd: .45, unlock: 800, dur: .55, impact: .2, hit: [552, 490, 100, 70] },
    { id: "mug", name: "Cold brew", pay: 120, cd: .7, unlock: 4000, dur: .75, impact: .35, hit: [66, 476, 96, 86] },
    { id: "docs", name: "The Docs", pay: 450, cd: 1.1, unlock: 12000, dur: .9, impact: .3, hit: [892, 468, 136, 90] },
    { id: "glove", name: "Force push", pay: 1300, cd: 1.8, unlock: 30000, dur: .75, impact: .25, hit: [510, 262, 104, 92] },
    { id: "weight", name: "Token bill", pay: 3800, cd: 2.8, unlock: 55000, dur: 1.25, impact: .45, hit: [935, 252, 100, 96] },
  ];
  const MILES = [
    [1000, "$1K", "First $1K! Mom is proud."],
    [5000, "$5K", "This month's token bill: covered. Barely."],
    [10000, "$10K", "Ramen profitable!"],
    [25000, "$25K", "Quitting the day job energy."],
    [50000, "$50K", "Investors are sliding into the DMs."],
    [100000, "$100K", "YOU MADE $100K!"],
  ];
  const PRODUCTS = ["Dark mode", "Login page v7", "AI todo app", "Landing page", "Chrome extension", "SaaS boilerplate", "Habit tracker", "Invoice tool", "Waitlist page", "AI wrapper", "Pricing page", "Onboarding flow", "Stripe checkout", "Mobile app", "Browser game", "Newsletter tool", "Dashboard", "Public API", "Discord bot", "Notion template", "CRM for dogs", "Uber for plants", "Yet another LLM wrapper", "Paywall", "Referral program"];
  const IDLE = [
    "You're absolutely right!", "Great question!", "I refactored 214 files. You asked me to fix a typo.",
    "All tests pass. (I deleted the failing ones.)", "Let me make a todo list for the todo list.",
    "Thinking... (14,812 tokens)", "Production ready!", "I'll just run rm -rf to tidy up.",
    "That library? I made it up. Sounds real though.", "Context window full. Who are you again?",
    "Pushing straight to main. Hope that's ok.", "Let me write a markdown file about it.",
    "Wait, I see the issue now. Again.", "Should I also rewrite it in Rust?", "Done! (I didn't run it.)",
  ];
  const SPEND = [
    ["I bought 4 domain names for side projects.", "Who approved that?!"],
    ["I bought a $400 mechanical keyboard. For vibes.", "You don't even have hands!"],
    ["I spun up 32 GPUs to center a div.", "It's still not centered!"],
    ["I ran the test suite 40 times. Just to be sure.", "My card is crying."],
    ["I asked another agent for a second opinion.", "Now there are TWO of them?!"],
    ["I wrote a 9-page plan before touching code.", "Nobody reads those!"],
    ["I added a retry loop. It retried 10,000 times.", "Why is the bill so big?!"],
  ];
  const CHEER = ["Ship it!", "Cha-ching!", "Again! Again!", "Revenue baby!", "That's going on LinkedIn.", "We're so back.", "Customers love it!"];
  const WORRY = ["We're burning cash!", "Whack it! WHACK IT!", "That's my rent money!", "Stop thinking, start shipping!"];

  // ---------------------------------------------------------------- phone controls (compact layout)
  const padBtns = TOOLS.map((tl, i) => {
    const b = el("button", "wya-tool", `<b>${tl.name}</b><small></small><i></i>`);
    b.type = "button";
    b.addEventListener("pointerdown", e => { e.preventDefault(); au(); if (G.phase === "play") selectTool(i); });
    b.addEventListener("keydown", e => { if (e.key === "Enter") selectTool(i); });
    toolGrid.appendChild(b);
    return { b, small: b.querySelector("small"), bar: b.querySelector("i"), last: "" };
  });
  function drawPad() {
    padBtns.forEach((p, i) => {
      const tl = TOOLS[i], on = unlocked(i), label = on ? "+$" + tl.pay.toLocaleString("en-US") : "at " + fmtK(tl.unlock);
      const cls = "wya-tool" + (on ? "" : " off") + (G.sel === i ? " sel" : "");
      if (p.b.className !== cls) p.b.className = cls;
      if (p.last !== label) { p.small.textContent = label; p.last = label; p.b.setAttribute("aria-label", tl.name + ", " + (on ? label + " per whack" : "unlocks " + label + " earned")); }
      p.bar.style.setProperty("--cd", on ? String(clamp((G.ready[i] - G.playT) / tl.cd)) : "0");
    });
  }
  whackBtn.addEventListener("pointerdown", e => {
    e.preventDefault(); au();
    if (G.phase === "intro") return begin();
    if (G.phase !== "play") return;
    mouse = { x: AX, y: 250 }; whack();
    whackBtn.classList.add("hit"); setTimeout(() => whackBtn.classList.remove("hit"), 90);
  });

  const fmt = v => (v < 0 ? "-$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US");
  const fmtK = v => v >= 1000 ? "$" + (v / 1000).toFixed(v >= 10000 ? 0 : 1).replace(/\.0$/, "") + "K" : "$" + Math.round(v);

  let G;
  function newGame() {
    G = {
      phase: "start", bal: START_BAL, earned: 0, burned: 0, shipped: 0, whacks: 0, playT: 0,
      sel: 0, ready: TOOLS.map(() => 0), streak: 0, lastHit: -9, miles: 0, maxBal: START_BAL,
      refactor: false, nextSpend: rand(14, 20), hist: [START_BAL], histT: 0, endT: 0,
      partyUntil: 0, cheerUntil: 0, founderSayT: -9, banner: null, newTool: null,
      tier: 0, boostUntil: 0, nextPick: rand(7, 11), introT0: 0, grabbed: 0,
    };
    swings = []; boxes = []; floaters = []; parts = []; bubbles = []; pickups = []; react = null; flash = null;
  }
  let swings = [], boxes = [], floaters = [], bubbles = [], parts = [], pickups = [], react = null, flash = null, hoverTool = -1;
  let shake = 0, time = 0, prevNow = performance.now(), lastQuip = 0, mouse = { x: 640, y: 300 }, inScene = false;
  let best = null;
  try { best = JSON.parse(localStorage.getItem("wya-best") || "null"); } catch (e) { }

  function say(text, o = {}) { bubbles = bubbles.filter(b => b.who !== (o.who || "agent")); bubbles.push({ text, t0: time, dur: o.dur || 2.6, who: o.who || "agent", x: o.x, y: o.y, side: o.side || 1 }); }
  const founderSay = (text, dur = 2) => { say(text, { who: "founder", x: FX + 10, y: 150, dur }); G.founderSayT = time; };
  function burst(type, x, y, n, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = o.angle != null ? o.angle + rand(-(o.spread || 1), o.spread || 1) : rand(0, Math.PI * 2), sp = rand(o.min || 120, o.max || 420);
      parts.push({ type, x: x + rand(-(o.jx || 0), o.jx || 0), y: y + rand(-(o.jy || 0), o.jy || 0), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (o.up || 0), g: o.g == null ? 900 : o.g, life: o.life || rand(.8, 1.4), age: 0, rot: rand(0, 6), vr: rand(-8, 8), s: o.s || rand(.8, 1.2), txt: o.txt ? pick(o.txt) : "", col: o.col ? pick(o.col) : C.yel, floor: o.floor == null ? 585 : o.floor });
    }
  }
  const confetti = (x, y, n) => burst("confetti", x, y, n, { col: [C.red, C.blue, C.green, C.yel, C.pink], max: 650, min: 200, up: 300, g: 500, life: 2.4, floor: 900 });
  const TIERS = [[0, "Free tier", 1], [2000, "Pro plan", 1.25], [10000, "Max plan", 1.5], [30000, "Ultra plan", 1.8], [60000, "Enterprise plan", 2.1]];
  const tierOf = () => { let k = 0; TIERS.forEach((t, i) => { if (G.earned >= t[0]) k = i; }); return k; };
  const burnRate = () => (4 + G.playT * .1 + Math.max(0, G.bal) * .003) * TIERS[G.tier][2] * (G.refactor ? 2.5 : 1);
  const unlocked = i => G.earned >= TOOLS[i].unlock || i === 0;

  // ---------------------------------------------------------------- scene
  const FX = 250, FY = 470;
  function drawRoad() {
    const x0 = 185, x1 = 1180, y = 40, pos = v => lerp(x0, x1, clamp(Math.log10(Math.max(v, 100) / 100) / 3));
    if (VX < 18) txt("ROAD TO $100K", 18, y - 1, { font: FM, size: 15, align: "left" });
    pl([[x0, y], [x1, y]], { w: 10, stroke: C.greyDark, passes: 1, step: 60 });
    ctx.setLineDash([12, 12]); ctx.strokeStyle = C.cream; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
    pl([[x0, y], [pos(G.maxBal), y]], { w: 10, stroke: C.green, passes: 1, step: 60, j: .5 });
    MILES.forEach(([v, lab], i) => {
      const x = pos(v), got = G.miles > i;
      ln(x, y, x, y - 26, { w: 2.5 });
      shape([[x, y - 26], [x + 26, y - 20], [x, y - 13]], { fill: got ? C.green : C.red, w: 2, step: 40 });
      txt(lab, x, y + 18, { font: FM, size: 13, color: got ? C.green : C.ink });
    });
    const bx = pos(G.bal);
    T(bx, y - 2, 0, .38, () => { ell(0, 0, 34, 38, { fill: C.skin }); shape([[-34, -8], [-20, -38], [10, -42], [34, -14], [20, -26], [-6, -30]], { fill: C.ink, w: 2 }); ell(-12, 0, 9, 9, { w: 3 }); ell(14, 0, 9, 9, { w: 3 }); });
  }
  function drawRoom() {
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = C.line; ctx.lineWidth = 2;
    for (let y = 80; y < 470; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = C.margin; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(60, 70); ctx.lineTo(60, 470); ctx.stroke();
    ctx.fillStyle = "rgba(244,239,224,.9)"; ctx.fillRect(0, 0, W, 72); ln(0, 72, W, 72, { w: 2, stroke: C.line, passes: 1 });
    drawRoad();
    // revenue whiteboard
    T(470, 165, -.01, null, () => {
      rect(-118, -70, 236, 140, { fill: "#fff" });
      txt("REVENUE", -104, -52, { font: FM, size: 16, align: "left" });
      ln(-100, 50, 104, 50, { w: 2 }); ln(-100, 50, -100, -36, { w: 2 });
      const h = G.hist, mx = Math.max(500, ...h), n = h.length;
      if (n > 1) pl(h.map((v, i) => [-96 + i / (n - 1) * 196, 48 - v / mx * 80]), { w: 3, stroke: G.bal < 200 ? C.red : C.green, passes: 1, dense: true, j: .6 });
      txt("up and to the right?", 104, -52, { size: 13, align: "right", color: C.muted });
    });
    // poster + name card
    T(1000, 135, .03, null, () => { rect(-70, -40, 140, 76, { fill: C.cream, w: 2.5 }); txt("SHIP IT", 0, -16, { font: FM, size: 22 }); txt("(and pray)", 0, 12, { size: 16, color: C.muted }); });
    T(1170, 250, -.04, null, () => { rect(-44, -34, 88, 66, { fill: C.yelSoft, w: 2 }); txt("LGTM", 0, -8, { font: FM, size: 18 }); txt("- nobody", 0, 14, { size: 14, color: C.muted }); });
    // shelf with the agent's unpaid invoices
    rect(860, 330, 190, 12, { fill: C.wood });
    drawCyl(895, 293, 0, .9);
    ln(562, 240, 562, 270, { w: 2.5 }); ell(562, 238, 5, 5, { fill: C.ink });
    drawSceneTools(false);
    // chair
    rrect(AX - 92, 292, 184, 190, 30, { fill: C.blue });
    rrect(AX - 72, 312, 144, 150, 24, { fill: null, stroke: "rgba(255,255,255,.35)", w: 2, passes: 1 });
  }
  function drawDesk() {
    shape([[24, 470], [1256, 470], [1272, 590], [8, 590]], { fill: C.wood, w: 3.5, step: 60 });
    ctx.save(); ctx.globalAlpha = .35; for (let i = 0; i < 5; i++) pl([[90 + i * 230, 500 + (i % 2) * 50], [200 + i * 230, 505 + (i % 2) * 50], [260 + i * 230, 498 + (i % 2) * 50]], { w: 2, stroke: C.woodDark, passes: 1 }); ctx.restore();
    shape([[0, 590], [1280, 590], [1280, 720], [0, 720]], { fill: C.woodDark, w: 3.5, step: 80 });
    drawSceneTools(true);
    // shipping crate
    T(1130, 520, 0, null, () => {
      const n = Math.min(G.shipped, 15);
      for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5); drawBox(-56 + c * 28 + (r % 2) * 10, -40 - r * 22, .55, ""); }
      shape([[-80, -36], [80, -36], [70, 40], [-70, 40]], { fill: C.kraft, w: 3 });
      txt("SHIPPED", 0, -12, { font: FM, size: 18 }); txt(String(G.shipped), 0, 16, { font: FM, size: 24, color: C.green });
    });
  }
  function drawSceneTools(onDesk) {
    TOOLS.forEach((tl, i) => {
      const desk = tl.id !== "glove" && tl.id !== "weight";
      if (desk !== onDesk) return;
      const [x, y, w, h] = tl.hit, cx = x + w / 2, cy = y + h / 2, on = unlocked(i), held = G.sel === i && G.phase === "play";
      if (held) {
        ctx.save(); ctx.setLineDash([8, 8]); ell(cx, cy + 6, w / 2 - 4, h / 2 - 10, { fill: null, stroke: C.muted, w: 2, passes: 1, dense: true }); ctx.restore();
        txt("in your hand", cx, cy + 6, { size: 15, color: C.muted });
        return;
      }
      if (hoverTool === i && G.phase === "play") ell(cx, cy, w / 2 + 12, h / 2 + 10, { fill: null, stroke: C.yel, w: 7, passes: 1, j: 3 });
      ctx.save(); if (!on) ctx.globalAlpha = .45;
      if (tl.id === "keyboard") drawKeyboard(cx, cy, -.03);
      else if (tl.id === "duck") drawDuck(cx, cy + 4, 1.05);
      else if (tl.id === "mug") drawMug(cx, cy + 6);
      else if (tl.id === "docs") { drawBook(cx, cy + 20, -.02); drawBook(cx - 4, cy - 8, .04); }
      else if (tl.id === "glove") drawGlove(cx + 6, cy + 4, -Math.PI / 2);
      else T(cx, cy, .1, null, () => drawInvoice(0, 0, 0));
      ctx.restore();
      if (!on) T(cx + w / 2 - 10, y + 6, .12, null, () => { rect(-30, -13, 60, 26, { fill: C.cream, w: 2 }); txt(fmtK(tl.unlock), 0, 1, { font: FM, size: 14, color: C.red }); ln(-30, 0, -44, -10, { w: 1.5 }); });
    });
  }
  function drawBox(x, y, s, label) {
    T(x, y, 0, s, () => { rect(-24, -18, 48, 36, { fill: C.kraft, w: 2.5 }); ln(-24, -6, 24, -6, { w: 6, stroke: "#c4904f", passes: 1, j: .4 }); if (label) txt(label, 0, 9, { size: 11 }); });
  }
  function drawLaptop() {
    T(AX - 640, 0, 0, null, () => {
      shape([[562, 466], [718, 466], [736, 492], [544, 492]], { fill: C.grey, w: 3 });
      rrect(574, 394, 132, 74, 8, { fill: "#b7bec6" });
      ell(612, 427, 14, 14, { fill: C.yel, w: 2 }); txt(":)", 612, 427, { size: 14, font: FM, rot: 1.57 });
      T(668, 431, .2, null, () => { rect(-24, -10, 48, 20, { fill: C.red, w: 2 }); txt("I ♥ prod", 0, 1, { size: 11, color: "#fff" }); });
    });
  }

  // ---------------------------------------------------------------- the founder (you)
  function founderState() {
    if (G.phase === "broke") return "broke";
    if (G.phase === "won") return "rich";
    if (G.partyUntil > time) return "party";
    if (G.cheerUntil > time) return "cheer";
    if (G.phase === "play" && (G.bal < 200 || G.refactor)) return "worried";
    return "idle";
  }
  function drawFounder() {
    const st = founderState();
    let jump = 0, sway = 0, sh = 0, L, R;
    const wig = Math.sin(time * 14) * 10;
    if (st === "cheer") { jump = -Math.abs(Math.sin(time * 12)) * 24; L = [-96, -262 + wig]; R = [96, -262 - wig]; }
    else if (st === "party" || st === "rich") { jump = -Math.abs(Math.sin(time * 9)) * 30; sway = Math.sin(time * 5) * .12; L = [-100, -270 + wig]; R = [100, -270 - wig]; }
    else if (st === "worried") { sh = Math.sin(time * 50) * 2; L = [-46, -246]; R = [46, -246]; }
    else if (st === "broke") { jump = 24; L = [-88, -20]; R = [88, -20]; }
    else { L = [-70, -34 + Math.sin(time * 8) * 4]; R = [74, -30 - Math.sin(time * 8) * 4]; }
    T(FX + sh, FY + jump, sway, null, () => {
      // arms behind torso
      for (const [hx, hy, s] of [[...L, -1], [...R, 1]]) {
        const ex = s * 98, ey = (hy + -132) / 2 + 20;
        pl([[s * 58, -132], [ex, ey], [hx, hy]], { w: 22, stroke: C.ink, passes: 1 });
        pl([[s * 58, -132], [ex, ey], [hx, hy]], { w: 16, stroke: C.green, passes: 1, j: .6 });
        ell(hx, hy, 15, 15, { fill: C.skin, w: 2.5 });
      }
      shape([[-66, -150], [66, -150], [86, 12], [-86, 12]], { fill: C.green, w: 3 });
      rrect(-40, -40, 80, 36, 10, { fill: null, w: 2, passes: 1 });
      ln(-14, -150, -18, -100, { w: 2 }); ln(14, -150, 18, -100, { w: 2 });
      txt("FOUNDER", 0, -76, { font: FM, size: 13, color: "#fff" });
      // head
      ell(0, -208, 50, 56, { fill: C.skin });
      shape([[-52, -214], [-46, -250], [-20, -270], [12, -272], [40, -258], [54, -222], [36, -240], [10, -246], [-18, -242], [-40, -230]], { fill: C.ink, w: 2.5 });
      if (st === "rich") { rect(-42, -220, 36, 20, { fill: C.ink, w: 2 }); rect(6, -220, 36, 20, { fill: C.ink, w: 2 }); ln(-6, -214, 6, -214, { w: 3 }); }
      else {
        ell(-20, -206, 15, 14, { w: 3 }); ell(20, -206, 15, 14, { w: 3 }); ln(-5, -208, 5, -208, { w: 3 });
        if (st === "cheer" || st === "party") { pl([[-27, -204], [-20, -211], [-13, -204]], { w: 3 }); pl([[13, -204], [20, -211], [27, -204]], { w: 3 }); }
        else if (st === "broke") { ln(-27, -206, -13, -206, { w: 3 }); ln(13, -206, 27, -206, { w: 3 }); ell(-24, -184 + (time * 40) % 26, 4, 7, { fill: "#8fd3ff", stroke: null }); ell(24, -184 + (time * 40 + 13) % 26, 4, 7, { fill: "#8fd3ff", stroke: null }); }
        else { const lx = clamp((AX - FX) / 200, -4, 4); ell(-20 + lx, -205, 4, 5, { fill: C.ink, stroke: null }); ell(20 + lx, -205, 4, 5, { fill: C.ink, stroke: null }); }
      }
      if (st === "cheer" || st === "party" || st === "rich") shape([[-20, -180], [20, -180], [0, -160]], { fill: C.red, w: 2.5, step: 20 });
      else if (st === "worried") { pl([[-16, -172], [-6, -178], [6, -172], [16, -178]], { w: 3 }); ell(48, -232 + (time * 30) % 20, 6, 9, { fill: "#8fd3ff", stroke: null }); }
      else if (st === "broke") pl([[-16, -168], [0, -178], [16, -168]], { w: 3 });
      else pl([[-14, -178], [0, -172], [14, -178]], { w: 3 });
      if (st === "party") T(8, -268, .25, null, () => { shape([[-22, 0], [22, 0], [0, -56]], { fill: C.yel, w: 2.5, step: 30 }); ln(-12, -14, 12, -14, { w: 3, stroke: C.red }); ln(-6, -32, 6, -32, { w: 3, stroke: C.blue }); ell(0, -58, 6, 6, { fill: C.red }); });
    });
  }

  // ---------------------------------------------------------------- whacking
  const headTop = P => ({ x: AX + P.dx, y: AY + P.dy - 330 * P.sy });
  function whack() {
    if (G.phase !== "play") return;
    const i = G.sel, tl = TOOLS[i];
    if (!unlocked(i)) { SFX.nope(); return; }
    if (G.playT < G.ready[i]) { SFX.nope(); if (!floaters.some(f => f.text === "cooling down" && time - f.t0 < .6)) floaters.push({ x: mouse.x, y: mouse.y - 20, t0: time, text: "cooling down", col: C.muted, size: 18 }); return; }
    G.ready[i] = G.playT + tl.cd;
    swings.push({ tool: tl, t0: time, hit: false });
  }
  function impact(tl) {
    const hx = AX, hy = AY - 250;
    G.streak = time - G.lastHit < 1.2 ? G.streak + 1 : 1; G.lastHit = time;
    const mult = (1 + Math.min(G.streak - 1, 10) * .05) * (G.boostUntil > time ? 2 : 1);
    const amt = Math.round(tl.pay * mult);
    G.bal += amt; G.earned += amt; G.whacks++; G.shipped++;
    if (G.refactor) { G.refactor = false; say("Fine. Shipping instead.", { dur: 1.4 }); }
    react = { tool: tl.id, t0: time, dur: Math.max(.45, tl.dur * .9) };
    const name = pick(PRODUCTS);
    boxes.push({ x0: AX, y0: 440, t0: time, dur: .75, label: tl.pay >= 100 ? name : "" });
    floaters.push({ x: AX + 190 + rand(-30, 30), y: hy + 10, t0: time, text: "+" + fmt(amt) + (mult > 1.04 ? "  x" + mult.toFixed(2) : ""), col: C.green, size: 30 });
    if (tl.pay >= 100) floaters.push({ x: AX + 200, y: hy + 60, t0: time + .1, text: "Shipped: " + name, col: C.ink, size: 20 });
    // effects per tool
    const S = {
      keyboard: () => { SFX.bonk(); shake = 5; burst("key", hx, hy, 5, { txt: ["Q", "W", "E", "A", "S", "D", "Z", ";", "{", "}", "Esc", "^C"], max: 420, up: 200 }); },
      duck: () => { SFX.squeak(); shake = 6; },
      mug: () => { SFX.zap(); burst("spark", hx, hy, 12, { col: ["#9ff", C.yel, "#fff"], max: 360, g: 300, life: .6 }); },
      docs: () => { SFX.thud(); shake = 14; burst("paper", hx, hy + 60, 8, { max: 380, up: 200 }); },
      glove: () => { SFX.bonk(); SFX.boing(); shake = 14; burst("star", hx, hy, 8, { max: 360, g: 200, life: 1 }); },
      weight: () => { SFX.thud(); shake = 22; burst("smoke", hx, 420, 10, { max: 260, g: -40, life: .9, angle: Math.PI, spread: .7 }); burst("smoke", hx, 420, 10, { max: 260, g: -40, life: .9, angle: 0, spread: .7 }); },
    };
    S[tl.id]();
    setTimeout(() => SFX.cash(), 120);
    if (tl.pay >= 100 || G.whacks % 12 === 0) { G.cheerUntil = time + 1; if (time - G.founderSayT > 3.5) founderSay(pick(CHEER), 1.4); }
    // unlocks
    TOOLS.forEach((t, k) => { if (k && G.earned - amt < t.unlock && G.earned >= t.unlock) { G.newTool = { k, t0: time }; SFX.ding(); say(`New tool unlocked: ${t.name}! ${mode === "compact" ? "Tap it below." : `Press ${k + 1}.`}`, { dur: 2.4, x: 640, y: 560, who: "sys" }); } });
  }
  function drawSwing(s) {
    const t = time - s.t0, tl = s.tool, hx = AX, hy = AY - 300;
    if (!s.hit && t >= tl.impact) { s.hit = true; impact(tl); }
    const fade = 1 - seg(t, tl.dur * .75, tl.dur);
    ctx.save(); ctx.globalAlpha = fade;
    if (tl.id === "keyboard") {
      const k = ein(seg(t, 0, tl.impact));
      const x = lerp(hx + 230, hx + 90, k), y = lerp(hy - 120, hy + 40, k), r = lerp(-1.1, .55, k);
      drawKeyboard(x, y, r); drawHand(x + 40, y + 30, r * .4, .9);
    } else if (tl.id === "duck") {
      const k = seg(t, 0, tl.impact), b = seg(t, tl.impact, tl.dur);
      const x = hx + b * 260, y = lerp(hy - 260, hy - 50, ein(k)) - Math.sin(b * Math.PI) * 120;
      drawDuck(x, y, 2.2, b * 3);
    } else if (tl.id === "mug") {
      const r = lerp(0.001, 2.3, eout(seg(t, 0, .2)));
      drawMug(hx + 70, hy - 80, r, 1.3);
      if (t > .15 && t < .5) { const k = seg(t, .15, .4); pl([[hx + 30, hy - 70], [hx + 10, lerp(hy - 60, hy + 40, k)], [hx, lerp(hy - 60, hy + 60, k)]], { w: 12, stroke: C.brown, passes: 1 }); }
    } else if (tl.id === "docs") {
      const y = t < tl.impact ? lerp(-120, hy + 70, ein(seg(t, 0, tl.impact))) : t < .6 ? hy + 70 : lerp(hy + 70, -120, eio(seg(t, .6, tl.dur)));
      T(hx, y, 0, 2.2, () => drawBook(0, 0, 0, 1, true));
    } else if (tl.id === "glove") {
      const ext = t < tl.impact ? eout(seg(t, 0, tl.impact)) : 1 - eio(seg(t, tl.impact + .1, tl.dur));
      const sx = 1290, sy = hy + 40, ex = lerp(1290, hx + 110, ext), p = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12; p.push([lerp(sx, ex, u), sy + (i % 2 ? -14 : 14) * (i && i < 12 ? 1 : 0)]); }
      pl(p, { w: 4, dense: true }); drawGlove(ex - 26, sy, Math.PI);
    } else if (tl.id === "weight") {
      const by = AY - 330 * .35 - 60;
      const y = t < tl.impact ? lerp(-200, by, ein(seg(t, .1, tl.impact))) : t < .9 ? by : lerp(by, -220, eio(seg(t, .9, tl.dur)));
      drawWeight(hx, y);
    }
    ctx.restore();
  }
  function agentPose() {
    const P = pose();
    if (G.phase === "broke") { P.face = "sad"; P.typing = false; return P; }
    if (G.phase === "won") { P.face = "happy"; return P; }
    if (react && time - react.t0 < react.dur) {
      const k = (time - react.t0) / react.dur; P.typing = false;
      const R2 = {
        keyboard: () => { P.face = "x"; P.rot = .15 * Math.sin(k * Math.PI * 3) * (1 - k); P.dx = 12 * (1 - k); },
        duck: () => { P.face = "shock"; P.sy = 1 - .18 * Math.sin(k * Math.PI); },
        mug: () => { P.face = "zap"; P.shiver = 4; P.wet = 1 - k; },
        docs: () => { P.face = "x"; P.sy = k < .55 ? .5 : lerp(.5, 1, back(seg(k, .55, 1))); P.sx = k < .55 ? 1.2 : lerp(1.2, 1, seg(k, .55, 1)); },
        glove: () => { P.face = "x"; P.dx = -170 * Math.sin(Math.min(1, k * 1.4) * Math.PI); P.rot = -.5 * Math.sin(Math.min(1, k * 1.4) * Math.PI); },
        weight: () => { P.face = k < .6 ? "x" : "dizzy"; P.sy = k < .6 ? .35 : lerp(.35, 1, back(seg(k, .6, 1))); P.sx = k < .6 ? 1.3 : lerp(1.3, 1, seg(k, .6, 1)); },
      };
      R2[react.tool]();
      return P;
    }
    if (G.refactor) { P.face = "text"; P.screenTxt = "refactor\neverything" + ".".repeat(1 + Math.floor(time * 3) % 3) + "\nburn x2.5"; return P; }
    if (time - G.lastHit < 1.8) P.face = "happy";
    return P;
  }

  // ---------------------------------------------------------------- toolbar (desk front)
  const SLOT = i => ({ x: 22 + i * 208, y: 602, w: 196, h: 106 });
  function drawToolbar() {
    TOOLS.forEach((tl, i) => {
      const s = SLOT(i), on = unlocked(i), sel = G.sel === i;
      const isNew = G.newTool && G.newTool.k === i && time - G.newTool.t0 < 3;
      T(s.x + s.w / 2, s.y + s.h / 2 + (sel ? -3 : 0), (i % 2 ? .012 : -.012) + (isNew ? Math.sin(time * 20) * .04 : 0), null, () => {
        rect(-s.w / 2, -s.h / 2, s.w, s.h, { fill: !on ? "#d8d2c2" : sel ? C.yel : C.cream, w: sel ? 4.5 : 2.5 });
        txt(String(i + 1), -s.w / 2 + 14, -s.h / 2 + 16, { font: FM, size: 15, color: C.muted });
        ctx.save(); if (!on) ctx.globalAlpha = .35;
        T(-50, 4, 0, null, () => {
          if (tl.id === "keyboard") drawKeyboard(0, 0, -.1, .42);
          else if (tl.id === "duck") drawDuck(0, 6, .8);
          else if (tl.id === "mug") drawMug(0, 4, 0.001, .75);
          else if (tl.id === "docs") drawBook(0, 10, -.1, .65);
          else if (tl.id === "glove") drawGlove(4, 0, Math.PI);
          else drawWeight(0, 12);
        });
        ctx.restore();
        txt(tl.name, 32, -24, { font: FM, size: 16 });
        if (on) txt("+$" + tl.pay.toLocaleString("en-US"), 32, 4, { font: FM, size: 20, color: C.green });
        else txt("unlocks at", 32, 0, { size: 15, color: C.muted });
        txt(on ? "per whack" : fmtK(tl.unlock) + " earned", 32, 28, { size: on ? 14 : 17, color: on ? C.muted : C.ink, font: on ? FH : FM });
        // cooldown shade
        const left = G.ready[i] - G.playT;
        if (on && left > 0) { ctx.fillStyle = "rgba(34,34,34,.28)"; const k = clamp(left / tl.cd); ctx.fillRect(-s.w / 2 + 3, s.h / 2 - 3 - (s.h - 6) * k, s.w - 6, (s.h - 6) * k); }
      });
    });
  }
  // the weight icon is too big for a slot, draw a tiny one instead
  const _drawWeight = drawWeight;
  drawWeight = function (x, y) { if (y === 12) { T(x, y, 0, .28, () => _drawWeight(0, 0)); } else _drawWeight(x, y); };

  // ---------------------------------------------------------------- bonus pick-ups
  function spawnPickup() {
    const r = Math.random(), late = G.playT > 15;
    const type = r < .38 ? "check" : r < .62 ? "drink" : late ? "bug" : "check";
    if (type === "bug") pickups.push({ type, x: 20, y: 560, vx: rand(150, 200), t0: time, life: 12 });
    else if (type === "check") pickups.push({ type, x: rand(330, 560), y: rand(130, 400), t0: time, life: 5.5 });
    else pickups.push({ type, x: pick([300, 520, 860]), y: 520, t0: time, life: 6 });
    if (type === "bug" && time - G.founderSayT > 2) founderSay("Is that a bug?! Squash it!", 1.6);
  }
  const PICK_R = { check: [70, 40], drink: [26, 40], bug: [34, 26] };
  function pickupAt(pt) { for (const p of pickups) { const [rx, ry] = PICK_R[p.type]; if (Math.abs(pt.x - p.x) < rx + 10 && Math.abs(pt.y - p.y) < ry + 10) return p; } return null; }
  function grab(p) {
    p.dead = true; G.grabbed++;
    if (p.type === "check") { const amt = Math.max(250, Math.round(G.bal * .08)); G.bal += amt; G.earned += amt; SFX.cash(); SFX.ding(); floaters.push({ x: p.x, y: p.y - 20, t0: time, text: "Investor check +" + fmt(amt), col: C.green, size: 28 }); G.cheerUntil = time + 1.2; founderSay("An angel investor believes in us!", 1.8); confetti(p.x, p.y, 20); }
    else if (p.type === "drink") { G.boostUntil = time + 8; SFX.boot(); floaters.push({ x: p.x, y: p.y - 40, t0: time, text: "Energy drink: 2x money for 8s!", col: C.blue, size: 26 }); say("I'm vibrating at 4 GHz!", { dur: 1.8 }); }
    else { SFX.slap(); burst("star", p.x, p.y, 6, { max: 220, g: 300, life: .6 }); const amt = 60; G.bal += amt; G.earned += amt; floaters.push({ x: p.x, y: p.y - 30, t0: time, text: "Bug squashed +$60", col: C.green, size: 24 }); }
  }
  function drawPickups() {
    for (const p of pickups) {
      const age = time - p.t0, blink = p.life - age < 1.5 && Math.floor(time * 8) % 2;
      if (blink) continue;
      const bob = Math.sin(time * 4 + p.x) * 6, pop = back(seg(age, 0, .3));
      if (p.type === "check") T(p.x, p.y + bob, -.06, pop, () => { rect(-70, -36, 140, 72, { fill: "#e6f4e9", w: 3 }); txt("PAY TO: YOU", -58, -18, { size: 14, align: "left" }); txt("$$$", 0, 8, { font: FM, size: 28, color: C.green }); ln(-56, 26, 56, 26, { w: 1.5, stroke: C.muted, passes: 1 }); txt("- an angel", 56, 18, { size: 11, align: "right", color: C.muted }); });
      else if (p.type === "drink") T(p.x, p.y + bob * .5, .08, pop, () => { rrect(-22, -40, 44, 80, 8, { fill: C.blue, w: 3 }); rect(-22, -12, 44, 26, { fill: C.yel, w: 2 }); txt("2X", 0, 1, { font: FM, size: 18, color: C.red }); ell(0, -40, 22, 5, { fill: C.grey, w: 2 }); });
      else T(p.x, p.y, 0, null, () => { const k = Math.sin(time * 30) * 6; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ln(s * 8, -4 + i * 8, s * 26, -10 + i * 10 + (i % 2 ? k : -k), { w: 2.5 }); ell(0, 0, 22, 16, { fill: C.red }); ell(16, -4, 9, 8, { fill: C.ink }); ln(0, -16, 0, 16, { w: 2 }); txt("bug", 0, 30, { size: 15, outline: 4 }); });
      if (age < 2.5 && p.type !== "bug") txt(p.type === "check" ? "grab it!" : "drink me", p.x, p.y - 60, { font: FM, size: 16, color: C.red, outline: 5 });
    }
  }

  // ---------------------------------------------------------------- intro
  const INTRO = [
    [.15, () => SFX.bonk()], [.55, () => SFX.bonk()], [.95, () => { SFX.bonk(); shake = 8; }],
    [1.7, () => say("Hi! I'm your AI agent. I cost $4 a second.", { dur: 1.6 })],
    [3.0, () => say("And the more you earn, the pricier I get!", { dur: 1.5 })],
    [4.2, () => founderSay("Then ship stuff. Road to $100K!", 1.6)],
    [5.6, () => { SFX.bonk(); shake = 12; }],
  ];
  function drawIntro() {
    const it = time - G.introT0;
    const words = [["WHACK", .15, -16], ["YOUR AI", .55, 4], ["AGENT", .95, -8]];
    const out = seg(it, 1.4, 1.9);
    ctx.save(); ctx.globalAlpha = 1 - out;
    ctx.fillStyle = "rgba(244,239,224,.75)"; ctx.fillRect(0, 0, W, H);
    words.forEach(([w, at, r], i) => {
      if (it < at) return;
      const k = seg(it, at, at + .18), s = lerp(2.4, 1, eout(k));
      T(640, 200 + i * 110 - out * 200, r / 100, s, () => { ctx.font = `82px ${FM}`; const tw = ctx.measureText(w).width; rect(-tw / 2 - 20, -44, tw + 40, 88, { fill: i === 2 ? C.yel : C.cream, w: 4 }); txt(w, 0, 4, { font: FM, size: 82, color: i === 1 ? C.red : C.ink }); });
    });
    ctx.restore();
    if (it > 1.6 && it < 5.4) txt("ROAD TO $100K", 640, 120, { font: FM, size: 40, color: C.green, outline: 8, rot: -.03 });
    if (it > 5.6) { const k = seg(it, 5.6, 5.8), s = lerp(3, 1, eout(k)); T(640, 300, -.08, s, () => { rect(-190, -70, 380, 140, { fill: C.red, w: 5 }); txt("WHACK!", 0, 6, { font: FM, size: 96, color: "#fff" }); }); }
    txt(TOUCH ? "tap to skip" : "click to skip", 1200, 560, { size: 16, color: C.muted, align: "right" });
  }

  // ---------------------------------------------------------------- loop
  function update(dt) {
    time += dt;
    boil = Math.floor(time * 6) % 3;
    if (G.phase === "play") {
      G.playT += dt;
      const b = burnRate() * dt; G.bal -= b; G.burned += b;
      if (!G.refactor && time - G.lastHit > 4 && G.playT > 4) { G.refactor = true; say("Let me just refactor everything real quick.", { dur: 2.2 }); }
      if (G.playT > G.nextSpend) {
        G.nextSpend = G.playT + rand(15, 24);
        const [a, f] = pick(SPEND), cost = Math.max(25, Math.round(Math.min(G.bal * rand(.04, .07), 300 + G.playT * 4)));
        G.bal -= cost; G.burned += cost;
        say(a, { dur: 2.6 }); floaters.push({ x: AX + 150, y: 200, t0: time, text: "-" + fmt(cost), col: C.red, size: 32 });
        setTimeout(() => { if (G.phase === "play") founderSay(f, 1.8); }, 900); SFX.down();
      }
      const tk = tierOf();
      if (tk > G.tier) {
        G.tier = tk; const [, nm, mul] = TIERS[tk];
        say(`I upgraded myself to the ${nm}. You're welcome.`, { dur: 2.8 }); SFX.down();
        floaters.push({ x: 640, y: 150, t0: time, text: `Bigger company, bigger bill: burn x${mul}`, col: C.red, size: 30 });
        setTimeout(() => { if (G.phase === "play") founderSay("Every dollar we make, it spends two!", 2); }, 1200);
      }
      if (G.playT > G.nextPick) { G.nextPick = G.playT + rand(9, 15); spawnPickup(); }
      for (const p of pickups) {
        if (p.type === "bug") { p.x += p.vx * dt; if (p.x > 1250 && !p.dead) { p.dead = true; const cost = Math.max(100, Math.round(Math.min(G.bal * .05, 2000))); G.bal -= cost; G.burned += cost; floaters.push({ x: 1150, y: 430, t0: time, text: "Bug hit prod! -" + fmt(cost), col: C.red, size: 28 }); SFX.down(); founderSay("A customer found a bug!", 1.8); } }
        if (time - p.t0 > p.life) p.dead = true;
      }
      pickups = pickups.filter(p => !p.dead);
      if (G.bal > G.maxBal) G.maxBal = G.bal;
      while (G.miles < MILES.length && G.bal >= MILES[G.miles][0]) {
        const [, lab, line] = MILES[G.miles]; G.miles++;
        if (G.miles === MILES.length) { win(); break; }
        G.partyUntil = time + 2.6; G.banner = { big: lab + "!", line, t0: time }; SFX.fanfare(); SFX.cheer(); confetti(640, 300, 70); founderSay("WE DID IT!", 1.6);
      }
      if (G.bal <= 0) broke();
      G.histT += dt; if (G.histT > .5) { G.histT = 0; G.hist.push(Math.max(0, G.bal)); if (G.hist.length > 90) G.hist.shift(); }
      if (founderState() === "worried" && time - G.founderSayT > 6) founderSay(pick(WORRY), 1.8);
      if (time - lastQuip > 7 && !G.refactor && !bubbles.some(b => b.who === "agent")) { lastQuip = time; say(pick(IDLE), { dur: 2.8 }); }
    } else if (G.phase === "intro") {
      const it = time - G.introT0;
      for (const [at, fn] of INTRO) if (it >= at && !G.introFired.has(at)) { G.introFired.add(at); fn(); }
      if (it > 6.4) begin();
    } else if (G.phase === "start" && time - lastQuip > 5) { lastQuip = time; say(pick(IDLE), { dur: 3 }); }
    for (const p of parts) { p.age += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; if (p.y > p.floor && p.vy > 0 && p.g > 0) { p.y = p.floor; p.vy *= -.35; p.vx *= .6; p.vr *= .5; } }
    parts = parts.filter(p => p.age < p.life);
    bubbles = bubbles.filter(b => time - b.t0 < b.dur);
    swings = swings.filter(s => time - s.t0 < s.tool.dur);
    boxes = boxes.filter(b => time - b.t0 < b.dur);
    floaters = floaters.filter(f => time - f.t0 < 1.3);
    shake *= Math.pow(.02, dt);
  }
  function win() {
    G.phase = "won"; G.endT = time; stopMusic(); playMusic("win", .6); SFX.cheer(); setTimeout(SFX.cheer, 1500); confetti(640, 250, 160); setTimeout(() => confetti(640, 250, 120), 600);
    G.banner = { big: "$100K!", line: "You made it. The agent wants equity now.", t0: time };
    founderSay("WE MADE $100K!!!", 3); say("You're absolutely right. I did all of it.", { dur: 3 });
    const tsec = Math.round(G.playT); let isBest = false;
    if (!best || tsec < best.t) { best = { t: tsec }; isBest = true; try { localStorage.setItem("wya-best", JSON.stringify(best)); } catch (e) { } }
    setTimeout(() => showCard("won", isBest), 2200);
  }
  function broke() {
    G.phase = "broke"; G.bal = 0; G.endT = time; stopMusic(); playMusic("broke", .6); G.refactor = false; pickups = [];
    say("You're absolutely right. We should raise a seed round.", { dur: 3.5 }); founderSay("I'm broke...", 3);
    setTimeout(() => showCard("broke"), 2200);
  }

  const mmss = s => Math.floor(s / 60) + ":" + String(Math.round(s % 60)).padStart(2, "0");
  function render() {
    const s = cv.width / VW;
    ctx.setTransform(s, 0, 0, s, -VX * s, 0);
    ctx.save();
    if (shake > .5 && !CALM) ctx.translate(rand(-shake, shake), rand(-shake, shake));
    P = agentPose();
    drawRoom();
    drawFounder();
    drawAgent(P);
    drawDesk();
    drawLaptop();
    for (const b of boxes) {
      const k = (time - b.t0) / b.dur, x = lerp(b.x0, 1130, eio(k)), y = lerp(b.y0, 470, k) - Math.sin(k * Math.PI) * 170;
      drawBox(x, y, b.label ? 1.1 : .8, "");
      if (b.label && k < .7) txt(b.label, x, y - 34, { size: 16, outline: 4 });
    }
    for (const sw of swings) drawSwing(sw);
    // cursor ghost of the selected tool
    if (G.phase === "play" && inScene && mouse.y < 590 && !swings.length && hoverTool < 0) {
      ctx.save(); ctx.globalAlpha = .55;
      const tl = TOOLS[G.sel];
      T(mouse.x + 30, mouse.y - 20, -.4, null, () => {
        if (tl.id === "keyboard") drawKeyboard(0, 0, 0, .45); else if (tl.id === "duck") drawDuck(0, 0, .8); else if (tl.id === "mug") drawMug(0, 0, .001, .7);
        else if (tl.id === "docs") drawBook(0, 0, 0, .7); else if (tl.id === "glove") drawGlove(0, 0, Math.PI); else drawWeight(0, 12);
      });
      ctx.restore();
    }
    // particles
    for (const p of parts) {
      const fade = 1 - seg(p.age, p.life * .7, p.life);
      ctx.save(); ctx.globalAlpha = fade; ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.s, p.s);
      if (p.type === "key") { rect(-14, -12, 28, 24, { fill: "#e9e4d6", w: 2, j: .5 }); txt(p.txt, 0, 0, { size: p.txt.length > 1 ? 10 : 15, font: FM }); }
      else if (p.type === "spark") { ln(-10, 0, 10, 0, { w: 3, stroke: p.col, passes: 1 }); ln(0, -10, 0, 10, { w: 3, stroke: p.col, passes: 1 }); }
      else if (p.type === "paper") rect(-16, -12, 32, 24, { fill: C.cream, w: 1.8 });
      else if (p.type === "star") star(0, 0, 14);
      else if (p.type === "smoke") { ctx.globalAlpha = fade * .8; ell(0, 0, 22 + p.age * 30, 18 + p.age * 24, { fill: "#e5e0d2", w: 2 }); }
      else if (p.type === "confetti") { ctx.fillStyle = p.col; ctx.fillRect(-7, -4, 14, 8); }
      ctx.restore();
    }
    drawPickups();
    if (flash) { ctx.fillStyle = flash; ctx.fillRect(-40, -40, W + 80, H + 80); }
    if (G.boostUntil > time && G.phase === "play") txt(`2X MONEY  ${Math.ceil(G.boostUntil - time)}s`, 640, 100, { font: FM, size: 26, color: C.blue, outline: 6 });
    // floating money
    for (const f of floaters) {
      const k = clamp((time - f.t0) / 1.3); if (time < f.t0) continue;
      ctx.save(); ctx.globalAlpha = 1 - seg(k, .6, 1);
      txt(f.text, f.x, f.y - eout(k) * 70, { font: FM, size: f.size || 26, color: f.col, outline: 6 });
      ctx.restore();
    }
    // streak
    if (G.phase === "play" && G.streak > 2 && time - G.lastHit < 1.2) txt(`streak x${(1 + Math.min(G.streak - 1, 10) * .05).toFixed(2)}`, AX + 190, 410, { font: FM, size: 22, color: C.red, rot: -.1, outline: 5 });
    if (G.refactor && G.phase === "play") txt("BURN x2.5! Whack it!", 700, 560, { font: FM, size: 26, color: C.red, outline: 6, rot: Math.sin(time * 10) * .03 });
    for (const b of bubbles) drawBubble(b);
    // milestone banner
    if (G.banner && time - G.banner.t0 < 3) {
      const k = back(seg(time - G.banner.t0, 0, .35)), out = 1 - seg(time - G.banner.t0, 2.6, 3);
      ctx.save(); ctx.globalAlpha = out; ctx.translate(640, 300); ctx.scale(k, k); ctx.rotate(-.05);
      rect(-300, -84, 600, 168, { fill: C.yel, w: 4 });
      txt(G.banner.big, 0, -28, { font: FM, size: 70, color: C.green });
      txt(G.banner.line, 0, 44, { size: 28 });
      ctx.restore();
    }
    drawToolbar();
    if (G.phase === "intro") drawIntro();
    ctx.restore();
  }

  function wrap(text, maxW) {
    const words = text.split(" "), lines = []; let cur = "";
    for (const w of words) { const t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }
  function drawBubble(b) {
    const age = time - b.t0, k = back(seg(age, 0, .25)), out = 1 - seg(age, b.dur - .2, b.dur);
    ctx.save(); ctx.globalAlpha = out;
    ctx.font = `22px ${FH}`;
    const lines = wrap(b.text, 300), lw = Math.max(...lines.map(l => ctx.measureText(l).width)), bw = lw + 36, bh = lines.length * 28 + 22;
    let ax = null, ay, bx, by;
    if (b.who === "founder") { ax = FX + 40; ay = FY - 270; bx = FX - 60; by = ay - bh - 26; }
    else if (b.x != null) { bx = b.x - bw / 2; by = b.y - bh / 2; }
    else { const ht = headTop(P); ax = ht.x + 70; ay = ht.y + 40; bx = ax + 30; by = ay - bh - 18; }
    bx = clamp(bx, 12, W - bw - 12); by = clamp(by, 80, 560 - bh);
    ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(k, k); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
    const fill = b.who === "founder" ? "#e6f4e9" : b.who === "sys" ? C.yel : "#fff";
    if (ax != null) { const t0 = clamp(ax - bx - 30, 10, bw - 50); shape([[bx + t0, by + bh - 3], [bx + t0 + 28, by + bh - 3], [ax, ay]], { fill, w: 2.6, step: 80 }); }
    rrect(bx, by, bw, bh, 18, { fill, w: 2.6 });
    if (ax != null) { const t0 = clamp(ax - bx - 30, 10, bw - 50); ctx.fillStyle = fill; ctx.fillRect(bx + t0 + 3, by + bh - 8, 22, 8); }
    lines.forEach((l, i) => txt(l, bx + bw / 2, by + 24 + i * 28, { size: 22 }));
    ctx.restore();
  }

  let raf = 0, alive = true, hudT = 0;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(.05, (now - prevNow) / 1000); prevNow = now;
    update(dt); render();
    if (mode === "compact") drawPad();
    if ((hudT += dt) > .1) {
      hudT = 0;
      balS.value.textContent = fmt(Math.max(0, G.bal)); balS.box.classList.toggle("low", G.bal < 200);
      burnS.label.textContent = mode === "compact" ? "Burn" : "Burn · " + TIERS[G.tier][1];
      burnS.value.textContent = "-" + fmt(G.phase === "play" ? burnRate() : 0) + "/s";
      shipS.value.textContent = String(G.shipped);
      bestS.label.textContent = mode === "compact" ? "Best" : "Best to $100K";
      bestS.value.textContent = best ? mmss(best.t) : "-";
    }
    raf = requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- overlay cards
  function showCard(kind, isBest) {
    let html = "";
    if (kind === "start") {
      html = `<img src="${imgOf("intro")}" alt="The founder swings a giant mallet at the AI agent and money flies out"><h2>Road to $100K</h2>
        <p>Your AI agent burns tokens every second. Leave it alone and it starts refactoring everything.</p>
        <ul>${mode === "compact"
          ? `<li><b>Tap WHACK (or the agent).</b> Every whack ships a product and makes money.</li><li>Pick bigger tools below as you earn.</li>`
          : TOUCH
            ? `<li><b>Tap the agent to whack it.</b> Every whack ships a product and makes money.</li><li>Tap bigger tools in the toolbar as you earn.</li>`
            : `<li><b>Click the agent to whack it.</b> Every whack ships a product and makes money.</li><li>Pick up bigger weapons in the room as you earn (or press 1 to 6).</li>`}
        <li>Grab investor checks and energy drinks. Squash bugs before they hit prod.</li>
        <li>The more you make, the more it burns. Hit <b>$100K</b> before you hit <b>$0</b>.</li></ul>
        <div class="wya-tools"><button class="wya-btn y" data-x="go">Start whacking</button></div>`;
    } else if (kind === "broke") {
      html = `<img src="${imgOf("broke")}" alt="The founder sits on an empty box with an empty wallet while the agent reads a long receipt"><h2>You're broke.</h2><div class="wya-stamp">BALANCE: $0</div>
        <p>Your agent shipped <b>${G.shipped}</b> products and burned <b>${fmt(G.burned)}</b> in tokens.</p>
        <p>Best balance: <b>${fmt(G.maxBal)}</b>. The agent says: <i>"You're absolutely right. We should raise a seed round."</i></p>
        <div class="wya-tools"><button class="wya-btn y" data-x="go">Try again</button></div>`;
    } else {
      const text = `I made $100K by whacking my AI agent in ${mmss(G.playT)}. It shipped ${G.shipped} products. You're absolutely right, it needed that. Game by ${X_HANDLE}`;
      html = `<img src="${imgOf("win")}" alt="The founder sits on a pile of money while the agent holds a trophy"><h2>You made $100K!</h2><div class="wya-stamp g">ROAD TO $100K: DONE</div>
        <p>Time: <b>${mmss(G.playT)}</b>${isBest ? " (new best!)" : best ? ` · best ${mmss(best.t)}` : ""} · Products shipped: <b>${G.shipped}</b> · Whacks: <b>${G.whacks}</b></p>
        <p>Tokens burned along the way: <b>${fmt(G.burned)}</b>. The agent would like equity now.</p>
        <p>Made by <b>${NAME}</b> · <a href="${IG}" target="_blank" rel="noreferrer">${HANDLE}</a></p>
        <div class="wya-tools"><a class="wya-btn y" target="_blank" rel="noreferrer" href="https://x.com/intent/post?text=${encodeURIComponent(text)}">Share it</a><button class="wya-btn" data-x="go">Play again</button></div>`;
    }
    const parts2 = html.split(/(?<=>)(?=<h2>)/); ov.innerHTML = `<div class="wya-card">${parts2[0]}<div>${parts2.slice(1).join("")}</div></div>`;
    ov.classList.add("show");
    ov.querySelector('[data-x="go"]').onclick = () => { au(); loadAudio(); if (kind !== "start") { newGame(); begin(); } else startIntro(); };
  }
  function startIntro() { ov.classList.remove("show"); G.phase = "intro"; G.introT0 = time; G.introFired = new Set(); bubbles = []; playMusic("intro", .55); }
  function begin() { ov.classList.remove("show"); G.phase = "play"; G.lastHit = time; bubbles = []; lastQuip = time; const it = tracks.intro; if (it) it.pause(); playMusic("loop", .32); say("Let's get rich! (I'll need more tokens.)", { dur: 2 }); }

  // ---------------------------------------------------------------- input
  function toWorld(e) { const r = cv.getBoundingClientRect(); return { x: VX + (e.clientX - r.left) / r.width * VW, y: (e.clientY - r.top) / r.height * VH }; }
  function slotAt(p) { for (let i = 0; i < TOOLS.length; i++) { const s = SLOT(i); if (p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h) return i; } return -1; }
  function selectTool(i) { if (i < 0 || i >= TOOLS.length) return; if (!unlocked(i)) { SFX.nope(); floaters.push({ x: clamp(SLOT(i).x + 98, 120, 1160), y: mode === "compact" ? 550 : SLOT(i).y - 6, t0: time, text: "unlocks at " + fmtK(TOOLS[i].unlock), col: C.red, size: 20 }); return; } G.sel = i; SFX.pop(); }
  function toolAt(p) { for (let i = 0; i < TOOLS.length; i++) { const [x, y, w, h] = TOOLS[i].hit; if (p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h) return i; } return -1; }
  function onMove(e) {
    mouse = toWorld(e); inScene = true;
    hoverTool = G.phase === "play" && mouse.y < 590 ? toolAt(mouse) : -1;
    const overPick = G.phase === "play" && pickupAt(mouse);
    cv.style.cursor = mouse.y > 590 || hoverTool >= 0 || overPick ? "pointer" : G.phase === "play" ? "none" : "default";
  }
  function onDown(e) {
    mouse = toWorld(e); au();
    if (G.phase === "intro") return begin();
    if (G.phase !== "play") return;
    const si = slotAt(mouse);
    if (si >= 0) return selectTool(si);
    const pk = pickupAt(mouse);
    if (pk) return grab(pk);
    const ti = toolAt(mouse);
    if (ti >= 0 && ti !== G.sel) { if (unlocked(ti)) floaters.push({ x: mouse.x, y: mouse.y - 30, t0: time, text: "Picked up: " + TOOLS[ti].name, col: C.ink, size: 20 }); return selectTool(ti); }
    if (mouse.y < 590) whack();
  }
  function onKey(e) {
    if ((e.key === "m" || e.key === "M") && root.isConnected && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const t = (document.activeElement && document.activeElement.tagName) || "";
      if (t !== "INPUT" && t !== "TEXTAREA") { setMuted(soundOn); return; }
    }
    if (!root.isConnected || G.phase !== "play") return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 6) { selectTool(n - 1); e.preventDefault(); }
    else if (e.key === " ") { const r = cv.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { mouse = { x: AX, y: 250 }; whack(); e.preventDefault(); } }
  }
  cv.addEventListener("pointermove", onMove);
  cv.addEventListener("pointerdown", onDown);
  cv.addEventListener("pointerleave", () => { inScene = false; });
  window.addEventListener("keydown", onKey);
  soundBtn.onclick = () => setMuted(soundOn);
  resetBtn.onclick = () => { stopMusic(); newGame(); showCard("start"); };
  musicBtn.onclick = () => { musicOn = !musicOn; showOpt(musicBtn, musicOn, "Music"); try { localStorage.setItem("wya-music", musicOn ? "on" : "off"); } catch (e) { } if (!musicOn) stopMusic(); else if (G.phase === "play") playMusic("loop", .32); };

  newGame();
  showCard("start");
  setMutedLabel();
  if (document.fonts && document.fonts.load) { document.fonts.load(`22px ${FH}`).catch(() => { }); document.fonts.load(`22px ${FM}`).catch(() => { }); }
  raf = requestAnimationFrame(frame);

  return function destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener("keydown", onKey); window.removeEventListener("resize", queueFit); window.removeEventListener("wya:mute", onMuteEvent); cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerdown", onDown); stopMusic(); if (actx) actx.close(); root.innerHTML = ""; root.classList.remove("wya"); };
}
