// Chapter 2, scene 3: Alice's lab in Mesiano, where the wire is soldered, and the hall of FBK in Povo, where MAIA listens to the water.
const LAB_ART = [...["mesiano-lab", "alice-soldering", "fbk-outside", "fbk-corridor"].map(n => "assets/plates/" + n + ".webp"), S2 + "maia.webp", S2 + "face-maia.webp"], DONE2 = ["gate", "alto", "chiuse"];

// ---- the soldering: hold to heat, let go in the green. Three points, nothing can be lost.
const Solder = {
  on: false, done: 0, heat: 0, hold: false, msg: "", msgAt: -9, end: null, POINTS: [[.49, .47], [.53, .535], [.57, .6]], ZONES: [[.55, .8], [.62, .84], [.5, .7]],
  start(end) { Object.assign(this, { on: true, done: 0, heat: 0, hold: false, msg: "", msgAt: -9, end, last: performance.now() }); UI.panel = true; scene.closeup = Solder.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  say(k) { this.msg = k; this.msgAt = scene.time; },
  update(dt) { if (this.done > 2) return; if (this.hold) { this.heat += dt * .46; if (Math.random() < dt * 9) Sound.noise(3200, .06, .02, 0, null, 3); if (this.heat >= 1) { this.hold = false; this.heat = .25; this.say("soHot"); Sound.jingle(false); } } else this.heat = Math.max(0, this.heat - dt * .8); },
  release() { if (!this.hold) return; this.hold = false; const [a, b] = this.ZONES[this.done] || [2, 2]; if (this.heat >= a && this.heat <= b) { this.done++; this.heat = 0; this.say("soGood"); Sound.ding(); if (this.done === 3) { found(); this.listen(false); setTimeout(() => { this.on = false; UI.panel = false; this.end(); }, 1300); } } else if (this.heat > .08) { this.say(this.heat < a ? "soCold" : "soHot"); Sound.thud(); if (this.heat > b) this.heat = .25; } },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; this.hold = this.done < 3; }; this.up = () => this.release(); this.key = e => { if (![" ", "Enter", "e"].includes(e.key) || (e.target.closest && e.target.closest("button"))) return; e.preventDefault(); if (e.type === "keyup") this.release(); else if (!e.repeat) this.hold = this.done < 3; }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("pointerup", this.up); f("pointercancel", this.up); f("keydown", this.key); f("keyup", this.key);
  },
  draw(x, vw, vh) {
    const D = Solder, T = scene.time, w = Math.min(vw * .84, vh * .72), h = w * .66, zoom = vh > vw ? 2.5 : 2.1, cx = vw / 2, cy = vh * .52, gx = vw / 2 - w / 2 + .53 * w, gy = vh * .58 - h / 2 + .535 * h, P = D.POINTS.map(([p, q]) => [cx + (p - .53) * w * zoom, cy + (q - .535) * h * zoom]);
    x.save(); x.translate(cx, cy); x.scale(zoom, zoom); x.translate(-gx, -gy); c2.wire(x, vw, vh, true); x.restore(); x.lineCap = "round"; const u = w * zoom / 400;
    for (let n = 0; n < 2; n++) if (D.done > n) for (const [c, z] of [["#101018", 9], ["#e0503c", 6]]) { x.strokeStyle = c; x.lineWidth = z * u; x.beginPath(); x.moveTo(...P[n]); x.lineTo(...P[n + 1]); x.stroke(); }
    P.forEach(([a, b], n) => { const now = n === D.done, hot = now ? D.heat : 0; if (n < D.done) { x.fillStyle = "#4b5064"; x.beginPath(); x.arc(a, b + 1.5 * u, 9 * u, 0, 7); x.fill(); x.fillStyle = "#c9d0de"; x.beginPath(); x.arc(a, b, 8 * u, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(a - 2.5 * u, b - 3 * u, 2.4 * u, 0, 7); x.fill(); } else { if (now) scene.glow(a, b, (22 + hot * 34) * u, .35 + hot * .6, hot > .4 ? "255,190,90" : "160,235,255"); x.strokeStyle = now ? "#f4c542" : "rgba(255,255,255,.5)"; x.lineWidth = 2.5; x.setLineDash([5, 5]); x.beginPath(); x.arc(a, b, (10 + (now ? Math.sin(T * 5) : 0)) * u, 0, 7); x.stroke(); x.setLineDash([]); if (now && hot > .15) { x.fillStyle = `rgba(${200 + hot * 55},${200 - hot * 40},${210 - hot * 130},.95)`; x.beginPath(); x.arc(a, b, (3 + hot * 5) * u, 0, 7); x.fill(); } } });
    // the iron, from the right, and its smoke
    const [tx, ty] = P[Math.min(2, D.done)], off = D.hold ? 0 : 26 * u, ax = tx + off * .8, ay = ty - off; x.save(); x.translate(ax, ay); x.rotate(-.62); const len = vw; x.fillStyle = "#14101f"; x.fillRect(34 * u, -9 * u, len, 18 * u); x.fillStyle = "#e07a2c"; x.fillRect(62 * u, -8 * u, len, 16 * u); x.fillStyle = "#ffb066"; x.fillRect(62 * u, -6 * u, len, 4 * u); x.fillStyle = "#8d93a8"; x.fillRect(12 * u, -5 * u, 42 * u, 10 * u); x.fillStyle = "#dfe3ec"; x.fillRect(12 * u, -4 * u, 42 * u, 3 * u); x.fillStyle = D.heat > .4 ? "#ffd27a" : "#c9ccd6"; x.beginPath(); x.moveTo(0, 0); x.lineTo(13 * u, -5 * u); x.lineTo(13 * u, 5 * u); x.fill(); x.restore();
    if (D.heat > .3) for (let n = 0; n < 5; n++) { const q = (T * .5 + n / 5) % 1; x.fillStyle = `rgba(225,230,245,${(.3 * (1 - q) * D.heat).toFixed(3)})`; x.beginPath(); x.arc(tx + Math.sin(q * 7 + n) * 9 * u, ty - q * 90 * u, (4 + q * 13) * u, 0, 7); x.fill(); }
    const bw = Math.min(vw - 60, 360), bx = (vw - bw) / 2, by = vh - 92, [a, b] = D.ZONES[D.done] || [0, 0], now = D.hold && D.heat >= a && D.heat <= b; x.fillStyle = "rgba(20,16,42,.95)"; x.beginPath(); x.roundRect(bx - 12, by - 10, bw + 24, 38, 10); x.fill(); x.fillStyle = "#3a3266"; x.beginPath(); x.roundRect(bx, by, bw, 18, 6); x.fill(); if (D.done < 3) { x.fillStyle = "#3f9a62"; x.fillRect(bx + a * bw, by, (b - a) * bw, 18); x.fillStyle = "#b4412f"; x.fillRect(bx + .93 * bw, by, .07 * bw, 18); } x.fillStyle = now ? "#fff6c8" : "#f4c542"; x.fillRect(bx, by + 5, D.heat * bw, 8); x.fillStyle = "#fff"; x.fillRect(bx + D.heat * bw - 2, by - 4, 4, 26);
    sign(x, vw, vh - 48, t(D.done > 2 ? "soGood" : now ? "soNow" : T - D.msgAt < 1.5 ? D.msg : "soHold"), now);
  }
};
// A line of help at the bottom of the close views.
function sign(x, vw, y, s, hot) { x.font = "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const bw = Math.min(vw - 14, x.measureText(s).width + 28); x.fillStyle = hot ? "#f4c542" : "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - bw) / 2, y, bw, 32, 8); x.fill(); x.stroke(); x.fillStyle = hot ? "#221836" : "#fff8e6"; x.fillText(s, vw / 2, y + 17, bw - 16); }

// ---- the trace of sensor seven: the breath of the water, and five groups of knocks. The number of knocks is a note of the song.
const Listen = {
  SEVEN: { waves: 3, amp: .4, rough: .05 },
  at: (g, i) => .1 + g * .2 + (i - Song.A[g] / 2) * .03,
  value(s, u) { let v = Math.sin(u * Math.PI * 2 * s.waves) * s.amp + (Math.sin(u * 283) + Math.sin(u * 431 + s.waves)) * s.rough; const g = Math.max(0, Math.min(4, Math.floor(u * 5))); for (let i = 0; i <= Song.A[g]; i++) { const d = Math.abs(u - this.at(g, i)); if (d < .007) v += (1 - d / .007) * 1.05; } return v; },
  trace(x, s, a, b, w, h, c, z, upTo = 1) { x.strokeStyle = c; x.lineWidth = z; x.lineJoin = "round"; x.beginPath(); for (let n = 0; n <= 600 * upTo; n++) { const u = n / 600, X = a + u * w, Y = b + h * .62 - this.value(s, u) * h * .4; if (n) x.lineTo(X, Y); else x.moveTo(X, Y); } x.stroke(); },
  sound() { const my = this.voice = {}; for (let n = 0; n < 3; n++) Sound.noise(900, 1.6, .06, n * 2, 500, 1); Song.A.forEach((k, g) => { for (let i = 0; i <= k; i++) setTimeout(() => { if (this.voice === my && scene.closeup === Listen.tablet) Sound.drip(); }, 500 + g * 1500 + i * 230); }); },
  panel(x, a, b, w, h, line) { x.fillStyle = "#0c2a30"; x.strokeStyle = line; x.lineWidth = 2; x.beginPath(); x.roundRect(a, b, w, h, 8); x.fill(); x.stroke(); x.strokeStyle = "rgba(125,240,208,.12)"; x.lineWidth = 1; for (let n = 1; n < 4; n++) { x.beginPath(); x.moveTo(a + 4, b + h * n / 4); x.lineTo(a + w - 4, b + h * n / 4); x.stroke(); } },
  // The first time, on Alice's tablet: only the trace of number seven.
  tablet(x, vw, vh) { const T = scene.time, w = Math.min(vw * .88, 560), h = Math.min(vh * .36, 230), a = (vw - w) / 2, b = vh * .56 - h / 2; x.fillStyle = "rgba(16,10,40,.86)"; x.fillRect(0, 0, vw, vh); x.fillStyle = "#1a1730"; x.beginPath(); x.roundRect(a - 14, b - 14, w + 28, h + 28, 16); x.fill(); Listen.panel(x, a, b, w, h, "#4b4470"); const q = (T * .13) % 1.15; Listen.trace(x, Listen.SEVEN, a + 8, b, w - 16, h, "#7df0d0", 3, Math.min(1, q)); if (q < 1) { const X = a + 8 + q * (w - 16), Y = b + h * .62 - Listen.value(Listen.SEVEN, q) * h * .4; scene.glow(X, Y, 18, .9); } x.fillStyle = "#cfeee6"; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "top"; x.fillText(t("liSeven"), a + 10, b + h - 22); }
};
// ---- the message in the water. Groups of knocks: one knock is the lowest note, five the highest. Counted right, they play grandma's half and MAIA finds the words.
const Decode = {
  on: false, n: 0, view: 0, miss: 0, msg: "", msgAt: -9, wrong: -1, done: 0, end: null, pads: [], again: null,
  start(end) { Object.assign(this, { on: true, n: 0, view: 0, miss: 0, msg: "", msgAt: -9, wrong: -1, done: 0, end, pads: [] }); UI.panel = true; scene.eyes = false; hud(); Sound.music(null); scene.closeup = Decode.draw; this.listen(true); this.hear(); },
  // MAIA plays the group again: the knocks light up one by one.
  hear() { this.at = scene.time; const my = this.voice = {}, k = Song.A[this.n] + 1; for (let i = 0; i < k; i++) setTimeout(() => { if (this.voice === my && this.on) Sound.drip(); }, 700 + i * 330); },
  tap(c) {
    if (this.done || this.n > 4 || scene.time - this.at < .5) return; this.msgAt = scene.time; if (c !== Song.A[this.n]) { this.miss++; this.wrong = c; this.msg = c < Song.A[this.n] ? "deMore" : "deLess"; Sound.jingle(false); this.hear(); return; }
    this.voice = null; this.wrong = -1; this.miss = 0; this.msg = "deYes"; Song.note(c); this.n++; if (this.n < 5) { this.at = scene.time; setTimeout(() => { if (this.on) this.hear(); }, 500); return; }
    found(); this.listen(false); this.done = 1; setTimeout(() => Song.play("A", () => { this.on = false; UI.panel = false; this.end(); }), 1100);
  },
  // MAIA sings the last line, the one that only she kept.
  verse(end) { this.done = 2; UI.panel = true; scene.closeup = Decode.draw; Sound.magic(); Song.play("B", () => setTimeout(() => { UI.panel = false; Sound.music("pact"); end(); }, 1900)); },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, q = this.again, c = this.pads.findIndex(p => Math.abs(x - p[0]) < p[2] && Math.abs(y - p[1]) < p[3]); if (c >= 0) this.tap(c); else if (q && x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3] && !this.done) this.hear(); }; this.key = e => { if (e.repeat || (e.target.closest && e.target.closest("button"))) return; if (/^[1-5]$/.test(e.key)) this.tap(e.key - 1); else if ([" ", "Enter"].includes(e.key)) this.hear(); else return; e.preventDefault(); }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("keydown", this.key);
  },
  draw(x, vw, vh) {
    const D = Decode, T = scene.time, tall = vh > vw, W = Math.min(vw - 20, 700), x0 = (vw - W) / 2, top = vh * (tall ? .1 : .12), H = vh * (tall ? .24 : .34), mw = tall ? 0 : H * .8, a = x0 + mw, w = W - mw; x.fillStyle = "rgba(16,10,40,.93)"; x.fillRect(0, 0, vw, vh); D.view += (Math.min(4, D.done ? 2 : D.n) - D.view) * .12;
    if (!tall) drawMaia(x, x0 + mw * .44, top + H, H * .84, 0, D.done || (T % 3) < .5);
    // the window on the trace: one group at a time, all of it at the end
    const span = D.done ? 1 : .2, from = D.done ? 0 : D.view * .2, S = Listen.SEVEN; Listen.panel(x, a, top, w, H, "#7df0d0"); x.save(); x.beginPath(); x.rect(a + 3, top + 3, w - 6, H - 6); x.clip(); x.strokeStyle = "#7df0d0"; x.lineWidth = D.done ? 2 : 3; x.lineJoin = "round"; x.beginPath(); for (let n = 0; n <= 500; n++) { const X = a + n / 500 * w, Y = top + H * .66 - Listen.value(S, from + n / 500 * span) * H * .4; n ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
    if (!D.done && D.n < 5) { const k = Song.A[D.n] + 1; for (let i = 0; i < k; i++) { const q = T - D.at - .7 - i * .33; if (q > 0 && q < .5 && D.voice) { const u = Listen.at(D.n, i), X = a + (u - from) / span * w, Y = top + H * .66 - Listen.value(S, u) * H * .4; scene.glow(X, Y, 34 * (1 - q), 1, "255,220,130"); } } } x.restore(); D.again = [a, top, w, H]; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "top"; x.fillStyle = "#cfeee6"; x.fillText(t("liSeven") + (D.done ? "" : "  " + Math.min(5, D.n + 1) + "/5"), a + 9, top + H - 22);
    // the line that comes out, word by word
    const words = t("deWords").split("|"), y1 = top + H + 14, bh = D.done === 2 ? 74 : 40; x.fillStyle = "#1a1233"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(x0, y1, W, bh, 8); x.fill(); x.stroke(); x.font = "700 " + (tall ? 14 : 17) + "px ui-monospace, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffc861"; x.fillText(words.map((v, i) => i < D.n || D.done ? v : "·".repeat(Math.min(5, v.length))).join(" "), vw / 2, y1 + 21, W - 16); if (D.done === 2) x.fillText(t("deLast"), vw / 2, y1 + 53, W - 16);
    if (!D.done) { const s = Math.min(W / 5, 96), py = (y1 + bh + vh - 56) / 2, hint = D.miss > 2 ? Song.A[D.n] : -1; D.pads = []; for (let c = 0; c < 5; c++) { const X = vw / 2 + (c - 2) * s, r = s * (tall ? .22 : .17) + c * s * .02, hot = Song.lit === c && T - Song.litAt < .5, bad = D.wrong === c && T - D.msgAt < .7; if (hot || c === hint) scene.glow(X, py, r * 3, hot ? 1 : .5 + Math.sin(T * 6) * .3, "255,220,130"); x.globalAlpha = bad ? .4 : 1; Drops.bead(x, X, py, r * (hot ? 1.2 : 1)); x.globalAlpha = 1; x.fillStyle = "#1d4a78"; x.font = "800 " + Math.round(r * 1.25) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(c + 1, X, py + r * .15); D.pads.push([X, py, s / 2, Math.max(28, r * 2.2)]); } }
    if (D.done < 2) sign(x, vw, vh - 46, t(D.done ? "deSong" : T - D.msgAt < 1.6 && D.msg ? D.msg : "deHelp"), !!D.done);
  }
};

const c3 = {
  spot() { if (!SPOTS.some(s => s[0] === "povo")) SPOTS.push(["povo", ["fbk"], [352, 238]]); },
  goal: () => G.ch2 === "lab" ? "oSolder" : G.ch2 === "mem" ? "oWho" : G.ch2 === "alto" ? "oAlto" : G.place === "fbk" ? "oMaia" : "oBack3",
  begin() { panel(null); G.end = false; G.travel = false; G.ch2 = "lab"; save(); if (G.place !== "river") return go("river"); c3.lab(); },
  lab() {
    const tall = scene.vh > scene.vw; scene.closeup = null; scene.eyes = false; hud(); Sound.stream(0); Sound.music("pact"); scene.full = { src: "assets/plates/mesiano-lab.webp", from: tall ? [.85, .5, 1] : [.62, .5, 1], to: tall ? [.86, .55, 1.12] : [.74, .56, 1.25], secs: 6, up: true, over: c3.people };
    UI.say([["alice", "la1"], ["jamie", "la2"]], () => { c3.bench(); UI.say([["alice", "la3"], ["alice", "la4"]], () => Solder.start(() => { scene.closeup = Listen.tablet; Listen.sound(); UI.say([["alice", "lb1"], ["jamie", "lb2"], ["alice", "lb3"], ["alice", "lbA"], ["alice", "lbB"], ["jamie", "lb4"], ["alice", "lb5"], ["jamie", "lb6"], ["alice", "lb7"], ["jamie", "lb8"], ["alice", "lb9"]], () => { scene.closeup = null; set({ ch2: "mem" }); c3.travel(); }); })); });
  },
  // Alice at the bench, the iron in her hand: smoke and sparks move.
  bench() { const tall = scene.vh > scene.vw; Sound.click(); scene.full = { src: "assets/plates/alice-soldering.webp", from: tall ? [.6, .5, 1] : [.5, .55, 1.02], to: tall ? [.52, .5, 1.12] : [.5, .62, 1.22], secs: 7, up: true, over: c3.sparks }; },
  sparks(x, at, w) { const T = scene.time, k = w / 1600, [a, b] = at(.427, .727); scene.glow(a, b, (46 + Math.sin(T * 21) * 9) * k, .55, "255,210,120"); for (let n = 0; n < 9; n++) { const q = (T * 1.5 + n * .37) % 1, d = n * 2.4; x.fillStyle = `rgba(255,${200 + n * 5},130,${(1 - q).toFixed(2)})`; x.fillRect(a + Math.cos(d) * q * 62 * k, b - Math.abs(Math.sin(d)) * q * 58 * k + q * q * 40 * k, 4 * k, 4 * k); } },
  people(x, at, w) { const k = w / 1180, T = scene.time, put = (n, u, v, h) => { const i = scene.img(S2 + n + ".webp"); if (!i.complete || !i.naturalWidth) return; const [a, b] = at(u, v), hh = (h + Math.sin(T * 2.2 + u * 40) * 1.2) * k, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); }; put("jamie-right-1", .835, .83, 176); put("salvanel-right-1", .872, .87, 104); put("alice-left-1", .905, .82, 184); },
  travel() {
    const tall = scene.vh > scene.vw, g = GUIDE.fbk; scene.closeup = null; scene.eyes = false; hud(); Sound.stream(0); Sound.music("pact"); Sound.noise(180, 2.2, .1, 0, 110, .8); scene.full = { src: "assets/plates/fbk-outside.webp", from: tall ? [.24, .5, 1] : [.5, .4, 1], to: tall ? [.46, .5, 1.05] : [.48, .6, 1.12], secs: 12, up: true, over: c3.arrive };
    UI.say(g.it.map((v, i) => ["guide", [v, g.en[i]]]), () => { found(); c3.spot(); G.guide = G.guide.includes("fbk") ? G.guide : [...G.guide, "fbk"]; set({ ch2: "povo" }); go("fbk", "wPovo"); });
  },
  // The three of them cross the forecourt towards the lights.
  arrive(x, at, w) { const k = w / 1600, T = scene.time, q = Math.min(1, (T - scene.full.t0) / 11), f = q < 1 ? 1 + Math.floor(T * 7) % 3 : 1, put = (n, u, v, h) => { const i = scene.img(S2 + n + "-back-" + f + ".webp"); if (!i.complete || !i.naturalWidth) return; const [a, b] = at((u - 60 * q) / 1600, (v - 92 * q) / 900), hh = h * (1 - .36 * q) * k, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); }; put("jamie", 700, 838, 150); put("alice", 790, 830, 158); put("salvanel", 742 - 0, 862, 92); },
  // The player works out the place from the words.
  where() { const no = k => () => UI.say([["alice", k]], c3.where); UI.ask("alice", "mq7", [["wh1", no("wn1")], ["wh2", () => { found(); UI.say([["alice", "mq8"], ["maia", "mq9"], ["salvanel", "mq10"], ["jamie", "mq11"], ["maia", "mq12"], ["jamie", "mq13"], ["maia", "mq14"]], () => { set({ ch2: "alto" }); setTimeout(c4.begin, 700); }); }], ["wh3", no("wn3")]]); },
  talk() {
    if (G.ch2 !== "povo") return UI.say([["maia", "mz"]]); const ask = then => UI.say([["maia", then], ["salvanel", "mm3"], ["maia", "mm4"], ["alice", "mm5"], ["maia", "mm6"], ["jamie", "mm7"], ["maia", "mm8"]], () => Decode.start(() => UI.say([["jamie", "mq1"], ["maia", "mq2"], ["alice", "mq3"], ["maia", "mq4"], ["maia", "mq5"]], () => Decode.verse(() => UI.say([["alice", "mq6"]], () => { scene.closeup = null; c3.where(); })))));
    UI.say([["maia", "mm1"]], () => UI.ask("maia", "mm2", [["maYes", () => ask("mmYes")], ["maNo", () => ask("mmNo")]]));
  }
};
if (["povo", "alto"].includes(G.ch2)) c3.spot();

// MAIA on her wheels: she goes up and down the corridor, stops, listens.
const maia = { id: "maia", sprite: "c06", size: 1, pulse: 2, x: 520, y: 446, step: 0, dir: "front", face: false, reach: 74, get stand() { return [this.x - 66, this.y + 30]; }, wait: 2, to: 520, use: () => c3.talk(),
  tick(dt) { if (UI.busy()) { this.moving = false; return; } const d = this.to - this.x, near = Math.hypot(scene.player.x - this.x, scene.player.y - this.y) < 100; if (Math.abs(d) < 3 || near) { this.moving = false; if ((this.wait -= dt) < 0 && !near) { this.wait = 2 + Math.random() * 3; this.to = 380 + Math.random() * 250; } } else { this.moving = true; this.x += Math.sign(d) * 26 * dt; } barkNear(this, "bMaia", 240); },
  paint(x, o, h) { const T = scene.time, talk = UI.queue.length && UI.queue[0][0] === "maia", lit = talk ? Math.sin(T * 12) > -.2 : (T % 3) < .5; drawMaia(x, o.x, o.y + (o.moving ? Math.sin(T * 22) * .6 : 0), h * .86, o.moving ? (this.to < o.x ? 2 : 3) : 0, lit, o.moving ? Math.sin(T * 5) * .01 : 0); }
};
// Four rows (front, back, left, right), two columns (still, lights on). Feet at x, y.
function drawMaia(x, a, b, h, row, lit, lean = 0) { const i = scene.img(S2 + "maia.webp"); if (!i.complete || !i.naturalWidth) return; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(a, b - 2, h * .42, h * .06, 0, 0, 7); x.fill(); x.save(); x.translate(a, b); x.rotate(lean); x.imageSmoothingEnabled = true; x.drawImage(i, lit ? 240 : 0, row * 240, 240, 240, -h / 2, -h, h, h); x.restore(); if (lit) scene.glow(a, b - h * .84, h * .3, .3, "255,215,120"); }
PLACES.fbk = {
  plate: P + "fbk-corridor.webp", zoom: 1.02, light: "rgba(40,34,90,.06)", start: { x: 250, y: 486, dir: "right" }, also: [...LAB_ART, ...["face-alice", "face-guide", "alice-talk", "jamie-talk"].map(n => S2 + n + ".webp"), ...[1, 2, 3].flatMap(f => ["jamie", "alice", "salvanel"].map(n => S2 + n + "-back-" + f + ".webp"))], tick: () => Sound.stream(0),
  scale: y => 138 + (y - 430) * .62, sides: [124, 826], strip: edge([[124, 438], [292, 436], [388, 376], [448, 340], [512, 340], [612, 378], [676, 436], [826, 438]]), solids: [], layers: [],
  actors: [maia, { ...stroll("alice", 1, 30, [[190, 456], [260, 446], [160, 470], [190, 456]], "bAlice3", 1), id: "alice", face: true, reach: 44, get stand() { return [this.x + 72, this.y + 8]; }, use: () => UI.say([["alice", G.ch2 === "povo" ? "alF" : "alG"]]) }, stroll("c06", .98, 34, [[470, 350], [440, 384], [500, 372], [486, 348]], "bFbk", 2), stroll("c05", 1, 34, [[790, 500], [700, 462], [770, 452]], "bFbk", 0)]
};
MUSIC.fbk = "pact";
