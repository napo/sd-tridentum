// Scene 5: the final assault of the Disfida. The Gobj hold hands in a circle round the strozzera and the pot; the Ciusi
// try to break the chain. Jamie is one of the links: tap the hands that are giving way. It cannot be lost.
const Chain = {
  N: 12, LAST: 26, on: false, t: 0, links: [], foes: [], next: 0, spoon: 5, sel: 6, keys: false, end: null, last: 0, sneak: -1, out: 0, geo: null, hold: 0,
  TEAM: [], CIUSI: ["ciuso04", "ciuso11", "ciuso09", "ciuso02", "ciuso12", "ciuso05", "ciuso08", "ciuso07"],
  start(end) { this.N = scene.vh > scene.vw ? 10 : 12; const me = Math.floor(this.N / 4); this.TEAM = Array.from({ length: this.N }, (_, i) => i === me ? "jamie" : (this.N === 10 ? [0, 1, 2, 5, 3, 2, 4, 1, 5, 3] : [0, 1, 2, 3, 3, 5, 4, 1, 2, 5, 3, 1])[i]); Object.assign(this, { on: true, t: 0, links: Array.from({ length: this.N }, () => ({ s: 0, open: 0, hit: 0 })), foes: [], next: .8, spoon: 5, sel: me, keys: false, end, last: performance.now(), sneak: -1, out: 0 }); UI.panel = true; scene.closeup = Chain.draw; Sound.music("chase"); this.listen(true);
    const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  update(dt) {
    this.t += dt; const p = this.t / this.LAST; for (const l of this.links) { l.open = Math.max(0, l.open - dt); l.hit = Math.max(0, l.hit - dt * 3); }
    if (p < .93 && (this.next -= dt) < 0 && this.foes.filter(f => f.st < 2).length < (p < .3 ? 1 : p < .7 ? 2 : 3)) { const busy = this.foes.map(f => f.k), free = this.links.map((_, k) => k).filter(k => !busy.includes(k)); if (free.length) { this.foes.push({ k: free[Math.floor(Math.random() * free.length)], who: this.CIUSI[Math.floor(Math.random() * 8)], st: 0, d: 1 }); this.next = 1.5 - p * .7; } }
    for (const f of this.foes) {
      const l = this.links[f.k];
      if (f.st === 0) { f.d -= dt / 1.15; if (f.d <= 0) { f.d = 0; f.st = 1; l.s = .3; Sound.thud(); } }
      else if (f.st === 1) { l.s += dt * (.22 + p * .12); if (l.s >= 1) { l.s = 0; l.open = 1.4; f.st = 3; f.d = 0; Sound.stone(); } else if (l.s <= 0) { l.s = 0; f.st = 2; f.d = 0; Sound.found(); } }
      else if (f.st === 2) f.d += dt * 1.9; // pushed back
      else { const was = f.d; f.d += dt * .9; if (was < .5 && f.d >= .5) { this.spoon = Math.max(1, this.spoon - 1); Sound.slurp(); } } // in and out, with a spoonful
    }
    this.foes = this.foes.filter(f => f.st < 2 || f.d < 1); if (p > .62 && this.sneak < 0) { this.sneak = 0; Sound.dash(); } if (this.sneak >= 0) this.sneak += dt / 3.2;
    if (this.t >= this.LAST && !this.foes.length) { this.on = false; this.listen(false); this.out = 1; for (const l of this.links) l.s = 0; found(); setTimeout(() => { scene.closeup = null; UI.panel = false; Sound.music("square"); this.end(this.spoon === 5); }, 1500); }
    else if (this.t >= this.LAST) for (const f of this.foes) if (f.st < 2) { f.st = 2; f.d = 0; this.links[f.k].s = 0; }
  },
  pull(k) { if (!this.on) return; this.sel = k; const l = this.links[k]; l.hit = 1; if (this.foes.some(f => f.k === k && f.st === 1)) { l.s -= .24; Sound.step(Math.floor(l.s * 20) & 1); Sound.blip(); } },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.geo) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh; this.keys = false; let b = -1, bd = 1e9; this.geo.forEach(([a, c], k) => { const d = Math.hypot(x - a, y - c) - (this.links[k].s > 0 ? 26 : 0); if (d < bd) { bd = d; b = k; } }); if (bd < 60) this.pull(b); };
      this.key = e => { const k = e.key.toLowerCase(), d = { arrowleft: 1, a: 1, arrowdown: 1, s: 1, arrowright: -1, d: -1, arrowup: -1, w: -1 }[k]; if (d) { this.keys = true; this.sel = (this.sel + d + this.N) % this.N; } else if ([" ", "enter", "e"].includes(k)) { this.keys = true; if (!e.repeat) this.pull(this.sel); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  man(x, who, dir, px, py, h, step) { const i = scene.sprite(who, dir, step); if (!i) return; const w = h * i.width / i.height; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .2, h * .055, 0, 0, 7); x.fill(); x.drawImage(i, px - w / 2, py - h, w, h); },
  // One link of the chain: the body and the two arms are separate drawings, so each arm turns at the shoulder and reaches for the neighbour's hand.
  puppet(x, who, px, py, H, lean, hands) {
    const S = "assets/sprites/chapter-1/", body = scene.img(S + "chain-bodies.webp"), arms = scene.img(S + "chain-arms.webp"), me = who === "jamie"; if (!body.complete || !body.naturalWidth || !arms.complete || !arms.naturalWidth) return; const h = me ? H * .96 : H, u = h / 240, ca = Math.cos(lean), sa = Math.sin(lean);
    x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .24, h * .055, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; x.save(); x.translate(px, py); x.rotate(lean); x.drawImage(body, (me ? 6 : who) * 140, 0, 140, 256, -70 * u, -246 * u, 140 * u, 256 * u); x.restore();
    hands.forEach(([to, open], n) => {
      const side = n ? 1 : -1, ax = side * (me ? .115 : .135) * h, ay = -(me ? .635 : .585) * h, sx = px + ax * ca - ay * sa, sy = py + ax * sa + ay * ca, off = Math.min(1, open * 3), tx = to[0] + (sx + side * h * .2 - to[0]) * off * .75, ty = to[1] + (sy + h * (.12 + Math.sin(scene.time * 12 + n) * .05) - to[1]) * off * .75; // let go: the arm swings free
      const L = Math.hypot(tx - sx, ty - sy), a = Math.atan2(ty - sy, tx - sx), v = u / 2, wide = me ? 1.25 : 1, row = me ? 120 : 0, cuff = me ? 146 : 140, hand = 156, reach = Math.max(6 * v, L - (hand - cuff) * v); x.save(); x.translate(sx, sy); x.rotate(a); x.scale(1, side); // sleeve stretched to the cuff, hand always its own size
      x.drawImage(arms, 0, row, cuff, 120, -30 * v * reach / ((cuff - 30) * v), -60 * v * wide, cuff * reach / (cuff - 30), 120 * v * wide); x.drawImage(arms, cuff - 2, row, 232 - cuff, 120, reach - 2 * v, -60 * v * wide, (232 - cuff) * v, 120 * v * wide); x.restore();
    });
  },
  draw(x, vw, vh) {
    const C = Chain, T = scene.time, bg = scene.img("assets/plates/piazza-fiera-ring.webp"), tall = vh > vw, H = tall ? 86 : 112, rx = Math.min(vw * .5 - (tall ? 42 : 90), 212), ry = tall ? 126 : 104, cx = vw / 2, cy = tall ? vh * .58 : vh * .665, TAU = Math.PI * 2;
    if (bg.complete && bg.naturalWidth) { const u = bg.naturalWidth / 960, k = Math.max(vw / 420, vh / 112); x.drawImage(bg, 270 * u, 410 * u, vw / k * u, vh / k * u, 0, 0, vw, vh); } x.fillStyle = "rgba(34,18,66,.45)"; x.fillRect(0, 0, vw, vh); scene.glow(cx, cy, rx * 1.1, .4, "255,170,90");
    const at = (a, r = 1) => [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r], ang = i => (i + .5) / C.N * TAU, mid = k => (k + 1) / C.N * TAU, face = (a, inward) => { const c = Math.cos(a) * (inward ? -1 : 1), s = Math.sin(a) * (inward ? -1 : 1); return Math.abs(c) > .75 ? (c < 0 ? "left" : "right") : s < 0 ? "back" : "front"; };
    const list = [];
    // the links: each one leans out where the chain is being pulled
    const P = C.TEAM.map((who, i) => { const a = ang(i), pull = (C.links[i].s + C.links[(i + C.N - 1) % C.N].s) * .5, r = 1 + Math.sin(T * 22 + i) * .008 * (pull > 0 ? 1 : 0) - pull * .05, [px, py] = at(a, r); return { px, py, who, a, i }; });
    // where two hands meet: outside the ring at the sides, or the neighbour would hide them
    const J = C.links.map((l, k) => { const a = P[k], b = P[(k + 1) % C.N], c = Math.cos(mid(k)), [ox, oy] = at(mid(k), 1 - l.s * .16); return [(a.px + b.px) / 2 * .5 + ox * .5 + c * Math.sqrt(Math.abs(c)) * H * (tall ? .4 : .38), (a.py + b.py) / 2 * .5 + oy * .5 - H * .41 + Math.abs(a.py - b.py) * .3 + (l.s ? Math.sin(T * 26 + k) * l.s * 1.6 : 0)]; }); C.geo = J;
    for (const q of P) list.push({ y: q.py, f: () => { const k1 = (q.i + C.N - 1) % C.N, two = [k1, q.i].sort((m, n) => J[m][0] - J[n][0]), lean = (J[two[0]][0] + J[two[1]][0] - 2 * q.px) / H * .07 + Math.sin(T * 24 + q.i) * .012 * (C.links[k1].s + C.links[q.i].s); C.puppet(x, q.who, q.px, q.py, H, lean, two.map(k => [J[k], C.links[k].open])); } });
    C.links.forEach((l, k) => { const s = l.s, bad = s > .62, [mx, my] = J[k], a = P[k], b = P[(k + 1) % C.N]; list.push({ y: Math.max(a.py, b.py) + 3, f: () => {
      if (s > 0) { const r = 17 + Math.sin(T * 9) * (bad ? 3 : 1); x.strokeStyle = "rgba(20,12,40,.75)"; x.lineWidth = 8; x.beginPath(); x.arc(mx, my, r, 0, 7); x.stroke(); x.strokeStyle = bad ? "#ff6b5e" : "#f4c542"; x.lineWidth = 5; x.beginPath(); x.arc(mx, my, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, s)); x.stroke(); }
      if (l.hit) { x.globalAlpha = l.hit * .8; x.strokeStyle = "#fff8e6"; x.lineWidth = 3; x.beginPath(); x.arc(mx, my, 14 + (1 - l.hit) * 20, 0, 7); x.stroke(); x.globalAlpha = 1; }
      if (C.keys && C.on && k === C.sel) { x.fillStyle = "#f4c542"; x.strokeStyle = "#221836"; x.lineWidth = 2; const y = my - 30 + Math.sin(T * 6) * 2; x.beginPath(); x.moveTo(mx - 9, y - 9); x.lineTo(mx + 9, y - 9); x.lineTo(mx, y + 4); x.closePath(); x.fill(); x.stroke(); } } }); });
    for (const f of C.foes) { const a = mid(f.k); let r, step = Math.floor(T * 10), dir = face(a, true); if (f.st === 0) r = 1.17 + f.d * .75; else if (f.st === 1) { r = 1.15 - C.links[f.k].s * .12 + Math.sin(T * 18) * .012; step = Math.floor(T * 5); } else if (f.st === 2) { r = 1.17 + f.d * .9; } else { r = f.d < .5 ? 1.05 - f.d * 1.3 : .4 + (f.d - .5) * 2.8; if (f.d > .5) dir = face(a); }
      const [px, py] = at(a, r); list.push({ y: py + (f.st === 1 ? 3 : 0), f: () => C.man(x, f.who, dir, px, py - (f.st === 2 ? Math.sin(Math.min(1, f.d * 2) * Math.PI) * 14 : 0), H, step) }); }
    if (C.sneak >= 0 && C.sneak < 1) { const q = C.sneak, a0 = 2.6, a1 = .35, [ax, ay] = at(a0, 1.7), [bx, by] = [cx - 26, cy + 10], [zx, zy] = at(a1, 1.7), go = q < .5, e = go ? q * 2 : q * 2 - 1, px = go ? ax + (bx - ax) * e : bx + (zx - bx) * e, py = go ? ay + (by - ay) * e : by + (zy - by) * e; list.push({ y: py - 6, f: () => C.man(x, "veiled", "right", px, py, H * .42, Math.floor(T * 14)) }); }
    const pot = scene.img("assets/sprites/chapter-1/pot.webp"); list.push({ y: cy - 6, f: () => C.man(x, "strozzera", "front", cx, cy - 8 - Math.abs(Math.sin(T * 3)) * 2, H * 1.3, 0) }, { y: cy + 8, f: () => { const w = H * .8, h = w * 220 / 240; if (pot.complete && pot.naturalWidth) x.drawImage(pot, cx - w / 2, cy + 10 - h, w, h); } });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    const bw = Math.min(vw - 16, 330), bx = cx - bw / 2, left = Math.max(0, Math.ceil(50 * (1 - C.t / C.LAST))); x.fillStyle = "rgba(20,16,42,.93)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, 52, bw, 46, 8); x.fill(); x.stroke();
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.fillText(t(!C.out ? "chHelp" : C.spoon === 5 ? "chHeld" : "chShut"), bx + 12, 67); x.textAlign = "right"; x.fillStyle = "#f4c542"; x.font = "700 15px system-ui, sans-serif"; x.fillText(left + "″", bx + bw - 12, 67);
    x.fillStyle = "#3a3160"; x.fillRect(bx + 12, 83, bw - 112, 6); x.fillStyle = "#7fd48a"; x.fillRect(bx + 12, 83, (bw - 112) * Math.min(1, C.t / C.LAST), 6); const pr = scene.img("assets/sprites/chapter-1/portion.webp"); for (let i = 0; i < 5; i++) { x.globalAlpha = i < C.spoon ? 1 : .22; if (pr.complete && pr.naturalWidth) x.drawImage(pr, bx + bw - 90 + i * 16, 79, 15, 11); } x.globalAlpha = 1;
  }
};
