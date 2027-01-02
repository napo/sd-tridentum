// Chapter 2, scenes 1 and 2: the fish in the pools of the dry Fersina, Elia at the bus stop, the other half of the song on the way to Mesiano.
const S2 = "assets/sprites/chapter-1/", RIVER_ART = [S2 + "solder-board.webp", ...["r07", "r18", "r23", "r29"].map(n => "assets/sprites/people/" + n + ".webp"), ...["riverside-dry", "riverside-reeds", "mesiano-gate", "mesiano-hill", "bus-interior", "fersina-bridge-dry"].map(n => "assets/plates/" + n + ".webp"), ...["fish-barbel", "bus-side", "bus-aboard", "alice-talk", "jamie-talk", "salvanel-talk", "bike-alone", "sensor-placed", "face-alice", "face-elia", "face-salvanel", "face-guide", "jamie-front-1", "jamie-back-1", "jamie-back-2", "jamie-back-3"].map(n => S2 + n + ".webp"), "assets/sprites/people/c18.webp"];

// The song: two halves, one crossed the ocean and one stayed. Original melody, five notes.
const Song = {
  HZ: [523, 587, 659, 784, 880], A: [2, 3, 4, 3, 1], B: [1, 2, 4, 2, 0], lit: -1, litAt: 0,
  note(n) { this.lit = n; this.litAt = scene.time; Sound.whistle(this.HZ[n]); },
  play(half, done) { const l = this[half], my = this.turn = {}; l.forEach((n, i) => setTimeout(() => { if (this.turn === my) this.note(n); }, 200 + i * 430)); setTimeout(() => { if (this.turn === my && done) done(); }, 500 + l.length * 430); }
};
Sound.whistle = function (f) { this.tone(f, .42, .07, 0, "sine", f * 1.012); this.tone(f * 2, .3, .012, .02, "sine"); this.noise(f * 2, .2, .012, 0, null, 6); };

// ---- the bowl and the fish, seen from above. Whoever hurries scares them; whoever keeps still sees them come. It cannot be lost.
const Scoop = {
  on: false, fish: [], bowl: null, to: null, calm: 0, msg: "", msgAt: -9, got: 0, end: null, keys: {}, pool: 0,
  start(pool, count, end) {
    Object.assign(this, { on: true, pool, got: 0, end, calm: 0, msg: "", msgAt: -9, keys: {}, bowl: null, to: null, last: performance.now(), born: scene.time, fish: Array.from({ length: count }, (_, i) => ({ a: i * 2.4 + 1, r: .55, x: null, y: null, dir: i * 2, v: 40, fear: 0, i })) });
    UI.panel = true; scene.eyes = false; hud(); scene.closeup = Scoop.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  },
  size() { const vw = scene.vw, vh = scene.vh; return { cx: vw / 2, cy: vh * .53, rx: Math.min(vw * .44, 330), ry: Math.min(vh * .3, 175), R: Math.min(vw, vh) * .125 }; },
  update(dt) {
    const { cx, cy, rx, ry, R } = this.size(), k = Math.min(1, dt * 7); if (!this.bowl) this.bowl = { x: cx, y: cy + ry + R * .6 }; const b = this.bowl;
    const kx = (this.keys.r || 0) - (this.keys.l || 0), ky = (this.keys.d || 0) - (this.keys.u || 0); if (kx || ky) this.to = { x: b.x + kx * 60, y: b.y + ky * 60 };
    let mx = 0, my = 0; if (this.to) { mx = (this.to.x - b.x) * k; my = (this.to.y - b.y) * k; const m = Math.hypot(mx, my), top = 520 * dt; if (m > top) { mx *= top / m; my *= top / m; } b.x += mx; b.y += my; } const speed = Math.hypot(mx, my) / Math.max(.001, dt); this.speed = speed; this.calm = speed < 26 ? this.calm + dt : 0;
    const inside = Math.hypot((b.x - cx) / rx, (b.y - cy) / ry) < 1; this.inside = inside;
    for (const f of this.fish) {
      if (f.x === null) { f.x = cx + Math.cos(f.a) * rx * f.r; f.y = cy + Math.sin(f.a) * ry * f.r; } if (f.in) continue; const dx = b.x - f.x, dy = b.y - f.y, d = Math.hypot(dx, dy); f.fear = Math.max(0, f.fear - dt);
      if (speed > 150 && d < R * 2.6) { if (f.fear <= 0) { this.say("scFast"); Sound.drip(); } f.fear = 1; f.dir = Math.atan2(-dy, -dx) + Math.sin(f.i * 3) * .5; }
      let want = f.dir + Math.sin(scene.time * 1.3 + f.i * 2) * .9 * dt, v = 34; if (f.fear > 0) v = 190; else if (inside && this.calm > .7) { want = Math.atan2(dy, dx) + (d < R * .5 ? Math.sin(scene.time * 2 + f.i) * 1.2 : Math.sin(scene.time * 1.4 + f.i * 2) * .35); v = d < R * .4 ? 10 : 62; }
      const o = Math.hypot((f.x - cx) / (rx * .86), (f.y - cy) / (ry * .82)); if (o > 1) want = Math.atan2(cy - f.y, cx - f.x) + (f.i % 2 ? .4 : -.4); let turn = ((want - f.dir + Math.PI * 3) % (Math.PI * 2)) - Math.PI; f.dir += turn * Math.min(1, dt * (f.fear > 0 ? 9 : 3.4)); f.v += (v - f.v) * Math.min(1, dt * 5); f.x += Math.cos(f.dir) * f.v * dt; f.y += Math.sin(f.dir) * f.v * dt * .8;
    }
  },
  say(k) { this.msg = k; this.msgAt = scene.time; },
  over() { const R = this.size().R; return this.fish.filter(f => !f.in && f.x !== null && Math.hypot(f.x - this.bowl.x, f.y - this.bowl.y) < R * .72); },
  lift() {
    if (!this.on || this.out || scene.time - this.born < .5) return; const l = this.over(); Sound.drip(); if (!l.length) { if (this.inside) { this.say("scMiss"); const b = this.bowl; for (const f of this.fish) if (!f.in && Math.hypot(f.x - b.x, f.y - b.y) < 190) { f.fear = 1.1; f.dir = Math.atan2(f.y - b.y, f.x - b.x); } } return; }
    for (const f of l) f.in = true; this.got += l.length; found(); if (this.got < this.fish.length) return; this.say("scIn"); this.out = true; setTimeout(() => { this.on = this.out = false; this.listen(false); scene.closeup = null; UI.panel = false; this.end(); }, 1500);
  },
  listen(on) {
    if (!this.move) {
      const at = e => { const r = scene.c.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * scene.vw, y: (e.clientY - r.top) / r.height * scene.vh }; };
      this.move = e => { if (e.pointerType === "touch" && !this.held) return; this.to = at(e); };
      this.down = e => { if (e.target.closest && e.target.closest("button")) return; const p = at(e), near = this.bowl && Math.hypot(p.x - this.bowl.x, p.y - this.bowl.y) < this.size().R * 1.25; this.held = { ...p, t: performance.now(), near }; if (e.pointerType !== "touch") this.lift(); else if (!near) this.to = p; };
      this.up = e => { const h = this.held; this.held = null; if (!h || e.pointerType !== "touch") return; const p = at(e); if (h.near && performance.now() - h.t < 350 && Math.hypot(p.x - h.x, p.y - h.y) < 14) this.lift(); };
      this.key = e => { const k = { arrowleft: "l", a: "l", arrowright: "r", d: "r", arrowup: "u", w: "u", arrowdown: "d", s: "d" }[e.key.toLowerCase()]; if (k) this.keys[k] = e.type === "keydown" ? 1 : 0; else if (e.type === "keydown" && !e.repeat && [" ", "Enter", "e"].includes(e.key) && !(e.target.closest && e.target.closest("button"))) this.lift(); else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointermove", this.move); f("pointerdown", this.down); f("pointerup", this.up); f("keydown", this.key); f("keyup", this.key);
  },
  drawFish(x, f, k) { const i = scene.img(S2 + "fish-barbel.webp"); if (!i.complete || !i.naturalWidth) return; const c = i.naturalWidth / 4, fr = Math.floor(scene.time * (f.fear > 0 ? 14 : 5) + f.i) % 4, w = k; x.save(); x.translate(f.x, f.y); x.rotate(f.dir + Math.PI); x.drawImage(i, fr * c, 0, c, i.naturalHeight, -w / 2, -w * i.naturalHeight / c / 2, w, w * i.naturalHeight / c); x.restore(); },
  // A bed of stones, the water that is left, the bowl of Orsola under the surface.
  draw(x, vw, vh) {
    const D = Scoop, T = scene.time, { cx, cy, rx, ry, R } = D.size(), blob = (g, m = 0) => { x.beginPath(); for (let n = 0; n <= 40; n++) { const a = n / 40 * Math.PI * 2, q = g * (1 + .05 * Math.sin(a * 3 + D.pool * 2) + .035 * Math.sin(a * 5 + D.pool)) + m; x.lineTo(cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q); } x.closePath(); };
    if (!D.bed || D.bed.w !== Math.round(vw) || D.bed.h !== Math.round(vh)) { const c = D.bed = document.createElement("canvas"); c.w = Math.round(vw); c.h = Math.round(vh); c.width = c.w; c.height = c.h; const g = c.getContext("2d"); g.fillStyle = "#3a3348"; g.fillRect(0, 0, c.w, c.h); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let n = 0; n < c.w * c.h / 170; n++) { const a = rnd() * c.w, b = rnd() * c.h, r = 6 + rnd() * 15, col = [["#6d6278", "#887c92"], ["#5b5168", "#75698a"], ["#7c6d78", "#9a8a92"], ["#4e4760", "#675e7c"]][Math.floor(rnd() * 4)]; g.fillStyle = "#241d33"; g.beginPath(); g.ellipse(a + 1, b + 3, r, r * .72, rnd() * 3, 0, 7); g.fill(); g.fillStyle = col[0]; g.beginPath(); g.ellipse(a, b, r, r * .7, rnd() * .6, 0, 7); g.fill(); g.fillStyle = col[1]; g.beginPath(); g.ellipse(a - r * .25, b - r * .22, r * .45, r * .24, 0, 0, 7); g.fill(); } }
    x.drawImage(D.bed, 0, 0, vw, vh); x.fillStyle = "rgba(20,12,40,.45)"; blob(1.12); x.fill(); x.save(); blob(1); x.clip(); x.globalAlpha = .5; x.drawImage(D.bed, 0, 0, vw, vh); x.globalAlpha = 1; x.fillStyle = "rgba(38,74,128,.66)"; x.fillRect(0, 0, vw, vh); scene.glow(cx - rx * .3, cy - ry * .3, rx * .8, .22, "150,215,255");
    for (const f of D.fish) if (!f.in && f.x !== null) { x.globalAlpha = .28; x.fillStyle = "#0b1030"; x.beginPath(); x.ellipse(f.x + 6, f.y + 12, R * .55, R * .2, f.dir, 0, 7); x.fill(); x.globalAlpha = .95; }
    const b = D.bowl; if (b) { const q = x.globalAlpha; x.globalAlpha = 1; if (D.inside) { x.strokeStyle = "rgba(220,245,255,.35)"; x.lineWidth = 1.5; for (let n = 0; n < 2; n++) { const z = (T * .5 + n / 2) % 1; x.globalAlpha = (1 - z) * Math.min(1, .3 + D.calm); x.beginPath(); x.ellipse(b.x, b.y, R * (1 + z * 1.1), R * (.92 + z), 0, 0, 7); x.stroke(); } } x.globalAlpha = q; } x.globalAlpha = 1;
    x.strokeStyle = "rgba(225,245,255,.3)"; x.lineWidth = 2; for (let n = 0; n < 7; n++) { const a = cx + Math.sin(n * 2.7 + T * .2) * rx * .7, c = cy + Math.cos(n * 1.9) * ry * .7; x.beginPath(); x.moveTo(a - 16, c); x.quadraticCurveTo(a, c - 4 + Math.sin(T * 2 + n) * 3, a + 16, c); x.stroke(); } x.restore();
    if (b) { // the wooden bowl from above
      x.fillStyle = "rgba(8,4,24,.4)"; x.beginPath(); x.ellipse(b.x + 4, b.y + 8, R * 1.04, R, 0, 0, 7); x.fill(); const fr = D.got || (D.calm > .7 && Math.sin(T * 2) > .2) ? 2 : 1; Crock.top(x, fr, b.x, b.y, R);
      D.fish.filter(f => f.in).forEach((f, n) => { const a = T * .9 + n * 2.6; D.drawFish(x, { ...f, x: b.x + Math.cos(a) * R * .34, y: b.y + Math.sin(a) * R * .34, dir: a + Math.PI / 2 }, R * .8); }); }
    x.globalAlpha = .96; for (const f of D.fish) if (!f.in && f.x !== null) D.drawFish(x, f, R * 1.15); x.globalAlpha = 1;
    const ready = b && D.over().length && !D.out, k = D.out ? "scIn" : ready ? "scNow" : T - D.msgAt < 1.8 ? D.msg : D.inside ? "scWait" : "scMove", s = t(k); if (ready) { x.strokeStyle = "#f4c542"; x.lineWidth = 4; x.beginPath(); x.arc(b.x, b.y, R * (1.12 + Math.sin(T * 9) * .04), 0, 7); x.stroke(); }
    x.font = "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const bw = Math.min(vw - 14, x.measureText(s).width + 28); x.fillStyle = ready ? "#f4c542" : "rgba(20,16,42,.94)"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - bw) / 2, vh - 48, bw, 32, 8); x.fill(); x.stroke(); x.fillStyle = ready ? "#221836" : "#fff8e6"; x.fillText(s, vw / 2, vh - 31, bw - 16);
  }
};

// ---- the riverbed: three pools, a deep one below the wall, Alice with her sensor
const POOLS = [{ x: 178, y: 392, rx: 32, ry: 11, fish: 1 }, { x: 326, y: 502, rx: 48, ry: 15, fish: 2 }, { x: 548, y: 512, rx: 42, ry: 12, fish: 2 }];
const c2 = {
  on: () => G.ch2 === "pools",
  goal: () => c7.on() ? c7.goal() : c6.on() ? c6.goal() : c5.STATES.includes(G.ch2) ? c5.goal() : c4.STATES.includes(G.ch2) ? c4.goal() : ["lab", "mem", "povo", "alto"].includes(G.ch2) ? c3.goal() : G.place !== "river" ? (G.ch2 && G.ch2 !== "gate" ? "oBack2" : "oGate") : G.ch2 === "pools" ? (G.carry ? "oDeep" : G.saved >= 5 ? "oTell2" : "oPools") : G.ch2 === "stop" ? "oElia2" : G.ch2 === "bus" ? "oBus" : "oGate",
  aim: () => G.carry ? "deep" : G.saved >= 5 ? "alice" : "pool" + POOLS.findIndex((_, i) => !G.pools.includes(i)),
  aimAt: () => G.place === "river" && c2.on() ? c2.aim() : G.place === "fbk" && G.ch2 === "povo" ? (G.asked && !G.maiaSeen ? "napo" : "maia") : c7.on() ? c7.aim() : c6.on() ? c6.aim() : c5.STATES.includes(G.ch2) ? c5.aim() : c4.aim(),
  begin() { panel(null); scene.full = null; Object.assign(G, { end: false, ch2: "pools", pools: [], carry: 0, saved: 0, dry: false, travel: false }); go("river", "wRiver"); },
  tick(dt, s) {
    Sound.stream(0); if (s.moving || UI.busy() || open || s.full) return; if ((c2.wait = (c2.wait === undefined ? .8 : c2.wait) - dt) > 0) return; c2.wait = .8;
    if (G.ch2 === "pools" && !G.dry) return UI.say([["alice", "po1"], ["jamie", "po2"], ["alice", "po3"], ["jamie", "po4"], ["alice", "po5"]], () => set({ dry: true })); if (G.ch2 === "stop") return c2.stop(); if (G.ch2 === "bus") return Bus.start(); if (G.travel) return; if (G.ch2 === "lab") return c3.lab(); if (G.ch2 === "mem") c3.travel();
  },
  pool(i) { const p = POOLS[i], first = !G.pools.length; if (G.pools.includes(i)) return UI.say([["jamie", "poolDone"]]); if (G.carry) return UI.say([["jamie", "full1"]]); UI.say(first ? [["jamie", "pool1"], ["salvanel", "sc1"]] : [["jamie", "pool1"]], () => Scoop.start(i, p.fish, () => set({ pools: [...G.pools, i], carry: p.fish }))); },
  deep() { if (!G.carry) return UI.say([["jamie", "deep0"]]); const n = G.saved + G.carry; c2.splash = scene.time; c2.free = G.carry; Sound.drip(); setTimeout(() => Sound.drip(), 260); set({ carry: 0, saved: n }); found(); UI.say([["jamie", n === G.saved && G.pools.length === 1 ? "deep1" : n < 5 ? "deep2" : "deep1"]]); },
  alice() {
    if (G.saved < 5) return UI.say([["alice", G.carry ? "al1" : "al0"]]);
    UI.say([["alice", "f1"], ["alice", "f2"], ["jamie", "f3"]], () => { scene.closeup = c2.bowl; Sound.music(null); Sound.magic(); UI.say([["jamie", "f4"], ["alice", "f5"], ["alice", "f6"]], () => { scene.closeup = null; Sound.music("water"); UI.say([["alice", "f7"], ["jamie", "f7b"]], () => { scene.closeup = c2.wire; Sound.click(); UI.say([["alice", "f7c"], ["jamie", "f7d"], ["alice", "f7e"], ["alice", "f7f"]], () => { scene.closeup = null; UI.say([["jamie", "f8"], ["alice", "f9"], ["alice", "f10"]], () => { set({ ch2: "stop" }); c2.stop(); }); }); }); }); });
  },
  // The bowl of Orsola, full of water, that breathes.
  bowl(x, vw, vh) { const T = scene.time, w = Math.min(vw * .7, vh * .62), px = vw / 2, py = vh * .6, e = Math.sin(T * 1.3), foot = py + w * .33 + e * 2; x.fillStyle = "rgba(16,10,40,.86)"; x.fillRect(0, 0, vw, vh); scene.glow(px, py - w * .13, w * (.8 + e * .08), .4); Crock.orsola(x, 3, px, foot, w); x.globalAlpha = .5 + e * .5; Crock.orsola(x, 4, px, foot, w); x.globalAlpha = Math.max(0, e - .5); Crock.orsola(x, 5, px, foot, w); x.globalAlpha = 1; },
  // Sensor number seven, open: the green board, the memory, the torn wire that sparks. Why they need the lab.
  wire(x, vw, vh, still) {
    const T = scene.time, w = Math.min(vw * .84, vh * .72), h = w * .635, a = vw / 2 - w / 2, b = vh * .58 - h / 2 + (still ? 0 : Math.sin(T * 1.6) * 2), i = scene.img(S2 + "solder-board.webp");
    x.fillStyle = "rgba(16,10,40,.9)"; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, b + h / 2, w * .8, .25, "160,235,255"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, a, b, w, h); } if (Math.sin(T * 6) > 0) { scene.glow(a + w * .218, b + h * .728, w * .05, .8, "255,90,80"); scene.glow(a + w * .218, b + h * .728, w * .02, .8, "255,200,190"); }
    if (!still && Math.sin(T * 23) + Math.sin(T * 7) > 1) { scene.glow(a + w * .515, b + h * .545, w * .09, .9, "255,230,140"); x.strokeStyle = "#fff6c8"; x.lineWidth = 2; x.beginPath(); x.moveTo(a + w * .5, b + h * .49); x.lineTo(a + w * .522, b + h * .52); x.lineTo(a + w * .512, b + h * .56); x.lineTo(a + w * .53, b + h * .6); x.stroke(); }
  },
  // The pools on the ground, the wet stones where they were, the fish now safe.
  under(x, s) {
    const T = s.time, i = s.img(S2 + "fish-barbel.webp"), c = i.naturalWidth / 4, fish = (px, py, w, dir, a) => { if (!c) return; x.save(); x.globalAlpha = a; x.translate(px, py); x.scale(1, .5); x.rotate(dir + Math.PI); x.drawImage(i, Math.floor(T * 5) % 4 * c, 0, c, i.naturalHeight, -w / 2, -w * .95, w, w * 1.9); x.restore(); x.globalAlpha = 1; };
    POOLS.forEach((p, n) => { const gone = G.pools.includes(n) || G.ch2 !== "pools"; x.fillStyle = "rgba(20,14,40,.5)"; x.beginPath(); x.ellipse(p.x, p.y, p.rx * 1.16, p.ry * 1.25, 0, 0, 7); x.fill(); if (gone) return; x.fillStyle = "#33598f"; x.beginPath(); x.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, 7); x.fill(); x.fillStyle = "rgba(150,195,240,.35)"; x.beginPath(); x.ellipse(p.x - p.rx * .25, p.y - p.ry * .3, p.rx * .5, p.ry * .35, 0, 0, 7); x.fill();
      for (let f = 0; f < p.fish; f++) { const a = T * (.8 + f * .2) + f * 3; fish(p.x + Math.cos(a) * p.rx * .5, p.y + Math.sin(a) * p.ry * .4, p.rx * .6, Math.atan2(Math.cos(a) * .5, -Math.sin(a)), .95); } const q = (T * .5 + n * .37) % 1; x.strokeStyle = "rgba(225,245,255," + (.7 * (1 - q)).toFixed(2) + ")"; x.lineWidth = 1.5; x.beginPath(); x.ellipse(p.x + p.rx * .3, p.y, p.rx * q * .6, p.ry * q * .6, 0, 0, 7); x.stroke(); });
    for (let f = 0; f < G.saved; f++) { const a = T * .35 + f * 1.3; fish(162 + Math.cos(a) * 20, 243 + Math.sin(a) * 5, 16, Math.atan2(Math.cos(a) * .4, -Math.sin(a)), .6); } const q = T - (c2.splash === undefined ? -9 : c2.splash); if (q < 1.4) for (let n = 0; n < 3; n++) { const z = Math.max(0, q - n * .18); x.strokeStyle = "rgba(225,245,255," + Math.max(0, .9 - z * .7) + ")"; x.lineWidth = 2; x.beginPath(); x.ellipse(164, 244, 5 + z * 26, 2 + z * 6, 0, 0, 7); x.stroke(); }
  },
  over(x, s) {
    const p = s.player, h = s.scale(p.y), z = s.time - (c2.splash === undefined ? -9 : c2.splash); if (z < 1 && !s.full) { x.globalAlpha = Math.min(1, (1 - z) * 4); Crock.top(x, z < .5 ? 3 : 0, p.x - h * .1, p.y - h * .62, h * .2); x.globalAlpha = 1; }
    if (!G.carry || s.full) return; Crock.hold(); const at = Crock.RIM[p.dir]; if (!at || G.ch2 !== "pools" || Math.sin(s.time * 5) < .3) return; const a = p.x + at[0] * h, b = p.y - at[1] * h; // the tail of a fish, every now and then
    x.fillStyle = "#a8702e"; x.beginPath(); x.moveTo(a - h * .02, b); x.lineTo(a - h * .015, b - h * .07); x.lineTo(a + h * .035, b - h * .055); x.lineTo(a + h * .015, b); x.fill();
  },
  // ---- Elia takes his bike back, the number 5 comes. Seen from above, on the bridge of the ride.
  phase: 0, at: 0,
  stop() { Sound.stream(0); const tall = scene.vh > scene.vw; scene.eyes = false; c2.phase = 0; c2.at = scene.time; scene.full = { src: "assets/plates/fersina-bridge-dry.webp", from: tall ? [.508, .3, 1.1] : [.5, .2, 1.5], to: tall ? [.515, .3, 1.15] : [.53, .16, 1.9], secs: 5, up: false, over: c2.bridge }; Sound.music("square");
    UI.say([["elia", "pay1"], ["jamie", "pay2"], ["elia", "pay3"], ["alice", "pay4"], ["elia", "pay5"]], () => { UI.panel = true; c2.phase = 1; c2.at = scene.time; Sound.noise(180, 2.6, .12, 0, 90, .8); setTimeout(() => { Sound.ding(); Sound.noise(900, .5, .07, .2, 300, 1); }, 2500); setTimeout(() => { c2.phase = 2; c2.at = scene.time; Sound.noise(150, 2.6, .12, 0, 260, .8); }, 4300); setTimeout(() => { UI.panel = false; set({ ch2: "bus" }); Bus.start(); }, 7000); }); },
  bridge(x, at, w) {
    const T = scene.time, k = w / 1180, q = T - c2.at, put = (src, u, v, h, sx, sy, sw, sh, flip) => { const i = scene.img(src); if (!i.complete || !i.naturalWidth) return; const W = sw || i.naturalWidth, H = sh || i.naturalHeight, [a, b] = at(u / 1180, v / 340), hh = h * k, ww = hh * W / H; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.save(); x.translate(a, b); if (flip) x.scale(-1, 1); x.imageSmoothingEnabled = true; x.drawImage(i, sx || 0, sy || 0, W, H, -ww / 2, -hh, ww, hh); x.restore(); return [a, b, ww, hh]; };
    const breathe = n => Math.sin(T * 2.4 + n) * .5, ease = v => 1 - (1 - Math.min(1, Math.max(0, v))) ** 3, busX = c2.phase === 1 ? 250 + ease(q / 2.5) * 390 : c2.phase === 2 ? 640 + Math.max(0, q) ** 2 * 95 : -400, aboard = c2.phase === 2 || (c2.phase === 1 && q > 3.7);
    if (c2.phase) { const b = put(S2 + (aboard ? "bus-aboard" : "bus-side") + ".webp", busX, 92, 66); if (b && c2.phase === 1 && q > 2.5) { x.fillStyle = "rgba(255,240,170,.35)"; x.fillRect(b[0] - b[2] / 2 + b[2] * .74, b[1] - b[3] + b[3] * .27, b[2] * .11, b[3] * .62); } }
    const go = c2.phase === 1 ? Math.max(0, Math.min(1, (q - 2.5) / 1.2)) : 0, frame = go && go < 1 ? 1 + Math.floor(T * 9) % 3 : 1;
    const e = scene.img("assets/sprites/people/c18.webp"), cw = e.naturalWidth / 3, ch = e.naturalHeight / 4, eq = c2.phase === 2 ? q * 14 : 0; put(BIKE, 541 - eq, 108, 24, 0, 0, 0, 0, false); put("assets/sprites/people/c18.webp", 566 - eq, 107, 44 + breathe(0), eq ? Math.floor(T * 7) % 3 * cw : cw * (Math.sin(T * 1.1) > .6 ? 1 : 0), (eq ? 2 : 3) * ch, cw, ch);
    if (!aboard) { put(S2 + "jamie-" + (c2.phase && q > 2.5 ? "right" : "left") + "-" + frame + ".webp", 600 + go * 62, 110 - go * 14, 41 + breathe(2)); put(S2 + "alice-" + (c2.phase ? "right" : "left") + "-" + frame + ".webp", 634 + go * 48, 109 - go * 13, 43 + breathe(4)); put(S2 + "salvanel-" + (c2.phase ? "right" : "left") + "-" + frame + ".webp", 615 + go * 55, 116 - go * 16, 26); }
  },
  // ---- the gate of Mesiano
  gate() {
    const tall = scene.vh > scene.vw, g = GUIDE.mesiano; scene.closeup = null; c2.at = scene.time; Sound.music("pact"); scene.full = { src: "assets/plates/mesiano-gate.webp", from: tall ? [.52, .5, 1] : [.5, .5, 1], to: tall ? [.52, .5, 1.1] : [.47, .5, 1.12], secs: 6, up: true, over: c2.arrive }; Sound.noise(260, 2.4, .1, 0, 120, .8); UI.panel = true;
    setTimeout(() => { UI.panel = false; UI.say([...g.it.map((v, i) => ["guide", [v, g.en[i]]]), ["alice", "mes1"], ["salvanel", "mes2"]], () => { found(); set({ ch2: "lab", guide: G.guide.includes("mesiano") ? G.guide : [...G.guide, "mesiano"] }); c3.lab(); }); }, 5200);
  },
  arrive(x, at, w) {
    const T = scene.time, q = T - c2.at, k = w / 1180, busX = q < 2.2 ? 1500 - (1 - (1 - q / 2.2) ** 3) * 900 : q < 3.2 ? 600 : 600 - (q - 3.2) ** 2 * 260, go = Math.max(0, Math.min(1, (q - 3) / 6)), f = go > 0 && go < 1 ? 1 + Math.floor(T * 7) % 3 : 1, put = (n, u, v, h) => { const i = scene.img(S2 + n + ".webp"); if (!i.complete || !i.naturalWidth) return; const [a, b] = at(u / 1180, v / 540), hh = h * k, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .38, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); };
    c3.passers(x, at, [["r18", 1240, 60, 366, 88, 19, 0], ["r07", -60, 1000, 354, 84, 21, .05], ["r29", 806, 806, 362, 86, 0, 0], ["r23", 858, 858, 364, 86, 0, 0]], 1180, 540, k, c2.at);
    if (q > 2.6) { put("alice-back-" + f, 600 - 22 * go, 440 - 96 * go, 128 - 50 * go); put("jamie-back-" + f, 670 - 62 * go, 450 - 98 * go, 122 - 48 * go); put("salvanel-back-" + f, 730 - 92 * go, 462 - 104 * go, 76 - 30 * go); }
    if (q < 7) { const i = scene.img(S2 + (q > 2.6 ? "bus-side" : "bus-aboard") + ".webp"); /* their seats are empty once they are off */ if (i.complete && i.naturalWidth) { const [a, b] = at(busX / 1180, 500 / 540), hh = 190 * k, ww = hh * i.naturalWidth / i.naturalHeight; x.save(); x.translate(a, b); x.scale(-1, 1); x.fillStyle = "rgba(10,5,30,.4)"; x.fillRect(-ww * .47, -32 * k, ww * .94, 16 * k); x.drawImage(i, -ww / 2, -hh, ww, hh); x.restore(); } }
  }
};

// ---- on the bus: Alice whistles without thinking, and Jamie knows the tune
const Bus = {
  on: false, mode: "", typed: [], miss: 0, up: 0, words: "", drops: [],
  start() { if (this.on) return; Object.assign(this, { on: true, mode: "", typed: [], miss: 0, up: 0, words: "", t0: scene.time }); scene.full = null; scene.closeup = Bus.draw; scene.player.y = 500; Sound.music(null); this.hum = setInterval(() => { if (this.on) Sound.noise(110, 1.2, .05, 0, 95, .8); }, 1000);
    UI.say([["salvanel", "b0"], ["jamie", "b1"], ["alice", "b2"]], () => { UI.panel = true; this.mode = "listen"; Song.play("B", () => { UI.panel = false; this.mode = ""; UI.say([["jamie", "b3"], ["alice", "b4"], ["jamie", "b5"]], () => this.round()); }); }); },
  round() { UI.panel = true; this.typed = []; this.mode = "listen"; Song.play("B", () => { this.mode = "tap"; this.listen(true); }); },
  tap(n) {
    if (this.mode !== "tap") return; Song.turn = null; Song.note(n); if (n !== Song.B[this.typed.length]) { this.miss++; this.mode = "again"; this.listen(false); Sound.jingle(false); setTimeout(() => this.round(), 1100); return; }
    this.typed.push(n); if (this.typed.length < 5) return; this.listen(false); this.mode = ""; found(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "b6"]], () => this.both()); }, 700);
  },
  both() { UI.panel = true; this.mode = "both"; this.words = "songA"; Song.play("A", () => { this.words = "songB"; this.up = scene.time; Sound.magic(); Song.play("B", () => setTimeout(() => { this.words = ""; this.mode = ""; UI.panel = false; Sound.music("pact"); UI.say([["alice", "b7"], ["alice", "b8"], ["jamie", "b9"], ["alice", "b10"], ["jamie", "b11"], ["alice", "b12"]], () => { this.on = false; clearInterval(this.hum); G.song = true; save(); c2.gate(); }); }, 700)); }); },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, l = this.pads().map(([a, b, z], n) => [Math.hypot(a - x, b - y), n, z]).sort((p, q) => p[0] - q[0])[0]; if (l[0] < l[2] * 1.7) this.tap(l[1]); }; this.key = e => { if (e.repeat || !/^[1-5]$/.test(e.key)) return; e.preventDefault(); this.tap(e.key - 1); }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("keydown", this.key);
  },
  pads() { const vw = scene.vw, vh = scene.vh, w = Math.min(vw * .86, 520), z = Math.min(w / 12, 27), y = vh * (vh > vw ? .4 : .34); return [0, 1, 2, 3, 4].map(n => [vw / 2 + (n - 2) * w / 5, y - (n - 2) * vh * .028, z]); },
  draw(x, vw, vh) {
    const B = Bus, T = scene.time, tall = vh > vw, shake = Math.sin(T * 17) * .5 + Math.sin(T * 5.3) * .9, s0 = tall ? vh / 818 : Math.max(vw / 1600, vh / 900) * 1.25, ox = vw / 2 - 790 * s0, oy = vh - (tall ? 818 : 800) * s0 + shake, wx = Math.max(0, ox + 325 * s0), wy = oy + 205 * s0, ww = Math.min(vw, ox + 1285 * s0) - wx, wh = 355 * s0, hill = scene.img("assets/plates/mesiano-hill.webp"), bus = scene.img("assets/plates/bus-interior.webp"); x.fillStyle = "#241d3d"; x.fillRect(0, 0, vw, vh);
    const g = x.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, "#5b4796"); g.addColorStop(1, "#e88a78"); x.fillStyle = g; x.fillRect(0, wy, vw, wh); if (hill.complete && hill.naturalWidth) { const h = wh * 2, w = h * hill.naturalWidth / hill.naturalHeight, off = (T * 46) % (w * 2); x.save(); x.beginPath(); x.rect(0, wy, vw, wh); x.clip(); for (let n = 0; n < 4; n++) { const a = n * w - off; if (a > vw || a + w < 0) continue; x.save(); x.translate(a + (n % 2 ? w : 0), wy + wh * .12); if (n % 2) x.scale(-1, 1); x.drawImage(hill, 0, 0, w, h); x.restore(); } x.restore(); }
    for (let n = 0; n < 3; n++) { const a = vw * 1.3 - ((T * 330 + n * vw * .8) % (vw * 1.9)); x.fillStyle = "#1a1530"; x.fillRect(a, wy, 7, wh); scene.glow(a + 3, wy + wh * .2, 60, .5, "255,215,140"); }
    x.save(); x.beginPath(); x.rect(wx, wy, ww, wh); x.clip(); x.fillStyle = "rgba(190,215,255,.13)"; x.fillRect(wx, wy, ww, wh); const up = B.up ? Math.min(1, (T - B.up) / 1.5) : 0; for (let n = 0; n < 46; n++) { const p = (n * .618) % 1, sp = .02 + (n % 5) * .012, q = (((n * .377) + (B.up ? T * sp * -3.4 * up : T * sp)) % 1 + 1) % 1, a = wx + p * ww + Math.sin(q * 20 + n) * 2, b = wy + q * wh, r = 1.6 + n % 3; x.fillStyle = up ? "rgba(190,240,255,.95)" : "rgba(220,235,255,.6)"; x.beginPath(); x.ellipse(a, b, r, r * 1.4, 0, 0, 7); x.fill(); x.fillStyle = "rgba(220,235,255,.18)"; x.fillRect(a - .7, up ? b : b - 16, 1.4, 16); if (up && n % 3 === 0) scene.glow(a, b, 12, .5 * up); } x.restore();
    x.imageSmoothingEnabled = true; if (bus.complete && bus.naturalWidth) x.drawImage(bus, ox, oy, 1600 * s0, 900 * s0);
    // the two of them, with the face of each line; whoever has the tune whistles it. The Salvanèl on the knees.
    const line = UI.queue.length ? UI.queue[0] : ["", ""], says = UI.queue.length && UI.shown < UI.text.length, w = Math.min(vw * .53, 215 * s0 * 1.14), h = w * 525 / 290, gap = Math.min(108 * s0, vw * .26), tune = !B.mode ? "" : B.mode === "listen" || (B.mode === "both" && B.words === "songB") ? "alice" : B.mode === "tap" || B.words === "songA" ? "jamie" : "", man = (who, a) => { const i = scene.img(S2 + who + "-talk.webp"); if (!i.complete || !i.naturalWidth) return; const me = line[0] === who, f = tune === who || (B.mode === "both" && B.words === "songB") ? 6 : B.mode === "again" ? 4 : talkFace(me ? (MOOD[line[1]] || 0) : -1, me && says); x.save(); x.translate(a, vh + 6 + Math.sin(T * 2.3 + a) * 2 + shake); x.rotate(tune === who ? Math.sin(T * 3) * .02 : 0); x.drawImage(i, f % 4 * 290, Math.floor(f / 4) * 525, 290, 525, -w / 2, -h, w, h); x.restore(); };
    if (up) scene.glow(vw / 2, vh * .7, vh * .5, .25 * up); man("jamie", vw / 2 - gap); man("alice", vw / 2 + gap); { const i = scene.img(S2 + "face-salvanel.webp"), z = h * .32; if (i.complete && i.naturalWidth) x.drawImage(i, vw / 2 - z / 2, vh - z * .93 + Math.sin(T * 3) * 2, z, z); }
    // the notes, five drops on the window
    if (B.mode) { const pads = B.pads(), next = B.mode === "tap" && B.miss > 1 ? Song.B[B.typed.length] : -1; pads.forEach(([a, b, z], n) => { const q = T - Song.litAt, hot = Song.lit === n && q < .4, s = z * (hot ? 1.22 : 1 + Math.sin(T * 2 + n) * .03); if (hot || n === next) scene.glow(a, b, z * 2.6, hot ? .95 : .5 + Math.sin(T * 7) * .25, n === next && !hot ? "255,220,120" : "160,235,255"); x.fillStyle = hot ? "#eafcff" : "rgba(120,190,240,.85)"; x.strokeStyle = "#f2fbff"; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b - s * 1.45); x.bezierCurveTo(a + s * .5, b - s * .7, a + s, b - s * .2, a + s, b + s * .2); x.arc(a, b + s * .2, s, 0, Math.PI); x.bezierCurveTo(a - s, b - s * .2, a - s * .5, b - s * .7, a, b - s * 1.45); x.fill(); x.stroke(); x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath(); x.ellipse(a - s * .35, b, s * .16, s * .3, .4, 0, 7); x.fill(); });
      const s = t(B.words || { listen: "sgListen", tap: "sgTap", again: "sgAgain", both: "sgBoth" }[B.mode]), big = !!B.words; x.font = big ? "700 21px system-ui, sans-serif" : "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const bw = Math.min(vw - 14, x.measureText(s).width + 30), y = tall ? wy + wh * .82 : wy + 26; x.fillStyle = "rgba(20,16,42,.92)"; x.beginPath(); x.roundRect((vw - bw) / 2, y - (big ? 21 : 15), bw, big ? 42 : 30, 9); x.fill(); x.fillStyle = big ? "#ffe9a8" : "#fff8e6"; x.fillText(s, vw / 2, y + 1, bw - 16); }
  }
};

PLACES.river = {
  plate: P + "riverside-dry.webp", zoom: 1.1, light: "rgba(52,34,96,.24)", start: { x: 712, y: 432, dir: "left" }, also: RIVER_ART, tick: c2.tick, under: c2.under, over: c2.over,
  scale: y => 88 + (y - 300) * .32, sides: [120, 945], strip: edge([[120, 274], [208, 274], [224, 396], [300, 428], [335, 462], [470, 466], [505, 402], [545, 335], [620, 308], [780, 322], [960, 318]]), solids: [{ x: 446, y: 482, rx: 34, ry: 8 }],
  layers: [{ src: S2 + "sensor-placed.webp", y: 484, x: 396, top: 370, w: 100, h: 117 }, { src: P + "riverside-reeds.webp", y: 541, x: 0, top: 225, w: 318.75, h: 315 }],
  actors: [
    ...POOLS.map((p, i) => ({ id: "pool" + i, x: p.x, y: p.y, box: [p.x - p.rx - 8, p.y - p.ry - 16, p.x + p.rx + 8, p.y + p.ry + 10], mark: [p.x, p.y - p.ry - 18], stand: [p.x + (i ? 0 : 30), i ? p.y - p.ry - 14 : p.y + 24], reach: 62, use: () => c2.pool(i), hidden: () => G.ch2 !== "pools" || G.pools.includes(i) })),
    { id: "deep", x: 164, y: 246, box: [122, 214, 216, 262], mark: [164, 222], stand: [172, 280], reach: 46, use: c2.deep, hidden: () => G.ch2 !== "pools" },
    { ...stroll("alice", 1, 38, [[560, 452], [640, 420], [600, 388], [560, 452]], "bAlice2", 1), id: "alice", face: true, reach: 40, get stand() { return [this.x - 66, this.y + 6]; }, use: c2.alice, hidden: () => G.ch2 !== "pools" }
  ]
};
MUSIC.river = "water"; PLACES.eagle.also.push("assets/sprites/chapter-1/face-elia.webp");
