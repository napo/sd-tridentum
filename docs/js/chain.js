// Scene 5: the final assault of the Disfida. The Gobj hold hands in a circle round the strozzera and the pot; the Ciusi
// try to break the chain. Jamie is one of the links: tap the hands that are giving way. It cannot be lost.
const Chain = {
  N: 12, LAST: 26, on: false, t: 0, links: [], foes: [], next: 0, spoon: 5, sel: 6, keys: false, end: null, last: 0, sneak: -1, out: 0, geo: null, hold: 0,
  TEAM: [], CIUSI: ["ciuso04", "ciuso11", "ciuso09", "ciuso02", "ciuso12", "ciuso05", "ciuso08", "ciuso07"],
  start(end) { this.N = scene.vh > scene.vw ? 10 : 12; this.full = !G.pot; this.hands = 0; this.T0 = this.full ? -(4.2 + this.N * .36) : -3.4; const me = this.N === 10 ? 2 : 3; this.TEAM = (this.N === 10 ? [5, 0, "jamie", 2, 3, 1, 4, 0, 5, 3] : [5, 0, 2, "jamie", 1, 4, 3, 5, 1, 0, 3, 2]); Object.assign(this, { on: true, t: this.T0, me, links: Array.from({ length: this.N }, () => ({ s: 0, open: 0, hit: 0, apart: this.full ? 1 : 0 })), foes: [], cooks: [], next: .8, spoon: 5, sel: me, keys: false, end, last: performance.now(), sneak: -1, out: 0 }); UI.panel = true; scene.closeup = Chain.draw; Sound.music("chase"); this.listen(true);
    const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  update(dt) {
    // Before the clock starts they pull Jamie in, close the chain, and count: three, two, one.
    if (this.t < 0) {
      // They join hands one after the other, all the way round; the last two hands are Jamie's, and the player closes them.
      const was = this.t, mine = this.mine(); if (this.full && this.hands < 2 && this.t >= -3.5) { this.idle = (this.idle || 0) + dt; this.t = -3.5; if (this.idle > 7) { this.idle = 5.5; this.close(mine[this.hands ? (this.links[mine[0]].apart ? 0 : 1) : 0]); } } else this.t = Math.min(0, this.t + dt);
      const at = v => was < v && this.t >= v; if (this.full) for (let n = 0; n < this.N - 2; n++) if (at(this.T0 + .5 + n * .36)) { const l = this.links[(this.me + 1 + n) % this.N]; l.apart = 0; l.hit = 1; Sound.step(n & 1); Sound.tone(330 + n * 26, .09, .05); }
      for (const [k, l] of this.links.entries()) l.near = (l.near ?? l.apart) + (l.apart - (l.near ?? l.apart)) * Math.min(1, dt * 11); if (this.hands > 1 && at(-3.4)) Sound.thud(); if (at(-3) || at(-2) || at(-1)) Sound.tone(523, .16, .09); if (this.t === 0) { Sound.tone(1047, .4, .1); Sound.crowd && Sound.crowd(); } for (const l of this.links) l.hit = Math.max(0, l.hit - dt * 2); return; }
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
  mine() { return [(this.me + this.N - 1) % this.N, this.me]; },
  close(k) { const l = this.links[k]; if (!this.full || !this.mine().includes(k) || !l.apart || this.t < -3.5) return; l.apart = 0; l.hit = 1; this.hands++; this.idle = 0; Sound.thud(); found(); if (navigator.vibrate) try { navigator.vibrate(25); } catch (_) {} },
  pull(k) { if (this.on && this.t < 0) return this.close(k); if (!this.on || this.t < 0) return; this.sel = k; const l = this.links[k]; l.hit = 1; if (this.foes.some(f => f.k === k && f.st === 1)) { l.s -= .24; Sound.step(Math.floor(l.s * 20) & 1); Sound.blip(); } },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.geo) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh; this.keys = false; let b = -1, bd = 1e9; this.geo.forEach(([a, c], k) => { const d = Math.hypot(x - a, y - c) - (this.links[k].s > 0 ? 26 : 0); if (d < bd) { bd = d; b = k; } }); if (this.t < 0 && this.full) { const m = this.mine().filter(k => this.links[k].apart), [jx, jy] = this.at || [0, 0]; if (m.length && Math.hypot(x - jx, y - jy) < 120) b = m.sort((p, q) => Math.abs(this.geo[p][0] - x) - Math.abs(this.geo[q][0] - x))[0], bd = 0; } if (bd < 60) this.pull(b); };
      this.key = e => { const k = e.key.toLowerCase(), d = { arrowleft: 1, a: 1, arrowdown: 1, s: 1, arrowright: -1, d: -1, arrowup: -1, w: -1 }[k]; if (d) { this.keys = true; this.sel = (this.sel + d + this.N) % this.N; } else if ([" ", "enter", "e"].includes(k)) { this.keys = true; if (!e.repeat) this.pull(this.t < 0 && this.full ? this.mine().find(k => this.links[k].apart) ?? this.sel : this.sel); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  man(x, who, dir, px, py, h, step) { const i = scene.sprite(who, dir, step); if (!i) return; const w = h * i.width / i.height; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .2, h * .055, 0, 0, 7); x.fill(); x.drawImage(i, px - w / 2, py - h, w, h); },
  COOKS: ["stro03", "stro07", "stro12", "stro06", "stro04"], cooks: [],
  // The circle seen from above, clockwise from the right: where each link stands, on a ring of radius 1. Nobody is seen from the side.
  RING: { 12: [[1, .3], [.66, .8], [.22, 1], [-.22, 1], [-.66, .8], [-1, .3], [-1, -.3], [-.66, -.8], [-.22, -1], [.22, -1], [.66, -.8], [1, -.3]], 10: [[1, .27], [.62, .78], [0, 1], [-.62, .78], [-1, .27], [-1, -.27], [-.62, -.78], [0, -1], [.62, -.78], [1, -.27]] },
  // One link of the chain. They all look outwards, to defend: from the front or from behind (view 0, 1).
  // Bodies and arms are drawn apart (prototypes/chain-dog.py): every arm turns at the shoulder and reaches for the neighbour's hand.
  // ARMS: shoulders and hands at rest, left and right, from the point between the shoes, in parts of the height; then the cells of the sheet.
  ARMS: {
    front: { at: [[-.119, -.619], [.116, -.619], [-.306, -.3775], [.303, -.3775]], arm: [[0, 2], [1, 2]] }, back: { at: [[-.116, -.619], [.113, -.619], [-.245, -.391], [.245, -.391]], arm: [[2, 2], [3, 2]] },
    calm: { at: [[-.107, -.61], [.115, -.61], [-.2575, -.41], [.266, -.41]], arm: [[3, 3], [3, 3]], body: [0, 3] }, strain: { at: [[-.097, -.525], [.146, -.563], [-.251, -.4575], [.3555, -.474]], arm: [[4, 3], [4, 3]], body: [1, 3] }, worry: { at: [[-.107, -.608], [.115, -.608], [-.2575, -.408], [.266, -.408]], arm: [[5, 3], [5, 3]], body: [2, 3] }
  },
  shoulder(q, h, k) { const [a, b] = this.ARMS[q.pose].at[k]; return [q.px + a * h, q.py + b * h]; },
  puppet(x, q, H, lean, hands) {
    const i = scene.img("assets/sprites/chapter-1/chain-people.webp"), me = q.who === "jamie"; if (!i.complete || !i.naturalWidth) return; const h = me ? H * .96 : H, u = h / 240, A = this.ARMS[q.pose], ca = Math.cos(lean), sa = Math.sin(lean), cell = me ? A.body : [q.who, q.view];
    const put = ([c, r]) => x.drawImage(i, c * 200, r * 256, 200, 256, -100 * u, -246 * u, 200 * u, 256 * u); x.imageSmoothingEnabled = true; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(q.px, q.py, h * .24, h * .055, 0, 0, 7); x.fill();
    if (q.late) { const i = scene.sprite("jamie", "back", Math.floor(scene.time * 7)); if (i) { const w = h * i.width / i.height; x.drawImage(i, q.px - w / 2, q.py - h, w, h); } return; } // seen from behind while he walks in
    const body = () => { x.save(); x.translate(q.px, q.py); x.rotate(lean); put(cell); x.restore(); }; body();
    for (const n of [0, 1]) {
      const [[mx, my], open, free] = hands[n], [ax, ay] = A.at[n].map(v => v * h), [bx, by] = A.at[n + 2].map(v => v * h), sx = q.px + ax * ca - ay * sa, sy = q.py + ax * sa + ay * ca, rx = bx - ax, ry = by - ay, rest = Math.hypot(rx, ry), off = Math.max(Math.min(1, open * 3) * .9, free || 0), swing = Math.sin(scene.time * 9 + n) * h * .03, tx = mx + (sx + rx + swing - mx) * off - sx, ty = my + (sy + ry - my) * off - sy; // let go: the arm falls and swings
      const long = Math.max(.72, Math.min(1.65, Math.hypot(tx, ty) / rest)); x.save(); x.translate(sx, sy); x.rotate(Math.atan2(ty, tx)); x.scale(long, 1); x.rotate(-Math.atan2(ry, rx)); x.translate(-ax, -ay); x.beginPath(); if (n) x.rect(0, -h * 1.1, h * .6, h * 1.2); else x.rect(-h * .6, -h * 1.1, h * .6, h * 1.2); x.clip(); put(A.arm[n]); x.restore();
    }
    x.save(); x.translate(q.px, q.py); x.rotate(lean); x.beginPath(); x.rect(-100 * u, -260 * u, 200 * u, (me ? q.pose === "strain" ? 116 : 98 : 106) * u); x.clip(); put(cell); x.restore(); // head, hair and mask stay over the shoulders
  },
  draw(x, vw, vh) {
    const C = Chain, T = scene.time, tall = vh > vw, H = tall ? 92 : 122, rx = tall ? vw * .5 - 52 : Math.min(vw * .5 - 110, 236), ry = tall ? 116 : 84, cx = vw / 2, cy = tall ? vh * .61 : vh * .665, TAU = Math.PI * 2;
    { const z = Math.max(tall ? 1.5 : 1.2, vw / 940, vh / 402), w = vw / z, h = vh / z; Ring.view(x, [Math.max(0, Math.min(960 - w, 477 - w / 2)), 540 - h, w, h], 0, 0, vw, vh, false); } x.fillStyle = "rgba(34,18,66,.24)"; x.fillRect(0, 0, vw, vh); scene.glow(cx, cy, rx * .9, .42, "255,170,90");
    const list = [], spots = C.RING[C.N], deep = d => 1 + d / ry * .13; // the size follows the depth, for everybody
    // the links: each one leans out where the chain is being pulled
    const P = C.TEAM.map((who, i) => { const [a, b] = spots[i], pull = (C.links[i].s + C.links[(i + C.N - 1) % C.N].s) * .5; const late = who === "jamie" && C.full && C.t < C.T0 + 2.6 ? 1 - Math.max(0, Math.min(1, (C.t - C.T0 - .5) / 2.1)) : 0; /* he walks in from the front, into the gap they left him */ return { who, i, px: cx + a * rx * (1 + pull * .03) + late * H * .25, py: cy + b * ry * (1 + pull * .06) + late * H * 1.15, z: deep(b * ry + late * H * 1.15), view: b < 0 ? 1 : 0, late, pose: who !== "jamie" ? (b < 0 ? "back" : "front") : C.links[i].open || C.links[(i + C.N - 1) % C.N].open ? "worry" : pull > .22 ? "strain" : "calm" }; });
    // where two hands meet: halfway between the two shoulders, a little lower; a Ciuso drags them outwards
    const J = C.links.map((l, k) => { const a = P[k], b = P[(k + 1) % C.N], beside = Math.abs(a.px - b.px) < 24, hand = (p, o) => C.shoulder(p, H * p.z, (beside ? p.px > cx : o.px > p.px) ? 1 : 0), [ax, ay] = hand(a, b), [bx, by] = hand(b, a), ox = (a.px + b.px) / 2 - cx, oy = (a.py + b.py) / 2 - cy, n = Math.hypot(ox, oy) || 1, far = Math.min(1, Math.abs(ax - bx) / (H * .6)); return [(ax + bx) / 2 + (beside ? Math.sign(ox) * H * .17 : 0) + ox / n * l.s * 13, (ay + by) / 2 + H * (.19 + .02 * far) + oy / n * l.s * 9 + (l.s ? Math.sin(T * 26 + k) * l.s * 1.6 : 0)]; }); C.geo = J; C.at = [P[C.me].px, P[C.me].py - H * .5];
    for (const q of P) list.push({ y: q.py, f: () => { const k1 = (q.i + C.N - 1) % C.N, two = [k1, q.i].sort((m, n) => J[m][0] - J[n][0]), s = C.links[k1].s + C.links[q.i].s, lean = Math.sin(T * 1.3 + q.i * 2) * .012 + Math.sin(T * 24 + q.i) * .012 * s + ((C.links[two[1]].s - C.links[two[0]].s) * .07); C.puppet(x, q, H * q.z, lean, two.map(k => [J[k], C.links[k].open, C.links[k].near ?? C.links[k].apart])); } });
    C.links.forEach((l, k) => { const s = l.s, bad = s > .62, [mx, my] = J[k], a = P[k], b = P[(k + 1) % C.N]; list.push({ y: Math.max(a.py, b.py) + 3, f: () => {
      if (s > 0) { const r = 17 + Math.sin(T * 9) * (bad ? 3 : 1); x.strokeStyle = "rgba(20,12,40,.75)"; x.lineWidth = 8; x.beginPath(); x.arc(mx, my, r, 0, 7); x.stroke(); x.strokeStyle = bad ? "#ff6b5e" : "#f4c542"; x.lineWidth = 5; x.beginPath(); x.arc(mx, my, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, s)); x.stroke(); }
      if (l.hit) { x.globalAlpha = l.hit * .8; x.strokeStyle = "#fff8e6"; x.lineWidth = 3; x.beginPath(); x.arc(mx, my, 14 + (1 - l.hit) * 20, 0, 7); x.stroke(); x.globalAlpha = 1; }
      if (C.keys && C.on && k === C.sel) { x.fillStyle = "#f4c542"; x.strokeStyle = "#221836"; x.lineWidth = 2; const y = my - 30 + Math.sin(T * 6) * 2; x.beginPath(); x.moveTo(mx - 9, y - 9); x.lineTo(mx + 9, y - 9); x.lineTo(mx, y + 4); x.closePath(); x.fill(); x.stroke(); } } }); });
    if (C.full && C.hands < 2 && C.t >= -3.5) for (const k of C.mine()) if (C.links[k].apart) { const [mx, my] = J[k], r = 15 + Math.sin(T * 6) * 4; list.push({ y: 1e4, f: () => { scene.glow(mx, my, 34, .7, "255,225,120"); x.strokeStyle = "#221836"; x.lineWidth = 7; x.beginPath(); x.arc(mx, my, r, 0, 7); x.stroke(); x.strokeStyle = "#f4c542"; x.lineWidth = 4; x.beginPath(); x.arc(mx, my, r, 0, 7); x.stroke(); } }); }
    // the Ciusi: they come straight at two joined hands
    let thief = null; for (const f of C.foes) { const a = P[f.k], b = P[(f.k + 1) % C.N], gx = (a.px + b.px) / 2, gy = (a.py + b.py) / 2, n = Math.hypot(gx - cx, gy - cy), ux = (gx - cx) / n, uy = (gy - cy) / n, dirOf = (dx, dy) => Math.abs(dx) > Math.abs(dy) * 1.2 ? (dx < 0 ? "left" : "right") : dy < 0 ? "back" : "front"; let out, step = Math.floor(T * 10), dir = dirOf(-ux, -uy);
      if (f.st === 0) out = 24 + f.d * 170; else if (f.st === 1) { out = 22 - C.links[f.k].s * 12 + Math.sin(T * 18) * 1.5; step = Math.floor(T * 5); } else if (f.st === 2) out = 24 + f.d * 190; else { const deep = n - 46; out = f.d < .5 ? 10 - (deep + 10) * f.d * 2 : -deep + (deep + 210) * (f.d - .5) * 2; if (f.d > .5) dir = dirOf(ux, uy); thief = [gx + ux * out, gy + uy * out]; }
      const px = gx + ux * out, py = gy + uy * out; list.push({ y: py + (f.st === 1 ? (uy > 0 ? 4 : -4) : 0), f: () => C.man(x, f.who, dir, px, py - (f.st === 2 ? Math.sin(Math.min(1, f.d * 2) * Math.PI) * 14 : 0), H * deep(py - cy) * PEOPLE[f.who].size * 1.04, step) }); }
    if (C.sneak >= 0 && C.sneak < 1) { const q = C.sneak, ax = cx - rx * 1.5, ay = cy + ry * .55, bx = cx - 30, by = cy + 12, zx = cx + rx * 1.6, zy = cy + ry * .4, go = q < .5, e = go ? q * 2 : q * 2 - 1, px = go ? ax + (bx - ax) * e : bx + (zx - bx) * e, py = go ? ay + (by - ay) * e : by + (zy - by) * e; list.push({ y: py - 6, f: () => C.man(x, "veiled", "right", px, py, H * .46 * deep(py - cy), Math.floor(T * 14)) }); }
    // the Strozzere: one stirs, the others go round the pot with their brooms, and run at whoever gets in
    const pw = H * .62; list.push({ y: cy - 7, f: () => stirring(x, cx + H * .47, cy - 7, H * 1.02) }, { y: cy + 6, f: () => Ring.pot(x, cx, cy + 10, pw) });
    C.COOKS.slice(0, tall ? 3 : 5).forEach((who, i, all) => {
      const w = T * .55 + i / all.length * TAU, orx = tall ? 58 : 128, ory = tall ? 48 : 34, tx = cx + Math.cos(w) * orx, ty = cy + 2 + Math.sin(w) * ory, near = thief ? 1 - Math.min(1, Math.hypot(thief[0] - tx, (thief[1] - ty) * 2) / (tall ? 110 : 190)) : 0, c = C.cooks[i] = C.cooks[i] || { x: tx, y: ty, run: 0 }; c.run += ((near > 0 ? 1 : 0) - c.run) * .08; // who is close runs at the intruder
      const gx = thief ? tx + (thief[0] - tx) * .72 * c.run : tx, gy = thief ? ty + (thief[1] - ty) * .72 * c.run : ty, dx = gx - c.x, dy = gy - c.y; c.x += dx * .16; c.y += dy * .16; const mx = Math.abs(dx) > .02 || Math.abs(dy) > .02 ? dx : -Math.sin(w), my = Math.abs(dx) > .02 || Math.abs(dy) > .02 ? dy : Math.cos(w) * .3, dir = Math.abs(mx) > Math.abs(my) * 1.6 ? (mx < 0 ? "left" : "right") : my < 0 ? "back" : "front", px = c.x, py = c.y - (c.run > .4 ? Math.abs(Math.sin(T * 13 + i)) * 5 : 0);
      list.push({ y: c.y, f: () => C.man(x, who, dir, px, py, H * deep(c.y - cy) * PEOPLE[who].size, Math.floor(T * (c.run > .4 ? 12 : 5) + i)) });
    });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    const bw = Math.min(vw - 16, C.t < 0 ? 400 : 330), bx = cx - bw / 2, left = Math.max(0, Math.ceil(50 * (1 - Math.max(0, C.t) / C.LAST))); x.fillStyle = "rgba(20,16,42,.93)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, 52, bw, 46, 8); x.fill(); x.stroke();
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.fillText(t(C.full && C.hands < 2 && C.t >= -3.5 && C.t < -3.3 ? "chClose" : C.full && C.t < -3.5 ? "chIn1" : C.t < -.01 ? "chIn2" : !C.out ? "chHelp" : C.spoon === 5 ? "chHeld" : "chShut"), bx + 12, 67, bw - (C.t < 0 ? 24 : 70)); x.textAlign = "right"; x.fillStyle = "#f4c542"; x.font = "700 15px system-ui, sans-serif"; if (C.t >= 0) x.fillText(left + "″", bx + bw - 12, 67);
    x.fillStyle = "#3a3160"; x.fillRect(bx + 12, 83, bw - 112, 6); x.fillStyle = "#7fd48a"; x.fillRect(bx + 12, 83, (bw - 112) * Math.max(0, Math.min(1, C.t / C.LAST)), 6); if (C.t < 0 && C.t > -3) { const n = Math.ceil(-C.t), q = 1 - (-C.t % 1), z = (tall ? 92 : 120) * (1.25 - q * .25); x.textAlign = "center"; x.font = "800 " + z + "px system-ui, sans-serif"; x.lineWidth = 12; x.lineJoin = "round"; x.strokeStyle = "#221836"; x.strokeText(n, cx, cy - ry * .2); x.fillStyle = "#f4c542"; x.fillText(n, cx, cy - ry * .2); } const pr = scene.img("assets/sprites/chapter-1/portion.webp"); for (let i = 0; i < 5; i++) { x.globalAlpha = i < C.spoon ? 1 : .22; if (pr.complete && pr.naturalWidth) x.drawImage(pr, bx + bw - 91 + i * 16, 78, 17, 13); } x.globalAlpha = 1;
  }
};

// The Strozzera at the pot: the blonde one, the main one in the story (the author's choice). Her side picture sways, and both her hands move the long paddle. h: her height.
function stirring(x, px, py, h) {
  const i = scene.img("assets/sprites/people/stro08.webp"); if (!i.complete || !i.naturalWidth) return; const T = scene.time, W = i.naturalWidth / 3, H = i.naturalHeight / 4, k = h / H, a = T * 2.1, lean = Math.cos(a) * .03, bob = Math.sin(T * 2.4) * h * .006, hand = [px - h * .2 + Math.cos(a) * h * .03, py - h * .47 + Math.sin(a) * h * .02];
  x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .24, h * .05, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true;
  x.save(); x.translate(px, py); x.rotate(lean); x.drawImage(i, 0, H * 2, W, H, -W * k / 2, -H * k + bob, W * k, H * k); x.restore();
  x.lineCap = "round"; for (const [c, w] of [["#5b3416", .036], ["#a8713a", .02]]) { x.strokeStyle = c; x.lineWidth = w * h; x.beginPath(); x.moveTo(hand[0] + h * .06, hand[1] - h * .16); x.lineTo(hand[0] - h * .12 + Math.cos(a) * h * .04, hand[1] + h * .2); x.stroke(); }
}
