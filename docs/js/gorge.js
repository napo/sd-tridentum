// Chapter 2, scene 4: Ponte Alto at night. The gate, the silent gorge, the drops that play half a song, the Anguana.
const GORGE_ART = [...["ponte-alto-above", "ponte-alto-gorge", "ponte-alto-behind-dry", "ponte-alto-behind-water"].map(n => "assets/plates/" + n + ".webp"), NYMPH, DANCE, ...["bowl", "face-alice", "face-anguana", "face-salvanel", "face-guide", "face-romit", "alice-talk", "jamie-talk", "bird-dipper"].map(n => S2 + n + ".webp")];

// ---- the drops: each one is a note of grandma's half. The bowl goes under them; a missed drop comes back.
const Drops = {
  on: false, tune: [], n: 0, col: 0, y: 0, wait: 0, x: .5, to: .5, keys: {}, msg: "", msgAt: -9, rings: [], end: null, full: 0,
  start(end) { Object.assign(this, { on: true, tune: [...Song.A, ...Song.A], n: 0, y: -1, wait: 1.1, x: .5, to: .5, keys: {}, msg: "", msgAt: -9, rings: [], end, full: 0, last: performance.now() }); this.col = this.tune[0]; scene.eyes = false; hud(); UI.panel = true; Sound.music(null); scene.closeup = Drops.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  at(c) { return .5 + (c - 2) * (scene.vh > scene.vw ? .19 : .13); }, // five places under the ivy, low notes on the left
  update(dt) {
    const d = (this.keys.r || 0) - (this.keys.l || 0); if (d) this.to = Math.max(.08, Math.min(.92, this.x + d * .12)); this.x += Math.max(-1.1 * dt, Math.min(1.1 * dt, (this.to - this.x) * Math.min(1, dt * 12))); if (this.full) return;
    if (this.y < 0) { if ((this.wait -= dt) <= 0) this.y = 0; return; } this.y += dt * (.62 + this.y * .9); if (this.y < 1) return;
    const ok = Math.abs(this.x - this.at(this.col)) * scene.vw < this.size() * .5; this.rings.push({ x: ok ? this.x : this.at(this.col), t: scene.time, ok }); this.msg = ok ? "drGood" : "drMiss"; this.msgAt = scene.time; if (ok) { Song.note(this.col); this.n++; } else Sound.drip(); this.y = -1; this.wait = ok ? .55 : .8;
    if (this.n < this.tune.length) { this.col = this.tune[this.n]; return; } this.full = scene.time; found(); this.listen(false); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1700);
  },
  size() { return Math.min(scene.vw * .3, scene.vh * .24); },
  listen(on) {
    if (!this.move) { const at = e => { const r = scene.c.getBoundingClientRect(); this.to = Math.max(.06, Math.min(.94, (e.clientX - r.left) / r.width)); }; this.move = e => { if (e.pointerType !== "touch" || e.buttons) at(e); }; this.down = e => { if (!(e.target.closest && e.target.closest("button"))) at(e); }; this.key = e => { const k = { arrowleft: "l", a: "l", arrowright: "r", d: "r" }[e.key.toLowerCase()]; if (!k) return; this.keys[k] = e.type === "keydown" ? 1 : 0; e.preventDefault(); }; }
    const f = on ? addEventListener : removeEventListener; f("pointermove", this.move); f("pointerdown", this.down); f("keydown", this.key); f("keyup", this.key);
  },
  draw(x, vw, vh) {
    const D = Drops, T = scene.time, i = scene.img("assets/plates/ponte-alto-gorge.webp"), top = vh * .2, low = vh * .74, w = D.size(), h = w * 78 / 122; x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) { const s = Math.max(vw / 760, vh / 520); x.imageSmoothingEnabled = false; x.drawImage(i, 650 - (vw / s - 760) / 2, 0, vw / s, vh / s, 0, 0, vw, vh); x.imageSmoothingEnabled = true; } x.fillStyle = "rgba(10,8,34,.5)"; x.fillRect(0, 0, vw, vh);
    for (let c = 0; c < 5; c++) { const a = D.at(c) * vw, on = c === D.col && !D.full, swell = on && D.y < 0 ? Math.max(0, 1 - D.wait / .55) : 0; x.strokeStyle = "#2f6a4c"; x.lineWidth = 4; x.lineCap = "round"; x.beginPath(); x.moveTo(a - 5, top - vh * .2); x.quadraticCurveTo(a + 8, top - vh * .1, a, top - 8); x.stroke(); x.fillStyle = "#4d9a68"; for (let n = 0; n < 5; n++) { const q = top - 14 - n * vh * .032, z = n % 2 ? 1 : -1; x.beginPath(); x.ellipse(a + z * 8, q, 9, 5, z * .6 + Math.sin(T * 1.4 + c) * .1, 0, 7); x.fill(); } if (swell) { scene.glow(a, top, 26, .7 * swell); D.bead(x, a, top - 2, 6.5 * swell); } else { x.fillStyle = "rgba(190,235,255,.5)"; x.beginPath(); x.arc(a, top - 3, 2, 0, 7); x.fill(); } }
    x.strokeStyle = "rgba(170,220,255,.3)"; x.lineWidth = 1.5; for (let n = 0; n < 6; n++) { x.beginPath(); x.ellipse(vw * ((n * .37 + .1) % 1), low + h * .5 + (n % 3) * vh * .05, vw * .09, 3, 0, 0, 7); x.stroke(); }
    D.rings = D.rings.filter(r => T - r.t < 1.2); for (const r of D.rings) { const q = (T - r.t) / 1.2; x.strokeStyle = `rgba(${r.ok ? "255,230,150" : "190,225,255"},${(1 - q).toFixed(2)})`; x.lineWidth = 2.5; x.beginPath(); x.ellipse(r.x * vw, low + (r.ok ? -h * .3 : h * .5), w * (.2 + q * .7), w * (.06 + q * .2), 0, 0, 7); x.stroke(); }
    const b = scene.img(S2 + "bowl.webp"), a = D.x * vw, lv = D.n / D.tune.length; scene.glow(a, low, w * (.6 + lv * .4), .2 + lv * .35, D.full ? "255,225,140" : "150,225,255"); if (b.complete && b.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(b, a - w / 2, low - h / 2, w, h); x.imageSmoothingEnabled = true; const cy = low - h * .235; x.fillStyle = "#5c3820"; x.beginPath(); x.ellipse(a, cy, w * .4, h * .14, 0, 0, 7); x.fill(); if (lv) { x.fillStyle = "#4b93cc"; x.beginPath(); x.ellipse(a, cy + h * .06 * (1 - lv), w * (.22 + .16 * lv), h * (.05 + .07 * lv), 0, 0, 7); x.fill(); } }
    if (D.y >= 0) { const q = D.at(D.col) * vw, y = top + (low - h * .3 - top) * Math.min(1, D.y); scene.glow(q, y, 22, .6); D.bead(x, q, y, 8); }
    if (T - Song.litAt < .5 && D.rings.length) { x.fillStyle = `rgba(255,240,190,${(1 - (T - Song.litAt) * 2).toFixed(2)})`; x.font = "700 30px serif"; x.textAlign = "center"; x.fillText("♪", a + w * .3, low - h - (T - Song.litAt) * 50); }
    sign(x, vw, vh - 48, D.full ? t("drEnd") : T - D.msgAt < .9 ? t(D.msg) : t("drHelp") + "  " + D.n + "/" + D.tune.length, !!D.full);
  },
  bead(x, a, b, r) { x.fillStyle = "#c9efff"; x.strokeStyle = "#f4fdff"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(a, b - r * 1.9); x.bezierCurveTo(a + r * .5, b - r * .8, a + r, b - r * .3, a + r, b + r * .2); x.arc(a, b + r * .2, r, 0, Math.PI); x.bezierCurveTo(a - r, b - r * .3, a - r * .5, b - r * .8, a, b - r * 1.9); x.fill(); x.stroke(); }
};

const STONE = { x: 640, y: 490 }, c4 = {
  STATES: ["sopra", "forra", "acqua", "romito", "chiuse"],
  spot() { c3.spot(); if (!SPOTS.some(s => s[0] === "alto")) SPOTS.push(["alto", ["sopra", "forra", "dietro"], [366, 306]]); },
  goal: () => G.ch2 === "chiuse" ? "oWeir" : G.place === "sopra" ? (G.ch2 === "sopra" ? "oGorge" : "oGorge") : !["forra", "dietro"].includes(G.place) ? "oBack4" : G.ch2 === "romito" ? "oHermit" : G.ch2 !== "acqua" ? "oSilence" : G.place === "dietro" ? "oLeave" : "oBehind",
  aim: () => G.place === "sopra" ? "gate" : G.place === "dietro" ? (G.ch2 === "acqua" ? "stone" : ["forra", "romito"].includes(G.ch2) && "back") : G.place === "forra" && (G.ch2 === "romito" ? "romit" : G.ch2 === "acqua" ? "balcony" : G.ch2 === "forra" && "drops"),
  begin() { panel(null); scene.full = null; G.end = false; G.travel = false; G.ch2 = "sopra"; c4.spot(); save(); go("sopra", "wAlto"); },
  wait: .8, ready(dt, s) { Sound.stream(s.closeup ? 0 : { sopra: .3, forra: .75, dietro: 1 }[G.place] || 0); if (s.moving || UI.busy() || open || s.full) return false; if ((c4.wait -= dt) > 0) return false; c4.wait = .8; return true; },
  above(dt, s) { if (c4.ready(dt, s) && G.ch2 === "sopra" && !G.quiet) UI.say([["alice", "ga1"], ["alice", "ga2"], ["jamie", "ga3"], ["alice", "ga4"]], () => set({ quiet: true })); },
  gate() { if (G.ch2 !== "sopra") return go("forra"); UI.say([["jamie", "gt1"], ["salvanel", "gt1b"], ["alice", "gt2"], ["jamie", "gt3"], ["alice", "gt4"], ["alice", "gt5"]], () => { Sound.click(); Sound.thud(); found(); set({ ch2: "forra" }); go("forra"); }); },
  shoes() { UI.say([["alice", "sh1"], ["jamie", "sh2"], ["salvanel", "sh3"]], () => { if (!G.shoes) { found(); set({ shoes: true }); } }); },
  below(dt, s) { // three knocks, every now and then
    if ((c4.tock = (c4.tock || 2) - dt) < 0) { c4.tock = 6.5; c4.tockAt = s.time; if (G.ch2 === "forra" && !UI.panel) for (let n = 0; n < 3; n++) setTimeout(() => { if (G.place === "forra") Sound.drip(); }, n * 620); }
    if (c4.ready(dt, s) && G.ch2 === "forra" && !G.knocks) UI.say([["jamie", "fo1"], ["alice", "fo2"], ["jamie", "fo3"], ["alice", "fo4"]], () => set({ knocks: true })); },
  drops() { if (G.ch2 !== "forra") return UI.say([["jamie", "dr6"]]); UI.say([["jamie", "dr1"], ["salvanel", "dr2"], ["jamie", "dr3"]], () => Drops.start(() => { set({ ch2: "acqua" }); Sound.music("gorge"); UI.say([["jamie", "dr4"], ["alice", "dr5"]]); })); },
  stone() {
    if (G.ch2 === "forra") return UI.say([["jamie", "pi1"], ["salvanel", "pi2"]]); if (G.ch2 !== "acqua") return; UI.say([["jamie", "pi1"], ["salvanel", "pi2"], ["jamie", "pi3"]], () => { c4.left = scene.time; UI.panel = true; Sound.music(null); Sound.magic(); setTimeout(() => { UI.panel = false; c4.mem = .1; scene.closeup = c4.nymph; Sound.music("water"); UI.say([["anguana", "nn1"], ["jamie", "nn2"], ["anguana", "nn3"], ["anguana", "nn4"], ["jamie", "nn5"], ["anguana", "nn6"], ["jamie", "nn7"], ["anguana", "nn8"], ["jamie", "nn9"], ["anguana", "nn9b"], ["jamie", "nn9c"], ["anguana", "nn10"]], () => { scene.closeup = null; c4.left = 0; found(); UI.say([["alice", "af1"], ["jamie", "af2"], ["alice", "af3"], ["jamie", "af4"]], () => set({ ch2: "romito" })); }); }, 2600); });
  },
  // The hermit of the legend of Ponte Alto: once a brigand, saved by a friar. He speaks only to those who leave something first.
  romit() {
    const end = () => { found(); set({ ch2: "chiuse", end: true }); setTimeout(() => panel("end"), 1100); }, back = k => () => UI.say([["romit", k]], ask), ask = () => UI.ask("jamie", "he4", [["heAsk", back("heA")], ["heBread", () => { Sound.thud(); UI.say([["jamie", "he5"], ["romit", "he6"], ["romit", "he7"], ["romit", "he8"], ["romit", "he9"], ["jamie", "he10"], ["romit", "he11"], ["romit", "he12"], ["romit", "he13"], ["alice", "af5"], ["jamie", "af5b"], ["alice", "af6"], ["alice", "af7"]], end); }], ["heGuard", back("heG")]]);
    UI.say([["romit", "he1"], ["salvanel", "he2"], ["jamie", "he3"], ["alice", "he3b"]], ask);
  },
  // Water that falls: short bright lines inside a shape
  falls(x, T, shape, k, a, b, top, low, len) { x.save(); x.beginPath(); shape.forEach(([p, q], n) => n ? x.lineTo(p, q) : x.moveTo(p, q)); x.clip(); x.fillStyle = "#e6f3ff"; for (let n = 0; n < k; n++) { const q = (T * (1.05 + n % 5 * .12) + n * .618) % 1; x.globalAlpha = .5 * Math.sin(q * Math.PI); x.fillRect(a + (n * 97.3) % (b - a), top + q * q * (low - top), 1.6, len); } x.restore(); },
  // The Anguana over the dark water: paler than the ones in town, she has little water left. Her sisters are lights behind the rock.
  nymph(x, vw, vh) {
    const T = scene.time, i = scene.img("assets/plates/ponte-alto-behind-dry.webp"), wet = scene.img(c4.WATER), n = scene.img(NYMPH), talk = UI.queue.length && UI.queue[0][0] === "anguana", s = Math.max(vw / 1100, vh / 700), sx = Math.max(0, Math.min(1600 - vw / s, 1080 - vw / s / 2)), h = vh * (vh > vw ? .56 : .72), w = h * 322 / 420, a = vw * .52 + Math.sin(T * .7) * 8, b = vh * .96 + Math.sin(T * 1.1) * 7; x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, sx, 60, vw / s, vh / s, 0, 0, vw, vh); x.imageSmoothingEnabled = true; }
    // the waterfall, and the curtain that opens around her
    const now = UI.queue.length && UI.queue[0][1]; c4.mem += ((now && now !== "nn10" ? 1 : .15) - c4.mem) * .035; if (wet.complete && wet.naturalWidth) { const o = c4.mem * vw * (vh > vw ? .42 : .24); x.save(); x.beginPath(); x.rect(0, 0, vw, vh); x.moveTo(a - o * .5, 0); for (let k = 0; k <= 24; k++) x.lineTo(a - o * (.55 + .45 * Math.sin(k / 24 * Math.PI * .6)) + Math.sin(T * 5 + k * 1.9) * 7, vh * k / 24); for (let k = 24; k >= 0; k--) x.lineTo(a + o * (.55 + .45 * Math.sin(k / 24 * Math.PI * .6)) + Math.sin(T * 4.6 + k * 2.3) * 7, vh * k / 24); x.closePath(); x.clip("evenodd"); x.imageSmoothingEnabled = false; x.drawImage(wet, sx, 60, vw / s, vh / s, 0, 0, vw, vh); x.imageSmoothingEnabled = true; for (let k = 0; k < 46; k++) { const q = (T * (1.1 + k % 5 * .13) + k * .618) % 1, X = (780 + (k * 97) % 640 - sx) * s; x.globalAlpha = .5 * Math.sin(q * Math.PI); x.fillStyle = "#e4f0ff"; x.fillRect(X, (180 + q * 400 - 60) * s, 2.5, 26 * s); } x.restore(); x.globalAlpha = 1; }
    x.fillStyle = "rgba(10,8,40,.26)"; x.fillRect(0, 0, vw, vh);
    for (let k = 0; k < 4; k++) scene.glow(vw * (.16 + k * .22) + Math.sin(T * .6 + k * 2) * 14, vh * (.26 + (k % 2) * .08), 20 + Math.sin(T * 1.7 + k) * 7, .32, "160,225,255");
    scene.glow(a, b - h * .5, h * (.62 + Math.sin(T * 1.6) * .04), talk ? .6 : .42, "140,215,255"); x.strokeStyle = "rgba(200,240,255,.35)"; x.lineWidth = 2; for (let k = 0; k < 4; k++) { const q = (T * .22 + k / 4) % 1; x.globalAlpha = 1 - q; x.beginPath(); x.ellipse(a, vh * .95, w * (.25 + q * .8), 7 + q * 22, 0, 0, 7); x.stroke(); } x.globalAlpha = .8 + Math.sin(T * 2.3) * .1; if (n.complete && n.naturalWidth) x.drawImage(n, a - w / 2, b - h, w, h); x.globalAlpha = 1;
    for (let k = 0; k < 14; k++) { const q = (T * .16 + k * .618) % 1; x.fillStyle = `rgba(205,240,255,${(.8 * (1 - q)).toFixed(2)})`; x.beginPath(); x.arc(a + Math.sin(k * 4.7 + T * .5) * w * .7, b - q * h * 1.05, 2.2, 0, 7); x.fill(); }
  },
  lamps(l) { return (x, s) => { l.forEach(([a, b, r], n) => s.glow(a, b, r * (1 + Math.sin(s.time * (5 + n) + n * 2) * .07 + Math.sin(s.time * 11 + n) * .04), .5, "255,185,90")); }; },
  underAbove(x, s) { c4.lit1(x, s); if (G.shoes || G.ch2 === "sopra") for (let n = 0; n < 6; n++) { const a = 360 + n * 9 - (n % 2) * 5, b = 496 - n * 15, z = s.scale(b) / 100; x.save(); x.translate(a, b); x.rotate(.35); x.fillStyle = "rgba(12,8,16,.6)"; x.beginPath(); x.ellipse(0, 0, 3.4 * z, 6.4 * z, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(.6, 8.4 * z, 2.4 * z, 2.8 * z, 0, 0, 7); x.fill(); x.restore(); } },
  underBelow(x, s) {
    const T = s.time; c4.lit2(x, s); c4.falls(x, T, [[424, 60], [462, 34], [470, 60], [412, 140], [420, 190], [458, 190], [458, 330], [448, 450], [352, 440], [346, 380], [384, 150]], 60, 346, 462, 40, 450, 11);
    if (G.ch2 === "forra") for (let n = 0; n < 3; n++) { const q = T - (c4.tockAt === undefined ? -9 : c4.tockAt) - n * .62, a = 296 + n * 11, y0 = 268 + n * 5; if (q > -.5 && q < 0) { x.fillStyle = "#d4f3ff"; x.fillRect(a - 1, y0 + (1 + q * 2) * (424 - y0), 2, 7); } if (q >= 0 && q < 1.3) { x.strokeStyle = `rgba(200,238,255,${(.9 * (1 - q / 1.3)).toFixed(2)})`; x.lineWidth = 1.4; x.beginPath(); x.ellipse(a, 426, 3 + q * 20, 1 + q * 5.5, 0, 0, 7); x.stroke(); } }
    if (["romito", "chiuse"].includes(G.ch2) && (T % 4.3) > .16) for (const a of [231, 241]) { s.glow(a, 204, 9, .7, "255,190,90"); x.fillStyle = "#ffe2a0"; x.fillRect(a - 1.5, 203, 3, 2); }
    const d = s.img(S2 + "bird-dipper.webp"); if (d.complete && d.naturalWidth) c4.bird(x, s, d);
  },
  // Behind the waterfall: lanterns, the falling water, the worn stone.
  underBehind(x, s) {
    const T = s.time; c4.lit3(x, s); c4.falls(x, T, [[380, 330], [385, 270], [440, 200], [520, 140], [600, 85], [700, 45], [830, 0], [960, 0], [960, 392], [744, 378], [610, 362], [472, 352], [390, 352]], 120, 384, 952, 0, 380, 17);
    x.save(); x.translate(STONE.x, STONE.y); x.scale(1.35, 1.35); const k = { x: 0, y: 0 }; x.fillStyle = "rgba(6,4,18,.55)"; x.beginPath(); x.ellipse(k.x + 2, k.y + 5, 32, 8, 0, 0, 7); x.fill(); x.fillStyle = "#3a3250"; x.beginPath(); x.ellipse(k.x, k.y + 1, 30, 8.5, 0, 0, 7); x.fill(); x.fillStyle = "#564c6a"; x.beginPath(); x.ellipse(k.x, k.y - 3, 29, 7.5, 0, 0, 7); x.fill(); x.fillStyle = "#453c58"; x.beginPath(); x.ellipse(k.x, k.y - 3, 13, 3.4, 0, 0, 7); x.fill();
    if (c4.left) { const q = Math.min(1, (T - c4.left) / 2.4), b = s.img(S2 + "bowl.webp"); s.glow(k.x, k.y - 16, 26 + q * 70, .4 + q * .5); if (b.complete && b.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(b, k.x - 15, k.y - 22, 30, 19); x.imageSmoothingEnabled = true; } x.strokeStyle = "#d8f4ff"; x.lineWidth = 1.5; for (let n = 0; n < 3; n++) { const z = (T * .5 + n / 3) % 1; x.globalAlpha = 1 - z; x.beginPath(); x.ellipse(k.x + 60, k.y - 18, 10 + z * 90 * q, 3 + z * 20 * q, 0, 0, 7); x.stroke(); } x.globalAlpha = 1; } x.restore();
  },
  // With the Salvanèl's eyes: through the water, the way the sisters were taken.
  secretBehind(x, s) { const i = s.img("assets/plates/ponte-alto-behind-dry.webp"); if (i.complete && i.naturalWidth) { x.globalAlpha = .42 + Math.sin(s.time * 1.3) * .1; x.drawImage(i, 0, 0, 960, 540); x.globalAlpha = 1; } for (let n = 0; n < 7; n++) { const q = (s.time * .09 + n / 7) % 1; s.glow(560 + q * 330, 210 + q * q * 160, 30 * (1 - q * .7), .6 * Math.sin(q * Math.PI), "150,220,255"); } s.glow(STONE.x, STONE.y - 6, 44, .6, "150,220,255"); },
  behind(dt, s) { if (c4.ready(dt, s) && !G.balcony) UI.say([["jamie", "di1"], ["alice", "di2"], ["salvanel", "di3"]], () => { found(); set({ balcony: true }); }); },
  WATER: "assets/plates/ponte-alto-behind-water.webp", mem: 0,
  bird(x, s, i) { const c = i.naturalWidth / 4, h = 15, w = h * c / i.naturalHeight, bob = Math.sin(s.time * 3) > .7 ? 1.5 : 0; x.imageSmoothingEnabled = true; x.drawImage(i, 0, 0, c, i.naturalHeight, 352 - w / 2, 446 - h + bob, w, h); },
  // With the Salvanèl's eyes: one voice is left, in the drops.
  secret(x, s) { s.glow(306, 300, 40, .5, "190,235,255"); },
  over(x, s) { if (G.ch2 !== "acqua" || c4.left || s.full) return; G.carry = 1; const real = c2.splash; c2.splash = undefined; c2.over(x, s); c2.splash = real; G.carry = 0; }
};
c4.lit1 = c4.lamps([[258, 366, 46], [369, 330, 44], [168, 418, 40], [515, 370, 26], [490, 268, 16], [445, 336, 14]]); c4.lit2 = c4.lamps([[168, 434, 60], [256, 380, 30], [182, 320, 26], [239, 270, 22], [317, 210, 18], [444, 510, 70]]);
c4.lit3 = c4.lamps([[341, 336, 58], [927, 378, 58], [341, 470, 40]]);
if (["alto", ...c4.STATES].includes(G.ch2)) c4.spot();

const guidePoint = (id, at, mark) => ({ id: "info", x: at[0], y: at[1], box: [mark[0] - 22, mark[1] - 20, mark[0] + 22, mark[1] + 24], mark, stand: at, reach: 60, info: true, use: () => guide(id), ...named(id) });
const aliceAt = (pts, k, hide) => ({ ...stroll("alice", 1, 26, pts, "bAlto", 1), id: "alice", face: true, reach: 42, get stand() { return [this.x + (this.x > 330 ? -46 : 46), this.y + 5]; }, use: () => UI.say([["alice", k]]), hidden: hide });
PLACES.sopra = {
  plate: P + "ponte-alto-above.webp", zoom: 1.2, light: "rgba(24,18,70,.3)", start: { x: 470, y: 506, dir: "left" }, also: GORGE_ART, tick: c4.above, under: c4.underAbove,
  scale: y => 74 + (y - 380) * .42, sides: [138, 614], strip: x => [line([130, 505], [210, 440], [280, 388], [400, 386], [430, 412], [510, 470], [620, 520])(x), 530], solids: [], layers: [],
  actors: [{ id: "gate", x: 303, y: 372, box: [258, 262, 352, 378], mark: [304, 278], stand: [306, 392], reach: 40, use: c4.gate }, { id: "shoes", x: 384, y: 462, box: [348, 412, 420, 504], mark: [384, 430], stand: [350, 474], reach: 42, use: c4.shoes, hidden: () => G.shoes }, guidePoint("alto", [452, 452], [520, 320]), aliceAt([[250, 452], [330, 434], [230, 484], [250, 452]], "aa0")]
};
PLACES.forra = {
  plate: P + "ponte-alto-gorge.webp", zoom: 1.28, light: "rgba(24,18,70,.26)", start: { x: 214, y: 420, dir: "right" }, also: GORGE_ART, tick: c4.below, under: c4.underBelow, over: c4.over, secret: c4.secret,
  scale: y => 76 + (y - 405) * .34, sides: [178, 572], strip: x => [line([175, 398], [240, 430], [345, 484], [470, 510], [590, 534])(x), line([175, 412], [205, 446], [228, 476], [236, 534])(x)], solids: [], layers: [],
  actors: [{ id: "drops", x: 306, y: 440, box: [270, 170, 342, 432], mark: [306, 282], stand: [268, 456], reach: 44, use: c4.drops, hidden: () => ["romito", "chiuse"].includes(G.ch2) }, { ...way("right", [558, 526], [574, 478], () => go("dietro", G.balcony ? null : "wBehind")), id: "balcony" }, { id: "romit", x: 240, y: 440, box: [204, 150, 268, 250], mark: [238, 160], stand: [240, 452], reach: 44, use: c4.romit, hidden: () => G.ch2 !== "romito" }, guidePoint("alto", [214, 430], [180, 330]), aliceAt([[350, 508], [300, 500], [330, 528], [350, 508]], "as0"), way("left", [182, 404], [188, 356], () => go("sopra", null, { x: 306, y: 398, dir: "front" }), () => G.ch2 !== "chiuse" && G.ch2 !== "forra")]
};
PLACES.dietro = {
  plate: P + "ponte-alto-behind-water.webp", zoom: 1.02, light: "rgba(24,18,70,.2)", start: { x: 262, y: 462, dir: "right" }, also: GORGE_ART, tick: c4.behind, under: c4.underBehind, over: c4.over, secret: c4.secretBehind,
  scale: y => 112 + (y - 430) * .42, sides: [176, 880], strip: x => [line([170, 508], [205, 470], [252, 438], [468, 438], [600, 454], [744, 472], [890, 494])(x), 534], solids: [], layers: [],
  actors: [{ id: "stone", x: STONE.x, y: STONE.y, box: [STONE.x - 46, STONE.y - 26, STONE.x + 46, STONE.y + 16], mark: [STONE.x, STONE.y - 34], stand: [578, 500], reach: 50, use: c4.stone, hidden: () => ["romito", "chiuse"].includes(G.ch2) }, guidePoint("alto", [470, 456], [474, 372]), aliceAt([[430, 478], [360, 470], [400, 500], [430, 478]], "as1"), { ...way("left", [236, 448], [190, 352], () => go("forra", null, { x: 520, y: 528, dir: "left" })), id: "back" }]
};
Object.assign(MUSIC, { sopra: "gorge", forra: "gorge", dietro: "gorge", fbk: "maia" });
Object.assign(MOOD, { ga1: 7, ga2: 0, ga3: 0, ga4: 7, gt1: 7, gt2: 4, gt3: 5, gt4: 4, gt5: 5, sh1: 5, sh2: 7, aa0: 0, fo1: 7, fo2: 5, fo3: 5, fo4: 7, lbA: 4, lb5: 0, lb8: 4, lb9: 7, lb4: 5, ms1: 7, ms2: 0, ms3: 0, ms4: 7, ms6: 7, mw1: 5, mw3: 5, mw4: 5, mm5: 0, mm7: 5, mq1: 5, mq3: 5, mq6: 5, mq7: 0, wn1: 0, wn3: 4, mq8: 5, mq11: 0, mq13: 5, alG: 7, pi3: 0, dr1: 0, di1: 5, di2: 7, as1: 0, dr3: 5, dr4: 5, dr5: 5, pi1: 0, as0: 7, af1: 5, af2: 5, af3: 7, af4: 4, af5: 5, af5b: 5, af6: 7, af7: 4, he3: 5, he3b: 7, he4: 0, he5: 4, he10: 5, lb6: 7, lb7: 5 });
