// Scene 5: the final assault of the Disfida. The Gobj hold hands in a circle round the strozzera and the pot; the Ciusi
// try to break the chain. Jamie is one of the links: tap the hands that are giving way. It cannot be lost.
const Chain = {
  N: 12, LAST: 26, on: false, t: 0, links: [], foes: [], next: 0, spoon: 5, sel: 6, keys: false, end: null, last: 0, sneak: -1, out: 0, geo: null, hold: 0,
  TEAM: [], CIUSI: ["ciuso04", "ciuso11", "ciuso09", "ciuso02", "ciuso12", "ciuso05", "ciuso08", "ciuso07"],
  start(end) { this.N = scene.vh > scene.vw ? 10 : 12; const me = this.N === 10 ? 2 : 3; this.TEAM = (this.N === 10 ? [5, 0, "jamie", 2, 3, 1, 4, 0, 5, 3] : [5, 0, 2, "jamie", 1, 4, 3, 5, 1, 0, 3, 2]); Object.assign(this, { on: true, t: G.pot ? -3.4 : -7.4, me, links: Array.from({ length: this.N }, () => ({ s: 0, open: 0, hit: 0 })), foes: [], cooks: [], next: .8, spoon: 5, sel: me, keys: false, end, last: performance.now(), sneak: -1, out: 0 }); UI.panel = true; scene.closeup = Chain.draw; Sound.music("chase"); this.listen(true);
    const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  update(dt) {
    // Before the clock starts they pull Jamie in, close the chain, and count: three, two, one.
    if (this.t < 0) { const was = this.t; this.t = Math.min(0, this.t + dt); const at = v => was < v && this.t >= v, mine = [(this.me + this.N - 1) % this.N, this.me]; for (const k of mine) this.links[k].open = this.t < -3.4 ? 1 : 0; if (at(-7) || at(-6.4) || at(-5.8)) Sound.dash(); if (at(-3.4)) { Sound.thud(); for (const k of mine) this.links[k].hit = 1; } if (at(-3) || at(-2) || at(-1)) Sound.tone(523, .16, .09); if (this.t === 0) { Sound.tone(1047, .4, .1); Sound.crowd && Sound.crowd(); } for (const l of this.links) l.hit = Math.max(0, l.hit - dt * 2); return; }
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
  pull(k) { if (!this.on || this.t < 0) return; this.sel = k; const l = this.links[k]; l.hit = 1; if (this.foes.some(f => f.k === k && f.st === 1)) { l.s -= .24; Sound.step(Math.floor(l.s * 20) & 1); Sound.blip(); } },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.geo) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh; this.keys = false; let b = -1, bd = 1e9; this.geo.forEach(([a, c], k) => { const d = Math.hypot(x - a, y - c) - (this.links[k].s > 0 ? 26 : 0); if (d < bd) { bd = d; b = k; } }); if (bd < 60) this.pull(b); };
      this.key = e => { const k = e.key.toLowerCase(), d = { arrowleft: 1, a: 1, arrowdown: 1, s: 1, arrowright: -1, d: -1, arrowup: -1, w: -1 }[k]; if (d) { this.keys = true; this.sel = (this.sel + d + this.N) % this.N; } else if ([" ", "enter", "e"].includes(k)) { this.keys = true; if (!e.repeat) this.pull(this.sel); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  man(x, who, dir, px, py, h, step) { const i = scene.sprite(who, dir, step); if (!i) return; const w = h * i.width / i.height; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .2, h * .055, 0, 0, 7); x.fill(); x.drawImage(i, px - w / 2, py - h, w, h); },
  COOKS: ["stro03", "stro07", "stro12", "stro06", "stro04"], cooks: [],
  // The circle seen from above, clockwise from the right: where each link stands, on a ring of radius 1. Nobody is seen from the side.
  RING: { 12: [[1, .3], [.66, .8], [.22, 1], [-.22, 1], [-.66, .8], [-1, .3], [-1, -.3], [-.66, -.8], [-.22, -1], [.22, -1], [.66, -.8], [1, -.3]], 10: [[1, .32], [.6, .84], [0, 1], [-.6, .84], [-1, .32], [-1, -.32], [-.6, -.84], [0, -1], [.6, -.84], [1, -.32]] },
  // One link of the chain. They all look outwards, to defend: from the front or from behind (view 0, 1).
  // The body is a drawing without arms; the arms are drawn here, with an elbow, and reach for the neighbour's hand. hands: [where, let go], the first is on the left.
  shoulder(q, h, k) { const me = q.who === "jamie"; return [q.px + (k ? 1 : -1) * (me ? .092 : .108) * h, q.py - (me ? .615 : .575) * h]; },
  // outline, cloth, its shade, its light, hand, the hand's shade; widths at the shoulder, elbow and wrist
  CLOTH: { gobo: ["#2b2024", "#c39d8d", "#94756c", "#dbbbab", "#f3eee9", "#b9adb4", .062, .05, .042], jamie: ["#0a2b2c", "#16907c", "#0d5f58", "#3cc0a2", "#f0b07c", "#b06a42", .054, .042, .036] },
  // One arm from the shoulder a to the hand b. Upper arm and forearm keep their length: when the hand is near, the elbow goes down and out.
  sleeve(x, a, b, h, who, side) {
    const [ink, cloth, shade, light, skin, dusk, w0, w1, w2] = this.CLOTH[who], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, L = Math.max(h * .335, d * 1.02) / 2, up = Math.sqrt(Math.max(0, L * L - d * d / 4)), n = [-dy / d, dx / d], s = n[1] * 1 + n[0] * side * .6 > 0 ? 1 : -1, e = [(a[0] + b[0]) / 2 + n[0] * up * s, (a[1] + b[1]) / 2 + n[1] * up * s];
    const g = Math.hypot(b[0] - e[0], b[1] - e[1]) || 1, ux = (b[0] - e[0]) / g, uy = (b[1] - e[1]) / g, cuff = [b[0] - ux * h * .045, b[1] - uy * h * .045], limb = (p, q, r0, r1, c, o = 0) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], k = m[1] < 0 ? -1 : 1; x.fillStyle = c; x.beginPath(); x.moveTo(p[0] + m[0] * r0 + m[0] * k * o, p[1] + m[1] * r0 + m[1] * k * o); x.lineTo(q[0] + m[0] * r1 + m[0] * k * o, q[1] + m[1] * r1 + m[1] * k * o); x.lineTo(q[0] - m[0] * r1 + m[0] * k * o, q[1] - m[1] * r1 + m[1] * k * o); x.lineTo(p[0] - m[0] * r0 + m[0] * k * o, p[1] - m[1] * r0 + m[1] * k * o); x.closePath(); x.fill(); x.beginPath(); x.arc(p[0] + m[0] * k * o, p[1] + m[1] * k * o, r0, 0, 7); x.fill(); }, joint = (p, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fill(); };
    const t = Math.max(1, h * .011), A = w0 * h, E = w1 * h, C = w2 * h; // first the dark line round the whole arm, then the cloth over it, darker below and lighter above
    x.save(); x.lineCap = "round"; const hand = r => { x.beginPath(); x.ellipse(b[0] - ux * h * .008, b[1] - uy * h * .008, h * .05 + r, h * .041 + r, Math.atan2(uy, ux), 0, 7); x.fill(); }; x.fillStyle = ink; hand(t); limb(a, e, A + t, E + t, ink); limb(e, cuff, E + t, C + t, ink); joint(cuff, t, ink);
    x.fillStyle = dusk; hand(0); x.fillStyle = skin; x.beginPath(); x.ellipse(b[0] - ux * h * .01 , b[1] - uy * h * .01 - h * .006, h * .043, h * .031, Math.atan2(uy, ux), 0, 7); x.fill();
    limb(a, e, A, E, shade); limb(e, cuff, E, C, shade); limb(a, e, A * .74, E * .72, cloth, -A * .24); limb(e, cuff, E * .72, C * .7, cloth, -E * .24); limb([a[0] + (e[0] - a[0]) * .12, a[1] + (e[1] - a[1]) * .12], [a[0] + (e[0] - a[0]) * .8, a[1] + (e[1] - a[1]) * .8], A * .2, E * .16, light, -A * .56); limb([e[0] + (cuff[0] - e[0]) * .2, e[1] + (cuff[1] - e[1]) * .2], [e[0] + (cuff[0] - e[0]) * .8, e[1] + (cuff[1] - e[1]) * .8], E * .2, C * .18, light, -E * .52);
    x.strokeStyle = ink; x.lineWidth = t; x.beginPath(); x.moveTo(cuff[0] - uy * C, cuff[1] + ux * C); x.lineTo(cuff[0] + uy * C, cuff[1] - ux * C); x.stroke(); x.restore();
  },
  // The fingers of one hand closed over the other.
  grip(x, [a, b], h, who) { const [ink, , , , skin, dusk] = this.CLOTH[who]; x.fillStyle = ink; x.beginPath(); x.ellipse(a, b, h * .042, h * .05, 0, 0, 7); x.fill(); x.fillStyle = dusk; x.beginPath(); x.ellipse(a, b, h * .033, h * .041, 0, 0, 7); x.fill(); x.fillStyle = skin; for (let n = -1; n < 2; n++) { x.beginPath(); x.ellipse(a - h * .002, b + n * h * .025, h * .028, h * .0115, 0, 0, 7); x.fill(); } },
  puppet(x, q, H, lean, hands) {
    const body = scene.img("assets/sprites/chapter-1/chain-bodies.webp"), me = q.who === "jamie"; if (!body.complete || !body.naturalWidth) return; const h = me ? H * .96 : H, u = h / 240, ca = Math.cos(lean), sa = Math.sin(lean);
    const arm = n => { const [[mx, my], open] = hands[n], [ax, ay] = this.shoulder(q, h, n), dx = ax - q.px, dy = ay - q.py, sx = q.px + dx * ca - dy * sa, sy = q.py + dx * sa + dy * ca, side = n ? 1 : -1, off = Math.min(1, open * 3) * .85, to = [mx + (sx + side * h * (.13 + Math.sin(scene.time * 9 + n) * .03) - mx) * off, my + (sy + h * .27 - my) * off]; this.sleeve(x, [sx, sy], to, h, me ? "jamie" : "gobo", side); }; // let go: the arm falls and swings
    x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(q.px, q.py, h * .24, h * .055, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; const draw = () => { x.save(); x.translate(q.px, q.py); x.rotate(lean); x.drawImage(body, (me ? 6 : q.who) * 140, q.view * 256, 140, 256, -70 * u, -246 * u, 140 * u, 256 * u); x.restore(); };
    draw(); arm(0); arm(1); x.save(); x.translate(q.px, q.py); x.rotate(lean); x.beginPath(); x.rect(-70 * u, -260 * u, 140 * u, (me ? 98 : 104) * u); x.clip(); x.translate(-q.px, -q.py); x.translate(q.px, q.py); x.drawImage(body, (me ? 6 : q.who) * 140, q.view * 256, 140, 256, -70 * u, -246 * u, 140 * u, 256 * u); x.restore(); // head, hair and mask stay over the shoulders
  },
  draw(x, vw, vh) {
    const C = Chain, T = scene.time, tall = vh > vw, H = tall ? 92 : 122, rx = tall ? vw * .5 - 52 : Math.min(vw * .5 - 110, 236), ry = tall ? 116 : 84, cx = vw / 2, cy = tall ? vh * .61 : vh * .665, TAU = Math.PI * 2;
    { const z = Math.max(tall ? 1.5 : 1.2, vw / 940, vh / 402), w = vw / z, h = vh / z; Ring.view(x, [Math.max(0, Math.min(960 - w, 477 - w / 2)), 540 - h, w, h], 0, 0, vw, vh, false); } x.fillStyle = "rgba(34,18,66,.24)"; x.fillRect(0, 0, vw, vh); scene.glow(cx, cy, rx * .9, .42, "255,170,90");
    const list = [], spots = C.RING[C.N];
    // the links: each one leans out where the chain is being pulled
    const P = C.TEAM.map((who, i) => { const [a, b] = spots[i], pull = (C.links[i].s + C.links[(i + C.N - 1) % C.N].s) * .5; const late = who === "jamie" && C.t < -3.4 ? 1 - Math.max(0, Math.min(1, (C.t + 7) / 3.4)) : 0; /* he comes in backwards, against his will */ return { who, i, px: cx + a * rx * (1 + pull * .03) + late * H * .5 + (late ? Math.sin(T * 11) * 3 : 0), py: cy + b * ry * (1 + pull * .06) + late * H * 1.05, view: b < 0 ? 1 : 0, late }; });
    // where two hands meet: halfway between the two shoulders, a little lower; a Ciuso drags them outwards
    const J = C.links.map((l, k) => { const a = P[k], b = P[(k + 1) % C.N], beside = Math.abs(a.px - b.px) < 24, hand = (p, o) => C.shoulder(p, H, (beside ? p.px > cx : o.px > p.px) ? 1 : 0), [ax, ay] = hand(a, b), [bx, by] = hand(b, a), ox = (a.px + b.px) / 2 - cx, oy = (a.py + b.py) / 2 - cy, n = Math.hypot(ox, oy) || 1, far = Math.min(1, Math.abs(ax - bx) / (H * .6)); return [(ax + bx) / 2 + (beside ? Math.sign(ox) * H * .17 : 0) + ox / n * l.s * 13, (ay + by) / 2 + H * (.17 + .07 * far) + oy / n * l.s * 9 + (l.s ? Math.sin(T * 26 + k) * l.s * 1.6 : 0)]; }); C.geo = J;
    for (const q of P) list.push({ y: q.py, f: () => { const k1 = (q.i + C.N - 1) % C.N, two = [k1, q.i].sort((m, n) => J[m][0] - J[n][0]), s = C.links[k1].s + C.links[q.i].s, lean = Math.sin(T * 1.3 + q.i * 2) * .012 + Math.sin(T * 24 + q.i) * .012 * s + ((C.links[two[1]].s - C.links[two[0]].s) * .07); C.puppet(x, q, H, lean, two.map(k => [J[k], C.links[k].open])); } });
    C.links.forEach((l, k) => { const s = l.s, bad = s > .62, [mx, my] = J[k], a = P[k], b = P[(k + 1) % C.N]; list.push({ y: Math.max(a.py, b.py) + 3, f: () => {
      if (!l.open) C.grip(x, J[k], H, (a.py > b.py ? a : b).who === "jamie" ? "jamie" : "gobo");
      if (s > 0) { const r = 17 + Math.sin(T * 9) * (bad ? 3 : 1); x.strokeStyle = "rgba(20,12,40,.75)"; x.lineWidth = 8; x.beginPath(); x.arc(mx, my, r, 0, 7); x.stroke(); x.strokeStyle = bad ? "#ff6b5e" : "#f4c542"; x.lineWidth = 5; x.beginPath(); x.arc(mx, my, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, s)); x.stroke(); }
      if (l.hit) { x.globalAlpha = l.hit * .8; x.strokeStyle = "#fff8e6"; x.lineWidth = 3; x.beginPath(); x.arc(mx, my, 14 + (1 - l.hit) * 20, 0, 7); x.stroke(); x.globalAlpha = 1; }
      if (C.keys && C.on && k === C.sel) { x.fillStyle = "#f4c542"; x.strokeStyle = "#221836"; x.lineWidth = 2; const y = my - 30 + Math.sin(T * 6) * 2; x.beginPath(); x.moveTo(mx - 9, y - 9); x.lineTo(mx + 9, y - 9); x.lineTo(mx, y + 4); x.closePath(); x.fill(); x.stroke(); } } }); });
    // the Ciusi: they come straight at two joined hands
    let thief = null; for (const f of C.foes) { const a = P[f.k], b = P[(f.k + 1) % C.N], gx = (a.px + b.px) / 2, gy = (a.py + b.py) / 2, n = Math.hypot(gx - cx, gy - cy), ux = (gx - cx) / n, uy = (gy - cy) / n, dirOf = (dx, dy) => Math.abs(dx) > Math.abs(dy) * 1.2 ? (dx < 0 ? "left" : "right") : dy < 0 ? "back" : "front"; let out, step = Math.floor(T * 10), dir = dirOf(-ux, -uy);
      if (f.st === 0) out = 24 + f.d * 170; else if (f.st === 1) { out = 22 - C.links[f.k].s * 12 + Math.sin(T * 18) * 1.5; step = Math.floor(T * 5); } else if (f.st === 2) out = 24 + f.d * 190; else { const deep = n - 46; out = f.d < .5 ? 10 - (deep + 10) * f.d * 2 : -deep + (deep + 210) * (f.d - .5) * 2; if (f.d > .5) dir = dirOf(ux, uy); thief = [gx + ux * out, gy + uy * out]; }
      const px = gx + ux * out, py = gy + uy * out; list.push({ y: py + (f.st === 1 ? (uy > 0 ? 4 : -4) : 0), f: () => C.man(x, f.who, dir, px, py - (f.st === 2 ? Math.sin(Math.min(1, f.d * 2) * Math.PI) * 14 : 0), H * .98, step) }); }
    if (C.sneak >= 0 && C.sneak < 1) { const q = C.sneak, ax = cx - rx * 1.5, ay = cy + ry * .55, bx = cx - 30, by = cy + 12, zx = cx + rx * 1.6, zy = cy + ry * .4, go = q < .5, e = go ? q * 2 : q * 2 - 1, px = go ? ax + (bx - ax) * e : bx + (zx - bx) * e, py = go ? ay + (by - ay) * e : by + (zy - by) * e; list.push({ y: py - 6, f: () => C.man(x, "veiled", "right", px, py, H * .42, Math.floor(T * 14)) }); }
    // the Strozzere: one stirs, the others go round the pot with their brooms, and run at whoever gets in
    const pw = H * .9; list.push({ y: cy - 7, f: () => stirring(x, cx + pw * .62, cy - 7, H * 1.02) }, { y: cy + 6, f: () => Ring.pot(x, cx, cy + 10, pw) });
    C.COOKS.slice(0, tall ? 3 : 5).forEach((who, i, all) => {
      const w = T * .55 + i / all.length * TAU, orx = tall ? 58 : 128, ory = tall ? 48 : 34, tx = cx + Math.cos(w) * orx, ty = cy + 2 + Math.sin(w) * ory, near = thief ? 1 - Math.min(1, Math.hypot(thief[0] - tx, (thief[1] - ty) * 2) / (tall ? 110 : 190)) : 0, c = C.cooks[i] = C.cooks[i] || { x: tx, y: ty, run: 0 }; c.run += ((near > 0 ? 1 : 0) - c.run) * .08; // who is close runs at the intruder
      const gx = thief ? tx + (thief[0] - tx) * .72 * c.run : tx, gy = thief ? ty + (thief[1] - ty) * .72 * c.run : ty, dx = gx - c.x, dy = gy - c.y; c.x += dx * .16; c.y += dy * .16; const mx = Math.abs(dx) > .02 || Math.abs(dy) > .02 ? dx : -Math.sin(w), my = Math.abs(dx) > .02 || Math.abs(dy) > .02 ? dy : Math.cos(w) * .3, dir = Math.abs(mx) > Math.abs(my) * 1.6 ? (mx < 0 ? "left" : "right") : my < 0 ? "back" : "front", px = c.x, py = c.y - (c.run > .4 ? Math.abs(Math.sin(T * 13 + i)) * 5 : 0);
      list.push({ y: c.y, f: () => C.man(x, who, dir, px, py, H * 1.02 * PEOPLE[who].size, Math.floor(T * (c.run > .4 ? 12 : 5) + i)) });
    });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    const bw = Math.min(vw - 16, C.t < 0 ? 400 : 330), bx = cx - bw / 2, left = Math.max(0, Math.ceil(50 * (1 - Math.max(0, C.t) / C.LAST))); x.fillStyle = "rgba(20,16,42,.93)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, 52, bw, 46, 8); x.fill(); x.stroke();
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.fillText(t(C.t < -4.9 ? "chIn1" : C.t < -.01 ? "chIn2" : !C.out ? "chHelp" : C.spoon === 5 ? "chHeld" : "chShut"), bx + 12, 67, bw - (C.t < 0 ? 24 : 70)); x.textAlign = "right"; x.fillStyle = "#f4c542"; x.font = "700 15px system-ui, sans-serif"; if (C.t >= 0) x.fillText(left + "″", bx + bw - 12, 67);
    x.fillStyle = "#3a3160"; x.fillRect(bx + 12, 83, bw - 112, 6); x.fillStyle = "#7fd48a"; x.fillRect(bx + 12, 83, (bw - 112) * Math.max(0, Math.min(1, C.t / C.LAST)), 6); if (C.t < 0 && C.t > -3) { const n = Math.ceil(-C.t), q = 1 - (-C.t % 1), z = (tall ? 92 : 120) * (1.25 - q * .25); x.textAlign = "center"; x.font = "800 " + z + "px system-ui, sans-serif"; x.lineWidth = 12; x.lineJoin = "round"; x.strokeStyle = "#221836"; x.strokeText(n, cx, cy - ry * .2); x.fillStyle = "#f4c542"; x.fillText(n, cx, cy - ry * .2); } const pr = scene.img("assets/sprites/chapter-1/portion.webp"); for (let i = 0; i < 5; i++) { x.globalAlpha = i < C.spoon ? 1 : .22; if (pr.complete && pr.naturalWidth) x.drawImage(pr, bx + bw - 90 + i * 16, 79, 15, 11); } x.globalAlpha = 1;
  }
};

// The Strozzera at the pot, in five pieces that move: body, the arm with the broom, the arm that stirs, two legs. h: her height, without the broom.
function stirring(x, px, py, h) {
  const i = scene.img("assets/sprites/chapter-1/strozzera-parts.webp"); if (!i.complete || !i.naturalWidth) return; const T = scene.time, u = h / 209, a = T * 2.1, bob = -Math.sin(T * 2.4), hx = 26 + Math.cos(a) * 9, hy = 150 + Math.sin(a) * 4;
  x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(px, py, h * .2, h * .05, 0, 0, 7); x.fill(); x.save(); x.translate(px, py); x.scale(u, u); x.translate(-101, -299); x.imageSmoothingEnabled = true;
  const part = (k, ox, oy, turn, dy = 0) => { x.save(); x.translate(ox, oy + dy); x.rotate(turn); x.drawImage(i, k * 200, 0, 200, 315, -ox, -oy, 200, 315); x.restore(); };
  part(3, 88, 205, 0); part(4, 116, 205, 0); x.lineCap = "round"; for (const [c, w] of [["#5b3416", 7], ["#a8713a", 4]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(hx + 3, hy - 26); x.lineTo(hx - 6 + Math.cos(a) * 5, hy + 48); x.stroke(); }
  part(1, 126, 142, .1 + Math.sin(T * 1.2) * .04, bob); part(0, 101, 200, Math.cos(a) * .02, bob); part(2, 79, 154, Math.sin(a) * .07, bob); x.restore();
}
