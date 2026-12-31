// Chapter 2, scene 6: Ponte Alto again. The voice is back, the third verse, and who the lady called Orsola was.
const ORSOLA_ART = [...["opening-orsola", "opening-ship", "grandmother-alone", "fbk-corridor"].map(n => "assets/plates/" + n + ".webp"), ...["orsola", "face-orsola", "face-grandma", "face-eremita", "bowl-top", "maia"].map(n => S2 + n + ".webp")];
Song.C = [0, 2, 1, 3, 4]; // the third verse: the one that the water sings since the river was moved

// ---- the choir: five sisters in the waterfall, a voice each. They sing, Jamie answers, one more note every time. It cannot be lost.
const Choir = {
  on: false, len: 2, i: 0, mode: "", at: 0, miss: 0, msg: "", msgAt: -9, end: null, done: 0, wrong: -1, spots: [],
  start(end) { Object.assign(this, { on: true, len: 2, i: 0, miss: 0, msg: "", msgAt: -9, end, done: 0, wrong: -1, spots: [] }); UI.panel = true; scene.eyes = false; hud(); Sound.music(null); scene.closeup = Choir.draw; this.listen(true); this.sing(900); },
  sing(wait = 700) { this.mode = "sing"; this.i = 0; const my = this.voice = {}; Song.C.slice(0, this.len).forEach((n, k) => setTimeout(() => { if (this.voice === my && this.on) Song.note(n); }, wait + k * 520)); setTimeout(() => { if (this.voice === my && this.on) { this.mode = "you"; this.at = scene.time; } }, wait + this.len * 520); },
  tap(c) {
    if (this.mode !== "you" || this.done) return; this.at = scene.time; if (c !== Song.C[this.i]) { this.miss++; this.wrong = c; this.msg = "coNo"; this.msgAt = scene.time; Sound.jingle(false); return this.sing(1000); }
    Song.note(c); this.wrong = -1; this.i++; if (this.i < this.len) return; this.msg = "coYes"; this.msgAt = scene.time; this.miss = 0; if (this.len < 5) { this.len++; return this.sing(1200); }
    this.done = scene.time; this.mode = "end"; this.voice = null; found(); this.listen(false); setTimeout(() => Song.play("C", () => setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1900)), 1200);
  },
  listen(on) {
    if (!this.down) { this.down = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, c = this.spots.findIndex(p => Math.abs(x - p[0]) < p[2] && Math.abs(y - p[1]) < p[3]); if (c >= 0) this.tap(c); }; this.key = e => { if (e.repeat || !/^[1-5]$/.test(e.key)) return; this.tap(e.key - 1); e.preventDefault(); }; }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("keydown", this.key);
  },
  draw(x, vw, vh) {
    const D = Choir, T = scene.time, tall = vh > vw, i = scene.img("assets/plates/ponte-alto-gorge.webp"), s = Math.max(vw / 760, vh / 620), sx = Math.max(0, 690 - vw / s / 2); x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, sx, 60, vw / s, vh / s, 0, 0, vw, vh); x.imageSmoothingEnabled = true; } x.fillStyle = "rgba(10,8,34,.42)"; x.fillRect(0, 0, vw, vh);
    x.fillStyle = "#dff0ff"; for (let n = 0; n < 70; n++) { const q = (T * (.8 + n % 5 * .1) + n * .618) % 1; x.globalAlpha = .4 * Math.sin(q * Math.PI); x.fillRect(vw / 2 + (((n * 97) % 200) / 100 - 1) * Math.min(vw * .16, 120), q * q * vh, 2, 20); } x.globalAlpha = 1;
    const step = Math.min(vw / 5.1, 150), size = Math.min(step * 1.25, vh * .3), d = scene.img(DANCE), hint = D.mode === "you" && (D.miss > 1 || T - D.at > 6) ? Song.C[D.i] : -1; D.spots = [];
    for (let c = 0; c < 5; c++) { const X = vw / 2 + (c - 2) * step, hot = Math.max(0, 1 - (T - Song.litAt) * 1.8) * (Song.lit === c), Y = vh * .56 - Math.sin(c / 4 * Math.PI) * vh * .06 + Math.sin(T * 1.3 + c * 1.7) * 6 - hot * 22, bad = D.wrong === c && T - D.msgAt < .7; scene.glow(X, Y, size * (.55 + hot * .5), .22 + hot * .75 + (c === hint ? .3 + Math.sin(T * 6) * .2 : 0) + (D.done ? .3 : 0), hot || c === hint ? "255,226,150" : "150,225,255"); if (d.complete && d.naturalWidth) { x.globalAlpha = bad ? .4 : .75 + hot * .25; x.drawImage(d, Math.floor(T * (2 + hot * 5) + c) % 4 * 260, 0, 260, 260, X - size / 2, Y - size / 2, size, size); x.globalAlpha = 1; }
      if (hot) { x.font = "700 32px serif"; x.textAlign = "center"; x.fillStyle = `rgba(255,240,190,${hot.toFixed(2)})`; x.fillText("♪", X, Y - size * .6 - (1 - hot) * 30); } const b = vh * .56 + size * .62; x.fillStyle = "rgba(20,14,46,.9)"; x.strokeStyle = c === hint ? "#f4c542" : "#8fdcff"; x.lineWidth = 2; x.beginPath(); x.arc(X, b, 15, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#fff8e6"; x.font = "700 15px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(c + 1, X, b + 1); D.spots.push([X, vh * .58, step / 2, size * .85]); }
    const words = t("coWords").split("|"), W = Math.min(vw - 20, 620), bh = D.done ? 74 : 40, y1 = tall ? 118 : 70, got = D.done ? 5 : D.len - (D.mode === "sing" || D.i < D.len ? 1 : 0) - (D.len === 2 ? 1 : 0); x.fillStyle = "#1a1233"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - W) / 2, y1, W, bh, 8); x.fill(); x.stroke(); x.font = "700 " + (tall ? 14 : 17) + "px ui-monospace, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffc861"; x.fillText(words.map((v, n) => n < got ? v : "·".repeat(Math.min(5, v.length))).join(" "), vw / 2, y1 + 21, W - 16); if (D.done) x.fillText(t("coLast"), vw / 2, y1 + 53, W - 16);
    sign(x, vw, vh - 48, t(D.done ? "coEnd" : T - D.msgAt < 1 ? D.msg : D.mode === "sing" ? "coHear" : "coYou") + (D.done || T - D.msgAt < 1 ? "" : "  " + D.len + "/5"), !!D.done);
  }
};

const c6 = {
  STATES: ["torna", "specchio", "saputo"],
  HERE: ["sopra", "forra", "dietro"],
  goal: () => G.ch2 === "saputo" ? "oPact" : !c6.HERE.includes(G.place) ? "oBack4" : G.ch2 === "torna" ? (G.place === "sopra" ? "oBare" : "oChoir") : G.place === "dietro" ? "oBowl" : "oBehind6",
  aim: () => G.ch2 === "saputo" ? false : G.place === "sopra" ? "gate" : G.place === "forra" ? (G.ch2 === "torna" ? "choir" : "balcony") : G.ch2 === "specchio" ? "stone" : "back",
  begin() { panel(null); scene.full = null; G.end = false; G.travel = false; G.ch2 = "torna"; c5.spot(); save(); Hill.walk("cornicchio", 1, 0, () => go("sopra", "wVoice")); },
  on: () => c6.STATES.includes(G.ch2),
  above(dt, s) { if (c4.ready(dt, s) && G.ch2 === "torna" && !G.bare) UI.say([["alice", "ra1"], ["jamie", "ra2"], ["jamie", "ra3"], ["salvanel", "ra4"]], () => { found(); set({ bare: true }); }); },
  below(dt, s) { if (c4.ready(dt, s) && G.ch2 === "torna" && !G.voices) UI.say([["alice", "rb1"], ["jamie", "rb2"], ["anguana", "rb3"]], () => set({ voices: true })); },
  choir() { if (!c4.sight()) return; UI.say([["anguana", "rc1"], ["jamie", "rc2"], ["anguana", "rc3"]], () => Choir.start(() => { Sound.music("water"); set({ ch2: "specchio" }); UI.say([["jamie", "rc4"], ["alice", "rc5"], ["anguana", "rc6"]]); })); },
  hermit: () => UI.say([["romit", "rz1"], ["romit", "rz2"]]),
  // The bowl on the worn stone, the third time. The water opens, and she comes.
  stone() {
    if (!c4.sight()) return;
    if (G.ch2 !== "specchio") return UI.say([["jamie", G.ch2 === "saputo" ? "rs2" : "rs1"]]); UI.say([["jamie", "rs3"]], () => { c4.left = scene.time; UI.panel = true; Sound.music(null); Sound.magic(); setTimeout(() => { UI.panel = false; c4.mem = .1; scene.closeup = c6.lady; Sound.music("pact"); UI.say([["orsola", "or1"], ["jamie", "or2"], ["orsola", "or3"], ["alice", "or4"], ["orsola", "or5"]], c6.mirror); }, 2600); });
  },
  lady: (x, vw, vh) => c4.nymph(x, vw, vh, S2 + "orsola.webp", "orsola", "or16"),
  // What the water remembers, in the bowl.
  pic: null, was: null, turn: -9,
  show(n) { c6.was = c6.pic; c6.pic = n; c6.turn = scene.time; Sound.drip(); scene.closeup = c6.bowl; },
  mirror() {
    c6.pic = null; const step = (n, lines, next) => () => { c6.show(n); UI.say(lines, next); };
    step("tower", [["orsola", "mi1"], ["orsola", "mi2"], ["orsola", "mi3"]], step("fall", [["orsola", "mi4"], ["jamie", "mi5"], ["orsola", "mi6"]], step("ship", [["orsola", "mi7"], ["orsola", "mi8"], ["alice", "mi9"], ["orsola", "mi10"]], step("maia", [["orsola", "mi11"], ["alice", "mi12"], ["orsola", "mi13"]], c6.last))))();
  },
  VIEW: { tower: ["opening-orsola", 570, 450, 900], fall: ["ponte-alto-behind-water", 1000, 420, 900], ship: ["opening-ship", 760, 430, 880], maia: ["fbk-corridor", 860, 560, 620] },
  bowl(x, vw, vh) {
    const T = scene.time, i = scene.img(S2 + "bowl-top.webp"), R = Math.min(vw * .47, vh * .37), a = vw / 2, b = vh * (vh > vw ? .55 : .58), r = R * .69, q = Math.min(1, (T - c6.turn) / .9); x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); for (let n = 0; n < 26; n++) { x.strokeStyle = `rgba(120,190,240,${(.05 + (n % 3) * .03).toFixed(2)})`; x.lineWidth = 2; const y = (n * 53.7) % vh, p = (n * 137) % vw + Math.sin(T * .6 + n) * 14; x.beginPath(); x.moveTo(p, y); x.lineTo(p + 50 + n % 4 * 30, y); x.stroke(); }
    scene.glow(a, b, R * 1.5, .5 + Math.sin(T * 1.5) * .05, "150,215,255"); x.imageSmoothingEnabled = false; if (i.complete && i.naturalWidth) x.drawImage(i, 0, 0, 220, 220, a - R, b - R, R * 2, R * 2);
    x.save(); x.beginPath(); x.arc(a, b, r, 0, 7); x.clip(); x.fillStyle = "#12305c"; x.fillRect(a - r, b - r, r * 2, r * 2); const paint = (n, al) => { const v = c6.VIEW[n]; if (!v || al <= 0) return; const p = scene.img("assets/plates/" + v[0] + ".webp"); if (!p.complete || !p.naturalWidth) return; const W = Math.min(v[3], p.naturalHeight), sx = Math.max(0, Math.min(p.naturalWidth - W, v[1] - W / 2)), sy = Math.max(0, Math.min(p.naturalHeight - W, v[2] - W / 2)), rows = 44, wave = 2 + (1 - q) * 14; x.globalAlpha = al; for (let k = 0; k < rows; k++) { const y = b - r + k * 2 * r / rows; x.drawImage(p, sx, sy + k * W / rows, W, W / rows, a - r * 1.05 + Math.sin(T * 1.8 + k * .5) * wave, y, r * 2.1, 2 * r / rows + 1); } if (n === "maia") drawMaia(x, a + Math.sin(T * 1.8) * 2, b + r * .62, r * .95, 0, (T % 2) < 1); x.globalAlpha = 1; };
    x.imageSmoothingEnabled = true; paint(c6.was, 1 - q); paint(c6.pic, q); x.fillStyle = "rgba(60,130,190,.14)"; x.fillRect(a - r, b - r, r * 2, r * 2); for (let n = 0; n < 3; n++) { const z = ((T - c6.turn) * .45 + n / 3) % 1; x.strokeStyle = `rgba(225,245,255,${((1 - z) * (q < 1 ? .8 : .22)).toFixed(2)})`; x.lineWidth = 2; x.beginPath(); x.arc(a, b, r * z, 0, 7); x.stroke(); } x.restore();
  },
  last() {
    c4.mem = .9; scene.closeup = c6.lady; UI.say([["jamie", "or6"], ["orsola", "or7"], ["alice", "or8"], ["orsola", "or9"], ["orsola", "or10"], ["salvanel", "or11"], ["orsola", "or12"], ["jamie", "or13"], ["orsola", "or14"], ["orsola", "or15"], ["orsola", "or16"]], () => { scene.closeup = null; c4.left = 0; found(); UI.say([["alice", "ot1"], ["jamie", "ot2"]], c6.call); });
  },
  // Home, on the other side of the ocean: the fountain sings again.
  call() {
    const tall = scene.vh > scene.vw; Sound.phone(); scene.full = { src: "assets/plates/grandmother-alone.webp", from: tall ? [.82, .5, 1] : [.7, .7, 1.25], to: tall ? [.86, .5, 1] : [.84, .9, 1.9], secs: 12, up: true, over: c6.home };
    UI.say([["grandma", "gm1"], ["grandma", "gm2"], ["jamie", "gm3"], ["grandma", "gm4"], ["grandma", "gm5"]], () => { scene.full = null; set({ ch2: "saputo", verse: true, end: true }); setTimeout(() => panel("end"), 900); });
  },
  home(x, at, w) { const T = scene.time, [a, b] = at(.868, .885); for (let n = 0; n < 16; n++) { const q = (T * .5 + n / 16) % 1, s = n % 2 ? 1 : -1; x.fillStyle = `rgba(205,240,255,${(1 - q).toFixed(2)})`; x.fillRect(a + s * q * w * .018, b - Math.sin(q * Math.PI) * w * .022, 3, 5); } scene.glow(a, b, w * .035, .35 + Math.sin(T * 2) * .1, "170,230,255"); },
  // Bare feet, wet: they come from the water, and go back in.
  feet(x, s) { if (G.ch2 !== "torna" && G.ch2 !== "specchio") return; const T = s.time; for (let n = 0; n < 9; n++) { const y = 506 - n * 10, a = 486 + n * 14 + (n % 2 ? 5 : -5), z = s.scale(y) / 100, k = .45 + Math.sin(T * 2 - n * .7) * .25; x.save(); x.translate(a, y); x.rotate(.8); x.fillStyle = `rgba(170,225,255,${k.toFixed(2)})`; x.beginPath(); x.ellipse(0, 0, 2.6 * z, 5.2 * z, 0, 0, 7); x.fill(); for (let m = 0; m < 4; m++) { x.beginPath(); x.arc((m - 1.5) * 1.6 * z, -6.6 * z + Math.abs(m - 1.2) * .7 * z, .9 * z, 0, 7); x.fill(); } x.restore(); } },
  lights(x, s) { if (!past("torna")) return; for (let n = 0; n < 5; n++) { const T = s.time, q = (T * .07 + n / 5) % 1; s.glow(410 + Math.sin(T * .8 + n * 2.3) * 32, 110 + q * 290, 20 + Math.sin(T * 2 + n) * 5, .75 * Math.sin(q * Math.PI), "170,232,255"); } }
};

// The three places of scene 4 learn what to do when the voice is back.
{
  const { sopra, forra, dietro } = PLACES, tick = (p, f) => { const old = p.tick; p.tick = (dt, s) => c6.on() ? f(dt, s) : old(dt, s); }, more = (p, f) => { const old = p.under; p.under = (x, s) => { old(x, s); f(x, s); }; };
  tick(sopra, c6.above); tick(forra, c6.below); tick(dietro, (dt, s) => c4.ready(dt, s)); more(sopra, c6.feet); more(forra, c6.lights); for (const p of [sopra, forra, dietro]) p.also = [...p.also, ...ORSOLA_ART];
  const stone = dietro.actors.find(a => a.id === "stone"), old = stone.use; stone.use = () => c6.on() ? c6.stone() : old(); stone.hidden = () => past("romito") && !c6.on();
  forra.actors.push({ id: "choir", x: 405, y: 440, box: [352, 120, 462, 446], mark: [405, 190], stand: [330, 470], reach: 48, use: c6.choir, hidden: () => G.ch2 !== "torna" }, { id: "cave", x: 240, y: 440, box: [204, 150, 268, 250], mark: [238, 160], stand: [240, 452], reach: 44, use: c6.hermit, hidden: () => !c6.on() });
}
Object.assign(MOOD, { ra1: 5, ra2: 5, ra3: 0, rb1: 5, rb2: 4, rc2: 0, rc4: 0, rc5: 7, rs1: 0, rs2: 4, rs3: 0, or2: 5, or4: 5, or6: 0, or8: 0, or13: 7, mi5: 0, mi9: 0, mi12: 5, ot1: 7, ot2: 4, gm3: 4 });
if (c6.on() || G.ch2 === "libere") c5.spot();
