// Chapter 2, scene 3: Alice's lab in Mesiano, where the wire is soldered, and the hall of FBK in Povo, where MAIA listens to the water.
const LAB_ART = [...["mesiano-lab", "alice-soldering", "fbk-outside", "fbk-corridor", "napo-maia"].map(n => "assets/plates/" + n + ".webp"), S2 + "maia.webp", S2 + "solder-board.webp", S2 + "solder-iron.webp", S2 + "face-maia.webp", S2 + "face-ai.webp", S2 + "face-napo.webp"], DONE2 = ["gate", "alto", "chiuse", "libere", "saputo", "firmato"];

// ---- the soldering: hold to heat, let go in the green. Three points, nothing can be lost.
const Solder = {
  on: false, done: 0, heat: 0, hold: false, msg: "", msgAt: -9, end: null, POINTS: [[.495, .473], [.515, .545], [.535, .618]], ZONES: [[.55, .8], [.62, .84], [.5, .7]],
  start(end) { Object.assign(this, { on: true, done: 0, heat: 0, hold: false, msg: "", msgAt: -9, end, last: performance.now() }); UI.panel = true; scene.closeup = Solder.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  say(k) { this.msg = k; this.msgAt = scene.time; },
  update(dt) { if (this.done > 2) return; if (this.hold) { this.heat += dt * .46; if (Math.random() < dt * 9) Sound.noise(3200, .06, .02, 0, null, 3); if (this.heat >= 1) { this.hold = false; this.heat = .25; this.say("soHot"); Sound.jingle(false); } } else this.heat = Math.max(0, this.heat - dt * .8); },
  release() { if (!this.hold) return; this.hold = false; const [a, b] = this.ZONES[this.done] || [2, 2]; if (this.heat >= a && this.heat <= b) { this.done++; this.heat = 0; this.say("soGood"); Sound.ding(); if (this.done === 3) { found(); this.listen(false); setTimeout(() => { this.on = false; UI.panel = false; this.end(); }, 1300); } } else if (this.heat > .08) { this.say(this.heat < a ? "soCold" : "soHot"); Sound.thud(); if (this.heat > b) this.heat = .25; } },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; this.hold = this.done < 3; }; this.up = () => this.release(); this.key = e => { if (![" ", "Enter", "e"].includes(e.key) || (e.target.closest && e.target.closest("button"))) return; e.preventDefault(); if (e.type === "keyup") this.release(); else if (!e.repeat) this.hold = this.done < 3; }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("pointerup", this.up); f("pointercancel", this.up); f("keydown", this.key); f("keyup", this.key);
  },
  draw(x, vw, vh) {
    const D = Solder, T = scene.time, w = Math.min(vw * .84, vh * .72), h = w * .635, zoom = vh > vw ? 2.5 : 2.1, cx = vw / 2, cy = vh * .52, gx = vw / 2 - w / 2 + .515 * w, gy = vh * .58 - h / 2 + .545 * h, P = D.POINTS.map(([p, q]) => [cx + (p - .515) * w * zoom, cy + (q - .545) * h * zoom]);
    x.save(); x.translate(cx, cy); x.scale(zoom, zoom); x.translate(-gx, -gy); c2.wire(x, vw, vh, true); x.restore(); x.lineCap = "round"; const u = w * zoom / 400;
    for (let n = 0; n < 2; n++) if (D.done > n) for (const [c, z] of [["#101018", 9], ["#e0503c", 6]]) { x.strokeStyle = c; x.lineWidth = z * u; x.beginPath(); x.moveTo(...P[n]); x.lineTo(...P[n + 1]); x.stroke(); }
    P.forEach(([a, b], n) => { const now = n === D.done, hot = now ? D.heat : 0; if (n < D.done) { x.fillStyle = "#4b5064"; x.beginPath(); x.arc(a, b + 1.5 * u, 9 * u, 0, 7); x.fill(); x.fillStyle = "#c9d0de"; x.beginPath(); x.arc(a, b, 8 * u, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(a - 2.5 * u, b - 3 * u, 2.4 * u, 0, 7); x.fill(); } else { if (now) scene.glow(a, b, (22 + hot * 34) * u, .35 + hot * .6, hot > .4 ? "255,190,90" : "160,235,255"); x.strokeStyle = now ? "#f4c542" : "rgba(255,255,255,.5)"; x.lineWidth = 2.5; x.setLineDash([5, 5]); x.beginPath(); x.arc(a, b, (10 + (now ? Math.sin(T * 5) : 0)) * u, 0, 7); x.stroke(); x.setLineDash([]); if (now && hot > .15) { x.fillStyle = `rgba(${200 + hot * 55},${200 - hot * 40},${210 - hot * 130},.95)`; x.beginPath(); x.arc(a, b, (3 + hot * 5) * u, 0, 7); x.fill(); } } });
    // the iron, from the right, and its smoke
    const [tx, ty] = P[Math.min(2, D.done)], off = D.hold ? 0 : 26 * u, ax = tx + off * .8, ay = ty - off; x.save(); x.translate(ax, ay); x.rotate(-.62); const iron = scene.img(S2 + "solder-iron.webp"); if (iron.complete && iron.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(iron, 0, -60 * .33 * u, 1020 * .33 * u, 138 * .33 * u); } if (D.heat > .2) scene.glow(6 * u, 0, (10 + D.heat * 16) * u, D.heat, "255,190,90"); x.restore();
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
  verse(end) { this.done = 2; UI.panel = true; scene.closeup = Decode.draw; Sound.magic(); Song.play("B", () => setTimeout(() => { UI.panel = false; Sound.music("maia"); end(); }, 1900)); },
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
  goal: () => G.ch2 === "lab" ? "oSolder" : G.ch2 === "mem" ? "oWho" : G.ch2 === "alto" ? "oAlto" : G.place !== "fbk" ? "oBack3" : !G.maiaSeen ? (G.asked ? "oNapo" : "oMaia") : !G.woke ? "oWake" : G.solved ? "oBugs" : "oTalk",
  begin() { panel(null); G.end = false; G.travel = false; G.ch2 = "lab"; save(); if (G.place !== "river") return go("river"); c3.lab(); },
  lab() {
    const tall = scene.vh > scene.vw; scene.closeup = null; scene.eyes = false; hud(); Sound.stream(0); Sound.music("maia"); scene.full = { src: "assets/plates/mesiano-lab.webp", from: tall ? [.85, .5, 1] : [.62, .5, 1], to: tall ? [.86, .55, 1.12] : [.74, .56, 1.25], secs: 6, up: true, over: c3.people };
    UI.say([["alice", "la1"], ["jamie", "la2"]], () => { c3.bench(); UI.say([["alice", "la3"], ["alice", "la4"]], () => Solder.start(() => { scene.closeup = Listen.tablet; Listen.sound(); UI.say([["alice", "lb1"], ["jamie", "lb2"], ["alice", "lb3"], ["jamie", "lb4"], ["alice", "lbA"]], () => { Sound.click(); c3.chat = []; scene.closeup = c3.laptop; UI.say([["ai", "ai1"], ["alice", "lb5"], ["ai", "ai2"], ["alice", "lb6"], ["ai", "ai3"], ["ai", "ai4"], ["jamie", "lb7"], ["ai", "ai5"], ["ai", "ai6"], ["alice", "lb8"], ["jamie", "lb9"]], () => { scene.closeup = null; set({ ch2: "mem" }); c3.travel(); }); }); })); });
  },
  // The laptop: what Alice and the AI say to each other stays on the screen.
  chat: [],
  laptop(x, vw, vh) {
    const q = UI.queue[0], w = Math.min(vw - 20, 620), h = Math.min(vh * .6, 380), a = (vw - w) / 2, b = vh * .56 - h / 2; if (q && ["ai1", "lb5", "ai2", "lb6", "ai3", "ai4", "ai5", "ai6"].includes(q[1]) && !c3.chat.includes(q[1])) c3.chat.push(q[1]); x.fillStyle = "#120e26"; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, b + h / 2, w * .7, .25, "190,205,255");
    x.fillStyle = "#3b4158"; x.beginPath(); x.roundRect(a - 10, b - 10, w + 20, h + 22, 12); x.fill(); x.fillStyle = "#5d6582"; x.beginPath(); x.moveTo(a - 34, b + h + 34); x.lineTo(a + w + 34, b + h + 34); x.lineTo(a + w + 10, b + h + 12); x.lineTo(a - 10, b + h + 12); x.fill(); x.fillStyle = "#f4f6fc"; x.fillRect(a, b, w, h); x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
    x.font = "15px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "top"; const boxes = c3.chat.map(k => { const ai = k[0] === "a", out = []; let l = ""; for (const v of t(k).split(" ")) { if (l && x.measureText(l + " " + v).width > w * .66) { out.push(l); l = v; } else l = l ? l + " " + v : v; } out.push(l); return { ai, out, w: Math.max(...out.map(s => x.measureText(s).width)) + 24, h: out.length * 20 + 14 }; });
    let y = b + h - 12; for (const m of boxes.reverse()) { y -= m.h; const X = m.ai ? a + 14 : a + w - 14 - m.w; x.fillStyle = m.ai ? "#e3e7f5" : "#f4c542"; x.beginPath(); x.roundRect(X, y, m.w, m.h, 10); x.fill(); x.fillStyle = "#221836"; m.out.forEach((s, n) => x.fillText(s, X + 12, y + 8 + n * 20)); y -= 8; } x.restore();
  },
  // Alice at the bench, the iron in her hand: smoke and sparks move.
  bench() { const tall = scene.vh > scene.vw; Sound.click(); scene.full = { src: "assets/plates/alice-soldering.webp", from: tall ? [.6, .5, 1] : [.5, .55, 1.02], to: tall ? [.52, .5, 1.12] : [.5, .62, 1.22], secs: 7, up: true, over: c3.sparks }; },
  sparks(x, at, w) { const T = scene.time, k = w / 1600, [a, b] = at(.427, .727); scene.glow(a, b, (46 + Math.sin(T * 21) * 9) * k, .55, "255,210,120"); for (let n = 0; n < 9; n++) { const q = (T * 1.5 + n * .37) % 1, d = n * 2.4; x.fillStyle = `rgba(255,${200 + n * 5},130,${(1 - q).toFixed(2)})`; x.fillRect(a + Math.cos(d) * q * 62 * k, b - Math.abs(Math.sin(d)) * q * 58 * k + q * q * 40 * k, 4 * k, 4 * k); } },
  people(x, at, w) { const k = w / 1180, T = scene.time, put = (n, u, v, h) => { const i = scene.img(S2 + n + ".webp"); if (!i.complete || !i.naturalWidth) return; const [a, b] = at(u, v), hh = (h + Math.sin(T * 2.2 + u * 40) * 1.2) * k, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); }; put("jamie-right-1", .835, .83, 176); put("salvanel-right-1", .872, .87, 104); put("alice-left-1", .905, .82, 184); },
  // From above to Villa Gherta, a stretch of via dei Valoni on foot, from above again to Povo.
  travel() { Hill.walk("fbk", 0, Hill.HALT, c3.valoni); },
  valoni() {
    const tall = scene.vh > scene.vw; scene.closeup = null; scene.eyes = false; hud(); Sound.stream(0); Sound.music("maia"); scene.full = { src: "assets/plates/valoni-road.webp", from: tall ? [.3, .5, 1] : [.4, .7, 1.12], to: tall ? [.56, .5, 1] : [.56, .7, 1.12], secs: 13, up: true, over: c5.valoni };
    UI.say([["jamie", "va1"], ["alice", "va2"], ["salvanel", "va3"]], c3.villa);
  },
  // Villa Gherta, on via dei Valoni: they come along the drive, stop, and look up. The Salvanèl knows the garden.
  villa() {
    const tall = scene.vh > scene.vw, g = GUIDE.gherta; scene.closeup = null; scene.eyes = false; hud(); scene.full = { src: "assets/plates/villa-gherta.webp", from: tall ? [.22, .5, 1] : [.42, .75, 1.14], to: tall ? [.36, .5, 1] : [.44, .6, 1.04], secs: 11, up: true, over: c3.drive };
    UI.say([["jamie", "vg1"], ["alice", "vg2"], ...g.it.map((v, i) => ["guide", [v, g.en[i]]]), ["salvanel", "vg3"]], () => { if (!G.guide.includes("gherta")) { found(); set({ guide: [...G.guide, "gherta"] }); } Hill.walk("fbk", Hill.HALT, 1, c3.outside); });
  },
  drive(x, at, w) {
    const k = w / 1600, T = scene.time - scene.full.t0; for (const [n, end, v, size] of [["alice", 505, 872, 1.04], ["jamie", 395, 862, 1], ["salvanel", 300, 870, .62]]) {
      const go = Math.min(1, T / 6.5), e = go < 1 ? go : 1, u = end - 620 + 620 * e, y = v - (end - u) * .09, i = scene.img(S2 + n + "-" + (go < 1 ? "right-" + (1 + Math.floor(T * 7) % 3) : "back-1") + ".webp"); if (!i.complete || !i.naturalWidth) continue;
      const [a, b] = at(u / 1600, y / 900), hh = (122 + (y - 870) * .35) * size * k * (go < 1 ? 1 : 1 + Math.sin(scene.time * 2.4 + end) * .006), ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(6,4,24,.5)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh);
    }
    const [a, b] = at(566 / 1600, 700 / 900); scene.glow(a, b, 130 * k, .16 + Math.sin(scene.time * 2.1) * .03, "255,196,110"); // the lamp at the door
  },
  outside() {
    const tall = scene.vh > scene.vw, g = GUIDE.fbk; scene.closeup = null; scene.eyes = false; hud(); Sound.stream(0); Sound.music("maia"); scene.full = { src: "assets/plates/fbk-outside.webp", from: tall ? [.66, .5, 1] : [.5, .5, 1], to: tall ? [.42, .9, 1.9] : [.44, .9, 2.3], secs: 9, up: true, over: c3.arrive };
    UI.say(g.it.map((v, i) => ["guide", [v, g.en[i]]]), () => { found(); c3.spot(); G.guide = G.guide.includes("fbk") ? G.guide : [...G.guide, "fbk"]; set({ ch2: "povo" }); go("fbk", "wPovo"); });
  },
  // The three of them cross the forecourt towards the lights.
  // Researchers on their way home: [who, from x, to x, y, height, seconds to cross, start], or standing when the two x are the same.
  PASSERS: [["r24", 262, 262, 838, 30.5, 0, 0], ["r28", 281, 281, 841, 30.9, 0, 0], ["r25", 640, 250, 846, 31.5, 17, .1], ["r16", 664, 664, 852, 32.2, 0, 0], ["r11", 1640, 800, 862, 33.5, 24, .1], ["r26", 1130, 700, 868, 34.2, 19, .1], ["r14", 1600, 960, 873, 34.9, 20, .2], ["r20", 760, 1660, 878, 35.5, 23, .1], ["r19", 700, 1660, 886, 36.5, 26, .3]],
  passers(x, at, list, W, H, k, t0) { const T = scene.time - t0; [...list].sort((a, b) => a[3] - b[3]).forEach(([who, from, to, v, h, secs, start], n) => { const i = scene.img("assets/sprites/people/" + who + ".webp"); if (!i.complete || !i.naturalWidth) return; const q = secs ? start + T / secs : 0; if (q > 1) return; const [a, b] = at((from + (to - from) * q) / W, v / H), hh = h * k, ww = hh * .64, row = secs ? (to < from ? 2 : 3) : 0, col = secs ? [0, 1, 0, 2][Math.floor(T * 6 + n) % 4] : 0; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .36, hh * .045, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; x.drawImage(i, col * 128, row * 200, 128, 200, a - ww / 2, b - hh, ww, hh); }); },
  // Heights follow the lamp posts and the floors of the building: 37 px at the bottom, 18 at the door.
  // Along the lower path, then up between the two buildings: [x, y, height].
  PATH: [[1120, 893, 37.4], [830, 872, 34.8], [620, 842, 31.0], [505, 824, 28.8], [560, 790, 24.5], [640, 758, 20.5], [696, 738, 18.0]],
  arrive(x, at, w) {
    const k = w / 1600, T = scene.time, t0 = scene.full.t0, P = c3.PATH; for (const [a, b, r] of [[113, 740, 60], [360, 745, 60], [768, 757, 70], [727, 796, 70], [1537, 777, 110], [1074, 742, 80]]) { const [u, v] = at(a / 1600, b / 900); scene.glow(u, v, r * k, .2 + Math.sin(T * 2.1 + a) * .05, "255,190,110"); }
    c3.passers(x, at, c3.PASSERS, 1600, 900, k, t0);
    const put = (n, late, tall) => { const q = Math.max(0, Math.min(1, (T - t0 - late) / 15)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(q)), e = q - i, m = P[i].map((v, z) => v + (P[i + 1][z] - v) * e), dir = q >= P.length - 1 ? "back" : P[i + 1][0] > P[i][0] ? "right" : "left", f = q < P.length - 1 && T - t0 > late ? 1 + Math.floor(T * 7) % 3 : 1, s = scene.img(S2 + n + "-" + dir + "-" + f + ".webp"); if (!s.complete || !s.naturalWidth) return; const [a, b] = at((m[0] + (q ? 0 : late * 34)) / 1600, m[1] / 900), hh = m[2] * tall * k, ww = hh * s.naturalWidth / s.naturalHeight; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(a, b, ww * .4, hh * .05, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; x.drawImage(s, a - ww / 2, b - hh, ww, hh); };
    put("alice", 0, 1.04); put("jamie", .9, 1); put("salvanel", 1.7, .62);
  },
  // The player works out the place from the words.
  where() { const no = k => () => UI.say([["alice", k]], c3.where); UI.ask("alice", "mq7", [["wh1", no("wn1")], ["wh2", () => { found(); UI.say([["alice", "mq8"], ["maia", "mq9"], ["salvanel", "mq10"], ["jamie", "mq11"], ["maia", "mq12"], ["jamie", "mq13"]], () => Bugs.offer(c3.sleep)); }], ["wh3", no("wn3")]]); },
  sleep() { UI.say([["maia", "mq14"]], () => { Sound.off(); set({ ch2: "alto" }); setTimeout(c4.begin, 700); }); },
  // Napo knows MAIA: three questions, in any order. Without him nobody would think of waking her.
  told: [],
  napo() {
    if (G.ch2 !== "povo") return UI.say([["napo", "np6"]]); if (G.woke) return UI.say([["napo", "np5"]]); if (G.maiaSeen) return UI.say([["napo", "np4"]]);
    c3.told = []; UI.say([["napo", "np1"]], () => { c3.sit("napo"); c3.questions(); });
  },
  // The large picture: Napo sits on the floor and tells the story. On an upright screen the view goes from him to MAIA and back.
  sit(who) { const tall = scene.vh > scene.vw, u = who === "napo" ? .665 : .335, was = scene.full && tall ? c3.seat : u; scene.eyes = false; c3.seat = u; if (!tall && scene.full) return; scene.full = { src: "assets/plates/napo-maia.webp", from: tall ? [was, .6, 1] : [.5, .5, 1], to: tall ? [u, .6, 1.02] : [.5, .62, 1.14], secs: tall ? 2.2 : 14, up: true, over: c3.alive }; },
  alive(x, at, w) {
    const T = scene.time, k = w / 1920, box = (a, b, c, d, color) => { const [u, v] = at(a / 1920, b / 1080); x.fillStyle = color; x.fillRect(u, v, (c - a) * k + .5, (d - b) * k + .5); }, line = UI.queue.length ? UI.queue[0] : ["", ""], says = line[0] === "napo" && UI.shown < UI.text.length;
    if (T % 3.7 < .13) { box(1268, 661, 1286, 679, "#fec583"); box(1267, 674, 1285, 677, "#2a1c20"); box(1306, 666, 1338, 685, "#fec583"); box(1307, 679, 1336, 683, "#2a1c20"); }
    if (says && Math.sin(T * 17) > -.1) { box(1284, 709, 1311, 719, "#7a1f1c"); box(1287, 709, 1308, 712, "#f6ead8"); }
    for (const [a, b, r] of [[388, 583, 120], [1512, 581, 120], [773, 223, 150], [1180, 293, 130]]) { const [u, v] = at(a / 1920, b / 1080); scene.glow(u, v, r * k, .16 + Math.sin(T * 2.3 + a) * .05, a === 388 || a === 1512 ? "160,205,255" : "255,215,140"); }
    for (let n = 0; n < 26; n++) { const q = (T * .03 + n * .618) % 1, [u, v] = at((420 + (n * 137) % 1080 + Math.sin(T * .5 + n) * 14) / 1920, (980 - q * 640) / 1080); x.fillStyle = `rgba(255,236,200,${(Math.sin(q * Math.PI) * .5).toFixed(2)})`; x.fillRect(u, v, 2.5 * k + .6, 2.5 * k + .6); }
  },
  questions() {
    const g = GUIDE.maia, said = (k, lines) => [k, () => { c3.sit(k === "nqHow" ? "napo" : "maia"); UI.say(lines, () => { c3.told.push(k); c3.sit("napo"); c3.questions(); }); }], left = [said("nqWho", [["napo", "nw1"], ["napo", "nw2"], ["napo", "nw2b"], ["napo", "nw3"]]), said("nqWhy", [["napo", "ny1"], ["alice", "ms4"]]), said("nqHow", [["napo", "naHow1"], ["napo", "naHow2"], ["salvanel", "ms5"]])].filter(o => !c3.told.includes(o[0]));
    if (left.length) return UI.ask("napo", "np2", left); found(); set({ asked: true, maiaSeen: true, guide: G.guide.includes("maia") ? G.guide : [...G.guide, "maia"] }); UI.say([["napo", "np3"]], () => { scene.full = null; });
  },
  // MAIA has been still for years. Only the eyes of the Salvanèl see the little light that is left.
  asleep() {
    if (!G.maiaSeen) return UI.say(G.asked ? [["jamie", "naAsk"]] : [["jamie", "ms1"], ["alice", "naAsk"]], () => { // first somebody has to tell them about her
      // On an upright phone Napo is just out of the picture, behind MAIA: a few steps bring him in. The next time Jamie goes straight to him.
      const n = scene.actors.find(a => a.id === "napo"); if (n && G.asked) scene.target = { actor: n }; else if (n && n.x > scene.cam + scene.vw - 30) scene.target = { x: 570, y: 502 }; set({ asked: true });
    });
    if (!scene.eyes) return UI.say([["alice", "ms6"], ["salvanel", "ms5"]]);
    UI.say([["jamie", "mw1"], ["salvanel", "mw2"]], () => { look(false); Boot.start(() => { set({ woke: true }); UI.say([["jamie", "mw3"], ["alice", "mw4"], ["napo", "np7"], ["salvanel", "mw5"]], c3.talk); }); });
  },
  talk() {
    if (G.ch2 !== "povo") return Bugs.again(); if (!G.woke) return c3.asleep(); if (G.solved) return Bugs.offer(c3.sleep); if (G.counted) return c3.where(); const ask = then => UI.say([["maia", then], ["salvanel", "mm3"], ["maia", "mm4"], ["alice", "mm5"], ["maia", "mm6"], ["jamie", "mm7"], ["maia", "mm8"]], () => Decode.start(() => UI.say([["jamie", "mq1"], ["maia", "mq2"], ["alice", "mq3"], ["maia", "mq4"], ["maia", "mq5"]], () => Decode.verse(() => UI.say([["alice", "mq6"]], () => { scene.closeup = null; set({ counted: true }); c3.where(); })))));
    UI.say([["maia", "mm1"]], () => UI.ask("maia", "mm2", [["maYes", () => ask("mmYes")], ["maNo", () => ask("mmNo")]]));
  }
};
if (["povo", "alto"].includes(G.ch2)) c3.spot();

// ---- MAIA wakes up: the breath of the Salvanèl, a modem with the battery disconnected, a screen of 1988
const Boot = {
  on: false, at: 0, end: null, lines: [],
  start(end) { Object.assign(this, { on: true, at: scene.time, end, lines: t("bootText").split("|") }); UI.panel = true; Sound.music(null); Sound.magic(); scene.closeup = Boot.draw; this.id = setTimeout(() => Sound.modem(), 1900); this.over = setTimeout(() => this.stop(), 11800); if (!this.skip) this.skip = e => { if (scene.time - this.at > 2.5 && !(e.target.closest && e.target.closest("button")) && (e.type === "pointerdown" || (!e.repeat && [" ", "Enter", "e"].includes(e.key)))) { e.preventDefault(); this.stop(); } }; addEventListener("pointerdown", this.skip); addEventListener("keydown", this.skip); },
  stop() { if (!this.on) return; this.on = false; clearTimeout(this.id); clearTimeout(this.over); removeEventListener("pointerdown", this.skip); removeEventListener("keydown", this.skip); Sound.modem(false); Sound.ding(); setTimeout(() => { scene.closeup = null; UI.panel = false; Sound.music("maia"); this.end(); }, 50); },
  draw(x, vw, vh) {
    const D = Boot, T = scene.time, q = T - D.at, tall = vh > vw, i = scene.img("assets/plates/fbk-corridor.webp"), s = Math.max(vw / 700, vh / 500), h = tall ? vw * .62 : vh * .62, a = tall ? vw / 2 : vw * .24, b = tall ? vh * .46 : vh * .86, on = q > 9.4 || (q > 2 && Math.sin(T * 23) * Math.sin(T * 7) > .55); x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) x.drawImage(i, 800 - vw / s / 2, 330, vw / s, vh / s, 0, 0, vw, vh); x.fillStyle = "rgba(10,8,34,.72)"; x.fillRect(0, 0, vw, vh);
    drawMaia(x, a, b, h, 0, on); for (let n = 0; n < 34; n++) { const p = (q * .42 + n * .618) % 1, r = h * (.95 - p * .85), g = n * 2.4 + q * 2.6 + p * 5, k = Math.max(0, Math.min(1, q * 1.4)) * (q < 3 ? 1 : .3); x.fillStyle = n % 3 ? `rgba(255,214,110,${(k * p).toFixed(2)})` : `rgba(160,240,215,${(k * p).toFixed(2)})`; x.fillRect(a + Math.cos(g) * r * .8, b - h * .5 + Math.sin(g) * r * .5, 4, 4); } scene.glow(a, b - h * .5, h * .5, Math.min(.5, q * .2), "255,214,110");
    if (q < 1.7) return; const w = tall ? vw - 24 : vw * .5, X = tall ? 12 : vw * .46, y0 = tall ? vh * .54 : vh * .2, H = tall ? vh * .38 : vh * .62, f = Math.min(tall ? 13 : 18, w / 30, (H - 36) / D.lines.length / 1.45), left = Math.max(0, q - 2) * 26; x.fillStyle = "#04140c"; x.strokeStyle = "#6d6a7c"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, y0, w, H, 14); x.fill(); x.stroke(); x.font = f + 'px "Courier New", Courier, monospace'; x.textAlign = "left"; x.textBaseline = "top"; x.fillStyle = "#6dff9d"; x.shadowColor = "#2bff7a"; x.shadowBlur = 6;
    let c = left; D.lines.forEach((l, n) => { if (c <= 0) return; const v = l.slice(0, Math.floor(c)); x.fillText(v + (c < l.length && T % .4 < .25 ? "█" : ""), X + 18, y0 + 18 + n * f * 1.45, w - 34); c -= l.length + 4; }); x.shadowBlur = 0; x.fillStyle = "rgba(0,0,0,.16)"; for (let y = y0 + 4; y < y0 + H - 4; y += 4) x.fillRect(X + 4, y, w - 8, 1.5);
  }
};

// MAIA on her wheels: still for years; once awake she goes up and down the corridor, stops, listens.
const maia = { id: "maia", sprite: "c06", size: 1, pulse: 2, x: 520, y: 446, step: 0, dir: "front", face: false, reach: 74, get stand() { return [this.x - 66, this.y + 30]; }, wait: 2, to: 520, use: () => c3.talk(),
  tick(dt) { if (UI.busy() || !G.woke || G.ch2 !== "povo") { this.moving = false; return; } const d = this.to - this.x, near = Math.hypot(scene.player.x - this.x, scene.player.y - this.y) < 100; if (Math.abs(d) < 3 || near) { this.moving = false; if ((this.wait -= dt) < 0 && !near) { this.wait = 2 + Math.random() * 3; this.to = 380 + Math.random() * 170; } } else { this.moving = true; this.x += Math.sign(d) * 26 * dt; } barkNear(this, "bMaia", 240); },
  paint(x, o, h) { const T = scene.time, talk = UI.queue.length && UI.queue[0][0] === "maia", lit = G.woke && G.ch2 === "povo" && (talk ? Math.sin(T * 12) > -.2 : (T % 3) < .5); drawMaia(x, o.x, o.y + (o.moving ? Math.sin(T * 22) * .6 : 0), h * .86, o.moving ? (this.to < o.x ? 2 : 3) : 0, lit, o.moving ? Math.sin(T * 5) * .01 : 0); }
};
// Four rows (front, back, left, right), two columns (still, lights on). Feet at x, y.
function drawMaia(x, a, b, h, row, lit, lean = 0) { const i = scene.img(S2 + "maia.webp"); if (!i.complete || !i.naturalWidth) return; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(a, b - 2, h * .42, h * .06, 0, 0, 7); x.fill(); x.save(); x.translate(a, b); x.rotate(lean); x.imageSmoothingEnabled = true; x.drawImage(i, lit ? 240 : 0, row * 240, 240, 240, -h / 2, -h, h, h); x.restore(); if (lit) scene.glow(a, b - h * .84, h * .3, .3, "255,215,120"); }
PLACES.fbk = {
  plate: P + "fbk-corridor.webp", zoom: 1.02, light: "rgba(40,34,90,.06)", start: { x: 250, y: 486, dir: "right" }, also: [...LAB_ART, ...c3.PASSERS.map(p => "assets/sprites/people/" + p[0] + ".webp"), ...["face-alice", "face-guide", "alice-talk", "jamie-talk"].map(n => S2 + n + ".webp"), ...[1, 2, 3].flatMap(f => ["jamie", "alice", "salvanel"].map(n => S2 + n + "-back-" + f + ".webp"))], tick: () => Sound.stream(0), secret(x, s) { if (G.woke) return; const k = .5 + Math.sin(s.time * 2) * .3; s.glow(maia.x, maia.y - 74, 30, k, "255,214,110"); s.glow(maia.x, maia.y - 74, 9, 1, "255,240,190"); },
  scale: y => 138 + (y - 430) * .62, sides: [124, 826], strip: edge([[124, 438], [292, 436], [388, 376], [448, 340], [512, 340], [612, 378], [676, 436], [826, 438]]), solids: [], layers: [],
  actors: [maia, { id: "napo", sprite: "napo", size: 1.03, x: 654, y: 452, dir: "left", face: true, pulse: 2, reach: 70, get stand() { return [this.x - (scene.vh > scene.vw ? 52 : 72), this.y + 26]; }, use: () => c3.napo(), tick(dt) { if (UI.busy()) return; if (Math.hypot(scene.player.x - this.x, scene.player.y - this.y) > 130) { this.look = (this.look || 2) - dt; if (this.look < 0) { this.look = 2 + Math.random() * 3; this.dir = ["left", "left", "front"][Math.floor(Math.random() * 3)]; } } barkNear(this, "bNapo", 260); } }, { ...stroll("alice", 1, 30, [[190, 456], [260, 446], [160, 470], [190, 456]], "bAlice3", 1), id: "alice", face: true, reach: 44, get stand() { return [this.x + 72, this.y + 8]; }, use: () => UI.say([["alice", G.ch2 === "povo" ? "alF" : "alG"]]) }, ...crowd(["r04", [[470, 350], [440, 384], [500, 372], [486, 348]], 34], ["r22", [[492, 343], [506, 372], [548, 384], [500, 350]], 38], ["r27", [[474, 344], [430, 410], [330, 500]], 40], ["r21", [[806, 506], [788, 478], [808, 462]], 30], ["r16", [[336, 444], [337, 444]]]).map(a => Object.assign(a, { chat() { const say = pick(Math.random() < .35 ? "bFbk" : "research"); scene.barks = scene.barks.filter(b => b.a !== a); scene.bark(a, { toString: () => t(say) }); } }))]
};
MUSIC.fbk = "maia";
