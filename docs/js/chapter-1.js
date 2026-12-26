// Chapter 1: the arrival (station, Piazza Dante) and scene 1, Piazza Duomo. Story in docs/chapter-1-script.md, sources in docs/legends.md.
const $ = id => document.getElementById(id), SAVE = "sd-tridentum-chapter-1";
const fresh = () => ({ lang: 0, mute: false, coins: 0, prints: false, witness: false, tourist: 0, milk: false, met: false, eagle: false, opened: false, end: false, place: "platform", way: false, poster: false, dante: false, negrelli: false, trail: false, square: false, friend: false, spilt: false, seen: false, glow: false, spirits: false, awake: false, tale1: false, tale2: false, veil: false, dim: false, sworn: false, chase: false, two: false, angu: false, bread: false, hunt: 0, fiera: false, chain: false, pot: false, mask: false, told: false, choice: "", called: false, river: false, been: [], travel: false, months: false, guide: [], galasso: false, x: 0, y: 0 });
let G = fresh(); try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && typeof s === "object") G = { ...G, ...s, place: s.place || (s.opened ? "duomo" : "platform") }; if (G.place === "duomo") G.square = true; if (G.end && G.spirits && !G.awake) Object.assign(G, { end: false, awake: true, place: "eagle", x: 500, y: 440 }); if (G.end && G.sworn && !G.river) G.end = false; if (G.end && !G.friend) Object.assign(G, { end: false, witness: true, milk: true, square: true, place: "duomo", x: 120, y: 366 }); if (!G.square && G.place === "dante" && G.x > 960) G.x = 0; } catch (_) {}
if (G.tourist === 2) G.tourist = 3; // he was wandering when the page was closed
const save = () => { if (scene && !scene.moving && scene.def === PLACES[G.place]) { G.x = Math.round(scene.player.x); G.y = Math.round(scene.player.y); } try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} Start.keep(); };
const t = k => (Array.isArray(k) ? k : TEXT[k])[G.lang];

// ---- sound (js/sound.js)
Sound.muted = G.mute; const bell = () => Sound.bell(), coin = () => Sound.coin(), blip = () => Sound.blip(), found = () => Sound.found();
const MUSIC = { platform: "station", hall: "station", exterior: "station", duomo: "square", geremia: "square", eagle: "square", belenzani1: "square", belenzani2: "square", belenzani3: "square", belenzani4: "square", garibaldi: "chase", arogno: "chase", vigilio: "chase", bivio: "water", mazzini1: "chase", mazzini2: "chase", mazzini3: "chase", mazzini4: "chase", fiera: "square" };

// ---- dialogue strip: one short line at a time
const UI = {
  queue: [], done: null, choice: null, text: "", shown: 0, timer: 0, panel: false,
  busy() { return this.panel || !!this.queue.length || !!this.choice; },
  say(lines, done) { this.queue = lines.slice(); this.done = done || null; this.line(); },
  line() { const [who, k] = this.queue[0]; $("face").src = "assets/sprites/chapter-1/face-" + who + ".webp"; $("who").textContent = t(who); this.text = t(k); this.shown = 0; $("options").innerHTML = ""; $("more").hidden = false; this.place(); $("talk").classList.add("on"); $("line").setAttribute("aria-label", this.text); clearInterval(this.timer); this.timer = setInterval(() => this.type(), 18); this.type(); },
  type() { this.shown = Math.min(this.text.length, this.shown + 1); $("line").textContent = this.text.slice(0, this.shown); if (this.shown % 3 === 1 && this.queue.length) Sound.voice(this.queue[0][0], this.shown); if (this.shown >= this.text.length) clearInterval(this.timer); },
  advance() {
    if (this.panel || !this.queue.length) return;
    if (this.shown < this.text.length) { this.shown = this.text.length; clearInterval(this.timer); $("line").textContent = this.text; return; }
    blip(); this.queue.shift(); if (this.queue.length) return this.line(); const d = this.done; this.done = null; this.hide(); if (d) d();
  },
  ask(who, k, options) { this.choice = { who, k, options }; $("face").src = "assets/sprites/chapter-1/face-" + who + ".webp"; $("who").textContent = t(who); $("line").textContent = t(k); $("line").setAttribute("aria-label", t(k)); $("more").hidden = true; $("talk").classList.add("ask"); this.place(); $("talk").classList.add("on");
    $("options").innerHTML = ""; options.forEach(([label, act]) => { const b = document.createElement("button"); b.textContent = t(label); b.onclick = () => { this.choice = null; $("options").innerHTML = ""; this.hide(); act(); }; $("options").appendChild(b); }); },
  hide() { $("talk").classList.remove("on", "ask"); clearInterval(this.timer); },
  // Never cover the people who are talking.
  place() { $("talk").classList.toggle("up", scene.full ? !!scene.full.up : (scene.player.y - scene.camY) / scene.vh > .62); },
  step(n) { Sound.step(n); },
  progress(v) { const b = $("load"); if (b) b.style.width = Math.round(v * 100) + "%"; },
  refresh() { if (this.queue.length) { const [who, k] = this.queue[0]; $("who").textContent = t(who); this.text = t(k); this.shown = this.text.length; clearInterval(this.timer); $("line").textContent = this.text; $("line").setAttribute("aria-label", this.text); } else if (this.choice) this.ask(this.choice.who, this.choice.k, this.choice.options); }
};

// ---- actions
const pay = n => { G.coins += n; if (n > 0) coin(); };
const NOTED = ["prints", "witness", "eagle", "negrelli", "trail", "dante", "galasso", "friend", "spirits", "guide", "tale1", "tale2", "dim", "sworn", "two", "angu", "bread", "fiera", "pot", "mask", "told", "choice", "called", "river"];
let memoOff = 0; const memo = () => { $("memo").classList.add("on"); $("memoText").textContent = t("noted"); Sound.pencil(); clearTimeout(memoOff); memoOff = setTimeout(() => $("memo").classList.remove("on"), 2600); };
const set = o => { const fresh = NOTED.some(k => k in o && String(o[k]) !== String(G[k]) && o[k]); Object.assign(G, o); hud(); save(); if (fresh) memo(); };
// The little dog drinks, and Jamie sees who he really is.
const DOG = { x: 74, y: 368 };
function drink() {
  scene.full = null; UI.panel = true; Sound.slurp(); setTimeout(() => { Sound.magic(); set({ friend: true }); scene.joined("salvanel", DOG); scene.friend.dir = "right"; scene.player.dir = "left"; scene.sparkle = scene.time; }, 1300);
  setTimeout(() => { UI.panel = false; UI.say([["salvanel", "z1"], ...(G.spilt ? [["salvanel", "z1b"]] : []), ["jamie", "z2"], ["salvanel", "z3"], ["jamie", "z4"], ["salvanel", "z5"], ["salvanel", "z6"]], () => { found(); hud(); save(); }); }, 2300);
}
// Guide to Trento: two quick lines, then the note stays in the notebook.
function guide(id, before = []) { const g = GUIDE[id]; UI.say([...before, ...g.it.map((v, i) => ["guide", [v, g.en[i]]])], () => { if (!G.guide.includes(id)) { found(); set({ guide: [...G.guide, id], months: G.months || id === "mosaics" }); } }); }
const info = (id, box, mark, more = {}) => ({ id: "info-" + id, info: true, far: true, x: (box[0] + box[2]) / 2, y: box[3], box, mark, stand: [-900, -900], use: () => guide(id), ...more });
// The veiled woman walks in, swears falsely, shrinks at the sound of the bell and runs.
const bird = { t: -99 }, veiled = { id: "veiled", sprite: "veiled", size: 1.12, x: 1010, y: 452, stand: [634, 462], reach: 60, step: 0, dir: "left", to: null, speed: 70, get use() { return G.veil && !G.sworn ? act.veiled : null; }, hidden: () => !G.awake || G.sworn && !veiled.to || (!G.veil && !veiled.to),
  tick(dt) { if (G.veil && !G.sworn && !this.to && this.x > 720) this.x = 690; if (!this.to) { this.moving = false; return; } const d = this.to - this.x; this.moving = true; this.dir = d < 0 ? "left" : "right"; this.step += dt * 9; this.x += Math.sign(d) * Math.min(Math.abs(d), this.speed * dt); if (Math.abs(d) < 1) { this.to = null; this.moving = false; if (this.x < 900) this.dir = "front"; if (this.then) { const f = this.then; this.then = null; f(); } } } };
function enter() { UI.panel = true; veiled.x = 1000; veiled.size = 1.12; veiled.speed = 95; veiled.to = 690; veiled.then = () => { UI.panel = false; scene.player.dir = "right"; UI.say([["veil", "ve1"], ["veil", "ve2"], ["lady", "ve3"], ["salvanel", "ve6"]], () => set({ veil: true })); }; }
const jagged = (pts, seed, depth = 3) => { let l = pts, r = seed; for (let d = 0; d < depth; d++) l = l.flatMap((p, i) => { if (!i) return [p]; const o = l[i - 1], dx = p[0] - o[0], dy = p[1] - o[1]; r = (r * 9301 + 49297) % 233280; const k = (r / 233280 - .5) * .7; return [[(o[0] + p[0]) / 2 - dy * k, (o[1] + p[1]) / 2 + dx * k], p]; }); return l; };
const CRACK = [[0, jagged([[.392, .08], [.418, .15], [.405, .23], [.43, .31]], 7)], [.3, jagged([[.41, .125], [.45, .145], [.475, .135]], 21, 2)], [.5, jagged([[.414, .175], [.385, .2], [.368, .235]], 5, 2)], [.65, jagged([[.41, .225], [.45, .245], [.47, .29]], 11, 2)]];
function crack(x, at, w) {
  const q = Math.max(0, Math.min(1, (scene.time - crack.t0) / 1.6)); if (q <= 0) return; x.lineCap = x.lineJoin = "round";
  for (const [c, wd, o] of [["rgba(255,170,80,.25)", .014, 0], ["#0d0718", .0048, 0], ["rgba(225,215,250,.55)", .0011, .0028]]) for (const [from, pts] of CRACK) {
    const n = (q - from) / (1 - from) * (pts.length - 1); if (n <= 0) continue; x.strokeStyle = c; const P = pts.map(p => at(...p));
    for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - i + 1), a = P[i - 1], b = P[i]; x.lineWidth = w * wd * (from ? .6 : 1) * (1.25 - i / pts.length); x.beginPath(); x.moveTo(a[0] + w * o, a[1]); x.lineTo(a[0] + (b[0] - a[0]) * f + w * o, a[1] + (b[1] - a[1]) * f); x.stroke(); }
  }
  const [a, b] = at(.378, .0505); scene.glow(a, b, w * .05, .9, "255,120,70"); x.fillStyle = "#ffb03a"; x.beginPath(); x.ellipse(a, b, w * .0075, w * .0065, 0, 0, 7); x.fill(); x.fillStyle = "#1a1030"; x.beginPath(); x.ellipse(a, b, w * .0024, w * .0055, 0, 0, 7); x.fill();
}
function swear() {
  UI.say([["jamie", "sw6"], ["veil", "sw7"]], () => { scene.full = { src: P + "eagle-fountain.webp", from: [.42, .1, 1.5], to: [.41, .16, 1.65], drop: .09, secs: 3, dark: "rgb(150,130,200)", over: crack }; crack.t0 = scene.time + .6; UI.panel = true; setTimeout(() => { Sound.stone(); setTimeout(() => Sound.stone(), 700); }, 600);
    setTimeout(() => { UI.panel = false; UI.say([["jamie", "sw8"], ["salvanel", "sw9"]], () => { scene.full = null; veiled.dir = "front"; Bell.start(n => { veiled.size = 1.12 - n * .2; }, () => UI.say([["veil", "fu1"], ["jamie", "fu2"]], () => { UI.panel = true; Sound.bark(); veiled.speed = 210; veiled.to = 1030; veiled.then = () => { UI.panel = false; UI.say([["salvanel", "fu3"], ["jamie", "fu4"], ["salvanel", "fu5"]], () => { found(); set({ sworn: true }); scene.target = { x: 900, y: 490 }; }); }; })); }); }, 2600); });
}
function nightingale(x, s) {
  const q = s.time - bird.t; if (!G.awake || G.sworn || (q > 1e3 && !G.veil && !(G.tale1 && G.tale2)) || q < 0) return; const f = Math.min(1, q / 1.6), e = 1 - (1 - f) ** 2, px = 860 + (512 - 860) * e, py = 90 + (207 - 90) * e + Math.sin(f * 9) * 14 * (1 - f), i = s.img("assets/sprites/chapter-1/face-bird.webp"); if (!i.complete) return;
  x.save(); x.translate(px, py + (f < 1 ? 0 : Math.abs(Math.sin(s.time * 3)) * -1.5)); if (f < 1) x.scale(-1, 1 + Math.sin(s.time * 30) * .12); x.imageSmoothingEnabled = false; x.drawImage(i, -13, -24, 28, 28); x.restore();
  if (f === 1 && q < 9) { x.fillStyle = "#fff3b8"; x.font = "700 15px system-ui, sans-serif"; for (let k = 0; k < 3; k++) { const u = (s.time * .6 + k / 3) % 1; x.globalAlpha = 1 - u; x.fillText("♪", px - 14 - u * 26 + Math.sin(u * 8 + k) * 5, py - 22 - u * 34); } x.globalAlpha = 1; }
}
// Double view: Jamie's eyes or the Salvanèl's eyes.
function look(on) {
  if (!G.friend || UI.busy() || scene.moving) return; scene.eyes = on; Sound.sight(on); hud();
  if (on && !G.seen) UI.say([["jamie", "y1"], ["salvanel", "y2"]], () => { found(); set({ seen: true }); });
}
const act = {
  prints() { if (G.friend && !G.glow && scene.eyes) return act.shine(); scene.closeup = drawPrint; const first = !G.prints; UI.say(first ? [["jamie", "p0"], ["jamie", "p2"], ["jamie", "p3"]] : [["jamie", "p4"]], () => { scene.closeup = null; if (first) { found(); set({ prints: true }); } }); },
  witness() { UI.say(G.witness ? [["lady", "w5"]] : [["lady", "w1"], ["lady", "w2"], ["lady", "w3"], ["jamie", "w4"], ["lady", "w5"]], () => { if (!G.witness) { found(); set({ witness: true }); } }); },
  tourist() {
    if (G.tourist === 3) return UI.say([["traveller", "tBack"], ["jamie", "tSorry"], ["traveller", "tOne"]], () => { pay(1); set({ tourist: 1 }); });
    const ask = () => UI.ask("traveller", "t3", [["tB", wrong], ["tA", right], ["tC", wrong]]), wrong = () => UI.say([["traveller", "tGo"]], () => set({ tourist: 2 })), right = () => UI.say([["traveller", "tOk"]], () => { pay(2); set({ tourist: 1 }); });
    UI.say([["traveller", "t1"], ["jamie", "t2"]], ask);
  },
  seller() {
    if (G.milk) return UI.say([["seller", "s4"]]);
    if (!G.coins) return UI.say([["seller", "s1"], ["seller", "sNo"]]);
    UI.say([["seller", "s1"], ["seller", "s2"], ["seller", "s3"]], () => { pay(-1); found(); set({ milk: true }); });
  },
  portella() {
    if (!G.milk) { scene.full = { src: P + "portella-door.webp", from: [.448, .62, 1.3] }; return UI.say([["jamie", "e1"], ["jamie", "e2"]], () => { scene.full = null; set({ met: true }); }); }
    Sound.music("pact"); Sound.shutter(); scene.full = { src: P + "portella-door.webp", from: [.43, .9, 1.9], over: Bowl.draw };
    UI.say([["jamie", "e3"], ["jamie", "e4"]], () => Bowl.start(spilt => { found(); G.spilt = spilt; UI.say([["jamie", spilt ? "e6" : "e5"], ["dog", "d3"]], drink); }));
  },
  dog() { UI.say([["dog", "d1"], ["jamie", "d2"], ["dog", "d3"]]); },
  sign() { UI.say([["jamie", "g1"]]); },
  poster() { scene.full = { src: P + "arrival-hall.webp", from: [.575, .55, 1.5], to: [.578, .62, 3.4], secs: 3 }; UI.say([["jamie", "v1"], ["jamie", "v2"]], () => { scene.full = null; if (!G.poster) { found(); set({ poster: true }); } }); },
  poster2() { scene.full = { src: P + "arrival-exterior.webp", from: [.42, .5, 1.5], to: [.41, .47, 3.6], secs: 3 }; UI.say([["jamie", "v3"], ["jamie", "v4"]], () => { scene.full = null; }); },
  officer() { UI.say(G.way ? [["officer", "o5"]] : [["jamie", "o1"], ["officer", "o2"], ["officer", "o3"], ["jamie", "o4"]], () => { if (!G.way) { found(); set({ way: true }); } }); },
  // Piazza Dante starts the story: the man who moved the waters, the covered river, the pond that moves by itself.
  negrelli() { scene.full = { src: R + "negrelli.webp", from: [.6, .25, 1.35], to: [.6, 1, 1.1], secs: 7, up: true }; UI.say([["jamie", "k1"], ["jamie", "k2"], ["jamie", "k3"], ["jamie", "k4"]], () => { scene.full = null; if (!G.negrelli) { found(); set({ negrelli: true }); } }); },
  lake() {
    if (G.trail) return UI.say([["jamie", "c5"]]);
    scene.full = { src: R + "laghetto.webp", from: [.6, .6, 1.3], to: [.88, .56, 2.6], secs: 7 };
    UI.say([["jamie", "l1"], ["jamie", "l2"], ["jamie", "c3"], ["jamie", "c4"]], () => { scene.full = null; scene.closeup = drawPrint; UI.say([["jamie", "p1"], ["jamie", "p5"], ["jamie", "p6"]], () => { scene.closeup = null; found(); trailAt = scene.time; Sound.drip(); set({ trail: true }); }); });
  },
  galasso() { scene.full = { src: P + "arrival-palazzo-galasso.webp", from: [.4, .8, 1.5], to: [.32, .3, 1.7], secs: 6 }; UI.say([["jamie", "q1"], ["jamie", "q2"], ["jamie", "q3"], ["jamie", "q0"]], () => { scene.full = null; if (!G.galasso) { found(); set({ galasso: true }); } }); },
  dante() { scene.full = { src: R + "dante.webp", from: [.7, .75, 1.4], to: [.7, .25, 1.9], secs: 6 }; UI.say([["jamie", "m1"], ["jamie", "m2"]], () => { scene.full = null; if (!G.dante) { found(); set({ dante: true }); } }); },
  // Scene 3: two tales, a nightingale, a false oath.
  tale1() { UI.say(G.sworn ? [["lady", "ta5"]] : [["lady", "ta1"], ["lady", "ta2"], ["lady", "ta3"], ["lady", "ta4"]], () => { set({ tale1: true }); act.tales(); }); },
  tale2() { UI.say(G.sworn ? [["child", "tb4"]] : [["child", "tb1"], ["child", "tb2"], ["child", "tb3"]], () => { set({ tale2: true }); act.tales(); }); },
  tales() { if (!G.tale1 || !G.tale2 || G.veil) return; UI.say([["jamie", "ta6"]], () => { UI.panel = true; bird.t = scene.time; Sound.sing(); setTimeout(() => { UI.panel = false; UI.say([["bird", "ta7"], ["jamie", "ta8"]], enter); }, 2600); }); },
  veiled() {
    if (!scene.eyes && !G.dim) return UI.say([["jamie", "ve5"], ["salvanel", "ve6"]]);
    if (!G.dim) return UI.say([["jamie", "ve7"], ["salvanel", "ve8"]], () => { found(); set({ dim: true }); act.ask(); });
    act.ask();
  },
  ask() { look(false); UI.ask("veil", "ve9", [["cWhere", () => UI.say([["veil", "an1"], ["salvanel", "an2"]], act.ask)], ["cHelp", () => UI.say([["veil", "an3"], ["jamie", "an6"]], act.ask)], ["cSwear", swear]]); },
  eagle() {
    if (G.awake) return UI.say([["jamie", G.sworn ? "a4" : "a5"]]);
    if (G.spirits && !scene.eyes) return UI.say([["jamie", "x5"]]);
    if (G.spirits) { let open = 0; scene.full = { src: P + "eagle-fountain.webp", from: [.44, .5, 1], to: [.4, .1, 1.7], drop: .09, secs: 5, dark: "rgb(84,72,170)", over: (x, at, w) => { open = Math.min(1, open + .006); if (open < .55) return; const [a, b] = at(.378, .0505), k = (open - .55) / .45; scene.glow(a, b, w * .05 * k, .8 * k, "255,196,70"); x.fillStyle = "#ffd75e"; x.beginPath(); x.ellipse(a, b, w * .0075, w * .0065 * k, 0, 0, 7); x.fill(); x.fillStyle = "#1a1030"; x.beginPath(); x.ellipse(a, b, w * .0024, w * .0055 * k, 0, 0, 7); x.fill(); } };
      Sound.stone(); return UI.say([["jamie", "q4"], ["salvanel", "q5"], ["jamie", "q6"]], () => { scene.full = null; look(false); UI.say([["jamie", "q7"]], () => set({ awake: true })); }); }
    scene.full = { src: P + "eagle-fountain.webp", from: [.44, .78, 1], to: [.44, .2, 1.05], secs: 6 }; UI.say([["jamie", "a1"], ["jamie", "a2"], ["jamie", "a3"]], () => { scene.full = null; if (!G.eagle) { found(); set({ eagle: true }); } }); }, neptune() {
    if (!G.glow || G.spirits) return guide("neptune"); if (!scene.eyes) return UI.say([["jamie", "x0"]]);
    UI.say([["jamie", "x1"], ["salvanel", "x2"], ["jamie", "x3"], ["salvanel", "x4"]], () => { found(); set({ spirits: true }); });
  },
  shine() { UI.say([["jamie", "y3"], ["salvanel", "y4"]], () => { found(); set({ glow: true }); }); }
};

// ---- opening: three pictures, one tap each
// The prologue. from/to: camera on a wide screen; tall: on a phone held upright.
const BENCH = "assets/plates/opening-bench-grandmother.webp", tale = n => "assets/plates/opening-" + n + ".webp";
const OPENING = [
  { src: tale("map-brazil"), title: "oOpening", where: "wBrazil", from: [.5, .44, 1], to: [.52, .64, 1.15], tall: [[.42, .5, 1], [.42, .62, 1.1]], secs: 7, up: true, lines: [["jamie", "pr0"], ["jamie", "pr0b"]] },
  { src: BENCH, title: "oOpening", where: "wNova", from: [.62, .3, 1], to: [.78, .84, 2.3], secs: 8, up: true, lines: [["grandma", "pr1"], ["jamie", "pr2"]] },
  { src: tale("ship"), title: "oOpening", where: "wShip", from: [.62, .5, 1.02], to: [.48, .72, 1.35], tall: [[.86, .5, 1], [.52, .6, 1.1]], secs: 9, up: true, lines: [["grandma", "pr3"], ["grandma", "pr4"]] },
  { src: tale("vivane"), title: "oOpening", where: "wStream", from: [.42, .62, 1.3], to: [.6, .5, 1.3], tall: [[.33, .6, 1.05], [.65, .5, 1.1]], secs: 13, up: true, lines: [["grandma", "pr5"], ["grandma", "pr6"]] },
  { src: tale("bregostane"), title: "oOpening", from: [.4, .72, 1.75], to: [.76, .74, 1.75], tall: [[.36, .72, 1.5], [.76, .72, 1.5]], secs: 9, up: true, lines: [["grandma", "pr7"], ["grandma", "pr8"]] },
  { src: tale("orsola"), title: "oOpening", where: "wOrsola", from: [.3, .3, 1.15], to: [.46, .72, 1.5], tall: [[.25, .5, 1], [.46, .6, 1.15]], secs: 9, up: true, lines: [["grandma", "pr9"], ["grandma", "pr10"]] },
  { src: BENCH, title: "oOpening", from: [.78, .84, 2.2], to: [.84, .9, 3], tall: [[.87, .88, 2], [.765, .84, 2.2]], secs: 9, up: true, lines: [["grandma", "pr11"], ["grandma", "pr12"], ["jamie", "pr13"], ["jamie", "pr14"], ["grandma", "pr15"]] },
  { src: "assets/plates/opening-flight.webp", title: "oFlight", from: [.3, .5, 1.15], to: [.42, .5, 1], secs: 6, lines: [["jamie", "i4"], ["jamie", "pr16"]] },
  { src: "assets/plates/opening-train-map.webp", title: "oTrain", from: [.52, 1, 1.7], to: [.52, 0, 1.7], secs: 8, lines: [["jamie", "i6"]] },
  { src: "assets/plates/opening-train.webp", title: "oTrain", where: "wTrain", from: [.36, .5, 1], to: [.45, .5, 1.12], secs: 6, lines: [["jamie", "i5"]] }];
let opening = -1;
function openingStep(n) {
  if (n >= OPENING.length) return openingEnd();
  opening = n; const o = OPENING[n]; const tall = scene.vh > scene.vw; scene.full = { ...o, ...(tall && o.tall ? { from: o.tall[0], to: o.tall[1] } : {}), secs: o.secs * (tall ? .55 : .8) }; Sound.music("travel"); $("skip").hidden = false; $("skip").classList.toggle("low", !!o.up); $("where").textContent = o.where ? t(o.where) : ""; $("where").classList.toggle("on", !!o.where); $("where").classList.toggle("low", !!o.up); hud(); UI.say(o.lines, () => openingStep(n + 1));
}
function openingEnd() { if (opening < 0) return; opening = -1; $("where").classList.remove("on"); UI.queue = []; UI.done = null; UI.hide(); $("skip").hidden = true; set({ opened: true }); go("platform", "wTrento"); }

// ---- the wet print: pixel shape used on the ground and in the close-up
const SOLE = ["..####..", ".######.", "########", "#.##.##.", "########", "##.##.##", "########", ".######.", "..####..", "..####..", ".######.", ".#.##.#.", ".######.", "..####.."];
function sole(x, px, py, s, sy, alpha, flip) { if (scene.eyes) { scene.glow(px, py, 9 * s, .16); alpha = .5; } x.fillStyle = "rgba(150,226,255," + alpha + ")"; SOLE.forEach((r, j) => [...r].forEach((c, i) => { if (c === "#") x.fillRect(px + ((flip ? 7 - i : i) - 4) * s, py + (j - 7) * sy, s + .2, sy + .2); })); }
const TRAIL = [[420, 456], [452, 450], [486, 455], [518, 445], [549, 440], [574, 424], [583, 405], [572, 387], [548, 375], [518, 368], [486, 366], [456, 363], [432, 364]].reverse(); // from the Eagle Fountain at the corner of Via Belenzani, round the Neptune
function under(x, s) { TRAIL.forEach(([a, b], i) => sole(x, a, b, 1.5, .75, (.42 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2)); }
function drawPrint(x, vw, vh) { const w = 170, h = 210, a = vw / 2 - w / 2, b = $("talk").classList.contains("up") ? vh - h - 16 : 60; x.fillStyle = "#1b2140"; x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a, b, w, h, 10); x.fill(); x.stroke(); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { x.fillStyle = (i + j) % 2 ? "#3a3558" : "#443d64"; x.beginPath(); x.roundRect(a + 7 + i * 26 + (j % 2 ? 2 : 0), b + 8 + j * 28, 24, 25, 4); x.fill(); } sole(x, vw / 2, b + h / 2, 13, 13, .92, false); }

// ---- the square
const P = "assets/plates/", R = P + "road/", wander = (a, dt) => { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.wait = 2 + Math.random() * 4; a.dir = ["front", "left", "right"][Math.floor(Math.random() * 3)]; } };
const pick = k => { const l = CHATTER[k]; let n; do n = Math.floor(Math.random() * l.length); while (l.length > 1 && l.last === n); l.last = n; return l[n]; };
const phrase = k => CHATTER[k] ? pick(G.friend && k !== "bSeller" && k !== "bOfficer" && Math.random() < .4 ? (G.chase && !G.fiera && Math.random() < .7 ? "ran" : "cute") : k) : k;
const gone = { x: 214, y: 362 }, home = { x: 690, y: 402 };
const barkNear = (a, k, r = 170) => { a.b = (a.b || 1 + Math.random() * 3) - scene.dtBark; if (a.b <= 0) { a.b = 7 + Math.random() * 4; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) < r) { const say = phrase(k); if (scene.bark(a, { toString: () => t(say) })) { if (k === "bEagle") Sound.drip(); if (k === "bDog" || k === "bDogman") Sound.bark(); } } } };
// The Brazilian tourist asks everybody whether they speak Portuguese. Nobody does, except Jamie.
function lostTalk(a, dt) {
  a.ask = (a.ask === undefined ? 1.5 : a.ask) - dt; if (a.ask > 0 || UI.busy() || scene.moving) return; a.ask = 5.5 + Math.random() * 3; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) > 430) return;
  const far = b => Math.hypot(b.x - a.x, b.y - a.y), who = scene.actors.filter(b => b.chat && scene.shown(b) && b.x > 20 && b.x < 940 && far(b) < 190).sort((p, q) => far(p) - far(q))[0], say = (b, l, s) => { scene.barks = scene.barks.filter(q => q.a !== a && q.a !== b); scene.barks.push({ a: b, text: { toString: () => t(l) }, t: s }); };
  say(a, Math.random() < .65 ? CHATTER.bTourist[7] : pick("bTourist"), 2.8); if (!who) return; a.dir = who.x < a.x ? "left" : "right"; a.wait = 5; who.rest = 5;
  setTimeout(() => { if (UI.busy() || scene.moving || scene.def !== PIAZZA || !scene.shown(who)) return; who.rest = 3; who.moving = false; who.dir = a.x < who.x ? "left" : "right"; say(who, pick("noPort"), 2.9); }, 2400);
}
// Citizens strolling: they follow their points back and forth, resting at each end.
function stroll(sprite, size, speed, pts, bark, start = 0, more = {}) {
  let this_; return this_ = { ...more, chat: () => { const say = phrase(bark); scene.barks = scene.barks.filter(b => b.a.sprite !== sprite); scene.bark(this_, { toString: () => t(say) }); }, id: more.id || sprite, sprite, size, x: pts[0][0], y: pts[0][1], step: 0, n: 1, way: 1, rest: start, tick(dt) {
    if (bark && !(more.quiet && more.quiet())) barkNear(this, bark, 150);
    if (UI.busy()) { this.moving = false; return; } if (this.use && Math.hypot(scene.player.x - this.x, scene.player.y - this.y) < 95) { this.moving = false; this.dir = "front"; return; }
    if ((this.rest -= dt) > 0) { if (this.moving) this.dir = "front"; this.moving = false; return; }
    const [tx, ty] = pts[this.n], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = speed * (.6 + scene.scale(this.y) / 160) * dt;
    if (d <= v) { this.x = tx; this.y = ty; if (this.n === 0 || this.n === pts.length - 1) { this.way *= -1; this.rest = 2 + Math.random() * 6; } this.n = Math.max(0, Math.min(pts.length - 1, this.n + this.way)); this.moving = false; return; }
    this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * speed / 9; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front");
  } };
}
// A crowd: [person, points, speed]. Everybody starts somewhere along the way. The same point twice means waiting there.
const crowd = (...list) => list.map(([n, pts, speed = 48], i) => { const who = typeof n === "string" ? n : "p" + String(n).padStart(2, "0"), P = PEOPLE[who], a = stroll(who, P.size, speed, pts, P.says, (i * 1.7) % 5), k = (i * 3 + 1) % pts.length; a.x = pts[k][0]; a.y = pts[k][1]; a.n = Math.min(k + 1, pts.length - 1); return a; });
const actors = [
  stroll("showy", 1.04, 46, [[800, 396], [660, 374], [560, 368]], "bShowy"),
  ...crowd(["c20", [[745, 388], [746, 388]]], ["c07", [[1010, 470], [620, 480], [-60, 486]], 46], ["c22", [[600, 400], [690, 440], [740, 410]], 74], ["c23", [[780, 440], [720, 470], [800, 490]], 58], ["c12", [[-60, 500], [420, 508], [1010, 508]], 105], [28, [[620, 366], [700, 380], [1010, 420]], 44], [4, [[500, 364], [600, 380], [780, 450], [1010, 480]], 30], [17, [[1010, 500], [640, 492], [380, 500], [-60, 508]], 58], ["c13", [[640, 372], [740, 392], [1010, 404]], 40]),
  stroll("dogman", 1.02, 62, [[1010, 503], [700, 500], [560, 462], [330, 470], [-60, 500]], "bDogman", 3),
  stroll("mother", 1, 54, [[-60, 478], [180, 470], [420, 456], [560, 420], [640, 380]], "bMother", 1),
  stroll("boy1", .8, 96, [[1000, 440], [760, 470], [520, 504], [-50, 508]], "bBoy", 6),
  stroll("girl2", .8, 96, [[1040, 446], [800, 478], [560, 510], [-10, 511]], "bGirl", 6),
  stroll("boy2", .86, 58, [[600, 372], [560, 410], [590, 470], [760, 500], [1000, 506]], "bBoy2", 9),
  { id: "prints", x: 556, y: 440, tall: 14, box: [440, 428, 600, 464], reach: 66, mark: [580, 398], first: () => G.seen && !G.glow, use: act.prints, hidden: () => false },
  stroll("lady", .92, 34, [[452, 486], [330, 478], [500, 500], [585, 494]], "bWitness", 1, { id: "witness", face: true, use: act.witness, quiet: () => G.witness, hidden: () => G.awake }),
  { id: "tourist", ...home, sprite: "traveller", face: true, step: 0, get use() { return G.tourist === 0 || G.tourist === 3 ? act.tourist : null; }, hidden() { return (G.tourist === 1 || G.tourist === 2) && this.away; },
    tick(dt) {
      const leaving = G.tourist === 1 || G.tourist === 2; let to = leaving ? gone : home; if (leaving && this.x > 590) to = { x: 585, y: 368 }; else if (!leaving && this.x < 580) to = { x: 585, y: 368 }; if (this.away === undefined) { this.away = G.tourist === 1; if (this.away) Object.assign(this, gone); }
      if (G.tourist === 2 && this.away) { this.lost = (this.lost || 9) - dt; if (this.lost <= 0) { this.lost = 0; G.tourist = 3; hud(); save(); } }
      const dx = to.x - this.x, dy = to.y - this.y, d = Math.hypot(dx, dy); this.moving = false;
      if (UI.busy()) return;
      if (d > 3) { const v = Math.min(d, 85 * dt); this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * 8; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); this.away = false; }
      else if (leaving && to === gone) this.away = true; else if (to !== home) this.x = leaving ? 589 : 581; else { this.away = false; wander(this, dt); if (this.use) lostTalk(this, dt); }
    } },
  { id: "seller", x: 893, y: 459, sprite: "seller", only: "front", stand: [885, 488], reach: 66, use: act.seller, tick() { if (!G.milk) barkNear(this, "bSeller"); } },
  { id: "portella", x: 100, y: 358, tall: 48, wide: 60, stand: [104, 366], reach: 34, use: act.portella, hidden: () => !G.witness || G.friend },
  { id: "dog", x: 58, y: 368, sprite: "dog", only: "right", size: .5, use: act.dog, reach: 26, hidden: () => !G.milk || G.friend, tick() { barkNear(this, "bDog", 200); } },
  info("cazuffi", [400, 110, 640, 290], [560, 165]),
  { id: "corner", x: 414, y: 361, box: [386, 280, 446, 368], mark: [414, 288], stand: [440, 365], reach: 34, use: () => go("eagle", null, { x: 880, y: 500, dir: "left" }), tick() { if (!G.eagle) barkNear(this, "bEagle", 420); }, tall: 62 }, // to the Eagle Fountain and Via Belenzani
  { id: "neptune", x: 285, y: 440, box: [225, 120, 385, 300], mark: [300, 120], stand: [285, 452], reach: 44, first: () => G.glow && !G.spirits, use: act.neptune }
];
// Real Anguane in the Neptune fountain: only the Salvanèl's eyes see them.
const LADY = ["...hhh.....", "..hhhhh....", "..hhbbh....", ".hhhbbb....", ".hhh.b.....", ".hh.bbbb...", ".hhbbbbbb..", ".h.bbbb.b..", ".h.bbb...b.", "....bb...b.", "...bbbb....", "...bbbb....", "..bbbbbb...", "..bbbbbb...", ".bbbbbbb...", ".bbbbbbbb..", "..bbbbbb...", "...bbbbb...", "....bbb....", ".....bb...."];
function nymph(x, s, px, py, u, flip, i) { LADY.forEach((r, j) => { const sway = j > 10 ? Math.sin(s.time * 3 + i - j * .45) * (j - 10) * .22 : 0; [...r].forEach((c, k) => { if (c === ".") return; x.fillStyle = c === "h" ? "#5cc3ee" : "#e2fdff"; x.fillRect(px + ((flip ? 10 - k : k) - 5 + sway) * u, py + (j - 10) * u, u + .3, u + .3); }); }); }
function anguane(x, s) {
  for (let i = 0; i < 5; i++) {
    const w = s.time * (.28 + i * .03) + i * 1.26, front = Math.sin(w) > -.2, u = front ? 2.7 : 2, px = 285 + Math.cos(w) * (130 + (i % 3) * 40), py = 292 + Math.sin(w) * 24 - (i % 2) * 30 + Math.sin(s.time * 1.6 + i) * 4, back = Math.sin(w) > 0 ? -1 : 1;
    s.glow(px, py, 26 * u, front ? .8 : .4); x.globalAlpha = front ? .95 : .45;
    nymph(x, s, px, py, u, back < 0, i); x.globalAlpha = 1;
  }
}
const PIAZZA = {
  secret: (x, s) => { s.glow(100, 345, 34 + Math.sin(s.time * 2) * 3, .7, "255,205,110"); anguane(x, s); },
  tick: (dt, s) => { act4.start(s); Sound.stream(s.full ? .15 : Math.max(.12, 1 - Math.hypot(s.player.x - 280, s.player.y - 420) / 520)); },
  plate: P + "piazza-duomo-large.webp", zoom: 1.25, also: [...["jamie", "lady", "traveller", "seller", "dog"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")], start: { x: 452, y: 367, dir: "right" }, actors, under,
  scale: y => 40 + (Math.max(355, y) - 355) / 150 * 62,
  strip: x => [x < 700 ? 362 : x < 790 ? 380 : 392, 512],
  behind: p => p.y < 400 && p.x > 20 && p.x < 520,
  solids: [{ x: 272, y: 405, rx: 256, ry: 37 }, { x: 893, y: 464, rx: 66, ry: 16 }],
  layers: [{ src: P + "duomo-fountain.webp", y: 420, x: 0, top: 0, w: 540, h: 450 }, { src: P + "duomo-eagle.webp", y: 361, x: 398, top: 298, w: 31, h: 63 }, { src: P + "duomo-stall.webp", y: 466, x: 828, top: 358, w: 126, h: 110 }]
};

let birdIn = 2; const birds = dt => { if ((birdIn -= dt) < 0) { birdIn = 3 + Math.random() * 6; Sound.bird(); } };
// ---- the arrival: platform, hall, station front, Piazza Dante
const line = (...p) => x => { let i = 1; while (i < p.length - 1 && x > p[i][0]) i++; const [a, b] = [p[i - 1], p[i]]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
const way = (point, stand, mark, to, hidden) => ({ id: "exit", auto: true, point, x: stand[0], y: stand[1], stand, mark, tall: 90, wide: 70, reach: 40, use: to, hidden });
const DAY = "rgba(70,40,60,.08)", edge = f => { const g = line(...f); return x => [g(x), 520]; };
const PLATFORM = {
  plate: P + "arrival-platform.webp", zoom: 1.12, light: DAY, start: { x: 792, y: 404 }, also: [...OPENING.map(o => o.src), ...["jamie", "grandma"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")],
  scale: y => 8 + (y - 345) * .72, sides: [590, 935], strip: edge([[600, 519], [640, 497], [775, 402], [862, 402], [868, 494], [960, 494]]), solids: [], layers: [],
  actors: [{ id: "sign", far: true, x: 462, y: 290, box: [430, 245, 512, 305], mark: [478, 248], stand: [650, 505], reach: 70, use: act.sign },
    ...crowd([1, [[846, 456], [856, 446]], 20], [22, [[848, 400], [862, 420], [858, 486], [850, 516]], 44], [27, [[858, 408], [862, 470], [900, 515]], 34], [20, [[640, 512], [700, 500], [760, 512]], 50], [8, [[840, 402], [856, 440], [820, 515]], 62], [28, [[676, 498], [677, 498]]], [2, [[700, 512], [780, 470], [846, 404]], 50], [25, [[852, 396], [860, 430], [861, 430]], 50], [14, [[880, 516], [858, 470], [846, 400]], 46]), way("right", [922, 508], [930, 440], () => go("hall"))]
};
const HALL = {
  plate: P + "arrival-hall.webp", zoom: 1.12, light: "rgba(30,34,110,.24)", start: { x: 70, y: 500 }, also: ["assets/sprites/chapter-1/face-jamie.webp", P + "arrival-from-above.webp"],
  scale: y => 10 + (y - 300) * .66, sides: [20, 862], strip: edge([[0, 446], [262, 428], [270, 490], [655, 490], [664, 372], [786, 372], [794, 498], [960, 498]]), solids: [], layers: [],
  actors: [
    { ...info("mosaics", [0, 0, 480, 190], [285, 200]), use: () => guide("mosaics", G.months ? [] : [["jamie", "g3"], ["jamie", "g4"]]) },
    { id: "poster", far: true, x: 555, y: 405, box: [522, 245, 580, 410], mark: [552, 240], stand: [672, 432], reach: 60, use: act.poster },
    ...crowd([17, [[700, 376], [715, 420], [745, 500], [820, 512]], 64], [3, [[760, 376], [770, 440], [700, 500], [300, 505], [-60, 512]], 54], ["c24", [[180, 440], [181, 440]]], [15, [[-60, 505], [250, 500], [560, 508], [780, 500]], 32], [30, [[730, 380], [700, 440], [660, 505], [420, 512]], 66], [10, [[-70, 498], [300, 494], [640, 498], [790, 508]], 56], [29, [[690, 402], [691, 402]]], [24, [[715, 378], [690, 392], [680, 440], [690, 500]], 48], [21, [[770, 380], [745, 460], [600, 500], [330, 508]], 46], [16, [[232, 432], [233, 432]]], [23, [[745, 374], [760, 420], [720, 512], [120, 515], [-60, 516]], 66], [12, [[700, 372], [740, 400], [780, 470]], 48], [7, [[-60, 516], [420, 514], [800, 516]], 60]),
    way("right", [846, 508], [858, 440], () => { scene.full = { src: P + "arrival-from-above.webp", from: [.12, .7, 1], to: [.75, .5, 1], secs: 7 }; UI.say([["jamie", "g2"]], () => go("exterior")); })]
};
const EXTERIOR = {
  tick: dt => birds(dt),
  plate: P + "arrival-exterior.webp", zoom: 1.2, light: "rgba(52,34,96,.16)", start: { x: 560, y: 326 }, also: ["jamie", "officer"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp"),
  scale: y => 54 + (y - 320) * .4, sides: [16, 944], strip: edge([[0, 378], [235, 372], [330, 326], [628, 326], [636, 414], [740, 414], [960, 440]]), solids: [], layers: [],
  actors: [
    { id: "poster", far: true, x: 392, y: 314, box: [360, 205, 424, 318], mark: [392, 200], stand: [392, 332], reach: 44, use: act.poster2 },
    { id: "officer", x: 440, y: 404, sprite: "officer", face: true, use: act.officer, tick(dt) { if (UI.busy()) return; if (G.way) this.dir = "left"; else { wander(this, dt); barkNear(this, "bOfficer", 260); } } },
    info("station", [440, 195, 700, 300], [500, 190]),
    ...crowd([11, [[600, 328], [560, 380], [330, 430], [-60, 450]], 56], [13, [[540, 328], [545, 329]]], [6, [[480, 328], [500, 420], [700, 490], [1010, 500]], 64], [18, [[620, 330], [580, 400], [560, 516]], 54], ["c11", [[-60, 500], [300, 470], [640, 500], [1010, 515]], 110], ["c03", [[1010, 470], [660, 430], [600, 330]], 66], ["c13", [[330, 335], [250, 400], [120, 430], [-60, 440]], 32], [19, [[590, 330], [540, 390], [340, 440], [-60, 470]], 62]),
    stroll("dogman", 1.02, 58, [[1000, 500], [620, 470], [350, 430], [330, 340]], "bDogman", 0), stroll("boy1", .8, 92, [[480, 328], [560, 440], [1000, 506]], "bBoy", 3), stroll("girl2", .8, 92, [[450, 328], [520, 440], [1030, 512]], "bGirl", 3),
    stroll("showy", 1.04, 46, [[930, 470], [660, 440], [560, 340], [480, 330]], "bShowy", 2), stroll("boy2", .82, 58, [[-40, 480], [300, 470], [560, 490], [990, 512]], "bBoy2", 1),
    way("left", [30, 440], [34, 390], () => go("dante"), () => !G.way)]
};
let trailAt = -99; // when the prints came out of the pond
const print = (x, s, a, b, i, k) => sole(x, a, b, 1.5 * k, .75 * k, (.55 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2);
const RAIL = [[775, 326], [758, 342], [746, 360], [752, 380], [774, 397], [804, 411], [838, 422], [872, 431], [906, 438], [938, 443]];
function pond(x, s) {
  if (!G.trail) for (let n = 0; n < 4; n++) { const p = (s.time * .4 + n / 4) % 1; x.strokeStyle = "rgba(215,245,255," + (.9 * (1 - p)).toFixed(2) + ")"; x.lineWidth = 1.4; x.beginPath(); x.ellipse(830, 289, 6 + p * 62, 1 + p * 14, 0, 0, 7); x.stroke(); }
  else RAIL.forEach(([a, b], i) => { if (s.time - trailAt > i * .3) print(x, s, a, b, i, LAGHETTO.scale(b) / 62); });
}
const deep = (far, k = .75, low = 4) => y => low + Math.max(0, y - far) * k; // height of a person, from the horizon of each picture
const DANTE = {
  plate: R + "dante.webp", zoom: 1.12, light: "rgba(60,36,70,.10)", start: { x: 470, y: 522, dir: "back" }, also: ["assets/sprites/chapter-1/face-jamie.webp", R + "negrelli.webp"], tick: dt => birds(dt),
  scale: deep(362, .72), sides: [14, 946], strip: edge([[0, 396], [330, 390], [420, 408], [600, 480], [960, 514]]), solids: [], layers: [],
  actors: [
    { id: "negrelli", x: 40, y: 430, box: [0, 330, 110, 470], mark: [34, 380], point: "left", auto: true, stand: [30, 430], reach: 60, use: act.negrelli, hidden: () => G.negrelli },
    { id: "dante", x: 660, y: 415, box: [560, 75, 800, 420], mark: [665, 70], stand: [560, 474], reach: 70, use: act.dante },
    ...crowd(["c20", [[640, 508], [641, 508]]], ["c21", [[-60, 440], [200, 420], [350, 395]], 40], [27, [[300, 394], [240, 450], [-60, 500]], 32], ["c06", [[420, 410], [470, 460], [560, 520]], 54], ["c22", [[180, 470], [260, 440], [120, 430]], 74], ["c08", [[1010, 524], [620, 500], [400, 420]], 48]),
    stroll("mother", 1, 48, [[380, 394], [420, 440], [700, 516], [1010, 522]], "bMother", 2), stroll("showy", 1.04, 44, [[-50, 440], [180, 430], [330, 400]], "bShowy", 5),
    stroll("dogman", 1.02, 62, [[-60, 470], [300, 480], [620, 512], [1010, 522]], "bDogman", 1), stroll("boy1", .8, 90, [[380, 392], [330, 440], [200, 522]], "bBoy", 3), stroll("girl2", .8, 90, [[350, 392], [300, 440], [140, 522]], "bGirl", 3),
    way("down", [352, 398], [352, 366], () => go("regione"), () => !G.negrelli)]
};
const LAGHETTO = {
  plate: R + "laghetto.webp", zoom: 1.12, under: pond, tick(dt, s) { birds(dt); Sound.stream(Math.max(.1, 1 - Math.hypot(s.player.x - 830, s.player.y - 330) / 500) * .6); }, light: "rgba(30,40,80,.18)", start: { x: 60, y: 480, dir: "right" }, also: ["assets/sprites/chapter-1/face-jamie.webp"],
  scale: deep(258, .62), sides: [14, 946], strip: edge([[0, 408], [130, 360], [180, 330], [255, 325], [330, 350], [420, 370], [690, 370], [715, 326], [770, 326], [960, 366]]), solids: [], layers: [],
  actors: [
    info("chini", [470, 135, 610, 345], [540, 128]),
    { id: "lake", x: 850, y: 300, box: [700, 245, 960, 345], mark: [840, 250], stand: [800, 352], reach: 70, tall: 40, use: act.lake, tick() { if (!G.trail) barkNear(this, "bEagle", 900); } },
    stroll("mother", 1, 50, [[250, 330], [200, 400], [330, 470], [700, 500], [1010, 510]], "bMother", 2),
    way("right", [932, 446], [930, 396], () => go("incrocio"), () => !G.trail), ...crowd([26, [[240, 330], [300, 380], [560, 400]], 30], [28, [[90, 420], [91, 420]]], ["c23", [[260, 330], [340, 420], [300, 500], [200, 440]], 60], ["c27", [[330, 360], [420, 440], [700, 510]], 44])]
};
// The road to Piazza Duomo: Jamie walks by himself, but can be stopped and moved at any time.
function road(name, from, to, far, border, next, more = {}) {
  const dx = to[0] - from[0], dy = to[1] - from[1], down = more.point || "down", trail = more.trail !== false, scale = deep(far, more.k || .75), arrow = { left: [22, -46], right: [-22, -46], down: [0, -34] }[down];
  return { plate: R + name + ".webp", zoom: 1.12, light: more.light || "rgba(52,34,96,.18)", start: { x: from[0], y: from[1], dir: "back" }, walk: { x: to[0], y: to[1] }, far: Math.floor(Math.min(...border.map(b => b[1])) / 8) - 1, also: ["assets/sprites/chapter-1/face-jamie.webp"], tick: more.tick, over: more.over,
    under: trail ? (x, s) => { for (let i = 0; i < 11; i++) { const p = 1 - (1 - i / 11) ** 1.0, a = from[0] + dx * p + (i % 2 ? 5 : -5) * (1 - p), b = from[1] + dy * p; print(x, s, a, b, i, Math.max(.25, scale(b) / 70)); } } : null,
    scale, sides: more.sides || [14, 946], strip: edge(border), solids: [], layers: [], actors: [...(more.actors || []), way(down, to, more.mark || [to[0] + arrow[0], to[1] + arrow[1]], next, more.hidden)] };
}
const upstreet = () => G.square; // coming back from Piazza Duomo
const PLACES = { platform: PLATFORM, hall: HALL, exterior: EXTERIOR, dante: DANTE,
  regione: road("regione", [420, 522], [612, 402], 366, [[0, 527], [190, 440], [205, 388], [620, 388], [645, 404], [960, 458]], () => go("viale"), { trail: false, tick: dt => birds(dt), actors: [...crowd(["c05", [[330, 396], [480, 430], [1010, 480]], 62], [29, [[620, 395], [520, 460], [260, 524]], 54], [16, [[250, 440], [251, 440]]], ["c12", [[-60, 500], [300, 450], [600, 400]], 100]), info("regione", [235, 262, 480, 372], [360, 254]), stroll("girl2", .8, 86, [[600, 400], [400, 440], [120, 524]], "bGirl", 0), stroll("dogman", 1.02, 56, [[230, 400], [560, 420], [1010, 500]], "bDogman", 1)] }),
  viale: road("viale", [560, 524], [541, 386], 368, [[0, 527], [230, 526], [460, 396], [485, 378], [600, 378], [700, 424], [960, 484]], () => go("laghetto"), { trail: false, tick: dt => birds(dt), actors: crowd(["c09", [[560, 388], [600, 440], [760, 520]], 48], ["c28", [[500, 386], [440, 430], [330, 520]], 54]) }),
  laghetto: LAGHETTO,
  incrocio: road("incrocio", [480, 524], [496, 384], 366, [[0, 522], [230, 446], [475, 374], [515, 374], [640, 458], [960, 522]], () => go("discesa"), { tick: dt => birds(dt), actors: crowd(["c04", [[700, 480], [560, 410], [512, 380]], 66], ["c10", [[-60, 510], [230, 470], [470, 384]], 46]) }),
  discesa: road("discesa", [480, 524], [498, 390], 362, [[0, 526], [470, 380], [520, 380], [840, 526], [960, 527]], () => go("vicolo"), { actors: [...crowd(["c16", [[520, 392], [620, 450], [800, 524]], 56]), stroll("boy2", .86, 60, [[150, 500], [420, 400]], "bBoy2", 0)] }),
  vicolo: road("vicolo", [500, 524], [478, 420], 384, [[0, 527], [130, 526], [400, 412], [560, 412], [900, 526], [960, 527]], () => go("svolta"), { actors: crowd(["c01", [[440, 416], [400, 450], [300, 520]], 50], ["c14", [[540, 416], [640, 480], [760, 526]], 46], [7, [[520, 418], [600, 470], [680, 524]], 54]) }),
  svolta: road("svolta", [470, 506], [930, 525], 372, [[0, 442], [180, 426], [480, 462], [960, 527]], () => go("belenzani1"), { point: "right", mark: [926, 468], actors: [info("conti", [270, 60, 900, 320], [440, 110]),
    { id: "toGalasso", auto: true, x: 204, y: 432, point: "left", stand: [200, 432], mark: [226, 386], tall: 60, wide: 60, reach: 40, use: () => go("galasso") }, stroll("showy", 1.04, 46, [[240, 436], [520, 478], [820, 520]], "bShowy", 1), ...crowd(["c13", [[700, 505], [701, 505]]], ["c17", [[190, 432], [430, 470], [960, 527]], 52], ["c02", [[960, 527], [560, 490], [200, 436]], 54])] }),
  galasso: { ...road("galasso", [650, 512], [540, 526], 463, [[470, 526], [600, 509], [700, 486], [768, 472]], () => go("svolta", null, { x: 270, y: 446, dir: "right" }), { k: 1.45, trail: false, point: "left", mark: [540, 470], sides: [520, 768], actors: [{ id: "galasso", x: 400, y: 530, box: [150, 0, 590, 440], mark: [470, 280], stand: [585, 518], reach: 26, use: act.galasso }] }), plate: P + "arrival-palazzo-galasso.webp", walk: null },
  belenzani1: road("belenzani-1", [480, 524], [628, 318], 292, [[0, 462], [240, 388], [600, 308], [640, 306], [690, 318], [860, 526], [960, 527]], () => go("belenzani2"), { k: .62, actors: [info("belenzani", [100, 165, 215, 252], [158, 192]), info("mirana", [420, 0, 525, 300], [488, 120]), info("thun", [50, 40, 418, 350], [385, 205]), info("benvenuti", [690, 40, 960, 320], [735, 190]), ...crowd([12, [[620, 312], [540, 400], [380, 520]], 46], ["c18", [[650, 316], [660, 420], [700, 520]], 56], ["c29", [[610, 312], [480, 380], [160, 500]], 62], [5, [[120, 470], [420, 370], [600, 316]], 32]), stroll("showy", 1.04, 46, [[660, 330], [560, 420], [300, 500]], "bShowy", 1)] }),
  belenzani2: road("belenzani-2", [330, 524], [206, 388], 342, [[0, 502], [165, 472], [185, 374], [225, 370], [420, 458], [640, 524], [960, 527]], () => go("geremia"), { k: .7, sides: [20, 640], actors: crowd(["c15", [[200, 380], [260, 450], [420, 520]], 48], ["c02", [[230, 372], [430, 462], [620, 524]], 52], [30, [[220, 376], [300, 430], [470, 520]], 58]) }),
  geremia: road("geremia", [470, 522], [40, 408], 368, [[0, 380], [100, 398], [290, 440], [560, 512], [700, 527], [960, 527]], () => G.square ? go("eagle", null, EAGLE_TOP) : go("belenzani3"), { point: "left", actors: [...crowd(["c24", [[250, 440], [251, 440]]], ["c25", [[30, 395], [200, 430], [360, 470]], 30], ["c05", [[640, 526], [300, 470], [30, 400]], 60]),
    info("geremia", [250, 130, 540, 400], [400, 190])] }),
  belenzani3: road("belenzani-3", [520, 524], [486, 316], 268, [[0, 527], [350, 526], [466, 306], [502, 306], [560, 400], [660, 524], [960, 527]], () => go("belenzani4"), { k: .58, sides: [350, 660], actors: crowd(["c14", [[492, 320], [560, 420], [600, 516]], 48]) }),
  belenzani4: road("belenzani-4", [690, 524], [706, 336], 288, [[0, 527], [410, 526], [600, 388], [680, 332], [735, 326], [770, 352], [900, 500], [960, 527]], () => go("eagle"), { k: .6, sides: [410, 940], actors: [...crowd(["c26", [[700, 340], [760, 430], [820, 520]], 46]), stroll("dogman", 1.02, 60, [[704, 345], [680, 430], [600, 520]], "bDogman", 0)] }),
  eagle: { ...road("aquila", [240, 312], [924, 492], 280, [[0, 382], [130, 338], [222, 304], [262, 304], [330, 352], [420, 410], [620, 420], [960, 434]], () => go("duomo", null, null), { point: "right", k: .56, over: nightingale, actors: [
    info("cazuffi", [570, 60, 900, 230], [730, 90]), stroll("boy1", .8, 88, [[330, 380], [600, 470], [1010, 490]], "bBoy", 5, { hidden: () => G.awake }),
    { id: "teller1", x: 420, y: 436, sprite: "lady", size: .92, face: true, use: act.tale1, hidden: () => !G.awake }, { id: "teller2", x: 604, y: 442, sprite: "boy1", size: .8, face: true, use: act.tale2, hidden: () => !G.awake }, veiled, stroll("girl2", .8, 88, [[300, 380], [560, 480], [1040, 500]], "bGirl", 5),
    { id: "eagle", x: 517, y: 398, box: [476, 210, 560, 402], mark: [517, 206], stand: [500, 428], reach: 60, tall: 180, use: act.eagle, tick() { if (!G.eagle) barkNear(this, "bEagle", 700); } },
    { id: "up", x: 240, y: 312, box: [190, 230, 300, 330], mark: [240, 262], tall: 40, stand: [242, 316], reach: 24, use: () => go("geremia"), hidden: () => !upstreet() },
    { ...way("left", [26, 470], [30, 418], () => go("duomo", null, { x: 150, y: 366, dir: "left" }), () => !G.square), id: "toPortella" },
    ...crowd(["c19", [[700, 440], [701, 440]]], ["c30", [[660, 446], [610, 470], [680, 480]], 50], ["c09", [[-60, 420], [300, 450], [700, 510], [1010, 520]], 46], [14, [[250, 312], [330, 400], [420, 520]], 50], [27, [[80, 400], [360, 440], [820, 450]], 32]), stroll("mother", 1, 50, [[300, 420], [700, 480], [1010, 505]], "bMother", 3)] }), tick: (dt, s) => Sound.stream(Math.max(.1, 1 - Math.hypot(s.player.x - 517, s.player.y - 420) / 400) * .7) },
  duomo: PIAZZA };
PIAZZA.actors.push(runner, way("right", [934, 454], [930, 404], () => go("garibaldi"), () => !G.chase)); Object.assign(PLACES, chasePlaces());
PLACES.eagle.secret = (x, s) => { s.glow(517, 390, 60, .3); if (G.spirits) s.glow(514, 222, 16 + Math.sin(s.time * 3) * 3, .9, "255,200,80"); };
for (const a of PLACES.eagle.actors) if (["c30", "p14", "c19", "p27", "mother"].includes(a.sprite)) a.hidden = () => G.awake && !G.sworn; // keep the stage clear
for (const n of ["geremia", "eagle", "duomo"]) PLACES[n].also = [...PLACES[n].also, "assets/sprites/chapter-1/face-salvanel.webp", ...["front", "back", "left", "right"].flatMap(d => [1, 2, 3].map(f => "assets/sprites/chapter-1/salvanel-" + d + "-" + f + ".webp"))];
const EAGLE_TOP = { x: 252, y: 330 }; PLACES.eagle.also.push(P + "eagle-fountain.webp", ...["lady", "child", "bird", "veil"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")); PLACES.duomo.also.push(P + "portella-door.webp", "assets/sprites/chapter-1/bowl.webp");
function go(place, caption, start) {
  const to = PLACES[place], first = place === "duomo" && !G.square;
  UI.panel = false; scene.go(to, start || to.start, caption && t(caption), () => { G.place = place; if (!G.been.includes(place)) G.been.push(place); if (place === "duomo") G.square = true; hud(); Sound.music(MUSIC[place] || "water"); if (place === "platform") { Sound.train(); setTimeout(() => Sound.chime(), 2600); } }).then(() => {
    save(); if (first) { bell(); scene.target = { x: 610, y: 470 }; } else if (to.walk && (!G.square || to.chase)) scene.target = { ...(to.hide < G.hunt ? { x: to.actors.at(-1).stand[0], y: to.actors.at(-1).stand[1] } : to.walk) };
  });
}
let scene = null;

// ---- interface
const EARLY = { platform: "oExit", hall: "oExit", regione: "oCross", viale: "oCross" };
const chaseGoal = () => { const d = PLACES[G.place]; return G.place === "duomo" ? "oTower" : G.place === "fiera" ? (!G.fiera ? "oRun" : !G.pot ? "oPot" : !G.mask ? "oThief" : !G.told ? "oTell" : !G.choice ? "oChoose" : !G.called ? "oCall" : !G.river ? "oRide" : "oRiver") : G.place === "bivio" ? (!G.two ? "oFork" : "oDull") : G.place === "mazzini1" && !G.bread ? "oBread" : d.hide >= G.hunt ? "oHide" : "oRun"; };
const goal = () => EARLY[G.place] ? EARLY[G.place] : G.place === "exterior" ? (G.way ? "oLeft" : "oAsk") : G.place === "dante" ? (G.negrelli ? "oCross" : "oNegrelli") : G.place === "laghetto" ? (G.trail ? "oOn" : "oLake") : !G.square ? "oOn" : G.friend ? (!G.seen ? "oEyes" : !G.glow ? "oShine" : !G.spirits ? "oSpirits" : !G.awake ? "oAwake" : !G.veil ? "oTales" : !G.dim ? "oVeil" : !G.sworn ? "oSwear" : !G.chase ? "oFur" : chaseGoal()) : !G.prints ? "oPrints" : !G.witness ? "oWitness" : G.milk ? "oPortella" : G.coins ? "oMilk" : "oCoin";
let goalAt = 0; setInterval(() => { if (!UI.busy() && !open && opening < 0) $("goal").classList.toggle("stuck", performance.now() - goalAt > 60000); }, 3000); // still the same after a minute: it asks to be tapped
function hud() {
  document.documentElement.lang = G.lang ? "en" : "it"; document.title = "SD Tridentum — " + t("title");
  { const g = t(opening >= 0 ? OPENING[opening].title : goal()); if ($("goal").textContent !== g) { $("goal").textContent = g; $("goal").classList.remove("new"); void $("goal").offsetWidth; $("goal").classList.add("new"); goalAt = performance.now(); } } $("coins").textContent = G.coins; $("skip").textContent = t("skip");
  $("eyes").hidden = !G.friend; $("eyes").classList.toggle("on", !!scene && scene.eyes); $("eyes").classList.toggle("call", G.friend && !G.seen); $("eyes").setAttribute("aria-label", t("eyes"));
$("map").setAttribute("aria-label", t("map")); $("menu").setAttribute("aria-label", t("menu")); $("goal").setAttribute("title", t("mHelp")); $("book").setAttribute("aria-label", t("notebook")); $("more").setAttribute("aria-label", t("next")); $("tip").textContent = t("tipEyes"); $("tip").classList.toggle("on", G.friend && !G.seen && G.opened);
}
const SRC = { nova: ["IBGE, Nova Trento, Histórico", "https://biblioteca.ibge.gov.br/visualizacao/dtb/santacatarina/novatrento.pdf"], council: ["Wikisource, Le bregostane e l Conzil de Trent", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], disfida: ["Il Dolomiti, Vigiliane verso il gran finale", "https://www.ildolomiti.it/cultura-e-spettacoli/vigiliane-verso-il-gran-finale-questa-sera-i-fuochi-e-la-disfida-dei-ciusi-e"], breg: ["Wikisource, Fiabe e leggende della Valle di Fassa", "https://it.wikisource.org/wiki/Fiabe_e_leggende_della_Valle_di_Fassa/6"], eagle: ["Wikipedia, Fontana dell'Aquila (Trento)", "https://it.wikipedia.org/wiki/Fontana_dell%27Aquila_(Trento)"], salvanel: ["Visit Trentino, Salvan, Vivane e Bregostane", "https://www.visittrentino.info/it/articoli/dolomiti/leggende-salvan-vivane-bregostane"], guane: ["Il Dolomiti, La Guàna di Primiero", "https://www.ildolomiti.it/societa/2025/dalle-radici-della-tempesta-vaia-nasce-la-guana-di-primiero-la-nuova-scultura-di-marco-martalar-come-simbolo-di-rinascita-e-resilienza"], pond: ["Trentino Cultura, Giardini di piazza Dante", "https://www.cultura.trentino.it/Approfondimenti/Giardini-di-piazza-Dante"], galasso: ["Italia.it, Palazzo Fugger Galassio", "https://www.italia.it/it/trentino/trento/palazzo-fugger-galassio"], negrelli: ["Provincia di Trento, Luigi Negrelli, 150 anni fa il Canale di Suez", "https://www.ufficiostampa.provincia.tn.it/Comunicati/Luigi-Negrelli-150-anni-fa-il-Canale-di-Suez"], adige: ["Il Dolomiti, Dalle parole al bronzo", "https://www.ildolomiti.it/cultura/2021/dalle-parole-al-bronzo-una-mostra-letture-e-incontri-per-i-125-della-statua-di-dante-tonezzer-piazza-creata-per-dare-a-trento-un-volto-moderno"], dante: ["Anna Pegoretti, Il monumento a Dante nella Trento irredenta", "https://romatrepress.uniroma3.it/wp-content/uploads/2023/01/15-Anna-Pegoretti.pdf"], ave: ["Le bregostane e l Conzil de Trent, Wikisource", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], viv: ["Visit Trentino, Salvan, Vivane e Bregostane", "https://www.visittrentino.info/it/articoli/dolomiti/leggende-salvan-vivane-bregostane"] };
let open = null; const Panel = { toggle(p) { panel(open === p ? null : p); } };
function panel(kind) {
  if (kind === "book") Sound.page(); if (kind && !open) panel.was = UI.panel; open = kind; UI.panel = kind ? true : ["map", "book", "menu", "help", "sure"].includes(panel.last) ? !!panel.was : false; panel.last = kind; $("panel").classList.toggle("on", !!kind); if (!kind) return; const b = $("box"); b.innerHTML = ""; b.className = "";
  const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; b.appendChild(e); return e; }, button = (k, f) => { const e = add("button", t(k)); e.onclick = f; return e; };
  const again = () => panel("sure"); if (Pages[kind]) Pages[kind](b, button);
  if (kind === "start") { add("h1", t("title")); add("p", t("help")); const old = G.opened || G.prints || G.witness || G.coins || G.tourist; const bar = add("div", "", "bar"), fill = document.createElement("div"); fill.id = "load"; bar.appendChild(fill); let gone = false;
    scene.ready.then(() => { if (open !== "start" || gone || !bar.isConnected) return; gone = true; bar.remove(); button(old ? "resume" : "start", () => { panel(null); fullscreen(true); if (!G.opened) openingStep(0); else { Sound.music(MUSIC[G.place] || "water"); if (G.place === "duomo") bell(); } }); if (old) button("restart", again); const l = button("lang", () => { G.lang = 1 - G.lang; hud(); save(); panel("start"); }); l.textContent = G.lang ? "Italiano" : "English"; l.classList.add("quiet"); b.querySelector("button").focus(); }); }
  if (kind === "end") { add("h1", t("endTitle")); add("p", t("endText")); add("p", t("guideTitle") + ": " + G.guide.length + "/" + Object.keys(GUIDE).length); button("explore", () => { G.end = false; save(); panel(null); scene.full = null; Sound.music(MUSIC[G.place] || "water"); hud(); }); button("restart", again); }
  if (kind === "book") Book.open(b);
  const f = b.querySelector("button"); if (f) f.focus(); b.scrollTop = 0;
}
// Full screen: asked at start, and with the button at the top. iPhone browsers do not allow it.
const canFull = !!(document.documentElement.requestFullscreen && document.fullscreenEnabled);
function fullscreen(on) { if (!canFull) return; const p = on ? (document.fullscreenElement ? null : document.documentElement.requestFullscreen({ navigationUI: "hide" })) : document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); }
const here = PLACES[G.place] || PLATFORM; here.player = G.x ? { x: G.x, y: G.y } : here.start; scene = new Scene($("c"), here, UI);
scene.ready.then(async () => { const list = Object.values(PLACES); for (const p of list.slice(list.indexOf(here) + 1)) await scene.preload(p); }); // the next places arrive while playing
 scene.dtBark = 1 / 60;
$("talk").onclick = e => { if (!e.target.closest("#options")) UI.advance(); };
$("skip").onclick = openingEnd;
$("eyes").onclick = () => { look(!scene.eyes); $("eyes").blur(); };
addEventListener("keydown", e => { if (e.key.toLowerCase() === "q" && !e.repeat && !e.ctrlKey && !e.metaKey) look(!scene.eyes); });
for (const k of ["map", "book", "menu", "goal"]) $(k).onclick = () => { const p = k === "goal" ? "help" : k; if (opening >= 0 && k !== "menu") return; if (open && !["map", "book", "menu", "help", "sure"].includes(open)) return; if (!open && (UI.panel || UI.queue.length || UI.choice) && k !== "menu") return; Panel.toggle(p); $(k).blur(); };
addEventListener("keydown", e => { if (e.key === "Escape" && ["map", "book", "menu", "help", "sure"].includes(open)) Panel.toggle(open); if (e.key.toLowerCase() === "m" && !UI.busy() && !e.ctrlKey && !e.metaKey) Panel.toggle("map"); if (open === "book" && e.key.startsWith("Arrow")) { e.preventDefault(); Book.turn(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1); } });
addEventListener("pagehide", save);
if (G.friend) scene.joined("salvanel"); Start.keep(); hud(); if (G.end) panel("end"); else panel("start");
