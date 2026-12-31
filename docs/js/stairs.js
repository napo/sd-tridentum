// Stairs that are really walked: the party goes down (or up) one behind the other, and between two places the picture follows them through the earth.
// Points are in world units (960x540): [x, y, height of a figure, 1 = already inside the opening].
const Stairs = {
  // One party on one path. `clip` hides whatever is below the edge of the opening.
  walk(path, speed, clip, done, arrive) { // arrive: they come out of the opening, and stop one behind the other
    const L = [0]; for (let i = 1; i < path.length; i++) L.push(L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    const alice = scene.actors.find(a => a.id === "alice"), f = scene.friend, team = [{ o: scene.player, n: "jamie", lag: 0, k: 1 }]; if (alice) team.push({ o: alice, n: "alice", lag: 46, k: 1 }); if (f) team.push({ o: f, n: f.elf ? "salvanel" : "dog", lag: 84, k: f.elf ? f.size : .5 });
    if (!arrive) for (const m of team.slice(1)) { m.from = [m.o.x, m.o.y, scene.scale(m.o.y)]; m.lag = Math.max(m.lag, Math.hypot(m.o.x - path[0][0], m.o.y - path[0][1]) * .55); } // each one starts from where they are
    scene.moving = true; UI.panel = true; scene.target = null; scene.barks = []; const P = scene.parade = { path, L, clip, team, arrive, d: 0, steps: 0, speed, done, end: L[L.length - 1] }; this.place(P); return P;
  },
  at(P, d) { const { path, L } = P; d = Math.max(0, Math.min(P.end, d)); let i = 1; while (i < L.length - 1 && d > L[i]) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = path[i - 1], b = path[i]; return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, h: a[2] + (b[2] - a[2]) * k, in: a[3] && b[3], dx: b[0] - a[0], dy: b[1] - a[1] }; },
  place(P) {
    for (const m of P.team) { const d = P.d - m.lag, p = this.at(P, d); m.h = p.h * m.k; m.in = p.in; m.seen = (d >= 0 || m.from) && (P.arrive || d < P.end); if (d < 0 && m.from) { const k = P.d / m.lag, [a, b, h] = m.from; p.dx = p.x - a; p.dy = p.y - b; p.x = a + p.dx * k; p.y = b + p.dy * k; m.h = (h + (p.h - h) * k) * m.k; } const o = m.o; o.x = p.x; o.y = p.y; o.moving = d < P.end; o.step = P.d / 9; o.air = !!p.in; o.dir = P.face && p.in ? P.face : Math.abs(p.dx) > Math.abs(p.dy) * .9 ? (p.dx < 0 ? "left" : "right") : p.dy < 0 ? "back" : "front"; }
  },
  update(dt) { // called by the scene
    const P = scene.parade; P.d += P.speed * dt; const s = Math.floor(P.d / 24); if (s !== P.steps) { P.steps = s; Sound.step(s); } this.place(P); if (P.d >= P.end + (P.arrive ? 0 : Math.max(...P.team.map(m => m.lag)))) { scene.parade = null; scene.moving = false; UI.panel = false; P.done(); }
  },
  figures(P) { return P.team.filter(m => m.seen).map(m => ({ y: m.o.y, f: () => this.figure(m, P.clip) })); },
  figure(m, clip) { const x = scene.x, o = m.o; x.save(); if (m.in && clip) { x.beginPath(); clip.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.clip(); } if (m.n === "dog") { const was = [o.flip, o.only]; o.flip = o.dir === "left"; o.only = "right"; scene.body(o, "dog", m.h); [o.flip, o.only] = was; } else scene.body(o, m.n, m.h); x.restore(); },

  // ---- Piazza Dante and the old river
  RIM: [[90, 0], [420, 0], [350, 436], [339, 444], [322, 456], [300, 468], [262, 473], [231, 474], [229, 457], [210, 444], [156, 445], [90, 445]], DEEP: 380,
  hole(h) { const g = y => scene.scale(y); return [[356, 432, g(432)], [330, 412, g(412)], [262, 406, g(406)], [228, 414, g(414)], [236, 428, h, 1], [276, 462, h, 1], [284, 462 + h * 1.12, h, 1]]; },
  river: () => [[69, 190, 54], [84, 226, 62], [118, 292, 82], [150, 352, 100], [172, 398, scene.scale(400)], [250, 432, scene.scale(432)], [330, 446, scene.scale(446)]],
  down() { const h = scene.scale(420), p = scene.player; this.walk([[p.x, p.y, scene.scale(p.y)], ...this.hole(h)], 120, this.RIM, () => this.pass(true, () => { scene.cut = () => { this.walk(this.river(), 92, null, () => this.settle(), true); }; go("fiume", null, { x: 69, y: 190, dir: "front" }); })); },
  up() { const p = scene.player, r = this.river().reverse().slice(2); this.walk([[p.x, p.y, scene.scale(p.y)], ...r], 104, null, () => this.pass(false, () => { scene.cut = () => { this.walk([...this.hole(scene.scale(420)).reverse(), [420, 458, scene.scale(458)], [490, 482, scene.scale(482)]], 120, this.RIM, () => this.settle(), true); }; go("aperta", null, { x: 284, y: 560, dir: "back" }); })); },
  settle() { for (const o of [scene.player, scene.friend, ...scene.actors]) if (o) o.air = false; scene.player.moving = false; if (scene.friend) scene.friend.moving = false; const a = scene.actors.find(a => a.id === "alice"); if (a) { a.moving = false; a.rest = 1.5; } save(); hud(); },

  // The earth between the two pictures, with the stairs cut in it. The rock is that of the vault of the old river.
  FLIGHTS: [[286, 0], [286, 34], [430, 160], [176, 330], [96, 330]],
  earth() {
    if (this.made) return this.made; const r = scene.img("assets/plates/old-river.webp"); if (!r.complete || !r.naturalWidth) return null; const W = 480, H = this.DEEP / 2, c = document.createElement("canvas"), x = c.getContext("2d"); c.width = W; c.height = H; x.imageSmoothingEnabled = false;
    for (let k = 0, y = H; y > 0; k++, y -= 40) { x.save(); if (k % 2) x.drawImage(r, 0, 0, 1600, 133, 0, y - 40, W, 40); else { x.translate(0, y); x.scale(1, -1); x.drawImage(r, 0, 0, 1600, 133, 0, 0, W, 40); } x.restore(); }
    const shade = x.createLinearGradient(0, 0, 0, H); shade.addColorStop(0, "rgba(14,10,40,.1)"); shade.addColorStop(.5, "rgba(14,10,40,.45)"); shade.addColorStop(1, "rgba(14,10,40,0)"); x.fillStyle = shade; x.fillRect(0, 0, W, H);
    for (let n = 0; n < 60; n++) { const w = 7 + n * 5 % 6; x.fillStyle = n % 3 ? "#2c2a78" : "#393795"; x.fillRect(n * 8, 0, 7, w); x.fillStyle = "#5552b4"; x.fillRect(n * 8, 0, 7, 1); } // the paving of the square, cut
    // The passage: a band above the steps, first dark stone, then the inside.
    const F = this.FLIGHTS.map(([a, b]) => [a / 2, b / 2]), up = 50, band = (g, color) => { x.fillStyle = color; for (let i = 1; i < F.length; i++) { const [a, b] = F[i - 1], [p, q] = F[i], m = Math.max(1, Math.ceil(Math.max(Math.abs(p - a), Math.abs(q - b)))); for (let k = 0; k <= m; k++) { const u = Math.round(a + (p - a) * k / m), v = Math.round(b + (q - b) * k / m); x.fillRect(u - (i === 1 ? 26 : 9) - g, v - up - g, (i === 1 ? 52 : 18) + g * 2, up + 7 + g * 2); } } };
    band(5, "#0d0a26"); band(3, "#4b4590"); band(1, "#17123f"); band(0, "#141c5c"); x.save(); x.globalCompositeOperation = "source-atop";
    for (let v = 0; v < H; v += 7) for (let u = (v / 7 % 2) * 7; u < W; u += 14) { const d = x.getImageData(u, v, 1, 1).data; if (d[0] === 20 && d[1] === 28 && d[2] === 92) { x.fillStyle = (u * 3 + v) % 5 < 2 ? "#1d2a78" : "#182265"; x.fillRect(u, v, 12, 6); } } x.restore();
    for (let i = 2; i < F.length; i++) { const [a, b] = F[i - 1], [p, q] = F[i], n = Math.max(1, Math.round(Math.abs(p - a) / 9)); for (let k = 0; k < n; k++) { const u = Math.round(a + (p - a) * k / n), v = Math.round(b + (q - b) * (k + 1) / n), w = Math.ceil(Math.abs(p - a) / n) + 1, l = p > a ? u : u - w; x.fillStyle = "#3a3796"; x.fillRect(l, v, w, 12); x.fillStyle = "#2a2670"; x.fillRect(l, v + 5, w, 7); x.fillStyle = "#a9c8ff"; x.fillRect(l, v, w, 1); x.fillStyle = "#6f7fe0"; x.fillRect(l, v + 1, w, 1); } }
    return this.made = c;
  },
  pass(down, done) {
    const F = this.FLIGHTS, far = scene.time, secs = G.stairs ? 3.4 : 5.2, D = 540, E = D + this.DEEP, C = [scene.cam, scene.camY], path = [[286, 540 + 60, 74], [430, D + 160, 74], [176, D + 330, 74], [92, D + 330, 74]]; if (!down) path.reverse(); const P = { path, L: [0], clip: null }; for (let i = 1; i < path.length; i++) P.L.push(P.L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1])); P.end = P.L[path.length - 1];
    const f = scene.friend, team = [["jamie", 0, 1], ["alice", 44, 1], ...(f ? [[f.elf ? "salvanel" : "dog", 80, f.elf ? f.size : .5]] : [])].map(([n, lag, k]) => ({ n, lag, k, o: { step: 0 } })); let steps = -1, over = false; UI.panel = true; scene.moving = true; Sound.stream(.12);
    scene.closeup = (x, vw, vh) => {
      const q = Math.min(1, (scene.time - far) / secs), up = scene.img(P0 + "dante-door.webp"), low = scene.img(P0 + "old-river.webp"), e = this.earth(), d = Math.max(0, (q - .08) / .84) * (P.end + 80), lead = this.at(P, d - 40), clampX = v => Math.max(0, Math.min(960 - vw, v)), clampY = v => Math.max(0, Math.min(E + 540 - vh, v)), ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
      const top = [clampX(284 - vw / 2), 540 - vh], bottom = [clampX(69 - vw / 2), E], from = down ? C : [bottom[0], E + (C[1] || 0)], to = down ? bottom : top, mid = [clampX(lead.x - vw / 2), clampY(lead.y - vh * .6)], a = ease(q / .22), z = ease((q - .78) / .22), mix = (u, v, k) => u + (v - u) * k, cx = mix(mix(from[0], mid[0], a), to[0], z), cy = mix(mix(from[1], mid[1], a), to[1], z);
      x.save(); x.fillStyle = "#0e0a26"; x.fillRect(0, 0, vw, vh); x.translate(-cx, -cy); x.imageSmoothingEnabled = true; if (cy < 540) x.drawImage(up, 0, 0, 960, 540); if (cy + vh > E) x.drawImage(low, 0, E, 960, 540); x.imageSmoothingEnabled = false; if (e) x.drawImage(e, 0, D, 960, this.DEEP); x.imageSmoothingEnabled = true;
      scene.glow(286, D + 20, 90, .5, "110,205,255"); scene.glow(96, D + 290, 110, .6, "130,180,255"); for (let n = 0; n < 26; n++) { const k = (scene.time * .1 + n * .618) % 1; x.fillStyle = `rgba(190,225,255,${(Math.sin(k * 3.14) * .6).toFixed(2)})`; const g = this.at(P, (n * 97) % P.end); x.fillRect(g.x + Math.sin(n + scene.time) * 6, g.y - k * 80, 2, 2); }
      x.beginPath(); x.rect(100, D, 860, this.DEEP); x.clip();
      for (const m of team.map(m => ({ m, d: d - m.lag })).filter(v => v.d > 0 && v.d < P.end).reverse()) { const p = this.at(P, m.d), o = m.m.o; Object.assign(o, { x: p.x, y: p.y + 2, moving: true, step: m.d / 9, dir: p.dx < 0 ? "left" : "right" }); this.figure({ n: m.m.n, o, h: p.h * m.m.k }, null); }
      x.restore(); const s = Math.floor(d / 26); if (s !== steps && q < 1) { steps = s; Sound.step(s); }
      if (q >= 1 && !over) { over = true; G.stairs = true; setTimeout(() => { done(); }, 0); }
    };
  }
};
const P0 = "assets/plates/";
