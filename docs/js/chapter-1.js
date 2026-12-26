// Chapter 1: the arrival (station, Piazza Dante) and scene 1, Piazza Duomo. Story in docs/chapter-1-script.md, sources in docs/legends.md.
const $ = id => document.getElementById(id), SAVE = "sd-tridentum-chapter-1";
const fresh = () => ({ lang: 0, mute: false, coins: 0, prints: false, witness: false, tourist: 0, milk: false, met: false, eagle: false, opened: false, end: false, place: "platform", way: false, poster: false, dante: false, negrelli: false, chini: false, trail: false, galasso: false, x: 0, y: 0 });
let G = fresh(); try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && typeof s === "object") G = { ...G, ...s, place: s.place || (s.opened ? "duomo" : "platform") }; } catch (_) {}
if (G.tourist === 2) G.tourist = 3; // he was wandering when the page was closed
const save = () => { if (scene && !scene.moving && scene.def === PLACES[G.place]) { G.x = Math.round(scene.player.x); G.y = Math.round(scene.player.y); } try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} };
const t = k => TEXT[k][G.lang];

// ---- sound (js/sound.js)
Sound.muted = G.mute; const bell = () => Sound.bell(), coin = () => Sound.coin(), blip = () => Sound.blip(), found = () => Sound.found();
const MUSIC = { platform: "station", hall: "station", exterior: "station", dante: "water", galasso: "water", duomo: "square" };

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
const set = o => { Object.assign(G, o); hud(); save(); };
const act = {
  prints() { scene.closeup = drawPrint; const first = !G.prints; UI.say(first ? [["jamie", "p0"], ["jamie", "p2"], ["jamie", "p3"]] : [["jamie", "p4"]], () => { scene.closeup = null; if (first) { found(); set({ prints: true }); } }); },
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
    if (!G.milk) { scene.full = P + "portella.webp"; return UI.say([["jamie", "e1"], ["jamie", "e2"]], () => { scene.full = null; set({ met: true }); }); }
    scene.full = P + "portella.webp"; Sound.music("pact"); Sound.shutter(); UI.say([["jamie", "e3"], ["dog", "d3"]], () => { set({ end: true }); panel("end"); });
  },
  dog() { UI.say([["dog", "d1"], ["jamie", "d2"], ["dog", "d3"]]); },
  sign() { UI.say([["jamie", "g1"]]); },
  poster() { scene.full = { src: P + "arrival-hall.webp", from: [.575, .55, 1.5], to: [.578, .62, 3.4], secs: 3 }; UI.say([["jamie", "v1"], ["jamie", "v2"]], () => { scene.full = null; if (!G.poster) { found(); set({ poster: true }); } }); },
  poster2() { scene.full = { src: P + "arrival-exterior.webp", from: [.42, .5, 1.5], to: [.41, .47, 3.6], secs: 3 }; UI.say([["jamie", "v3"], ["jamie", "v4"]], () => { scene.full = null; }); },
  officer() { UI.say(G.way ? [["officer", "o5"]] : [["jamie", "o1"], ["officer", "o2"], ["officer", "o3"], ["jamie", "o4"]], () => { if (!G.way) { found(); set({ way: true }); } }); },
  // Piazza Dante starts the story: the man who moved the waters, the river that was moved, the basin that moves by itself.
  negrelli() { scene.full = { src: P + "arrival-piazza-dante.webp", from: [.8, .8, 2], to: [.8, .56, 2.3], secs: 6 }; UI.say([["jamie", "k1"], ["jamie", "k2"], ["jamie", "k3"]], () => { scene.full = null; if (!G.negrelli) { found(); set({ negrelli: true }); } }); },
  chini() {
    scene.full = { src: P + "arrival-piazza-dante.webp", from: [.2, .7, 1.9], to: [.2, .88, 2.6], secs: 6 }; const about = [["jamie", "c1"]];
    if (G.trail || !G.negrelli) return UI.say(G.trail ? [["jamie", "c5"]] : about, () => { scene.full = null; set({ chini: true }); });
    UI.say([...(G.chini ? [] : about), ["jamie", "c3"], ["jamie", "c4"]], () => { scene.full = null; scene.closeup = drawPrint; UI.say([["jamie", "p1"], ["jamie", "p5"], ["jamie", "p6"]], () => { scene.closeup = null; found(); trailAt = scene.time; Sound.drip(); set({ chini: true, trail: true }); }); });
  },
  galasso() { scene.full = { src: P + "arrival-palazzo-galasso.webp", from: [.4, .8, 1.5], to: [.32, .3, 1.7], secs: 6 }; UI.say([["jamie", "q1"], ["jamie", "q2"], ["jamie", "q3"]], () => { scene.full = null; if (!G.galasso) { found(); set({ galasso: true }); } }); },
  dante() { scene.full = { src: P + "arrival-piazza-dante.webp", from: [.43, .8, 1.6], to: [.43, .25, 1.9], secs: 6 }; UI.say([["jamie", "m1"], ["jamie", "m2"]], () => { scene.full = null; if (!G.dante) { found(); set({ dante: true }); } }); },
  eagle() { scene.full = { src: P + "eagle-fountain.webp", from: [.44, .78, 1], to: [.44, .2, 1.05], secs: 6 }; UI.say([["jamie", "a1"], ["jamie", "a2"], ["jamie", "a3"]], () => { scene.full = null; if (!G.eagle) { found(); set({ eagle: true }); } }); }, neptune() { UI.say([["jamie", "n1"]]); }
};

// ---- opening: three pictures, one tap each
const OPENING = [
  { src: "assets/plates/opening-bench-grandmother.webp", title: "oOpening", from: [.62, .3, 1], to: [.78, .84, 2.3], secs: 7, up: true, lines: [["grandma", "i1"], ["grandma", "i2"], ["jamie", "i3"]] },
  { src: "assets/plates/opening-flight.webp", title: "oFlight", from: [.3, .5, 1.15], to: [.42, .5, 1], secs: 6, lines: [["jamie", "i4"]] },
  { src: "assets/plates/opening-train-map.webp", title: "oTrain", from: [.52, 1, 1.7], to: [.52, 0, 1.7], secs: 8, lines: [["jamie", "i6"]] },
  { src: "assets/plates/opening-train.webp", title: "oTrain", from: [.36, .5, 1], to: [.45, .5, 1.12], secs: 6, lines: [["jamie", "i5"]] }];
let opening = -1;
function openingStep(n) {
  if (n >= OPENING.length) return openingEnd();
  opening = n; const o = OPENING[n]; scene.full = { ...o }; Sound.music("travel"); $("skip").hidden = false; $("skip").classList.toggle("low", !!o.up); hud(); UI.say(o.lines, () => openingStep(n + 1));
}
function openingEnd() { if (opening < 0) return; opening = -1; UI.queue = []; UI.done = null; UI.hide(); $("skip").hidden = true; set({ opened: true }); go("platform"); }

// ---- the wet print: pixel shape used on the ground and in the close-up
const SOLE = ["..####..", ".######.", "########", "#.##.##.", "########", "##.##.##", "########", ".######.", "..####..", "..####..", ".######.", ".#.##.#.", ".######.", "..####.."];
function sole(x, px, py, s, sy, alpha, flip) { x.fillStyle = "rgba(150,226,255," + alpha + ")"; SOLE.forEach((r, j) => [...r].forEach((c, i) => { if (c === "#") x.fillRect(px + ((flip ? 7 - i : i) - 4) * s, py + (j - 7) * sy, s + .2, sy + .2); })); }
const TRAIL = [[420, 456], [452, 450], [486, 455], [518, 445], [549, 440], [574, 424], [583, 405], [572, 387], [548, 375], [518, 368], [486, 366], [456, 363], [150, 366], [176, 363]].reverse(); // from Via Belenzani, round the Neptune
function under(x, s) { TRAIL.forEach(([a, b], i) => sole(x, a, b, 1.5, .75, (.42 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2)); }
function drawPrint(x, vw, vh) { const w = 170, h = 210, a = vw / 2 - w / 2, b = $("talk").classList.contains("up") ? vh - h - 16 : 60; x.fillStyle = "#1b2140"; x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a, b, w, h, 10); x.fill(); x.stroke(); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { x.fillStyle = (i + j) % 2 ? "#3a3558" : "#443d64"; x.beginPath(); x.roundRect(a + 7 + i * 26 + (j % 2 ? 2 : 0), b + 8 + j * 28, 24, 25, 4); x.fill(); } sole(x, vw / 2, b + h / 2, 13, 13, .92, false); }

// ---- the square
const P = "assets/plates/", wander = (a, dt) => { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.wait = 2 + Math.random() * 4; a.dir = ["front", "left", "right"][Math.floor(Math.random() * 3)]; } };
const gone = { x: 214, y: 362 }, home = { x: 690, y: 402 };
const barkNear = (a, k, r = 170) => { a.b = (a.b || 1 + Math.random() * 3) - scene.dtBark; if (a.b <= 0) { a.b = 7 + Math.random() * 4; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) < r) { if (scene.bark(a, { toString: () => t(k) })) { if (k === "bEagle") Sound.drip(); if (k === "bDog" || k === "bDogman") Sound.bark(); } } } };
// Citizens strolling: they follow their points back and forth, resting at each end.
function stroll(sprite, size, speed, pts, bark, start = 0, more = {}) {
  return { ...more, id: more.id || sprite, sprite, size, x: pts[0][0], y: pts[0][1], step: 0, n: 1, way: 1, rest: start, tick(dt) {
    if (bark && !(more.quiet && more.quiet())) barkNear(this, bark, 150);
    if (UI.busy()) { this.moving = false; return; } if (this.use && Math.hypot(scene.player.x - this.x, scene.player.y - this.y) < 95) { this.moving = false; this.dir = "front"; return; }
    if ((this.rest -= dt) > 0) { if (this.moving) this.dir = "front"; this.moving = false; return; }
    const [tx, ty] = pts[this.n], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = speed * (.6 + scene.scale(this.y) / 160) * dt;
    if (d <= v) { this.x = tx; this.y = ty; if (this.n === 0 || this.n === pts.length - 1) { this.way *= -1; this.rest = 2 + Math.random() * 6; } this.n = Math.max(0, Math.min(pts.length - 1, this.n + this.way)); this.moving = false; return; }
    this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * speed / 9; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front");
  } };
}
const actors = [
  stroll("showy", 1.04, 46, [[800, 396], [660, 374], [560, 368]], "bShowy"),
  stroll("dogman", 1.02, 62, [[1010, 503], [700, 500], [560, 462], [330, 470], [-60, 500]], "bDogman", 3),
  stroll("mother", 1, 54, [[-60, 478], [180, 470], [420, 456], [560, 420], [640, 380]], "bMother", 1),
  stroll("boy1", .8, 96, [[1000, 440], [760, 470], [520, 504], [-50, 508]], "bBoy", 6),
  stroll("girl2", .8, 96, [[1040, 446], [800, 478], [560, 510], [-10, 511]], "bGirl", 6),
  stroll("boy2", .86, 58, [[600, 372], [560, 410], [590, 470], [760, 500], [1000, 506]], "bBoy2", 9),
  { id: "prints", x: 556, y: 440, tall: 14, box: [440, 428, 600, 464], reach: 66, mark: [580, 398], use: act.prints, hidden: () => false },
  stroll("lady", .92, 34, [[452, 486], [330, 478], [500, 500], [585, 494]], "bWitness", 1, { id: "witness", face: true, use: act.witness, quiet: () => G.witness }),
  { id: "tourist", ...home, sprite: "traveller", face: true, step: 0, get use() { return G.tourist === 0 || G.tourist === 3 ? act.tourist : null; }, hidden() { return (G.tourist === 1 || G.tourist === 2) && this.away; },
    tick(dt) {
      const leaving = G.tourist === 1 || G.tourist === 2; let to = leaving ? gone : home; if (leaving && this.x > 590) to = { x: 585, y: 368 }; else if (!leaving && this.x < 580) to = { x: 585, y: 368 }; if (this.away === undefined) { this.away = G.tourist === 1; if (this.away) Object.assign(this, gone); }
      if (G.tourist === 2 && this.away) { this.lost = (this.lost || 9) - dt; if (this.lost <= 0) { this.lost = 0; G.tourist = 3; hud(); save(); } }
      const dx = to.x - this.x, dy = to.y - this.y, d = Math.hypot(dx, dy); this.moving = false;
      if (UI.busy()) return;
      if (d > 3) { const v = Math.min(d, 85 * dt); this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * 8; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); this.away = false; }
      else if (leaving && to === gone) this.away = true; else if (to !== home) this.x = leaving ? 589 : 581; else { this.away = false; wander(this, dt); if (this.use) barkNear(this, "bTourist"); }
    } },
  { id: "seller", x: 893, y: 459, sprite: "seller", only: "front", stand: [885, 488], reach: 66, use: act.seller, tick() { if (!G.milk) barkNear(this, "bSeller"); } },
  { id: "portella", x: 226, y: 362, tall: 50, wide: 40, mark: [226, 306], stand: [226, 365], reach: 30, use: act.portella, hidden: () => !G.witness }, // the way into Via Belenzani, to Palazzo Geremia
  { id: "dog", x: 118, y: 366, sprite: "dog", only: "right", size: .5, use: act.dog, reach: 34, hidden: () => !G.milk, tick() { barkNear(this, "bDog", 110); } },
  { id: "eagle", x: 169, y: 362, tall: 62, wide: 34, mark: [169, 292], stand: [172, 366], reach: 34, use: act.eagle, tick() { if (!G.eagle) barkNear(this, "bEagle", 420); } },
  { id: "neptune", x: 285, y: 440, box: [225, 120, 385, 300], mark: [300, 120], stand: [285, 452], reach: 44, use: act.neptune }
];
const PIAZZA = {
  tick: (dt, s) => Sound.stream(s.full ? .15 : Math.max(.12, 1 - Math.hypot(s.player.x - 280, s.player.y - 420) / 520)),
  plate: P + "piazza-duomo-large.webp", zoom: 1.25, also: [P + "portella.webp", P + "eagle-fountain.webp", ...["jamie", "lady", "traveller", "seller", "dog"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")], start: { x: 206, y: 364, dir: "right" }, actors, under,
  scale: y => 40 + (Math.max(355, y) - 355) / 150 * 62,
  strip: x => [x < 700 ? 362 : x < 790 ? 380 : 392, 512],
  behind: p => p.y < 400 && p.x > 20 && p.x < 520,
  solids: [{ x: 272, y: 405, rx: 256, ry: 37 }, { x: 893, y: 464, rx: 66, ry: 16 }],
  layers: [{ src: P + "duomo-fountain.webp", y: 420, x: 0, top: 0, w: 540, h: 450 }, { src: P + "duomo-eagle.webp", y: 361, x: 154, top: 300, w: 30, h: 62 }, { src: P + "duomo-stall.webp", y: 466, x: 828, top: 358, w: 126, h: 110 }]
};

let birdIn = 2; const birds = dt => { if ((birdIn -= dt) < 0) { birdIn = 3 + Math.random() * 6; Sound.bird(); } };
// ---- the arrival: platform, hall, station front, Piazza Dante
const line = (...p) => x => { let i = 1; while (i < p.length - 1 && x > p[i][0]) i++; const [a, b] = [p[i - 1], p[i]]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
const way = (point, stand, mark, to, hidden) => ({ id: "exit", auto: true, point, x: stand[0], y: stand[1], stand, mark, tall: 90, wide: 70, reach: 40, use: to, hidden });
const DAY = "rgba(70,40,60,.08)", edge = f => { const g = line(...f); return x => [g(x), 520]; };
const PLATFORM = {
  plate: P + "arrival-platform.webp", zoom: 1.12, light: DAY, start: { x: 792, y: 404 }, also: [...OPENING.map(o => o.src), ...["jamie", "grandma"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")],
  scale: y => 8 + (y - 345) * .72, sides: [612, 935], strip: edge([[600, 519], [640, 497], [775, 402], [862, 402], [868, 494], [960, 494]]), solids: [], layers: [],
  actors: [{ id: "sign", far: true, x: 462, y: 290, box: [430, 250, 494, 300], mark: [462, 248], stand: [650, 505], reach: 70, use: act.sign }, way("right", [922, 508], [930, 440], () => go("hall"))]
};
const HALL = {
  plate: P + "arrival-hall.webp", zoom: 1.12, light: "rgba(30,34,110,.24)", start: { x: 70, y: 500 }, also: ["assets/sprites/chapter-1/face-jamie.webp", P + "arrival-from-above.webp"],
  scale: y => 10 + (y - 300) * .66, sides: [20, 862], strip: edge([[0, 446], [262, 428], [270, 490], [655, 490], [664, 372], [786, 372], [794, 498], [960, 498]]), solids: [], layers: [],
  actors: [
    { id: "poster", far: true, x: 555, y: 405, box: [522, 245, 580, 410], mark: [552, 240], stand: [672, 432], reach: 60, use: act.poster },
    stroll("mother", 1, 44, [[690, 378], [700, 440], [735, 505], [600, 512]], "bMother", 2),
    way("right", [846, 508], [858, 440], () => { scene.full = { src: P + "arrival-from-above.webp", from: [.12, .7, 1], to: [.75, .5, 1], secs: 7 }; UI.say([["jamie", "g2"]], () => go("exterior")); })]
};
const EXTERIOR = {
  tick: dt => birds(dt),
  plate: P + "arrival-exterior.webp", zoom: 1.2, light: "rgba(52,34,96,.16)", start: { x: 560, y: 326 }, also: ["jamie", "officer"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp"),
  scale: y => 54 + (y - 320) * .4, sides: [16, 944], strip: edge([[0, 378], [235, 372], [330, 326], [628, 326], [636, 414], [740, 414], [960, 440]]), solids: [], layers: [],
  actors: [
    { id: "poster", far: true, x: 392, y: 314, box: [360, 205, 424, 318], mark: [392, 200], stand: [392, 332], reach: 44, use: act.poster2 },
    { id: "officer", x: 440, y: 404, sprite: "officer", face: true, use: act.officer, tick(dt) { if (UI.busy()) return; if (G.way) this.dir = "left"; else { wander(this, dt); barkNear(this, "bOfficer", 260); } } },
    stroll("showy", 1.04, 46, [[930, 470], [660, 440], [560, 340], [480, 330]], "bShowy", 2), stroll("boy2", .82, 58, [[-40, 480], [300, 470], [560, 490], [990, 512]], "bBoy2", 1),
    way("left", [30, 440], [34, 390], () => go("dante"), () => !G.way)]
};
let trailAt = -99; // when the prints came out of the basin
const TRAIL2 = [[318, 498], [292, 506], [262, 511], [232, 517], [200, 519], [168, 517], [138, 513], [110, 506], [84, 500], [58, 495], [32, 493], [8, 491]];
function basin(x, s) {
  if (G.negrelli && !G.trail) for (let n = 0; n < 3; n++) { const p = (s.time * .5 + n / 3) % 1; x.strokeStyle = "rgba(190,235,255," + (.8 * (1 - p)).toFixed(2) + ")"; x.lineWidth = 1.2; x.beginPath(); x.ellipse(224, 477, 4 + p * 26, 1 + p * 5, 0, 0, 7); x.stroke(); }
  if (G.trail) TRAIL2.forEach(([a, b], i) => { if (s.time - trailAt > i * .3) sole(x, a, b, 1.7, .85, (.62 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2); });
}
const DANTE = {
  plate: P + "arrival-piazza-dante.webp", width: 1136, zoom: 1.2, under: basin, tick(dt, s) { birds(dt); Sound.stream(Math.max(0, 1 - Math.hypot(s.player.x - 230, s.player.y - 500) / 420) * .6); }, light: "rgba(60,36,70,.12)", start: { x: 1090, y: 500 }, also: ["assets/sprites/chapter-1/face-jamie.webp"],
  scale: y => 56 + (y - 460) * .8, sides: [14, 1122], strip: edge([[0, 470], [60, 480], [110, 512], [180, 519], [340, 519], [405, 502], [520, 498], [700, 484], [830, 466], [1060, 456], [1136, 450]]), solids: [], layers: [],
  actors: [
    { id: "negrelli", x: 905, y: 442, box: [855, 240, 970, 445], mark: [905, 236], stand: [905, 474], reach: 70, use: act.negrelli },
    { id: "chini", x: 232, y: 490, box: [140, 285, 345, 495], mark: [230, 284], stand: [215, 519], reach: 70, use: act.chini, tick() { if (G.negrelli && !G.trail) barkNear(this, "bEagle", 900); }, tall: 120 },
    { id: "dante", x: 498, y: 450, box: [430, 80, 570, 455], mark: [490, 78], stand: [500, 506], reach: 70, use: act.dante },
    stroll("dogman", 1.02, 62, [[-60, 508], [420, 512], [760, 492], [1190, 480]], "bDogman", 1), stroll("boy1", .8, 90, [[1190, 505], [700, 515], [-40, 519]], "bBoy", 4), stroll("girl2", .8, 90, [[1230, 500], [740, 505], [0, 516]], "bGirl", 4),
    way("left", [28, 500], [32, 440], () => go("galasso", "toGalasso"), () => !G.trail)]
};
const TRAIL3 = [[566, 523], [596, 518], [626, 511], [654, 503], [680, 496], [702, 490], [722, 484], [740, 479]];
const GALASSO = {
  plate: P + "arrival-palazzo-galasso.webp", zoom: 1.12, light: "rgba(52,34,96,.2)", start: { x: 566, y: 526 }, also: ["assets/sprites/chapter-1/face-jamie.webp"],
  under: (x, s) => TRAIL3.forEach(([a, b], i) => { const k = GALASSO.scale(b) / 58; sole(x, a, b, 1.5 * k, .8 * k, (.55 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2); }),
  scale: y => 16 + (y - 474) * 1.45, sides: [520, 768], strip: x => [line([470, 526], [600, 509], [700, 486], [768, 472])(x), 528], solids: [], layers: [],
  actors: [{ id: "galasso", x: 400, y: 530, box: [300, 0, 470, 540], mark: [545, 400], stand: [540, 524], reach: 34, use: act.galasso }, way("down", [756, 477], [758, 440], () => go("duomo", "toDuomo"))]
};
const PLACES = { platform: PLATFORM, hall: HALL, exterior: EXTERIOR, dante: DANTE, galasso: GALASSO, duomo: PIAZZA };
function go(place, caption) { UI.panel = false; scene.go(PLACES[place], PLACES[place].start, caption && t(caption), () => { G.place = place; hud(); Sound.music(MUSIC[place]); if (place === "platform") { Sound.train(); setTimeout(() => Sound.chime(), 2600); } }).then(() => { save(); if (place === "duomo") { bell(); scene.target = { x: 610, y: 470 }; } }); }
let scene = null;

// ---- interface
const goal = () => G.place === "exterior" ? (G.way ? "oLeft" : "oAsk") : G.place === "galasso" ? "oOn" : G.place === "dante" ? (G.trail ? "oOn" : G.negrelli ? "oChini" : "oNegrelli") : G.place !== "duomo" ? "oExit" : !G.prints ? "oPrints" : !G.witness ? "oWitness" : G.milk ? "oPortella" : G.coins ? "oMilk" : "oCoin";
function hud() {
  document.documentElement.lang = G.lang ? "en" : "it"; document.title = "SD Tridentum — " + t("title");
  $("goal").textContent = t(opening >= 0 ? OPENING[opening].title : goal()); $("coins").textContent = G.coins; $("skip").textContent = t("skip");
  $("lang").textContent = G.lang ? "IT" : "EN"; $("sound").textContent = G.mute ? "🔇" : "🔊"; $("sound").setAttribute("aria-label", t("mute")); $("book").setAttribute("aria-label", t("notebook")); $("more").setAttribute("aria-label", t("next")); $("full").setAttribute("aria-label", t("full"));
}
const SRC = { galasso: ["Italia.it, Palazzo Fugger Galassio", "https://www.italia.it/it/trentino/trento/palazzo-fugger-galassio"], negrelli: ["Provincia di Trento, Luigi Negrelli, 150 anni fa il Canale di Suez", "https://www.ufficiostampa.provincia.tn.it/Comunicati/Luigi-Negrelli-150-anni-fa-il-Canale-di-Suez"], adige: ["Il Dolomiti, Dalle parole al bronzo", "https://www.ildolomiti.it/cultura/2021/dalle-parole-al-bronzo-una-mostra-letture-e-incontri-per-i-125-della-statua-di-dante-tonezzer-piazza-creata-per-dare-a-trento-un-volto-moderno"], chini: ["Visit Trentino, Museo Padre Eusebio Chini", "https://www.visittrentino.info/en-us/guide/must-see/museums/museo-padre-eusebio-chini_md_84738259"], dante: ["Anna Pegoretti, Il monumento a Dante nella Trento irredenta", "https://romatrepress.uniroma3.it/wp-content/uploads/2023/01/15-Anna-Pegoretti.pdf"], ave: ["Le bregostane e l Conzil de Trent, Wikisource", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], viv: ["Visit Trentino, Salvan, Vivane e Bregostane", "https://www.visittrentino.info/it/articoli/dolomiti/leggende-salvan-vivane-bregostane"] };
let open = null;
function panel(kind) {
  if (kind === "book") Sound.page(); open = kind; UI.panel = !!kind; $("panel").classList.toggle("on", !!kind); if (!kind) return; const b = $("box"); b.innerHTML = "";
  const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; b.appendChild(e); return e; }, button = (k, f) => { add("button", t(k)).onclick = f; };
  const again = () => { const l = G.lang, m = G.mute; G = { ...fresh(), lang: l, mute: m }; try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} location.reload(); };
  if (kind === "start") { add("h1", t("title")); add("p", t("help")); const old = G.opened || G.prints || G.witness || G.coins || G.tourist; const bar = add("div", "", "bar"), fill = document.createElement("div"); fill.id = "load"; bar.appendChild(fill); let gone = false;
    scene.ready.then(() => { if (open !== "start" || gone || !bar.isConnected) return; gone = true; bar.remove(); button(old ? "resume" : "start", () => { panel(null); fullscreen(true); if (!G.opened) openingStep(0); else { Sound.music(MUSIC[G.place]); if (G.place === "duomo") bell(); } }); if (old) button("restart", again); b.querySelector("button").focus(); }); }
  if (kind === "end") { add("h1", t("endTitle")); add("p", t("endText")); button("restart", again); }
  if (kind === "book") {
    add("h1", t("notebook")); const note = (k, s) => { const p = add("p", t(k)); if (s) { p.appendChild(document.createElement("br")); const a = document.createElement("a"); a.href = s[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = t("source") + ": " + s[0]; p.appendChild(a); } };
    if (G.negrelli) { note("nNegrelli", SRC.negrelli); note("nAdige", SRC.adige); } if (G.chini) note("nChini", SRC.chini); if (G.trail) note("nTrail"); if (G.dante) note("nDante", SRC.dante); if (G.galasso) note("nGalasso", SRC.galasso); if (G.prints) note("nPrints"); if (G.eagle) note("nEagle"); if (G.witness) { note("nWitness"); note("nAve", SRC.ave); note("nPortella", SRC.viv); } if (!G.prints && !G.witness && !G.eagle && !G.dante && !G.negrelli && !G.chini && !G.galasso) add("p", t("empty")); button("close", () => panel(null));
  }
  const f = b.querySelector("button"); if (f) f.focus();
}
// Full screen: asked at start, and with the button at the top. iPhone browsers do not allow it.
const canFull = !!(document.documentElement.requestFullscreen && document.fullscreenEnabled);
function fullscreen(on) { if (!canFull) return; const p = on ? (document.fullscreenElement ? null : document.documentElement.requestFullscreen({ navigationUI: "hide" })) : document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); }
$("full").hidden = !canFull; $("full").onclick = () => { fullscreen(!document.fullscreenElement); $("full").blur(); };
const here = PLACES[G.place] || PLATFORM; here.player = G.x ? { x: G.x, y: G.y } : here.start; scene = new Scene($("c"), here, UI);
scene.ready.then(async () => { const list = Object.values(PLACES); for (const p of list.slice(list.indexOf(here) + 1)) await scene.preload(p); }); // the next places arrive while playing
 scene.dtBark = 1 / 60;
$("talk").onclick = e => { if (!e.target.closest("#options")) UI.advance(); };
$("lang").onclick = () => { G.lang = 1 - G.lang; hud(); UI.refresh(); if (open) panel(open); save(); $("lang").blur(); };
$("sound").onclick = () => { G.mute = !G.mute; Sound.mute(G.mute); hud(); save(); $("sound").blur(); };
$("skip").onclick = openingEnd;
$("book").onclick = () => { if (!UI.queue.length && !UI.choice) panel(open === "book" ? null : open || "book"); };
addEventListener("keydown", e => { if (e.key === "Escape" && open === "book") panel(null); });
addEventListener("pagehide", save);
hud(); if (G.end) { scene.full = P + "portella.webp"; panel("end"); } else panel("start");
