// Chapter 1, scene 1: Piazza Duomo. Story in docs/chapter-1-script.md, sources in docs/legends.md.
const $ = id => document.getElementById(id), SAVE = "sd-tridentum-chapter-1";
const fresh = () => ({ lang: 0, mute: false, coins: 0, prints: false, witness: false, tourist: 0, milk: false, met: false, opened: false, end: false, x: 610, y: 478 });
let G = fresh(); try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && typeof s === "object") G = { ...G, ...s }; } catch (_) {}
if (G.tourist === 2) G.tourist = 3; // he was wandering when the page was closed
const save = () => { if (scene) { G.x = Math.round(scene.player.x); G.y = Math.round(scene.player.y); } try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} };
const t = k => TEXT[k][G.lang];

// ---- sound, synthesized
let AC = null;
const tone = (f, d, v, at = 0, type = "triangle") => { if (G.mute) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(AC.destination); o.start(n); o.stop(n + d); } catch (_) {} };
const bell = () => [0, 1.1, 2.2].forEach(a => { tone(392, 2.4, .10, a, "sine"); tone(987, 1.2, .035, a, "sine"); }), coin = () => { tone(988, .1, .12); tone(1319, .3, .12, .1); }, blip = () => tone(660, .05, .04), found = () => [523, 659, 784].forEach((f, i) => tone(f, .22, .09, i * .1));

// ---- dialogue strip: one short line at a time
const UI = {
  queue: [], done: null, choice: null, text: "", shown: 0, timer: 0, panel: false,
  busy() { return this.panel || !!this.queue.length || !!this.choice; },
  say(lines, done) { this.queue = lines.slice(); this.done = done || null; this.line(); },
  line() { const [who, k] = this.queue[0]; $("face").src = "assets/sprites/chapter-1/face-" + who + ".webp"; $("who").textContent = t(who); this.text = t(k); this.shown = 0; $("options").innerHTML = ""; $("more").hidden = false; this.place(); $("talk").classList.add("on"); $("line").setAttribute("aria-label", this.text); clearInterval(this.timer); this.timer = setInterval(() => this.type(), 18); this.type(); },
  type() { this.shown = Math.min(this.text.length, this.shown + 1); $("line").textContent = this.text.slice(0, this.shown); if (this.shown >= this.text.length) clearInterval(this.timer); },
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
  progress(v) { const b = $("load"); if (b) b.style.width = Math.round(v * 100) + "%"; },
  refresh() { if (this.queue.length) { const [who, k] = this.queue[0]; $("who").textContent = t(who); this.text = t(k); this.shown = this.text.length; clearInterval(this.timer); $("line").textContent = this.text; $("line").setAttribute("aria-label", this.text); } else if (this.choice) this.ask(this.choice.who, this.choice.k, this.choice.options); }
};

// ---- actions
const pay = n => { G.coins += n; if (n > 0) coin(); };
const set = o => { Object.assign(G, o); hud(); save(); };
const act = {
  prints() { scene.closeup = drawPrint; const first = !G.prints; UI.say(first ? [["jamie", "p1"], ["jamie", "p2"], ["jamie", "p3"]] : [["jamie", "p4"]], () => { scene.closeup = null; if (first) { found(); set({ prints: true }); } }); },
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
    if (!G.milk) return UI.say([["jamie", "e1"], ["jamie", "e2"]], () => set({ met: true }));
    scene.full = "assets/plates/portella.webp"; UI.say([["jamie", "e3"], ["dog", "d3"]], () => { set({ end: true }); panel("end"); });
  },
  dog() { UI.say([["dog", "d1"], ["jamie", "d2"], ["dog", "d3"]]); },
  officer() { UI.say([["officer", { oPrints: "h1", oWitness: "h2", oCoin: "h3", oMilk: "h4", oPortella: "h5" }[goal()]]]); },
  eagle() { UI.say([["jamie", "a1"]]); }, neptune() { UI.say([["jamie", "n1"]]); }
};

// ---- opening: three pictures, one tap each
const OPENING = [
  { src: "assets/plates/opening-bench-grandmother.webp", title: "oOpening", from: [.62, .3, 1], to: [.78, .84, 2.3], secs: 7, up: true, lines: [["grandma", "i1"], ["grandma", "i2"], ["jamie", "i3"]] },
  { src: "assets/plates/opening-flight.webp", title: "oFlight", from: [.3, .5, 1.15], to: [.42, .5, 1], secs: 6, lines: [["jamie", "i4"]] },
  { src: "assets/plates/opening-train.webp", title: "oTrain", from: [.36, .5, 1], to: [.45, .5, 1.12], secs: 6, lines: [["jamie", "i5"]] }];
let opening = -1;
function openingStep(n) {
  if (n >= OPENING.length) return openingEnd();
  opening = n; const o = OPENING[n]; scene.full = { ...o }; $("skip").hidden = false; $("skip").classList.toggle("low", !!o.up); hud(); UI.say(o.lines, () => openingStep(n + 1));
}
function openingEnd() { if (opening < 0) return; opening = -1; UI.queue = []; UI.done = null; UI.hide(); scene.full = null; $("skip").hidden = true; set({ opened: true }); bell(); }

// ---- the wet print: pixel shape used on the ground and in the close-up
const SOLE = ["..####..", ".######.", "########", "#.##.##.", "########", "##.##.##", "########", ".######.", "..####..", "..####..", ".######.", ".#.##.#.", ".######.", "..####.."];
function sole(x, px, py, s, sy, alpha, flip) { x.fillStyle = "rgba(150,226,255," + alpha + ")"; SOLE.forEach((r, j) => [...r].forEach((c, i) => { if (c === "#") x.fillRect(px + ((flip ? 7 - i : i) - 4) * s, py + (j - 7) * sy, s + .2, sy + .2); })); }
const TRAIL = [[520, 452], [548, 446], [578, 452], [608, 445], [638, 450], [668, 443], [698, 447], [728, 439], [756, 442]];
function under(x, s) { TRAIL.forEach(([a, b], i) => sole(x, a, b, 1.5, .75, (.42 + .16 * Math.sin(s.time * 1.6 - i * .6)).toFixed(2), i % 2)); }
function drawPrint(x, vw, vh) { const w = 170, h = 210, a = vw / 2 - w / 2, b = $("talk").classList.contains("up") ? vh - h - 16 : 60; x.fillStyle = "#1b2140"; x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a, b, w, h, 10); x.fill(); x.stroke(); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { x.fillStyle = (i + j) % 2 ? "#3a3558" : "#443d64"; x.beginPath(); x.roundRect(a + 7 + i * 26 + (j % 2 ? 2 : 0), b + 8 + j * 28, 24, 25, 4); x.fill(); } sole(x, vw / 2, b + h / 2, 13, 13, .92, false); }

// ---- the square
const P = "assets/plates/", wander = (a, dt) => { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.wait = 2 + Math.random() * 4; a.dir = ["front", "left", "right"][Math.floor(Math.random() * 3)]; } };
const gone = { x: 806, y: 392 }, home = { x: 690, y: 402 };
const barkNear = (a, k, r = 170) => { a.b = (a.b || 1 + Math.random() * 3) - scene.dtBark; if (a.b <= 0) { a.b = 7 + Math.random() * 4; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) < r) scene.bark(a, { toString: () => t(k) }); } };
// Citizens strolling: they follow their points back and forth, resting at each end.
function stroll(sprite, size, speed, pts, bark, start = 0) {
  return { id: sprite, sprite, size, x: pts[0][0], y: pts[0][1], step: 0, n: 1, way: 1, rest: start, tick(dt) {
    if (UI.busy()) { this.moving = false; return; } if ((this.rest -= dt) > 0) { this.moving = false; return; }
    const [tx, ty] = pts[this.n], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = speed * (.6 + scene.scale(this.y) / 160) * dt;
    if (d <= v) { this.x = tx; this.y = ty; if (this.n === 0 || this.n === pts.length - 1) { this.way *= -1; this.rest = 2 + Math.random() * 6; } this.n = Math.max(0, Math.min(pts.length - 1, this.n + this.way)); this.moving = false; return; }
    this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * speed / 9; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); if (bark) barkNear(this, bark, 150);
  } };
}
const actors = [
  stroll("showy", 1.04, 46, [[800, 396], [660, 374], [560, 368]], "bShowy"),
  stroll("dogman", 1.02, 62, [[1010, 503], [700, 500], [560, 462], [330, 470], [-60, 500]], "bDogman", 3),
  stroll("mother", 1, 54, [[-60, 478], [180, 470], [420, 456], [560, 420], [640, 380]], "bMother", 1),
  stroll("boy1", .8, 96, [[1000, 440], [760, 470], [520, 504], [-50, 508]], "bBoy", 6),
  stroll("girl2", .8, 96, [[1040, 446], [800, 478], [560, 510], [-10, 511]], "bGirl", 6),
  stroll("boy2", .86, 58, [[600, 372], [560, 410], [590, 470], [760, 500], [1000, 506]], "bBoy2", 9),
  { id: "officer", x: 742, y: 412, sprite: "officer", face: true, use: act.officer, tick(dt) { if (!UI.busy()) wander(this, dt); } },
  { id: "prints", x: 610, y: 448, tall: 14, wide: 230, reach: 70, mark: [728, 418], use: act.prints, hidden: () => false },
  { id: "witness", x: 452, y: 486, sprite: "lady", size: .92, face: true, use: act.witness, tick(dt) { if (!UI.busy()) wander(this, dt); if (!G.witness) barkNear(this, "bWitness"); } },
  { id: "tourist", ...home, sprite: "traveller", face: true, step: 0, get use() { return G.tourist === 0 || G.tourist === 3 ? act.tourist : null; }, hidden() { return (G.tourist === 1 || G.tourist === 2) && this.away; },
    tick(dt) {
      const leaving = G.tourist === 1 || G.tourist === 2, to = leaving ? gone : home; if (this.away === undefined) { this.away = G.tourist === 1; if (this.away) Object.assign(this, gone); }
      if (G.tourist === 2 && this.away) { this.lost = (this.lost || 9) - dt; if (this.lost <= 0) { this.lost = 0; G.tourist = 3; hud(); save(); } }
      const dx = to.x - this.x, dy = to.y - this.y, d = Math.hypot(dx, dy); this.moving = false;
      if (UI.busy()) return;
      if (d > 3) { const v = Math.min(d, 85 * dt); this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * 8; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); this.away = false; }
      else if (leaving) this.away = true; else { this.away = false; wander(this, dt); if (this.use) barkNear(this, "bTourist"); }
    } },
  { id: "seller", x: 893, y: 459, sprite: "seller", only: "front", stand: [885, 488], reach: 66, use: act.seller, tick() { if (!G.milk) barkNear(this, "bSeller"); } },
  { id: "portella", x: 100, y: 358, tall: 36, wide: 60, stand: [104, 366], reach: 40, use: act.portella },
  { id: "dog", x: 58, y: 368, sprite: "dog", only: "right", size: .5, use: act.dog, reach: 34, hidden: () => !G.milk, tick() { barkNear(this, "bDog", 110); } },
  { id: "eagle", x: 812, y: 418, tall: 96, wide: 40, stand: [812, 434], reach: 40, use: act.eagle },
  { id: "neptune", x: 285, y: 440, box: [225, 120, 385, 300], mark: [300, 120], stand: [285, 452], reach: 44, use: act.neptune }
];
const PIAZZA = {
  plate: P + "piazza-duomo-large.webp", zoom: 1.25, also: [P + "portella.webp", ...OPENING.map(o => o.src), ...["jamie", "grandma", "lady", "traveller", "officer", "seller", "dog"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")], player: { x: G.x, y: G.y }, actors, under,
  scale: y => 40 + (Math.max(355, y) - 355) / 150 * 62,
  strip: x => [x < 700 ? 362 : x < 790 ? 380 : 392, 512],
  solids: [{ x: 272, y: 405, rx: 256, ry: 37 }, { x: 812, y: 418, rx: 32, ry: 11 }, { x: 893, y: 464, rx: 66, ry: 16 }],
  layers: [{ src: P + "duomo-fountain.webp", y: 420, x: 0, top: 0, w: 540, h: 450 }, { src: P + "duomo-eagle.webp", y: 420, x: 786, top: 318, w: 50, h: 104 }, { src: P + "duomo-stall.webp", y: 466, x: 828, top: 358, w: 126, h: 110 }]
};
let scene = null;

// ---- interface
const goal = () => !G.prints ? "oPrints" : !G.witness ? "oWitness" : G.milk ? "oPortella" : G.coins ? "oMilk" : "oCoin";
function hud() {
  document.documentElement.lang = G.lang ? "en" : "it"; document.title = "SD Tridentum — " + t("title");
  $("goal").textContent = t(opening >= 0 ? OPENING[opening].title : goal()); $("coins").textContent = G.coins; $("skip").textContent = t("skip");
  $("lang").textContent = G.lang ? "IT" : "EN"; $("sound").textContent = G.mute ? "🔇" : "🔊"; $("sound").setAttribute("aria-label", t("mute")); $("book").setAttribute("aria-label", t("notebook")); $("more").setAttribute("aria-label", t("next")); $("full").setAttribute("aria-label", t("full"));
}
const SRC = { ave: ["Le bregostane e l Conzil de Trent, Wikisource", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], viv: ["Visit Trentino, Salvan, Vivane e Bregostane", "https://www.visittrentino.info/it/articoli/dolomiti/leggende-salvan-vivane-bregostane"] };
let open = null;
function panel(kind) {
  open = kind; UI.panel = !!kind; $("panel").classList.toggle("on", !!kind); if (!kind) return; const b = $("box"); b.innerHTML = "";
  const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; b.appendChild(e); return e; }, button = (k, f) => { add("button", t(k)).onclick = f; };
  const again = () => { const l = G.lang, m = G.mute; G = { ...fresh(), lang: l, mute: m }; try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} location.reload(); };
  if (kind === "start") { add("h1", t("title")); add("p", t("help")); const old = G.opened || G.prints || G.witness || G.coins || G.tourist; const bar = add("div", "", "bar"), fill = document.createElement("div"); fill.id = "load"; bar.appendChild(fill); let gone = false;
    scene.ready.then(() => { if (open !== "start" || gone || !bar.isConnected) return; gone = true; bar.remove(); button(old ? "resume" : "start", () => { panel(null); fullscreen(true); if (old || G.opened) bell(); else openingStep(0); }); if (old) button("restart", again); b.querySelector("button").focus(); }); }
  if (kind === "end") { add("h1", t("endTitle")); add("p", t("endText")); button("restart", again); }
  if (kind === "book") {
    add("h1", t("notebook")); const note = (k, s) => { const p = add("p", t(k)); if (s) { p.appendChild(document.createElement("br")); const a = document.createElement("a"); a.href = s[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = t("source") + ": " + s[0]; p.appendChild(a); } };
    if (G.prints) note("nPrints"); if (G.witness) { note("nWitness"); note("nAve", SRC.ave); note("nPortella", SRC.viv); } if (!G.prints && !G.witness) add("p", t("empty")); button("close", () => panel(null));
  }
  const f = b.querySelector("button"); if (f) f.focus();
}
// Full screen: asked at start, and with the button at the top. iPhone browsers do not allow it.
const canFull = !!(document.documentElement.requestFullscreen && document.fullscreenEnabled);
function fullscreen(on) { if (!canFull) return; const p = on ? (document.fullscreenElement ? null : document.documentElement.requestFullscreen({ navigationUI: "hide" })) : document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); }
$("full").hidden = !canFull; $("full").onclick = () => { fullscreen(!document.fullscreenElement); $("full").blur(); };
scene = new Scene($("c"), PIAZZA, UI); scene.dtBark = 1 / 60;
$("talk").onclick = e => { if (!e.target.closest("#options")) UI.advance(); };
$("lang").onclick = () => { G.lang = 1 - G.lang; hud(); UI.refresh(); if (open) panel(open); save(); $("lang").blur(); };
$("sound").onclick = () => { G.mute = !G.mute; hud(); save(); $("sound").blur(); };
$("skip").onclick = openingEnd;
$("book").onclick = () => { if (!UI.queue.length && !UI.choice) panel(open === "book" ? null : open || "book"); };
addEventListener("keydown", e => { if (e.key === "Escape" && open === "book") panel(null); });
addEventListener("pagehide", save);
hud(); if (G.end) { scene.full = P + "portella.webp"; panel("end"); } else panel("start");
