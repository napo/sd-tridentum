// Chapter 2, scene 5: Ponte Cornicchio. The man in the dark suit, the iron wheel, the whole song, the sisters set free.
const CORNI_ART = [S2 + "flood-1966.webp", S2 + "sluice-wheel.webp", ...["cornicchio-bridge", "cornicchio-gates", "cornicchio-pipe-open"].map(n => "assets/plates/" + n + ".webp"), NYMPH, DANCE, "assets/plates/shadow-bread.webp", "assets/sprites/people/scuro.webp", "assets/sprites/people/scuro-box.webp", ...["scuro-talk", "scuro-bread", "face-scuro", "face-alice", "face-jamie", "face-anguana", "face-salvanel", "face-guide", "alice-talk", "jamie-talk"].map(n => S2 + n + ".webp")];

const PIPE = "assets/plates/cornicchio-pipe-open.webp"; // the mouth of the pipe without its bars
// The gates, seen close: the point of the picture (px, py) goes to (u, v) of the screen.
function gatesView(x, vw, vh, px, py, u, v, wide, dark) {
  const i = scene.img("assets/plates/cornicchio-gates.webp"), s = Math.max(vw / wide, vh / (wide * .72)), sx = Math.max(0, Math.min(1600 - vw / s, px - vw * u / s)), sy = Math.max(0, Math.min(900 - vh / s, py - vh * v / s));
  x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, sx, sy, vw / s, vh / s, 0, 0, vw, vh); if (past("duetto")) { const o = scene.img(PIPE); if (o.complete && o.naturalWidth) x.drawImage(o, (1175 - sx) * s, (480 - sy) * s, 200 * s, 226 * s); } x.imageSmoothingEnabled = true; } x.fillStyle = `rgba(10,8,34,${dark})`; x.fillRect(0, 0, vw, vh);
  return (a, b) => [(a - sx) * s, (b - sy) * s, s];
}

// ---- the wheel: it has not moved since 1993. Drag it around, tap it, or hold the left arrow. It cannot be lost.
const Wheel = {
  on: false, a: 0, v: 0, need: 14, end: null, drag: null, key: false, clank: 0, full: 0, near: false,
  start(end) { Object.assign(this, { on: true, a: 0, v: 0, end, drag: null, key: false, clank: 0, full: 0, near: false, last: performance.now() }); this.need = G.pity === "hand" ? 11 : 15; UI.panel = true; scene.eyes = false; hud(); scene.closeup = Wheel.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  hub() { return [scene.vw / 2, scene.vh * .5, Math.min(scene.vw * .36, scene.vh * .3)]; },
  update(dt) {
    if (this.full) return; if (this.key) this.v = Math.min(3.4, this.v + dt * 5); this.a += this.v * dt; this.v *= Math.pow(.12, dt); if (Math.floor(this.a / .9) > this.clank) { this.clank = Math.floor(this.a / .9); Sound.stone(); if (this.clank % 3 === 0) Sound.thud(); }
    if (this.a < this.need) return; this.full = scene.time; this.listen(false); Sound.thud(); found(); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1800);
  },
  listen(on) {
    if (!this.down) {
      const at = e => { const r = scene.c.getBoundingClientRect(), [cx, cy] = this.hub(); return Math.atan2((e.clientY - r.top) / r.height * scene.vh - cy, (e.clientX - r.left) / r.width * scene.vw - cx); };
      this.down = e => { if (e.target.closest && e.target.closest("button")) return; this.drag = at(e); this.v = Math.min(3, this.v + .8); }; this.up = () => { this.drag = null; };
      this.move = e => { if (this.drag === null) return; const n = at(e); let d = this.drag - n; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; this.drag = n; if (d > 0) this.a += Math.min(.4, d) * .8; };
      this.kd = e => { const k = e.key.toLowerCase(); if (["arrowleft", "a", " ", "enter"].includes(k) && !(e.target.closest && e.target.closest("button"))) { this.key = true; e.preventDefault(); } }; this.ku = () => { this.key = false; };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("pointermove", this.move); f("pointerup", this.up); f("pointercancel", this.up); f("keydown", this.kd); f("keyup", this.ku);
  },
  draw(x, vw, vh) {
    const D = Wheel, T = scene.time, q = Math.min(1, D.a / D.need), [cx, cy, R] = D.hub(), shake = D.v > .3 && !D.full ? Math.sin(T * 50) * 1.2 : 0; gatesView(x, vw, vh, 994, 573, .5, .5, 420, .66);
    // the sluice behind the wheel goes up, and water shows below it
    scene.glow(cx, cy + R * 1.3, R * (.6 + q), .15 + q * .55, "140,215,255"); x.fillStyle = "#9fdcff"; for (let n = 0; n < 40 * q; n++) { const p = (T * (.9 + n % 5 * .12) + n * .618) % 1, a = cx + ((n * 83) % 200 / 100 - 1) * R * 1.1; x.globalAlpha = .7 * (1 - p); x.fillRect(a, cy + R * 1.12 + p * vh * .3, 2.5, 14); } x.globalAlpha = 1;
    const iron = scene.img(S2 + "sluice-wheel.webp"); if (iron.complete && iron.naturalWidth) { x.fillStyle = "rgba(6,4,20,.35)"; x.beginPath(); x.arc(cx + shake + 6, cy + 9, R * 1.09, 0, 7); x.arc(cx + shake + 6, cy + 9, R * .9, 0, 7, true); x.fill(); x.save(); x.translate(cx + shake, cy); x.rotate(-D.a); x.imageSmoothingEnabled = true; x.drawImage(iron, -R * 1.1, -R * 1.1, R * 2.2, R * 2.2); x.restore(); }
    if (!D.full && D.a < 2) { const p = T * 1.4 % 1; x.strokeStyle = "#f4c542"; x.lineWidth = 4; x.beginPath(); x.arc(cx, cy, R * 1.3, -Math.PI * .35, -Math.PI * (.35 + .4 * p), true); x.stroke(); const e = -Math.PI * (.35 + .4 * p); x.fillStyle = "#f4c542"; x.beginPath(); x.arc(cx + Math.cos(e) * R * 1.3, cy + Math.sin(e) * R * 1.3, 8, 0, 7); x.fill(); }
    if (D.a > .5 && !D.full) for (let n = 0; n < 6; n++) { const p = (T * 1.7 + n * .37) % 1; x.fillStyle = `rgba(200,120,70,${(1 - p).toFixed(2)})`; x.fillRect(cx + Math.cos(n * 2.2) * R + shake, cy + Math.sin(n * 2.2) * R + p * p * 70, 3, 3); }
    const w = Math.min(320, vw - 60); x.fillStyle = "#1a1233"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - w) / 2, vh - 78, w, 12, 6); x.fill(); x.stroke(); x.fillStyle = "#8fdcff"; x.beginPath(); x.roundRect((vw - w) / 2 + 2, vh - 76, Math.max(6, (w - 4) * q), 8, 4); x.fill();
    sign(x, vw, vh - 48, t(D.full ? "whEnd" : G.pity === "hand" ? "whHelp2" : "whHelp"), !!D.full);
  }
};

// ---- the duet: Jamie's drops are gold, on the left; Alice's are blue, on the right. The last ones are for both.
const Duet = {
  on: false, notes: [], at: 0, ok: 0, round: 0, end: null, full: 0, pop: { l: -9, r: -9 },
  start(end) { Object.assign(this, { on: true, ok: 0, round: 0, end, full: 0, pop: { l: -9, r: -9 }, last: performance.now() }); this.write([["l", Song.A], ["r", Song.B], ["lrlrl", Song.A], ["b", Song.B]]); UI.panel = true; scene.eyes = false; hud(); Sound.music(null); scene.closeup = Duet.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  write(parts) { this.at = 0; let z = 2.6; this.notes = []; for (const [who, tune] of parts) { tune.forEach((n, i) => { this.notes.push({ n, side: who[i % who.length], z, part: who }); z += .74; }); z += .95; } },
  win() { return .27 + this.round * .1; },
  tap(side) { if (this.full) return; const q = this.notes.filter(n => !n.ok && !n.lost && (n.side === side || n.side === "b") && Math.abs(n.z - this.at) < this.win())[0]; this.pop[side] = scene.time; if (!q) return; q.ok = scene.time; this.ok++; Song.note(q.n); if (q.side === "b") { this.pop.l = this.pop.r = scene.time; Sound.whistle(Song.HZ[q.n] / 2); } },
  update(dt) {
    if (this.full) return; this.at += dt; for (const n of this.notes) if (!n.ok && !n.lost && this.at > n.z + this.win()) { n.lost = scene.time; Sound.drip(); } if (this.at < this.notes.at(-1).z + .9) return;
    const good = this.notes.filter(n => n.ok).length / this.notes.length; if (good < .6 && this.round < 2) { this.round++; return this.write([["lrlrl", Song.A], ["b", Song.B]]); }
    this.full = scene.time; this.listen(false); found(); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1900);
  },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(); this.tap(e.clientX - r.left < r.width / 2 ? "l" : "r"); }; this.key = e => { if (e.repeat) return; const s = { arrowleft: "l", a: "l", arrowright: "r", d: "r" }[e.key.toLowerCase()]; if (s) { this.tap(s); e.preventDefault(); } }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("keydown", this.key);
  },
  draw(x, vw, vh) {
    const D = Duet, T = scene.time, at = gatesView(x, vw, vh, 1275, 592, .5, .32, 560, .45), [mx, my, s] = at(1275, 592), lv = D.full ? 1 : Math.min(1, D.ok / 20), y = vh * .74, r = Math.min(46, vw * .11), px = { l: vw * .5 - Math.min(vw * .27, 230), r: vw * .5 + Math.min(vw * .27, 230) };
    c5.sisters(x, mx, my, 88 * s, .35 + lv * .65, T);
    for (const [k, face, rgb] of [["l", "jamie", "255,214,110"], ["r", "alice", "140,205,255"]]) { const hot = Math.max(0, 1 - (T - D.pop[k]) * 3), i = scene.img(S2 + "face-" + face + ".webp"); scene.glow(px[k], y, r * (1.9 + hot), .3 + hot * .5, rgb); x.fillStyle = "rgba(20,14,46,.92)"; x.strokeStyle = `rgb(${rgb})`; x.lineWidth = 4 + hot * 3; x.beginPath(); x.arc(px[k], y, r, 0, 7); x.fill(); x.stroke(); if (i.complete && i.naturalWidth) { x.save(); x.beginPath(); x.arc(px[k], y, r - 3, 0, 7); x.clip(); x.globalAlpha = .75; x.drawImage(i, px[k] - r * .85, y - r * .75, r * 1.7, r * 1.7); x.restore(); } }
    for (const n of D.notes) for (const k of n.side === "b" ? ["l", "r"] : [n.side]) {
      const q = 1 - (n.z - D.at) / 1.5; if (q < 0) continue; const X = mx + (px[k] - mx) * q, Y = my + (y - my) * q * q, rgb = k === "l" ? "255,214,110" : "140,205,255";
      if (n.ok) { const p = (T - n.ok) / .8; if (p < 1) { x.strokeStyle = `rgba(${rgb},${(1 - p).toFixed(2)})`; x.lineWidth = 3; x.beginPath(); x.arc(px[k], y, r * (1 + p), 0, 7); x.stroke(); x.font = "700 30px serif"; x.textAlign = "center"; x.fillStyle = `rgba(255,240,190,${(1 - p).toFixed(2)})`; x.fillText("♪", px[k], y - r - p * 50); } continue; }
      if (n.lost && T - n.lost > .3) continue; x.globalAlpha = n.lost ? .3 : 1; scene.glow(X, Y, 30, .8, rgb); Drops.bead(x, X, Y, 8 + q * 5, rgb); x.globalAlpha = 1;
    }
    const next = D.notes.find(n => !n.ok && !n.lost && n.z > D.at - .1), k = next ? { l: "duJ", r: "duA", lrlrl: "duT", b: "duB" }[next.part] : "duB"; sign(x, vw, vh - 48, t(D.full ? "duEnd" : D.round && D.at < 2 ? "duAgain" : k), !!D.full);
  }
};

const c5 = {
  STATES: ["ponte", "ferro", "duetto", "libere"],
  spot() { c4.spot(); if (!SPOTS.some(s => s[0] === "corni")) SPOTS.push(["corni", ["cornicchio", "sentiero", "bocca"], [326, 372]]); },
  goal: () => G.ch2 === "libere" ? "oVoice" : !["cornicchio", "sentiero", "bocca"].includes(G.place) ? "oBack5" : ["cornicchio", "sentiero"].includes(G.place) ? "oDown" : G.ch2 === "ponte" ? "oMan" : G.ch2 === "ferro" ? "oIron" : "oDuet",
  aim: () => G.ch2 === "libere" ? false : G.place === "cornicchio" ? "down" : G.place === "bocca" && { ponte: "man", ferro: "wheel", duetto: "pipe" }[G.ch2],
  begin() { panel(null); scene.full = null; G.end = false; G.travel = false; G.ch2 = "ponte"; c5.spot(); save(); Hill.walk("cornicchio", 0, 1, () => go("cornicchio", "wCorni")); },
  wait: .8, ready(dt, s, v) { Sound.stream(s.closeup ? .1 : v); if (s.moving || UI.busy() || open || s.full) return false; if ((c5.wait -= dt) > 0) return false; c5.wait = .8; return true; },
  // The small box of the man: always the same five notes.
  box(dt) { if (G.ch2 !== "ponte" || UI.panel) return; if ((c5.tick = (c5.tick || 3) - dt) < 0) { c5.tick = 8; Song.play("A"); } },
  bridge(dt, s) { c5.box(dt); if (c5.ready(dt, s, .25) && G.ch2 === "ponte" && !G.corni) UI.say([["jamie", "cr1"], ["alice", "cr2"], ["salvanel", "cr3"], ["jamie", "cr4"], ["alice", "cr5"]], () => set({ corni: true })); },
  photo() { scene.closeup = c5.picture; UI.say([["jamie", "ph1"], ["jamie", "ph2"], ["alice", "ph3"], ["alice", "ph4"]], () => { scene.closeup = null; if (!G.photo) { found(); set({ photo: true }); } }); },
  bank(dt, s) { c5.box(dt); if (c5.ready(dt, s, .5) && G.ch2 === "ponte" && !G.metman) UI.say([["jamie", "um1"], ["scuro", "um2"], ["alice", "um3"], ["scuro", "um4"]], () => set({ metman: true })); },
  talk() {
    if (G.ch2 !== "ponte") return UI.say([["scuro", past("libere") ? "sw2" : "sw1"]]);
    UI.say([["salvanel", "um5"], ["scuro", "um6"]], () => { scene.closeup = c5.picture; UI.say([["scuro", "um7"], ["scuro", "um8"], ["scuro", "um9"], ["scuro", "um10"]], () => { scene.closeup = null; if (!G.photo) set({ photo: true }); UI.say([["scuro", "um11"], ["jamie", "um12"], ["alice", "um13"], ["alice", "um14"], ["scuro", "um15"]], () => { c5.seen = scene.time; scene.closeup = c5.bread; UI.say([["salvanel", "um16"], ["scuro", "um17"]], () => { scene.closeup = null; UI.say([["scuro", "um18"]], c5.choose); }); }); }); });
  },
  // What the friar did for the brigand. Neither answer is wrong.
  choose() {
    UI.ask("jamie", "cq5", [["cq5a", () => UI.say([["jamie", "fr1"], ["scuro", "fr2"], ["jamie", "fr3"], ["scuro", "fr4"], ["scuro", "fr5"]], () => { Sound.click(); found(); set({ pity: "hand", ch2: "ferro" }); man.place(); })],
      ["cq5b", () => UI.say([["jamie", "gu1"], ["scuro", "gu2"], ["jamie", "umA"], ["scuro", "umD"], ["scuro", "umC"], ["scuro", "gu3"], ["salvanel", "gu4"]], () => { Sound.click(); found(); UI.panel = true; man.leave(() => { UI.panel = false; set({ pity: "wait", ch2: "ferro" }); }); })]]);
  },
  wheel() { if (G.ch2 === "ponte") return UI.say([["alice", "wh0"]]); if (G.ch2 !== "ferro") return UI.say([["alice", "wh9"]]); UI.say([["alice", "fe1"], G.pity === "hand" ? ["scuro", "fe2"] : ["jamie", "fe2b"]], () => Wheel.start(() => { set({ ch2: "duetto" }); UI.say([["alice", "fe3"], ["salvanel", "fe4"], ["jamie", "fe5"], ["alice", "fe6"], ["jamie", "fe7"], ["alice", "fe8"]]); })); },
  pipe() {
    if (["ponte", "ferro"].includes(G.ch2)) return UI.say([["jamie", "pp1"], ["salvanel", "pp2"]]); if (G.ch2 !== "duetto") return UI.say([["jamie", "pp3"]]);
    UI.say([["jamie", "du1"], ["alice", "du2"]], () => Duet.start(() => { c5.out = scene.time; scene.closeup = c5.free; Sound.music("pact"); UI.panel = true; setTimeout(() => { UI.panel = false; UI.say([["alice", "li0"], ["anguana", "li1"], ["jamie", "li2"], ["anguana", "li3"], ["anguana", "li4"], ["anguana", "li5"]], c5.after); }, 5200); }));
  },
  after() {
    scene.closeup = null; Sound.music("water"); set({ ch2: "libere" }); found();
    UI.say([["alice", "sf0"], ["jamie", "sf1"], ...(G.pity === "hand" ? [["scuro", "sf2"], ["scuro", "sf3"], ["jamie", "umA"], ["scuro", "umB"], ["scuro", "umC"]] : [["alice", "sf2b"], ["alice", "sf3b"], ["jamie", "sf3c"], ["salvanel", "sf3d"]])], () => { scene.closeup = c5.chart; Sound.page(); UI.say([["alice", "sf4"], ["jamie", "sf5"], ["jamie", "sf6"]], () => { scene.closeup = null; set({ chart: true, end: true }); setTimeout(() => panel("end"), 900); }); });
  },
  // Lights behind the bars: the sisters, waiting.
  sisters(x, a, b, r, k, T) { x.save(); x.beginPath(); x.arc(a, b, r, 0, 7); x.clip(); for (let n = 0; n < 7; n++) scene.glow(a + Math.sin(T * (.5 + n * .07) + n * 2.1) * r * .62, b + Math.cos(T * (.42 + n * .05) + n * 1.7) * r * .55, r * (.3 + (n % 3) * .08), k * (.55 + Math.sin(T * 2 + n) * .2), "150,225,255"); x.restore(); },
  // November 1966, a real photograph: Torre Verde, a street that is water, a boat.
  picture(x, vw, vh) {
    const T = scene.time, tall = vh > vw, w = Math.min(vw - 40, tall ? 500 : vh * .75), h = w * .85, a = vw / 2, b = vh * (tall ? .5 : .54), i = scene.img(S2 + "flood-1966.webp"); x.fillStyle = "rgba(14,10,34,.88)"; x.fillRect(0, 0, vw, vh); scene.glow(a, b, w * .7, .25, "255,214,160");
    x.save(); x.translate(a, b); x.rotate(-.025 + Math.sin(T * .8) * .004); x.fillStyle = "#efe6d0"; x.fillRect(-w / 2, -h / 2, w, h); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, -w * .46, -h / 2 + w * .04, w * .92, w * .92 * 464 / 650); }
    x.fillStyle = "#3b3a55"; x.font = "600 " + Math.round(w * .038) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t("phDate"), 0, h * .39); x.font = Math.max(10, Math.round(w * .024)) + "px system-ui, sans-serif"; x.fillText(t("phBy"), 0, h * .455, w * .88); x.restore();
  },
  // The picture the Bregostana told in chapter 1: this time the black shape takes his colours.
  bread(x, vw, vh) {
    const T = scene.time, i = scene.img("assets/plates/shadow-bread.webp"), n = scene.img(S2 + "scuro-bread.webp"), tall = vh > vw, s = tall ? vw / 700 : Math.max(vw / 1600, vh / 900), sx = tall ? 290 : Math.max(0, Math.min(1600 - vw / s, 640 - vw / s / 2)), sy = tall ? 520 - vh / s * .56 : (900 - vh / s) / 2, q = Math.max(0, Math.min(1, (T - c5.seen - .8) / 1.6)); x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; if (tall) { x.drawImage(i, sx, 4, vw / s, 2, 0, 0, vw, 6 - sy * s); x.drawImage(i, sx, 894, vw / s, 2, 0, (896 - sy) * s, vw, vh); x.drawImage(i, sx, 4, vw / s, 892, 0, (4 - sy) * s, vw, 892 * s); } else x.drawImage(i, sx, sy, vw / s, vh / s, 0, 0, vw, vh); x.imageSmoothingEnabled = true; }
    if (!q || !n.complete || !n.naturalWidth) return; const h = 508 * s, w = h * n.naturalWidth / n.naturalHeight, a = (326 - sx) * s, b = (744 - sy) * s; scene.glow(a + w * .8, b - h * .52, h * .4, .5 * q, "255,200,120"); x.globalAlpha = q; x.imageSmoothingEnabled = false; x.drawImage(n, a, b - h, w, h); x.imageSmoothingEnabled = true; x.globalAlpha = 1;
  },
  // The old map: a detail of the Austrian land register, about 1855 (CC0). The old bend, the "new cut" already drawn, and a mark in red.
  chart(x, vw, vh) {
    const T = scene.time, tall = vh > vw, w = tall ? Math.min(vw - 16, 640) : Math.min(vw - 40, (vh - 150) * 1.25, 900), h = w * .8, a = vw / 2, b = tall ? vh * .54 : 128 + h / 2, u = v => v * w / 100, i = scene.img(S2 + "adige-1855.webp"), M = (p, q) => [(p - 150) / 6.75, (q - 100) / 6.75]; // from the pixels of the scan to the sheet, 100 x 80
    x.fillStyle = "rgba(14,10,34,.9)"; x.fillRect(0, 0, vw, vh); scene.glow(a, b, w * .75, .3, "255,214,140"); x.save(); x.translate(a - w / 2, b - h / 2); x.fillStyle = "#e7d3a4"; x.fillRect(-4, -4, w + 8, h + 8); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, 0, 0, w, h); }
    for (const v of [33.3, 66.6]) { const g = x.createLinearGradient(u(v - 1.6), 0, u(v + 1.6), 0); g.addColorStop(0, "rgba(60,35,10,0)"); g.addColorStop(.5, "rgba(60,35,10,.3)"); g.addColorStop(.52, "rgba(255,246,214,.3)"); g.addColorStop(1, "rgba(255,246,214,0)"); x.fillStyle = g; x.fillRect(u(v - 1.6), 0, u(3.2), h); }
    const big = Math.max(15, Math.min(24, u(4.4))), pen = (s, [p, q], c = "#3b1d08", al = "left", z = big) => { x.font = "700 " + z * .78 + "px system-ui, sans-serif"; x.textAlign = al; x.textBaseline = "middle"; x.lineWidth = z * .34; x.lineJoin = "round"; x.strokeStyle = "#f6e8c2"; x.strokeText(s, u(p), u(q)); x.fillStyle = c; x.fillText(s, u(p), u(q)); };
    const dot = ([p, q], c) => { x.fillStyle = "#2a1408"; x.fillRect(u(p) - 5, u(q) - 7, 10, 14); x.fillStyle = c; x.fillRect(u(p) - 3, u(q) - 5, 6, 10); }, V = M(728, 368), W = M(501, 482); dot(V, "#3f9d5f"); dot(W, "#c04a30"); pen(t("chVerde"), [V[0] - 1.6, V[1] - 8.5], undefined, "right"); pen(t("chVanga"), [W[0] - 1.6, W[1] + 3], undefined, "right");
    pen(t("chOld"), M(560, 150), "#1c4a66", "center"); pen(t("chNow"), M(420, 262), "#1c4a66", "center");
    const [X, Y] = M(606, 442).map(u), k = 1 + Math.sin(T * 4) * .1, R = Math.max(12, u(3.6)); x.strokeStyle = "#c1121f"; x.lineWidth = Math.max(3, u(.9)); x.beginPath(); x.arc(X, Y, R * k, 0, 7); x.stroke(); x.beginPath(); x.moveTo(X - R * .4, Y - R * .4); x.lineTo(X + R * .4, Y + R * .4); x.moveTo(X + R * .4, Y - R * .4); x.lineTo(X - R * .4, Y + R * .4); x.stroke();
    if (UI.queue[0] && UI.queue[0][1] === "sf6") pen(t("chDante"), M(598, 372), "#c1121f", "center", big * 1.1); x.restore();
  },
  // The sisters come out: from the pipe to the stream, and up towards Ponte Alto. One of them stays to talk.
  free(x, vw, vh) {
    const T = scene.time, q = T - c5.out, tall = vh > vw, at = gatesView(x, vw, vh, 900, 560, .5, .55, 1000, .34), [mx, my, s] = at(1275, 592), d = scene.img(DANCE), i = scene.img(NYMPH), talk = UI.queue.length && UI.queue[0][0] === "anguana"; c5.sisters(x, mx, my, 88 * s, Math.max(.1, 1 - q / 7), T);
    for (let n = 0; n < 6; n++) { const p = (q - n * .75) / 5.4; if (p < 0 || p > 1) continue; const z = 1 - p, X = z * z * mx + 2 * z * p * vw * (.42 + n % 3 * .07) + p * p * vw * .1, Y = z * z * my + 2 * z * p * vh * 1.02 + p * p * vh * .3, h = vh * (tall ? .13 : .24) * (.5 + Math.sin(p * Math.PI) * .9), f = Math.floor(T * 5 + n) % 4; scene.glow(X, Y - h * .4, h * .8, .6 * Math.sin(p * Math.PI), "150,225,255"); if (d.complete && d.naturalWidth) { x.globalAlpha = Math.min(1, Math.sin(p * Math.PI) * 1.8) * .9; x.drawImage(d, f * 260, 260, 260, 260, X - h / 2, Y - h, h, h); x.globalAlpha = 1; } }
    for (let n = 0; n < 40; n++) { const p = (T * .13 + n * .618) % 1; x.fillStyle = `rgba(205,240,255,${(.7 * Math.sin(p * Math.PI)).toFixed(2)})`; x.beginPath(); x.arc(vw * ((n * .377) % 1) + Math.sin(T + n) * 12, vh * (1 - p), 1.8, 0, 7); x.fill(); }
    const e = Math.max(0, Math.min(1, (q - 4.2) / 1.4)); if (e && i.complete && i.naturalWidth) { const h = vh * (tall ? .5 : .68), w = h * 322 / 420, a = vw * .5 + Math.sin(T * .7) * 8, b = vh * .97 + Math.sin(T * 1.1) * 7; scene.glow(a, b - h * .5, h * .7, (talk ? .7 : .5) * e, "150,225,255"); x.globalAlpha = e * .95; x.drawImage(i, a - w / 2, b - h, w, h); x.globalAlpha = 1; }
  },
  lit1: c4.lamps([[340, 252, 62], [564, 246, 34], [757, 412, 46], [24, 276, 40], [92, 256, 34]]), lit2: c4.lamps([[668, 312, 60], [857, 400, 66], [680, 492, 50]]),
  underBridge(x, s) { c5.lit1(x, s); if (G.photo) return; const k = .8; x.save(); x.translate(222, 424); x.rotate(-.5); x.fillStyle = "rgba(6,4,18,.5)"; x.fillRect(-13 * k, -5 * k, 28 * k, 13 * k); x.fillStyle = "#efe6d0"; x.fillRect(-13 * k, -8 * k, 26 * k, 14 * k); x.fillStyle = "#6f6b64"; x.fillRect(-11 * k, -6 * k, 22 * k, 8 * k); x.restore(); s.glow(222, 422, 26, .3 + Math.sin(s.time * 2) * .12, "255,230,180"); },
  underBank(x, s) {
    const T = s.time, o = s.img(PIPE); if (past("duetto") && o.complete && o.naturalWidth) x.drawImage(o, 705, 288, 120, 135.6); c5.lit2(x, s); c4.falls(x, T, [[232, 372], [420, 372], [420, 440], [216, 440]], 34, 236, 416, 376, 432, 7); if (!past("libere")) c5.sisters(x, 765, 355, 50, .32, T); x.strokeStyle = "#1c1018"; x.lineWidth = 4; if (["ponte", "ferro"].includes(G.ch2)) for (const a of [731, 748, 765, 782, 799]) { const h = Math.sqrt(52 * 52 - (a - 765) ** 2); x.beginPath(); x.moveTo(a, 355 - h); x.lineTo(a, 355 + h); x.stroke(); }
    if (past("duetto")) for (let n = 0; n < 10; n++) { const p = (T * .8 + n * .1) % 1; x.fillStyle = `rgba(170,225,255,${(.6 * Math.sin(p * Math.PI)).toFixed(2)})`; x.fillRect(735 + n * 6, 404 + p * 16, 2, 7); }
    if (past("libere")) for (let n = 0; n < 5; n++) { const p = (T * .06 + n / 5) % 1; s.glow(420 - p * 170, 400 - p * 60 + Math.sin(T + n) * 5, 24, .5 * Math.sin(p * Math.PI), "150,225,255"); }
  },
  secretBank(x, s) { if (past("libere")) return; c5.sisters(x, 765, 355, 56, 1, s.time); const d = s.img(DANCE); if (d.complete && d.naturalWidth) for (let n = 0; n < 3; n++) { x.globalAlpha = .75; x.drawImage(d, (Math.floor(s.time * 1.5) + n) % 4 * 260, 0, 260, 260, 716 + n * 30, 318 + Math.sin(s.time + n * 2) * 4, 62, 62); x.globalAlpha = 1; } },
  // Via dei Valoni, on the way to FBK: three of them walk uphill.
  valoni(x, at, w) { const k = w / 1600, T = scene.time, q = Math.min(1, (T - scene.full.t0) / 14), f = 1 + Math.floor(T * 6) % 3; for (const [n, u, h, v] of [["alice", 640, 190, 0], ["jamie", 510, 182, 14], ["salvanel", 400, 112, 26]]) { const i = scene.img(S2 + n + "-right-" + f + ".webp"); if (!i.complete || !i.naturalWidth) continue; const U = u + q * 420, [a, b] = at(U / 1600, (806 + v - (U - 500) * .09) / 900), hh = h * k, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(6,4,24,.5)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); } }
};

// The man: by the pipe at first; then at the wheel with them, or on the bridge, waiting.
const man = { id: "man", get sprite() { return G.ch2 === "ponte" && !this.goal ? "scuro-box" : "scuro"; }, size: 1.06, x: 662, y: 440, step: 0, dir: "back", face: true, reach: 26, get stand() { return [this.x - 54, this.y + 10]; }, use: () => c5.talk(), hidden: () => G.pity === "wait" && !man.done,
  place() { [this.x, this.y] = G.ch2 === "ponte" ? [662, 440] : past("libere") ? [622, 446] : [548, 446]; }, leave(done) { this.done = done; this.goal = [[600, 480], [430, 512]]; },
  tick(dt) { if (!this.goal) { if (!this.set) { this.set = true; this.place(); } this.moving = false; if (!UI.busy() && Math.hypot(scene.player.x - this.x, scene.player.y - this.y) > 110) this.dir = G.ch2 === "ponte" ? "back" : past("libere") ? "left" : "right"; return; } const [tx, ty] = this.goal[0], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = 74 * dt; if (d <= v) { this.goal.shift(); if (!this.goal.length) { this.goal = null; this.moving = false; const f = this.done; this.done = null; f(); } return; } this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * 8; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : "front"; } };
PEOPLE.scuro = PEOPLE["scuro-box"] = { size: 1.06, says: "bScuro" };
Object.assign(NEAR, { um2: 0, um4: 0, um6: 7, um7: 0, um11: 5, um15: 7, um18: 7, fr2: 0, fr4: 3, fr5: 4, gu2: 0, gu3: 7, fe2: 4, sf2: 0, sf3: 4, sw1: 0, sw2: 3, sw3: 0 });

const aliceCorni = (pts, k) => ({ ...stroll("alice", 1, 26, pts, "bCorni", 1), id: "alice", face: true, reach: 42, get stand() { return [this.x + 46, this.y + 5]; }, use: () => UI.say([["alice", k]]) });
PLACES.cornicchio = {
  plate: P + "cornicchio-bridge.webp", zoom: 1.14, light: "rgba(24,18,70,.22)", start: { x: 520, y: 478, dir: "front" }, also: CORNI_ART, tick: c5.bridge, under: c5.underBridge,
  scale: y => 50 + (y - 296) * .46, sides: [176, 862], strip: x => [line([170, 528], [214, 500], [292, 424], [352, 376], [430, 330], [500, 300], [546, 300], [560, 366], [618, 408], [688, 442], [764, 464], [870, 504])(x), 534], solids: [], layers: [],
  actors: [{ id: "photo", x: 222, y: 430, box: [186, 398, 262, 448], mark: [222, 398], stand: [276, 456], reach: 46, use: c5.photo, hidden: () => G.photo }, guidePoint("cornicchio", [344, 398], [306, 356]),
    { ...stroll("scuro", 1.06, 18, [[300, 452], [330, 446], [312, 456]], "bScuro", 3), id: "waiting", hidden: () => G.pity !== "wait", face: true, reach: 48, use: () => UI.say([["scuro", past("libere") ? "sw2" : "sw3"]]) },
    aliceCorni([[470, 440], [430, 410], [500, 470], [470, 440]], "ac1"), { ...way("right", [676, 446], [714, 330], () => go("sentiero", G.metman ? null : "wBocca")), id: "down" }]
};
// The path from the bridge to the bank: imagined, drawn to join the two real places.
{ const A = [[600, 512], [392, 322]]; PLACES.sentiero = road("sentiero", ...A, 225, [[250, 480], [300, 440], [345, 400], [350, 335], [380, 314], [430, 312], [442, 385], [560, 425], [650, 465], [740, 530]], () => go("bocca"), { ...dim, k: .64, mark: [392, 262], actors: [leads(...A), { ...way("down", [700, 522], [700, 486], () => go("cornicchio", null, { x: 648, y: 452, dir: "left" })), id: "back", sign: true }] });
  Object.assign(PLACES.sentiero, { chase: true, calm: true, tick: () => Sound.stream(.4) }); PLACES.sentiero.also = [...PLACES.sentiero.also, ...CORNI_ART]; MUSIC.sentiero = "gorge"; }
// The three in front of the Vascone: along the gravel road, then they look at the water.
c5.tank = (x, at, w) => { const k = w / 1600, T = scene.time - scene.full.t0; for (const [n, end, v, size] of [["salvanel", 610, 742, .62], ["jamie", 700, 756, 1], ["alice", 800, 776, 1.02]]) { const go = Math.min(1, T / 6), u = end - 520 + 520 * go, y = v - (end - u) * .28, i = scene.img(S2 + n + "-" + (go < 1 ? "right-" + (1 + Math.floor(T * 7) % 3) : "back-1") + ".webp"); if (!i.complete || !i.naturalWidth) continue; const [a, b] = at(u / 1600, y / 900), h = (92 + (y - 560) * .3) * size * k, W = h * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(6,4,24,.5)"; x.beginPath(); x.ellipse(a, b, W * .4, h * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - W / 2, b - h, W, h); } };
PLACES.bocca = {
  plate: P + "cornicchio-gates.webp", zoom: 1.1, light: "rgba(24,18,70,.16)", start: { x: 530, y: 500, dir: "right" }, also: CORNI_ART, tick: c5.bank, under: c5.underBank, secret: c5.secretBank,
  scale: y => 108 + (y - 425) * .4, sides: [372, 880], strip: x => [line([366, 510], [470, 460], [540, 432], [640, 418], [706, 434], [764, 446], [840, 482], [886, 512])(x), 535], solids: [], layers: [],
  actors: [man, { id: "wheel", x: 596, y: 400, box: [556, 268, 640, 402], mark: [596, 300], stand: [604, 436], reach: 46, use: c5.wheel, hidden: () => past("libere") }, { id: "pipe", x: 765, y: 424, box: [704, 286, 828, 426], mark: [765, 278], stand: [772, 462], reach: 48, use: c5.pipe },
    aliceCorni([[466, 498], [446, 506], [494, 512], [466, 498]], "ac2"), way("left", [384, 514], [396, 420], () => go("sentiero", null, { x: 404, y: 344, dir: "front", stay: true }), () => G.ch2 === "ferro" && man.goal)]
};
Object.assign(MUSIC, { cornicchio: "gorge", bocca: "gorge" });
if (c5.STATES.includes(G.ch2) || G.ch2 === "chiuse") c5.spot();
Object.assign(MOOD, { cr1: 5, cr2: 4, cr4: 7, cr5: 5, ph1: 0, ph2: 0, ph3: 0, ph4: 0, um1: 5, um3: 7, um12: 5, um13: 0, um14: 0, fr1: 0, fr3: 4, gu1: 7, wh0: 0, wh9: 4, fe1: 7, fe2b: 4, fe3: 7, fe5: 5, fe6: 7, fe7: 4, fe8: 0, pp1: 5, pp3: 0, du1: 4, du2: 7, li0: 5, li2: 5, sf0: 4, sf1: 4, sf2b: 5, sf3b: 5, sf3c: 5, sf4: 0, sf5: 0, sf6: 5, ac1: 0, ac2: 0, va1: 7, va2: 4 });
