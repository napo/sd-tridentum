// Chapter 1: the arrival (station, Piazza Dante) and scene 1, Piazza Duomo. Story in docs/chapter-1-script.md, sources in docs/legends.md.
const $ = id => document.getElementById(id), SAVE = "sd-tridentum-chapter-1" + VISIT;
const fresh = () => ({ lang: 0, mute: false, coins: 0, prints: false, witness: false, tourist: 0, milk: false, met: false, eagle: false, opened: false, end: false, place: "platform", way: false, poster: false, dante: false, negrelli: false, trail: false, square: false, friend: false, spilt: false, seen: false, glow: false, spirits: false, awake: false, tale1: false, tale2: false, veil: false, dim: false, sworn: false, chase: false, two: false, angu: false, bread: false, hunt: 0, fiera: false, chain: false, pot: false, mask: false, told: false, choice: "", called: false, bags: 0, bike: false, wave: false, ch2: "", pools: [], carry: 0, saved: 0, dry: false, song: false, quiet: false, shoes: false, knocks: false, balcony: false, maiaSeen: false, andrea: false, roman: false, scarf: false, solved: false, lost: 0, bugs: false, silk: 0, counted: false, corni: false, photo: false, metman: false, pity: "", chart: false, bare: false, voices: false, verse: false, night: false, deep: false, filled: false, pactSeen: false, signed: false, woke: false, river: false, been: [], travel: false, months: false, guide: [], read: [], galasso: false, x: 0, y: 0 });
let G = fresh(); try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && typeof s === "object") G = { ...G, ...s, place: s.place || (s.opened ? "duomo" : "platform") }; if (G.place === "duomo") G.square = true; if (G.end && G.spirits && !G.awake) Object.assign(G, { end: false, awake: true, place: "eagle", x: 500, y: 440 }); if (G.end && G.sworn && !G.river) G.end = false; if (G.end && !G.friend) Object.assign(G, { end: false, witness: true, milk: true, square: true, place: "duomo", x: 120, y: 366 }); if (!G.square && G.place === "dante" && G.x > 960) G.x = 0; } catch (_) {}
const LANG = "sd-tridentum-lang"; try { const l = localStorage.getItem(LANG); if (l !== null) G.lang = +l ? 1 : 0; } catch (_) {} // one language for the whole game, whatever the save or the link
if (G.tourist === 2) G.tourist = 3; // he was wandering when the page was closed
const save = () => { if (scene && !scene.moving && scene.def === PLACES[G.place]) { G.x = Math.round(scene.player.x); G.y = Math.round(scene.player.y); } try { localStorage.setItem(LANG, G.lang); localStorage.setItem(SAVE, JSON.stringify(G)); } catch (_) {} Start.keep(); };
const t = k => (Array.isArray(k) ? k : TEXT[k])[G.lang];

// ---- sound (js/sound.js)
Sound.muted = G.mute; const bell = () => Sound.bell(), coin = () => Sound.coin(), blip = () => Sound.blip(), found = () => Sound.found();
const MUSIC = { platform: "station", hall: "station", exterior: "station", duomo: "square", geremia: "square", eagle: "square", belenzani1: "square", belenzani2: "square", belenzani3: "square", belenzani4: "square", garibaldi: "chase", arogno: "chase", vigilio: "chase", bivio: "water", mazzini1: "chase", mazzini2: "chase", mazzini3: "chase", mazzini4: "chase", ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => ["ritorno" + (i + 1), "square"])), tower: "chase", fiera: "square" };

// The Salvanèl speaks from close by when it matters: which face for which line (0-3 talking, 4 grin, 5 surprised, 6 sad, 7 whisper). Other lines keep the small strip only.
const NEAR = { z1: 5, z1b: 4, sv1: 4, sv5: 6, z3: 7, z5: 7, sv7: 0, z6: 4, y2: 0, y4: 0, x2: 0, x4: 7, ve6: 7, ve8: 0 };
// His own tale, while he tells it: [picture, from, to, from and to on a phone].
const TOLD = { sv2: ["salvanel-farm", [.42, .5, 1.05], [.45, .62, 1.4], [.38, .5, 1], [.47, .5, 1]], sv3: ["salvanel-jacket", [.4, .5, 1.02], [.66, .6, 1.4], [.4, .5, 1], [.68, .5, 1]] }; TOLD.sv4 = TOLD.sv3;
// The two tales of the eagle: a fresco for the lady with the hat, a crayon drawing for the child.
Object.assign(TOLD, {
  ta1: ["eagle-tale-a1", [.38, .55, 1.12], [.52, .56, 1.45], [.3, .5, 1], [.62, .5, 1]], ta2: ["eagle-tale-a2", [.45, .62, 1.5], [.6, .42, 1.3], [.47, .5, 1], [.67, .5, 1]], ta2b: ["eagle-tale-a2", [.6, .42, 1.3], [.62, .4, 1.4], [.67, .5, 1], [.67, .5, 1.1]],
  ta3: ["eagle-tale-a3", [.53, .5, 1.6], [.56, .32, 2.1], [.5, .55, 1.15], [.56, .4, 1.4], petrify], ta4: ["eagle-tale-a3", [.56, .32, 2.1], [.5, .55, 1.25], [.56, .4, 1.4], [.42, .5, 1]],
  tb1: ["eagle-tale-b1", [.5, .6, 1.1], [.46, .6, 1.4], [.47, .5, 1], [.47, .55, 1.1]], tb2: ["eagle-tale-b1", [.46, .6, 1.4], [.56, .3, 1.35], [.47, .55, 1.1], [.6, .4, 1.1]], tb3: ["eagle-tale-b2", [.5, .16, 2], [.5, .42, 1.12], [.5, .2, 1.5], [.45, .5, 1]]
});
// He swears, and stone climbs up the eagle from her feet: the living bird is drawn over the stone one, and covered from below.
function petrify(x, at, w) {
  const i = scene.img("assets/sprites/chapter-1/eagle-alive.webp"), f = scene.full; if (!i.complete || !i.naturalWidth || !f) return; const q = Math.max(0, Math.min(1, (scene.time - f.t0 - 2.6) / 2.6)), [a, b] = at(836 / 1600, 158 / 900), u = w / 1600, W = 151 * u, H = 164 * u, h = Math.round((1 - q) * 164); if (q > 0 && !f.cracked) { f.cracked = true; Sound.stone(); }
  if (h > 0) { x.imageSmoothingEnabled = true; x.drawImage(i, 0, 0, 151, h, a, b, W, h * u); } if (q > 0 && q < 1) { x.fillStyle = "rgba(235,230,245,.8)"; for (let n = 0; n < 16; n++) { const z = (n * .618 + scene.time * 1.7) % 1; x.fillRect(a + W * (.12 + .76 * ((n * .37) % 1)), b + h * u + z * H * .3, 3 * u, 3 * u); } }
}
// The faces of Alice and Jamie, line by line: 0 calm, 4 smile, 5 surprised, 6 whistling, 7 worried. One sheet each, 4 x 2, like the Salvanèl's.
const MOOD = { po1: 7, po2: 5, po3: 7, po4: 4, po5: 0, al0: 7, al1: 0, pool1: 7, deep1: 4, deep2: 4, f1: 4, f2: 5, f3: 0, f7: 5, f7b: 4, f8: 5, f9: 4, f10: 4, b1: 4, b2: 0, b3: 5, b4: 5, b5: 4, b6: 5, b7: 0, b8: 0, b9: 5, b10: 7, b11: 5, b12: 4, mm5: 0, alF: 4 };
function talkFace(f, talking) { const T = scene.time, blink = (T % 3.4) < .13; return f < 0 ? (blink ? 3 : 0) : f === 6 || f === 7 ? f : talking ? [f, 1, f, 2][Math.floor(T * 9) % 4] : blink ? 3 : f; }
// ---- dialogue strip: one short line at a time
const UI = {
  near: null, tale: "",
  // Before each line: his face, or a picture of the tale.
  stage(k) {
    if (k === "pr6b") Song.play("A");
    const who = this.queue[0][0]; if (k in NEAR || (k in MOOD && ["alice", "jamie"].includes(who))) this.near = { who, f: k in NEAR ? NEAR[k] : MOOD[k], t0: this.near ? this.near.t0 : scene.time }; else if (this.near) this.near.f = -1; // somebody else speaks: he listens
    const p = TOLD[k]; if (p && this.tale !== p) { const tall = scene.vh > scene.vw; this.tale = p; scene.full = { src: P + p[0] + ".webp", from: p[tall ? 3 : 1], to: p[tall ? 4 : 2], secs: 7, up: !p[0].startsWith("eagle"), over: p[5] }; } else if (!p && this.tale) { this.tale = ""; scene.full = null; }
  },
  portrait(x, vw, vh) {
    const n = this.near, i = n && scene.img("assets/sprites/chapter-1/" + n.who + "-talk.webp"); if (!n || !i.complete || !i.naturalWidth) return; const T = scene.time, tall = vh > vw, up = $("talk").classList.contains("up"), h = tall ? Math.min(vh * .4, 230) : vh * .56, w = h * .57, left = (scene.player.x - scene.cam) > vw / 2, e = Math.min(1, (T - n.t0) / .3), z = 1 - (1 - e) ** 3;
    const px = left ? 22 - (1 - z) * (w + 30) : vw - w - 22 + (1 - z) * (w + 30), py = up ? (tall ? 124 : vh * .29) : tall ? vh * .3 : vh * .14, talking = n.f >= 0 && this.shown < this.text.length, far = n.who !== "salvanel";
    const f = talkFace(n.f, talking); // sad and whispering faces keep their look
    x.save(); x.beginPath(); x.roundRect(px, py, w, h, 9); const g = x.createLinearGradient(0, py, 0, py + h); g.addColorStop(0, "#2c2360"); g.addColorStop(1, far ? "#3f5a8a" : "#7a3a52"); x.fillStyle = g; x.fill(); x.clip(); scene.glow(px + w * .5, py + h * .6, h * .6, .4, "255,190,110"); x.imageSmoothingEnabled = true; const b = Math.sin(T * 2.1) * h * .008 - (talking && n.f !== 6 ? Math.abs(Math.sin(T * 9)) * h * .012 : 0); x.drawImage(i, f % 4 * 290, Math.floor(f / 4) * 525, 290, 525, px, py + h * .012 + b, w, w * 525 / 290);
    x.restore(); x.strokeStyle = "#f4c542"; x.lineWidth = 2.5; x.beginPath(); x.roundRect(px, py, w, h, 9); x.stroke();
  },
  queue: [], done: null, choice: null, text: "", shown: 0, timer: 0, panel: false, paused: false,
  busy() { return this.paused || this.panel || !!this.queue.length || !!this.choice; },
  say(lines, done) { this.queue = lines.slice(); this.cast = lines.map(l => l[0]); this.done = done || null; this.line(); },
  line() { const [who, k] = this.queue[0]; $("talk").classList.toggle("mono", who === "maia"); $("face").src = Bugs.face(who); $("who").textContent = t(who); this.text = t(k); this.shown = 0; $("options").innerHTML = ""; $("more").hidden = false; this.stage(k); this.place(); $("talk").classList.add("on"); $("line").setAttribute("aria-label", this.text); clearInterval(this.timer); this.timer = setInterval(() => this.type(), 18); this.type(); },
  type() { this.shown = Math.min(this.text.length, this.shown + 1); $("line").textContent = this.text.slice(0, this.shown); if (this.shown % 3 === 1 && this.queue.length) Sound.voice(this.queue[0][0], this.shown); if (this.shown >= this.text.length) clearInterval(this.timer); },
  advance() { if (this.paused) return;
    if (this.panel || !this.queue.length) return;
    if (this.shown < this.text.length) { this.shown = this.text.length; clearInterval(this.timer); $("line").textContent = this.text; return; }
    blip(); this.queue.shift(); if (this.queue.length) return this.line(); const d = this.done; this.done = null; this.hide(); if (d) d();
  },
  ask(who, k, options) { this.choice = { who, k, options }; $("talk").classList.toggle("mono", who === "maia"); $("face").src = Bugs.face(who); $("who").textContent = t(who); $("line").textContent = t(k); $("line").setAttribute("aria-label", t(k)); $("more").hidden = true; $("talk").classList.add("ask"); this.place(); $("talk").classList.add("on");
    $("options").innerHTML = ""; options.forEach(([label, act]) => { const b = document.createElement("button"); b.textContent = t(label); b.onclick = () => { this.choice = null; $("options").innerHTML = ""; this.hide(); act(); }; $("options").appendChild(b); }); },
  hide() { $("talk").classList.remove("on", "ask"); clearInterval(this.timer); this.near = null; if (this.tale) { this.tale = ""; scene.full = null; } },
  // Never cover the people who are talking.
  place() { $("talk").classList.toggle("up", typeof Hill === "object" && Hill.on ? true : typeof Minos === "object" && (Minos.on || Clash.on || Maze.on || Fires.on) ? false : scene.full ? !!scene.full.up : (scene.player.y - scene.camY) / scene.vh > .62); },
  step(n) { Sound.step(n); },
  progress(v) { const b = $("load"); if (b) b.style.width = Math.round(v * 100) + "%"; },
  refresh() { if (this.queue.length) { const [who, k] = this.queue[0]; $("who").textContent = t(who); this.text = t(k); this.shown = this.text.length; clearInterval(this.timer); $("line").textContent = this.text; $("line").setAttribute("aria-label", this.text); } else if (this.choice) this.ask(this.choice.who, this.choice.k, this.choice.options); }
};

// ---- actions
const pay = n => { G.coins += n; if (n > 0) coin(); };
const NOTED = ["prints", "witness", "eagle", "negrelli", "trail", "dante", "galasso", "friend", "spirits", "guide", "tale1", "tale2", "dim", "sworn", "two", "angu", "bread", "fiera", "pot", "mask", "told", "choice", "called", "bags", "wave", "river", "dry", "shoes", "ch2"];
let memoOff = 0; const memo = () => { $("memo").classList.add("on"); $("memoText").textContent = t("noted"); Sound.pencil(); clearTimeout(memoOff); memoOff = setTimeout(() => $("memo").classList.remove("on"), 2600); };
// The end of a chapter keeps the last thing one saw as its background, also when the game is opened again later.
const LastView = {
  key: "sd-tridentum-view" + VISIT, url: "",
  take() { try { const c = $("c"), k = Math.min(1, 1280 / Math.max(c.width, c.height)), s = document.createElement("canvas"); s.width = Math.round(c.width * k); s.height = Math.round(c.height * k); s.getContext("2d").drawImage(c, 0, 0, s.width, s.height); this.url = s.toDataURL("image/webp", .82); localStorage.setItem(this.key, this.url); } catch (_) {} },
  show(on) { if (on && !this.url) try { this.url = localStorage.getItem(this.key) || ""; } catch (_) {} $("panel").style.backgroundImage = on && this.url.startsWith("data:image/") ? "url(" + this.url + ")" : ""; }
};
const set = o => { if (o.end) LastView.take(); const fresh = NOTED.some(k => k in o && String(o[k]) !== String(G[k]) && o[k]); Object.assign(G, o); hud(); save(); if (fresh) memo(); };
// The little dog drinks, and Jamie sees who he really is.
const DOG = { x: 74, y: 368 };
function drink() {
  UI.panel = true; Bowl.drink(() => { Sound.bark(); setTimeout(() => { Bowl.licked = true; Bowl.dog = 0; scene.full = null; Sound.magic(); set({ friend: true }); scene.joined("salvanel", DOG); scene.friend.dir = "right"; scene.player.dir = "left"; scene.sparkle = scene.time; }, 500);
  setTimeout(() => { UI.panel = false; UI.say([["salvanel", "z1"], ...(G.spilt ? [["salvanel", "z1b"]] : []), ["jamie", "z2"], ["salvanel", "sv1"], ["salvanel", "sv2"], ["salvanel", "sv3"], ["jamie", "sv4"], ["salvanel", "sv5"], ["salvanel", "z3"], ["jamie", "z4"], ["salvanel", "z5"], ["jamie", "sv6"], ["salvanel", "sv7"], ["salvanel", "z6"]], () => { found(); hud(); save(); }); }, 1500); });
}
// Guide to Trento: two quick lines, then the note stays in the notebook.
// Read once is enough: afterwards only the name shows.
const named = id => ({ known: () => G.guide.includes(id) || G.read.includes(id), name: () => t(NAMES[id]) }), once = (id, f) => () => { f(); if (!G.read.includes(id)) set({ read: [...G.read, id] }); };
function guide(id, before = [], after) { const g = GUIDE[id]; UI.say([...before, ...g.it.map((v, i) => ["guide", [v, g.en[i]]])], () => { if (after) after(); if (!G.guide.includes(id)) { found(); set({ guide: [...G.guide, id], months: G.months || id === "mosaics" }); } }); }
const info = (id, box, mark, more = {}) => ({ id: "info-" + id, info: true, far: true, x: (box[0] + box[2]) / 2, y: box[3], box, mark, stand: [-900, -900], use: () => guide(id), ...named(id), ...more });
// The veiled woman walks in, swears falsely, shrinks at the sound of the bell and runs.
const bird = { t: -99 }, veiled = { id: "veiled", sprite: "veiled", size: 1.12, x: 1010, y: 452, stand: [634, 462], reach: 60, step: 0, dir: "left", to: null, speed: 70, get use() { return G.veil && !G.sworn ? act.veiled : null; }, hidden: () => !G.awake || G.sworn && !veiled.to || (!G.veil && !veiled.to && !veiled.here),
  tick(dt) { if (scene.shown(this)) for (const q of scene.actors) if (q.id === "teller1" || q.id === "teller2") q.dir = this.x > q.x ? "right" : "left"; // everybody looks at her
    if (G.veil && !G.sworn && !this.to && this.x > 720) this.x = 690; if (!this.to) { this.moving = false; return; } const d = this.to - this.x; this.moving = true; this.dir = d < 0 ? "left" : "right"; this.step += dt * 9; this.x += Math.sign(d) * Math.min(Math.abs(d), this.speed * dt); if (Math.abs(d) < 1) { this.to = null; this.moving = false; if (this.x < 900) this.dir = "front"; if (this.then) { const f = this.then; this.then = null; f(); } } } };
function enter() { UI.panel = true; veiled.x = 1000; veiled.size = 1.12; veiled.speed = 95; veiled.to = 690; veiled.here = true; veiled.then = () => { UI.panel = false; scene.player.dir = "right"; UI.say([["veil", "ve1"], ["veil", "ve2"], ["showy", "ve3"], ["salvanel", "ve6"]], () => set({ veil: true })); }; }
// The eagle's head, close up, in a panel over the picture: four frames for the eye that opens, four for the crack. f: 0 to 7.
const EAGLE_HEAD = "assets/sprites/chapter-1/eagle-head.webp";
function eagleHead(x, W, H, f, show, shake = 0) {
  const i = scene.img(EAGLE_HEAD); if (!i.complete || !i.naturalWidth || show <= 0) return; const z = Math.min(H * .66, W * .9), px = (W - z) / 2, py = H * .5 - z / 2 + (1 - show) * z * .08, n = Math.min(7, Math.floor(f)), part = (k, a) => { x.globalAlpha = show * a; x.drawImage(i, k % 4 * 400 + 14, Math.floor(k / 4) * 400 + 4, 366, 362, px + Math.sin(scene.time * 60) * shake * z * .012, py, z, z * 362 / 366); };
  x.fillStyle = "rgba(14,8,34," + .6 * show + ")"; x.fillRect(0, 0, W, H); x.save(); x.globalAlpha = show; x.beginPath(); x.roundRect(px, py, z, z * .985, z * .03); const g = x.createRadialGradient(W / 2, py + z * .4, z * .05, W / 2, py + z * .5, z * .75); g.addColorStop(0, f >= 5 ? "#8a4a5c" : "#6a4a9c"); g.addColorStop(1, "#1a1036"); x.fillStyle = g; x.fill(); x.clip(); x.imageSmoothingEnabled = true;
  part(n, 1); if (f > n && n < 7) part(n + 1, f - n); x.globalAlpha = 1; const e = Math.max(0, Math.min(1, (f - .6) / 2)); if (e) scene.glow(px + z * .345, py + z * .325, z * .16 * e, .45 * e * show, "255,196,70"); if (f > 6) scene.glow(px + z * .52, py + z * .62, z * .42, (f - 6) * .5 * show, "255,170,60"); x.restore();
  x.globalAlpha = show; x.strokeStyle = "#f4c542"; x.lineWidth = Math.max(3, z * .008); x.beginPath(); x.roundRect(px, py, z, z * .985, z * .03); x.stroke(); x.globalAlpha = 1;
}
function crack(x, at, w, W, H) { const q = scene.time - crack.t0; eagleHead(x, W, H, 4 + Math.max(0, Math.min(3, q / .55)), Math.max(0, Math.min(1, (q + .55) / .35)), q > 0 && q < 1.8 ? 1 - q / 1.8 : 0); }
function swear() {
  UI.say([["jamie", "sw6"], ["veil", "sw7"]], () => { scene.full = { src: P + "eagle-fountain.webp", from: [.42, .1, 1.5], to: [.41, .16, 1.65], drop: .09, secs: 3, dark: "rgb(150,130,200)", over: crack }; crack.t0 = scene.time + .6; UI.panel = true; setTimeout(() => { Sound.stone(); setTimeout(() => Sound.stone(), 700); }, 600);
    setTimeout(() => { UI.panel = false; UI.say([["jamie", "sw8"], ["salvanel", "sw9"]], () => { scene.full = null; veiled.dir = "front"; Bell.start(n => { veiled.size = 1.12 - n * .2; }, () => UI.say([["veil", "fu1"], ["jamie", "fu2"]], () => { UI.panel = true; Sound.bark(); veiled.speed = 210; veiled.to = 1030; veiled.then = () => { UI.panel = false; UI.say([["salvanel", "fu3"], ["jamie", "fu4"], ["salvanel", "fu5"]], () => { found(); set({ sworn: true }); scene.target = { x: 900, y: 490 }; }); }; })); }); }, 2600); });
}
function nightingale(x, s) {
  const q = s.time - bird.t; if (!G.awake || G.sworn || (q > 1e3 && !G.veil && !(G.tale1 && G.tale2)) || q < 0) return; const f = Math.min(1, q / 1.6), e = 1 - (1 - f) ** 2, px = 860 + (512 - 860) * e, py = 90 + (207 - 90) * e + Math.sin(f * 9) * 14 * (1 - f), i = s.img("assets/sprites/chapter-1/nightingale.webp"); if (!i.complete || !i.naturalWidth) return;
  const sing = f === 1 && (q < 9 || Math.sin(s.time * .7) > .55), k = Math.floor(s.time * (f < 1 ? 13 : sing ? 7 : 1.1)), row = f < 1 ? 0 : sing ? 2 : 1, col = sing ? [0, 1, 2, 3, 2, 1][k % 6] : f < 1 ? k % 4 : [0, 0, 1, 0, 3, 0, 2][k % 7]; const z = 48 + 26 * Math.max(0, Math.min(1, 1.5 - Math.abs(q - 7) / 6)); if (q < 14) s.glow(px, py - 18, 46, .5, "255,236,150"); x.imageSmoothingEnabled = true; x.drawImage(i, col * 160, row * 160, 160, 160, px - z / 2, py - z * (f < 1 ? .58 : .833), z, z);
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
  dante() { scene.full = { src: P + "dante-monument.webp", from: [.5, .68, 1], to: [.5, .12, 1.15], secs: 7 }; UI.say([["jamie", "m1"], ["jamie", "m2"]], () => { scene.full = null; if (!G.dante) { found(); set({ dante: true }); } }); },
  // Scene 3: two tales, a nightingale, a false oath.
  tale1() { UI.say(G.sworn ? [["showy", "ta5"]] : [...(G.tale1 ? [] : [["showy", "ta0"]]), ["showy", "ta1"], ["showy", "ta2"], ["showy", "ta2b"], ["showy", "ta3"], ["showy", "ta4"]], () => { set({ tale1: true }); act.tales(); }); },
  tale2() { UI.say(G.sworn ? [["child", "tb4"]] : [["child", "tb1"], ["child", "tb2"], ["child", "tb3"]], () => { set({ tale2: true }); act.tales(); }); },
  tales() { if (!G.tale1 || !G.tale2 || G.veil) return; UI.say([["jamie", "ta6"]], () => { UI.panel = true; bird.t = scene.time; Sound.sing(); setTimeout(() => { UI.panel = false; UI.say([["bird", "ta7"], ["bird", "ta7b"], ["jamie", "ta8"]], enter); }, 3600); }); },
  veiled() {
    if (!scene.eyes && !G.dim) return UI.say([["jamie", "ve5"], ["salvanel", "ve6"]]);
    if (!G.dim) return UI.say([["jamie", "ve7"], ["salvanel", "ve8"]], () => { found(); set({ dim: true }); act.ask(); });
    act.ask();
  },
  ask() { look(false); UI.ask("veil", "ve9", [["cWhere", () => UI.say([["veil", "an1"], ["salvanel", "an2"]], act.ask)], ["cHelp", () => UI.say([["veil", "an3"], ["jamie", "an6"]], act.ask)], ["cSwear", swear]]); },
  eagle() {
    if (G.awake) return UI.say([["jamie", G.sworn ? "a4" : "a5"]]);
    if (G.spirits && !scene.eyes) return UI.say([["jamie", "x5"]]);
    if (G.spirits) { const t0 = scene.time; scene.full = { src: P + "eagle-fountain.webp", from: [.44, .5, 1], to: [.4, .1, 1.7], drop: .09, secs: 3, dark: "rgb(84,72,170)", over: (x, at, w, W, H) => { const q = scene.time - t0; eagleHead(x, W, H, Math.max(0, Math.min(3, (q - 1.7) / .55)), Math.min(1, (q - .9) / .5)); } };
      UI.panel = true; return setTimeout(() => { UI.panel = false; UI.say([["jamie", "q4"], ["salvanel", "q5"], ["jamie", "q6"]], () => { scene.full = null; look(false); UI.say([["jamie", "q7"]], () => set({ awake: true })); }); }, 3300); } // first the eye opens, then they speak
    scene.full = { src: P + "eagle-fountain.webp", from: [.44, .78, 1], to: [.44, .2, 1.05], secs: 6 }; UI.say([["jamie", "a1"], ["jamie", "a2"], ["jamie", "a3"]], () => { scene.full = null; if (!G.eagle) { found(); set({ eagle: true }); } }); }, neptune() {
    if (!G.glow || G.spirits) return guide("neptune"); if (!scene.eyes) return UI.say([["jamie", "x0"]]);
    UI.say([["jamie", "x1"], ["salvanel", "x2"], ["jamie", "x3"], ["salvanel", "x4"]], () => { found(); set({ spirits: true }); });
  },
  shine() { UI.say([["jamie", "y3"], ["salvanel", "y4"]], () => { found(); set({ glow: true }); }); }
};

// ---- opening: three pictures, one tap each
// The prologue. from/to: camera on a wide screen; tall: on a phone held upright.
const BENCH = "assets/plates/opening-bench-grandmother.webp", tale = n => "assets/plates/opening-" + n + ".webp";
// The fountain by the bench breathes: the water swells, falls, almost stops. The still fountain is a patch over the picture, the water is drawn.
const STILL = "assets/plates/opening-fountain-still.webp", JETS = [[1733, 1013, 30], [1744, 1017, 44], [1759, 1027, 36], [1797, 1027, 36], [1807, 1018, 44], [1819, 1012, 30]];
const breath = T => { const s = (T % 5.4) / 5.4, e = q => q * q * (3 - 2 * q); return .05 + .95 * (s < .36 ? e(s / .36) : s < .48 ? 1 : s < .84 ? 1 - e((s - .48) / .36) : 0); };
function fountain(x, at, w) {
  const u = w / 2048, T = scene.time, b = breath(T), P = (a, c) => at(a / 2048, c / 1152), i = scene.img(STILL); if (!i.complete || !i.naturalWidth) return; const [px, py] = P(1700, 900); x.imageSmoothingEnabled = true; x.drawImage(i, px, py, 150 * u, 132 * u); Sound.stream(b * .9);
  const dot = (a, c, z, col, al) => { const [q, r] = P(Math.round(a), Math.round(c)); x.globalAlpha = al; x.fillStyle = col; x.fillRect(q - z * u / 2, r - z * u / 2, z * u + .6, z * u + .6); }, strength = Math.min(1, b * 1.5);
  JETS.forEach(([lx, ly, up], k) => { const sp = .3 + .7 * b, X = p => 1778 + (lx - 1778) * p * sp, Y = p => 979 + (ly - 979) * p * (b < .25 ? .25 + b * 3 : 1) - 4 * up * b * p * (1 - p);
    for (let n = 0; n <= 30; n++) { const p = n / 30; dot(X(p), Y(p), 3, "#5b94dc", .72 * strength); } for (let n = 0; n < 11; n++) { const p = (n / 11 + T * .95 + k * .13) % 1; dot(X(p) + Math.sin(n * 7 + k) * .8, Y(p), 2.4, n % 3 ? "#a9d2ff" : "#f2fbff", strength); }
    if (b > .3) for (let n = 0; n < 2; n++) { const q = (T * 1.3 + n / 2 + k * .21) % 1, [a, c] = P(lx, ly); x.globalAlpha = (1 - q) * .7 * b; x.strokeStyle = "#e4f4ff"; x.lineWidth = Math.max(1, u); x.beginPath(); x.ellipse(a, c, (2 + q * 9) * u, (.8 + q * 3) * u, 0, 0, 7); x.stroke(); } });
  for (let n = 0; n < 22; n++) { const h = n / 22 * 54 * b; dot(1778 + Math.sin(n * 2.1 + T * 9) * 2, 980 - h, 4.2 - n * .08, n % 3 === Math.floor(T * 12) % 3 ? "#eef8ff" : "#6fa6ea", Math.min(1, .35 + b)); } x.globalAlpha = 1;
}
const OPENING = [
  { src: tale("map-brazil"), title: "oOpening", where: "wBrazil", from: [.5, .44, 1], to: [.52, .64, 1.15], tall: [[.42, .5, 1], [.42, .62, 1.1]], secs: 7, up: true, lines: [["jamie", "pr0"], ["jamie", "pr0b"]] },
  { src: BENCH, over: fountain, title: "oOpening", where: "wNova", from: [.62, .3, 1], to: [.78, .84, 2.3], secs: 8, up: true, lines: [["grandma", "pr1"], ["jamie", "pr2"]] },
  { src: tale("ship"), title: "oOpening", where: "wShip", from: [.62, .5, 1.02], to: [.48, .72, 1.35], tall: [[.86, .5, 1], [.52, .6, 1.1]], secs: 9, up: true, lines: [["grandma", "pr3"], ["grandma", "pr4"]] },
  { src: tale("vivane"), title: "oOpening", where: "wStream", from: [.42, .62, 1.3], to: [.6, .5, 1.3], tall: [[.33, .6, 1.05], [.65, .5, 1.1]], secs: 13, up: true, lines: [["grandma", "pr5"], ["grandma", "pr6"], ["grandma", "pr6b"]] },
  { src: tale("bregostane"), title: "oOpening", from: [.4, .72, 1.75], to: [.76, .74, 1.75], tall: [[.36, .72, 1.5], [.76, .72, 1.5]], secs: 9, up: true, lines: [["grandma", "pr7"], ["grandma", "pr8"]] },
  { src: tale("orsola"), title: "oOpening", where: "wOrsola", from: [.3, .3, 1.15], to: [.46, .72, 1.5], tall: [[.25, .5, 1], [.46, .6, 1.15]], secs: 9, up: true, lines: [["grandma", "pr9"], ["grandma", "pr10"]] },
  { src: BENCH, over: fountain, title: "oOpening", from: [.78, .84, 2.2], to: [.84, .9, 3], tall: [[.87, .88, 2], [.765, .84, 2.2]], secs: 9, up: true, lines: [["grandma", "pr11"], ["grandma", "pr12"], ["jamie", "pr13"], ["jamie", "pr14"], ["grandma", "pr15"]] },
  { src: "assets/plates/opening-flight.webp", title: "oFlight", where: "wFlight", from: [.3, .5, 1.15], to: [.42, .5, 1], secs: 6, lines: [["jamie", "i4"], ["jamie", "pr16"]] },
  { src: "assets/plates/opening-train-map.webp", title: "oTrain", from: [.52, 1, 1.7], to: [.52, 0, 1.7], secs: 8, lines: [["jamie", "i6"]] },
  { src: "assets/plates/opening-train.webp", title: "oTrain", where: "wTrain", from: [.36, .5, 1], to: [.45, .5, 1.12], secs: 6, lines: [["jamie", "i5"]] }];
let opening = -1;
function openingStep(n) {
  if (n >= OPENING.length) return openingEnd();
  opening = n; Sound.stream(0); const o = OPENING[n]; const tall = scene.vh > scene.vw; scene.full = { ...o, ...(tall && o.tall ? { from: o.tall[0], to: o.tall[1] } : {}), secs: o.secs * (tall ? .55 : .8) }; Sound.music("travel"); $("skip").hidden = false; $("skip").classList.toggle("low", !!o.up); $("where").textContent = o.where ? t(o.where) : ""; $("where").classList.toggle("on", !!o.where); $("where").classList.toggle("low", !!o.up); hud(); UI.say(o.lines, () => openingStep(n + 1));
}
async function openingRest() { for (const o of OPENING) { if (G.opened) return; await scene.load(o.src); } await scene.preload(PLATFORM, true); }
function openingEnd() { if (opening < 0) return; opening = -1; Sound.stream(0); $("where").classList.remove("on"); UI.queue = []; UI.done = null; UI.hide(); $("skip").hidden = true; set({ opened: true }); go("platform", "wTrento"); }

// ---- the wet print: pixel shape used on the ground and in the close-up
// One bare foot, toes up, seen from above: heel, arch, four wide toes, and a claw in front of each.
const FOOT = ["#cdf2ff", "#0d1230"].map((color, dark) => {
  const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 100; c.height = 220; x.translate(50, 0); x.fillStyle = color; const g = dark ? 4 : 0;
  x.beginPath(); x.moveTo(-36 - g, 92); x.bezierCurveTo(-34, 66 - g, 30, 62 - g, 38 + g, 88); x.bezierCurveTo(44 + g, 118, 22 + g, 136, 24 + g, 168); x.bezierCurveTo(26 + g, 222 + g, -30 - g, 222 + g, -27 - g, 172); x.bezierCurveTo(-25 - g, 142, -38 - g, 124, -36 - g, 92); x.fill();
  for (const [a, b, w, h] of [[-32, 58, 11, 16], [-10, 46, 11.5, 18], [13, 45, 11.5, 18], [34, 56, 11, 16]]) { x.beginPath(); x.ellipse(a, b, w + g, h + g, a / 110, 0, 7); x.fill(); x.beginPath(); x.moveTo(a * 1.02 - 5 - g, b - h - 2); x.lineTo(a * 1.1, b - h - 21 - g); x.lineTo(a * 1.02 + 5 + g, b - h - 2); x.fill(); }
  return c;
});
// The foot of a real Anguana: five round toes, no claws.
const BARE = ["#cdf2ff", "#0d1230"].map((color, dark) => {
  const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 100; c.height = 220; x.translate(50, 0); x.fillStyle = color; const g = dark ? 4 : 0;
  x.beginPath(); x.moveTo(-30 - g, 86); x.bezierCurveTo(-30, 54 - g, 28, 46 - g, 33 + g, 78); x.bezierCurveTo(37 + g, 112, 10 + g, 132, 20 + g, 166); x.bezierCurveTo(26 + g, 220 + g, -28 - g, 220 + g, -25 - g, 172); x.bezierCurveTo(-23 - g, 142, -31 - g, 120, -30 - g, 86); x.fill();
  for (const [a, b, q] of [[24, 34, 12], [5, 29, 8.5], [-10, 35, 7.5], [-22, 45, 6.5], [-31, 58, 5.5]]) { x.beginPath(); x.ellipse(a, b, q + g, q * 1.2 + g, 0, 0, 7); x.fill(); }
  return c;
});
// a: where the foot is going, on the ground (0 = away from us). The ground is seen at a slant: heights are halved after turning the foot.
const SLANT = .55;
function sole(x, px, py, k, a, alpha, left, F = FOOT) {
  if (scene.eyes) { scene.glow(px, py, 13 * k, .2); alpha = Math.max(alpha, .8); } const h = 25 * k, w = h * 100 / 220, keep = x.globalAlpha;
  x.save(); x.translate(px, py); x.scale(1, SLANT); x.rotate(a + (left ? -.12 : .12)); if (left) x.scale(-1, 1); x.imageSmoothingEnabled = true;
  x.globalAlpha = keep * alpha * .6; x.drawImage(F[1], -w * .58, -h * .56, w * 1.16, h * 1.12); x.globalAlpha = keep * alpha; x.drawImage(F[0], -w / 2, -h / 2, w, h); x.restore();
}
// Footsteps along a line of points, left and right, each turned the way she walks: [x, y, size, angle, left].
function footsteps(points, size, stride = 21) {
  const out = []; let next = 0, left = false;
  for (let n = 1; n < points.length; n++) {
    const [ax, ay] = points[n - 1], [bx, by] = points[n], dx = bx - ax, dy = (by - ay) / SLANT, d = Math.hypot(dx, dy); let q = next;
    while (q < d) { const p = q / d, y = ay + (by - ay) * p, k = size(y), side = (left ? -1 : 1) * 5.2 * k; out.push([ax + dx * p - dy / d * side, y + dx / d * side * SLANT, k, Math.atan2(dx, -dy), left]); left = !left; q += Math.max(5, stride * k); }
    next = q - d;
  }
  return out;
}
const soft = pts => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]]; for (let n = 0; n < 6; n++) { const t = n / 6; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } return [...o, pts[pts.length - 1]]; };
const wet = (x, s, list, from = -99, base = .62, F = FOOT) => list.forEach(([a, b, k, turn, left], i) => { if (s.time - from > i * .22) sole(x, a, b, k, turn, base + .14 * Math.sin(s.time * 1.6 - i * .5), left, F); });
const TRAIL = [[420, 456], [452, 450], [486, 455], [518, 445], [549, 440], [574, 424], [583, 405], [572, 387], [548, 375], [518, 368], [486, 366], [456, 363], [432, 364]].reverse(); // from the Eagle Fountain at the corner of Via Belenzani, round the Neptune
let round = null; function under(x, s) { wet(x, s, round = round || footsteps(soft(TRAIL), y => PIAZZA.scale(y) / 72)); }
function drawPrint(x, vw, vh) { const w = 170, h = 210, a = vw / 2 - w / 2, b = $("talk").classList.contains("up") ? vh - h - 16 : 60; x.fillStyle = "#1b2140"; x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a, b, w, h, 10); x.fill(); x.stroke(); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { x.fillStyle = (i + j) % 2 ? "#3a3558" : "#443d64"; x.beginPath(); x.roundRect(a + 7 + i * 26 + (j % 2 ? 2 : 0), b + 8 + j * 28, 24, 25, 4); x.fill(); } x.imageSmoothingEnabled = true; x.drawImage(FOOT[1], vw / 2 - 45, b + 8, 90, 196); x.drawImage(FOOT[0], vw / 2 - 41, b + 14, 82, 182); }

// ---- the square
const P = "assets/plates/", R = P + "road/", wander = (a, dt) => { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.wait = 2 + Math.random() * 4; a.dir = ["front", "left", "right"][Math.floor(Math.random() * 3)]; } };
// What people say. Each list is dealt like a pack of cards: nothing comes back before everything has been said.
const pick = k => { const l = CHATTER[k]; if (!l.pack || !l.pack.length) { l.pack = l.map((_, n) => n).sort(() => Math.random() - .5); if (l.length > 1 && l.pack[l.pack.length - 1] === l.last) l.pack.unshift(l.pack.pop()); } l.last = l.pack.pop(); return l[l.last]; };
// Mostly their own business; now and then the news of the town; the little red dog only once in a while.
const OWN = ["bVigilio", "bSeller", "bOfficer", "bMayor", "bNapo", "bAndrea", "bBook", "bElia", "bShopping"], news = () => G.ch2 === "firmato" && G.signed !== false && !G.months ? "newsWater" : G.mask ? "newsFiera" : "", phrase = k => {
  if (!CHATTER[k]) return k; if (OWN.includes(k)) return pick(k); const T = scene ? scene.time : 0; if (G.chase && !G.fiera && Math.random() < .3) return pick("ran"); if (news() && Math.random() < .25) return pick(news());
  if (G.friend && T - (phrase.dog === undefined ? -99 : phrase.dog) > 75 && Math.random() < (G.ch2 ? .08 : .16)) { phrase.dog = T; return pick("cute"); } return pick(k);
};
const gone = { x: 214, y: 362 }, home = { x: 690, y: 402 };
const barkNear = (a, k, r = 170) => { a.b = (a.b || 1 + Math.random() * 3) - scene.dtBark; if (a.b <= 0) { a.b = 7 + Math.random() * 4; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) < r) { const say = phrase(k); if (scene.bark(a, { toString: () => t(say) })) { if (k === "bEagle") Sound.drip(); if (k === "bDog" || k === "bDogman") Sound.bark(); } } } };
// The Brazilian tourist asks everybody whether they speak Portuguese. Nobody does, except Jamie.
function lostTalk(a, dt) {
  a.ask = (a.ask === undefined ? 1.5 : a.ask) - dt; if (a.ask > 0 || UI.busy() || scene.moving) return; a.ask = 5.5 + Math.random() * 3; if (Math.hypot(scene.player.x - a.x, scene.player.y - a.y) > 430) return;
  const far = b => Math.hypot(b.x - a.x, b.y - a.y), who = scene.actors.filter(b => b.chat && scene.shown(b) && b.x > 20 && b.x < 940 && far(b) < 190).sort((p, q) => far(p) - far(q))[0], say = (b, l, s) => { scene.barks = scene.barks.filter(q => q.a !== a && q.a !== b); scene.barks.push({ a: b, text: { toString: () => t(l) }, t: s }); };
  say(a, Math.random() < .65 ? CHATTER.bTourist[7] : pick("bTourist"), 2.8); if (!who) return; a.dir = who.x < a.x ? "left" : "right"; a.wait = 5; who.rest = who.look = 5;
  setTimeout(() => { if (UI.busy() || scene.moving || scene.def !== PIAZZA || !scene.shown(who)) return; who.rest = who.look = 3; who.moving = false; who.dir = a.x < who.x ? "left" : "right"; say(who, pick("noPort"), 2.9); }, 2400);
}
// Citizens strolling: they follow their points back and forth, resting at each end.
function stroll(sprite, size, speed, pts, bark, start = 0, more = {}) {
  let this_; return this_ = { ...more, chat: () => { // tapped: they stop, turn to Jamie and answer him
    const say = CHATTER[bark] ? pick(bark) : bark, p = scene.player; if (!say) return; this_.moving = false; this_.rest = this_.look = 4.4; this_.b = 9; this_.dir = Math.abs(p.x - this_.x) > 26 ? (p.x < this_.x ? "left" : "right") : p.y < this_.y ? "back" : "front"; scene.barks = scene.barks.filter(b => b.a !== this_ && Math.abs(b.a.x - this_.x) > 170); scene.barks.push({ a: this_, text: { toString: () => t(say) }, t: 4.2 }); }, id: more.id || sprite, sprite, size, x: pts[0][0], y: pts[0][1], step: 0, n: 1, way: 1, rest: start, tick(dt) {
    if (bark && !(more.quiet && more.quiet())) barkNear(this, bark, 150);
    if (UI.busy()) { this.moving = false; return; } if (this.use && Math.hypot(scene.player.x - this.x, scene.player.y - this.y) < 95) { this.moving = false; this.dir = "front"; return; }
    if ((this.rest -= dt) > 0) { if (this.moving) { this.dir = "front"; this.look = .8 + Math.random(); } this.moving = false; if ((this.look = (this.look || 1) - dt) < 0) { this.look = 1 + Math.random() * 1.6; this.dir = ["front", "left", "right", "front"][Math.floor(Math.random() * 4)]; } return; }
    const [tx, ty] = pts[this.n], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = speed * (.6 + scene.scale(this.y) / 160) * dt;
    if (d <= v) { this.x = tx; this.y = ty; if (this.n === 0 || this.n === pts.length - 1) { this.way *= -1; this.rest = 1.2 + Math.random() * 3; } this.n = Math.max(0, Math.min(pts.length - 1, this.n + this.way)); this.moving = false; return; }
    this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * speed / 9; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front");
  } };
}
// A crowd: [person, points, speed]. Everybody starts somewhere along the way. The same point twice means waiting there: a couple of steps back and forth.
const crowd = (...list) => list.map(([n, pts, speed = 48], i) => { if (pts.length === 2 && Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) < 8) { const [a, b] = pts[0], w = 13 + i * 5 % 9; pts = [[a - w, b], [a + 3, b + 3], [a + w, b + 1]]; speed = 26; } const who = typeof n === "string" ? n : "p" + String(n).padStart(2, "0"), P = PEOPLE[who], a = stroll(who, P.size, speed, pts, P.says, (i * 1.7) % 5), k = (i * 3 + 1) % pts.length; a.x = pts[k][0]; a.y = pts[k][1]; a.n = Math.min(k + 1, pts.length - 1); return a; });
const actors = [
  ...crowd(["r30", [[800, 396], [660, 374], [560, 368]], 46]),
  ...crowd(["c20", [[745, 388], [746, 388]]], ["c07", [[1010, 492], [620, 484], [-60, 486]], 46], ["c22", [[600, 400], [690, 440], [740, 410]], 74], ["c23", [[780, 440], [720, 470], [800, 490]], 58], ["c12", [[-60, 500], [420, 508], [1010, 508]], 105], [25, [[620, 366], [700, 380], [1010, 420]], 44], [4, [[500, 364], [600, 380], [770, 484], [1010, 496]], 30], [17, [[1010, 500], [640, 492], [380, 500], [-60, 508]], 58], ["c13", [[640, 372], [740, 392], [1010, 404]], 40]),
  stroll("dogman", 1.02, 62, [[1010, 503], [700, 500], [560, 462], [330, 470], [-60, 500]], "bDogman", 3),
  stroll("mother", 1, 54, [[-60, 478], [180, 470], [420, 456], [560, 420], [640, 380]], "bMother", 1),
  stroll("boy1", .8, 96, [[1000, 490], [760, 486], [520, 504], [-50, 508]], "bBoy", 6),
  stroll("girl2", .8, 96, [[1040, 494], [800, 487], [560, 510], [-10, 511]], "bGirl", 6),
  stroll("boy2", .86, 58, [[600, 372], [560, 410], [590, 470], [760, 500], [1000, 506]], "bBoy2", 9),
  { id: "prints", x: 556, y: 440, tall: 14, box: [440, 428, 600, 464], reach: 66, mark: [580, 398], first: () => G.seen && !G.glow, use: act.prints, hidden: () => false },
  Object.defineProperty(stroll("lady", .92, 34, [[452, 486], [330, 478], [500, 500], [585, 494]], "bWitness", 1, { id: "witness", face: true, use: act.witness, quiet: () => G.witness }), "use", { get: () => G.witness ? null : act.witness }), // heard once: then she only chats
  { id: "tourist", ...home, sprite: "traveller", face: true, step: 0, get use() { return G.tourist === 0 || G.tourist === 3 ? act.tourist : null; }, hidden() { return (G.tourist === 1 || G.tourist === 2) && this.away; },
    tick(dt) {
      const leaving = G.tourist === 1 || G.tourist === 2; let to = leaving ? gone : home; if (leaving && this.x > 590) to = { x: 585, y: 368 }; else if (!leaving && this.x < 580) to = { x: 585, y: 368 }; if (this.away === undefined) { this.away = G.tourist === 1; if (this.away) Object.assign(this, gone); }
      if (G.tourist === 2 && this.away) { this.lost = (this.lost || 9) - dt; if (this.lost <= 0) { this.lost = 0; G.tourist = 3; hud(); save(); } }
      const dx = to.x - this.x, dy = to.y - this.y, d = Math.hypot(dx, dy); this.moving = false;
      if (UI.busy()) return;
      if (d > 3) { const v = Math.min(d, 85 * dt); this.x += dx / d * v; this.y += dy / d * v; this.moving = true; this.step += dt * 8; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); this.away = false; }
      else if (leaving && to === gone) this.away = true; else if (to !== home) this.x = leaving ? 589 : 581; else { this.away = false; wander(this, dt); if (this.use) lostTalk(this, dt); }
    } },
  { id: "seller", x: 876, y: 459, size: .9, sprite: "seller", dir: "front", box: [814, 378, 938, 470], mark: [876, 330], stand: [876, 488], reach: 66, use: act.seller, tick() { if (!G.milk) barkNear(this, "bSeller"); } },
  { id: "portella", x: 100, y: 358, tall: 48, wide: 60, stand: [104, 366], reach: 34, use: act.portella, hidden: () => !G.witness || G.friend },
  { id: "dog", x: 58, y: 368, sprite: "dog", dir: "right", face: true, size: .5, use: act.dog, reach: 26, hidden: () => !G.milk || G.friend, tick() { barkNear(this, "bDog", 200); } },
  info("cazuffi", [400, 110, 640, 290], [560, 165]),
  // Round the Neptune the other way: from the portella, going right, to the Eagle Fountain. Only for who walks to the right.
  { id: "passage", auto: true, point: "right", x: 214, y: 364, stand: [214, 364], mark: [206, 326], sign: true, tall: 60, wide: 50, reach: 26, use: () => go("eagle", null, { x: 130, y: 470, dir: "right" }), pass: true, hidden: () => scene.player.x > 230 || scene.player.y > 380 || scene.player.dir === "left" },
  // On the left of the fountain, from the front to the portella: the arrow at the edge of the square.
  { id: "around", x: 40, y: 440, box: [0, 395, 62, 512], mark: [40, 420], point: "left", stand: [66, 366], reach: 20, auto: true, sign: true, use() {}, hidden: () => scene.player.y < 385 || scene.player.x > 430 },
  { id: "corner", exit: true, x: 414, y: 361, box: [394, 276, 434, 352], mark: [414, 288], stand: [440, 365], reach: 34, use: () => go("eagle", null, { x: 800, y: 496, dir: "left" }), tick() { if (!G.eagle) barkNear(this, "bEagle", 420); }, tall: 62 }, // to the Eagle Fountain and Via Belenzani
  { id: "neptune", x: 285, y: 440, box: [225, 120, 385, 300], mark: [300, 120], stand: [285, 452], reach: 44, first: () => G.glow && !G.spirits, use: act.neptune, ...named("neptune"), known: () => G.guide.includes("neptune") && !(G.glow && !G.spirits) }
];
// Real Anguane in the Neptune fountain: only the Salvanèl's eyes see them.
// She looks to the left; flip turns her round.
const NYMPH = "assets/sprites/chapter-1/anguana-archway.webp", DANCE = "assets/sprites/chapter-1/anguana-dance.webp";
// Drawn in whole rows on a spare canvas, so that hair and dress float like water. h: her height; feet at px, py.
function nymph(x, s, px, py, h) {
  const p = s.img(NYMPH); if (!p.complete || !p.naturalWidth) return; const T = s.time, W = h * p.naturalWidth / p.naturalHeight, R = s.k, cw = Math.ceil(W * 1.3 * R), ch = Math.ceil(h * R), N = 48, o = nymph.sheet = nymph.sheet || document.createElement("canvas"); if (o.width < cw || o.height < ch) { o.width = Math.max(o.width, cw); o.height = Math.max(o.height, ch); } const g = o.getContext("2d"); g.clearRect(0, 0, o.width, o.height);
  for (let n = 0; n < N; n++) { const y0 = Math.round(n / N * ch), y1 = Math.round((n + 1) / N * ch), v = n / N, low = Math.max(0, v - .4), sway = Math.sin(T * 2.2 - v * 5) * W * .07 * low + Math.sin(T * 1.1) * W * .012 * v; g.drawImage(p, 0, y0 / ch * p.naturalHeight, p.naturalWidth, (y1 - y0) / ch * p.naturalHeight, (W * .15 + sway) * R, y0, W * R, y1 - y0); }
  x.imageSmoothingEnabled = true; x.drawImage(o, 0, 0, cw, ch, px - W * .65, py - h, cw / R, ch / R);
}
// She fills the screen while she speaks.
function nymphNear(x, vw, vh) { x.fillStyle = "rgba(16,10,52,.66)"; x.fillRect(0, 0, vw, vh); const h = Math.min(vh * .7, vw * 1.15), cx = vw / 2, y = vh * .97 + Math.sin(scene.time * 1.5) * 4; scene.glow(cx, y - h * .55, h * .75, .55); nymph(x, scene, cx, y, h); x.fillStyle = "#e6fbff"; for (let n = 0; n < 22; n++) { const q = (scene.time * .22 + n * .618) % 1; x.globalAlpha = Math.sin(q * Math.PI) * .8; x.fillRect(cx + Math.sin(n * 2.4) * h * .5, y - q * h, 2.5, 2.5); } x.globalAlpha = 1; }
// The round dance: five Anguane circle the Neptune on the water of the basin, one after another, holding a ribbon of water. Now and then one twirls.
const RING = { x: 285, y: 318, rx: 176, ry: 25, n: 5 };
function anguane(x, s) {
  const T = s.time, at = w => [RING.x + Math.cos(w) * RING.rx, RING.y + Math.sin(w) * RING.ry], near = w => .5 + Math.sin(w) * .5, turn0 = T * .34, veil = (w, px) => near(w) < .4 && Math.abs(px - RING.x) < 95 ? .12 : 1; // behind the fountain
  const ribbon = front => { for (let q = 0; q < 150; q++) { const w = q / 150 * Math.PI * 2, d = near(w); if ((d > .5) !== front) continue; const [a, b] = at(w), z = (1.2 + d * 1.6) * (1 + .3 * Math.sin(q * 1.9 + T * 5)); x.globalAlpha = (.25 + d * .6) * veil(w, a); x.fillStyle = q % 4 ? "#8fdcff" : "#f2fdff"; x.fillRect(a - z / 2, b - 19.5 * (2.1 + d * .95) + Math.cos((w - turn0) * RING.n) * -(4 + d * 4) + 4, z, z); } x.globalAlpha = 1; };
  const list = Array.from({ length: RING.n }, (_, i) => { const w = turn0 + i / RING.n * Math.PI * 2, [a, b] = at(w); return { i, w, a, b, d: near(w) }; }).sort((p, q) => p.d - q.d);
  const one = o => {
    const u = 2.1 + o.d * .95, hop = Math.abs(Math.sin(T * 2.2 + o.i * 1.26)) * 3.5 * u / 2.7, al = veil(o.w, o.a), across = Math.sin(o.w), side = Math.abs(across) > .5, i = s.img(DANCE), f = Math.floor(T * 2.8 + o.i) % 4; // from the side where she crosses the view, from the front where she comes and goes
    x.globalAlpha = .55 * al * (.4 + o.d * .6); x.strokeStyle = "#c9f4ff"; x.lineWidth = 1.3; for (let n = 0; n < 2; n++) { const q = (T * .7 + n / 2 + o.i * .3) % 1; x.globalAlpha = (1 - q) * .6 * al; x.beginPath(); x.ellipse(o.a, o.b + 1, (6 + q * 20) * u / 2.7, (2 + q * 5) * u / 2.7, 0, 0, 7); x.stroke(); }
    x.globalAlpha = 1; s.glow(o.a, o.b - 9 * u, 21 * u, (.25 + o.d * .4) * al); x.globalAlpha = (.5 + o.d * .48) * al; if (i.complete && i.naturalWidth) { const h = 31 * u; x.save(); x.translate(o.a, o.b - hop); if (side && across < 0) x.scale(-1, 1); x.imageSmoothingEnabled = true; x.drawImage(i, f * 260, side ? 260 : 0, 260, 260, -h / 2, -h * .93, h, h); x.restore(); } // on the near side they go to the left
    x.fillStyle = "#e6fbff"; for (let n = 0; n < 5; n++) { const q = (T * .8 + n / 5 + o.i * .17) % 1; x.globalAlpha = (1 - q) * .8 * al; x.fillRect(o.a + Math.sin(n * 2.4 + o.i) * 9 * u, o.b - 3 * u - q * 14 * u, 2, 2); } x.globalAlpha = 1;
  };
  list.filter(o => o.d <= .5).forEach(one); ribbon(false); list.filter(o => o.d > .5).forEach(one); ribbon(true);
}
const PIAZZA = {
  secret: (x, s) => { s.glow(100, 345, 34 + Math.sin(s.time * 2) * 3, .7, "255,205,110"); anguane(x, s); },
  tick: (dt, s) => { act4.start(s); act7.tick(dt, s); Sound.stream(s.full ? .15 : Math.max(.12, 1 - Math.hypot(s.player.x - 280, s.player.y - 420) / 520)); },
  plate: P + "piazza-duomo-large.webp", zoom: 1.25, also: [...["jamie", "lady", "traveller", "seller", "dog"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp"), "assets/sprites/chapter-1/seller-talk.webp"], start: { x: 452, y: 367, dir: "right" }, actors, under,
  scale: y => 40 + (Math.max(355, y) - 355) / 150 * 62,
  strip: x => [x < 700 || x > 770 ? 362 : 378, 512], // on the right a passage opens behind the flower bed, the tree and the tower
  behind: p => p.y < 400 && p.x > 20 && p.x < 520,
  solids: [{ x: 276, y: 405, rx: 248, ry: 37 }, { x: 876, y: 460, rx: 72, ry: 18 }, { x: 895, y: 381, rx: 95, ry: 10 }],
  layers: [{ src: P + "duomo-fountain.webp", y: 420, x: 0, top: 0, w: 540, h: 450 }, { src: P + "duomo-eagle.webp", y: 361, x: 398, top: 298, w: 31, h: 63 }, { src: P + "duomo-hedge.webp", y: 384, x: 796, top: 324, w: 164, h: 70 }, { src: P + "duomo-stall.webp", y: 458, x: 794, top: 337.6, w: 164, h: 129.4 }, { src: P + "duomo-stall-counter.webp", y: 467, x: 794, top: 428.1, w: 164, h: 38.9 }]
};

let birdIn = 2; const birds = dt => { if ((birdIn -= dt) < 0) { birdIn = 3 + Math.random() * 6; Sound.bird(); } };
// ---- the arrival: platform, hall, station front, Piazza Dante
const line = (...p) => x => { let i = 1; while (i < p.length - 1 && x > p[i][0]) i++; const [a, b] = [p[i - 1], p[i]]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); };
const way = (point, stand, mark, to, hidden) => ({ id: "exit", auto: true, point, x: stand[0], y: stand[1], stand, mark, tall: 90, wide: 70, reach: 40, use: to, hidden });
const DAY = "rgba(70,40,60,.08)", edge = f => { const g = line(...f); return x => [g(x), 520]; };
const PLATFORM = {
  plate: P + "arrival-platform.webp", zoom: 1.12, light: DAY, start: { x: 792, y: 404 }, first: [STILL, OPENING[0].src, OPENING[1].src, ...["jamie", "grandma"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")], // enough to begin: the rest comes while one reads (openingRest)
  also: ["assets/sprites/chapter-1/face-jamie.webp"],
  scale: y => 8 + (y - 345) * .72, sides: [590, 935], strip: edge([[600, 519], [640, 497], [775, 402], [862, 402], [868, 494], [960, 494]]), solids: [], layers: [],
  actors: [{ id: "sign", far: true, x: 462, y: 290, box: [430, 245, 512, 305], mark: [478, 248], stand: [650, 505], reach: 70, use: once("sign", act.sign), ...named("sign") },
    ...crowd([1, [[846, 456], [856, 446]], 20], [22, [[848, 400], [862, 420], [858, 486], [850, 516]], 44], [27, [[858, 408], [862, 470], [900, 515]], 34], [20, [[640, 512], [700, 500], [760, 512]], 50], [8, [[840, 402], [856, 440], [820, 515]], 62], [28, [[676, 498], [677, 498]]], [2, [[700, 512], [780, 470], [846, 404]], 50], [25, [[852, 396], [860, 430], [861, 430]], 50], [14, [[880, 516], [858, 470], [846, 400]], 46]), way("right", [922, 508], [930, 440], () => go("hall"))]
};
const HALL = {
  plate: P + "arrival-hall.webp", zoom: 1.12, light: "rgba(30,34,110,.24)", start: { x: 70, y: 500 }, also: ["assets/sprites/chapter-1/face-jamie.webp", P + "arrival-from-above.webp"],
  scale: y => 10 + (y - 300) * .66, sides: [20, 862], strip: edge([[0, 446], [262, 428], [270, 490], [655, 490], [664, 372], [786, 372], [794, 498], [960, 498]]), solids: [], layers: [],
  actors: [
    { ...info("mosaics", [0, 0, 480, 190], [285, 200]), use: () => guide("mosaics", G.months ? [] : [["jamie", "g3"], ["jamie", "g4"]]) },
    { id: "poster", far: true, x: 555, y: 405, box: [522, 245, 580, 410], mark: [552, 240], stand: [672, 432], reach: 60, use: once("poster", act.poster), ...named("poster") },
    ...crowd([17, [[700, 376], [715, 420], [745, 500], [820, 512]], 64], [3, [[760, 376], [770, 440], [700, 500], [300, 505], [-60, 512]], 54], ["c24", [[180, 440], [181, 440]]], [15, [[-60, 505], [250, 500], [560, 508], [780, 500]], 32], [30, [[730, 380], [700, 440], [660, 505], [420, 512]], 66], ["r18", [[-70, 498], [300, 494], [640, 498], [790, 508]], 56], [29, [[690, 402], [691, 402]]], [24, [[715, 378], [690, 392], [680, 440], [690, 500]], 48], [21, [[770, 380], [745, 460], [600, 500], [330, 508]], 46], [16, [[232, 432], [233, 432]]], [23, [[745, 374], [760, 420], [720, 512], [120, 515], [-60, 516]], 66], [12, [[700, 372], [740, 400], [780, 470]], 48], ["r26", [[-60, 516], [420, 514], [800, 516]], 60]),
    way("right", [846, 508], [858, 440], () => { scene.full = { src: P + "arrival-from-above.webp", from: [.12, .7, 1], to: [.75, .5, 1], secs: 7 }; UI.say([["jamie", "g2"]], () => go("exterior")); })]
};
const EXTERIOR = {
  tick: dt => birds(dt),
  plate: P + "arrival-exterior.webp", zoom: 1.2, light: "rgba(52,34,96,.16)", start: { x: 560, y: 326 }, also: ["jamie", "officer"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp"),
  scale: y => 54 + (y - 320) * .4, sides: [16, 944], strip: edge([[0, 378], [235, 372], [330, 326], [628, 326], [636, 414], [740, 414], [960, 440]]), solids: [], layers: [],
  actors: [
    { id: "poster", far: true, x: 392, y: 314, box: [360, 205, 424, 318], mark: [392, 200], stand: [392, 332], reach: 44, use: once("poster2", act.poster2), ...named("poster2") },
    { id: "officer", x: 440, y: 404, sprite: "officer", face: true, use: act.officer, tick(dt) { if (UI.busy()) return; if (G.way) this.dir = "left"; else { wander(this, dt); barkNear(this, "bOfficer", 260); } } },
    info("station", [440, 195, 700, 300], [500, 190]),
    ...crowd([11, [[600, 328], [560, 380], [330, 430], [-60, 450]], 56], [13, [[540, 328], [545, 329]]], [6, [[480, 328], [500, 420], [700, 490], [1010, 500]], 64], [10, [[620, 330], [580, 400], [560, 516]], 54], ["c11", [[-60, 500], [300, 470], [640, 500], [1010, 515]], 110], ["c03", [[1010, 470], [660, 430], [600, 330]], 66], [9, [[330, 335], [250, 400], [120, 430], [-60, 440]], 32], [19, [[590, 330], [540, 390], [340, 440], [-60, 470]], 62]),
    ...crowd(["c08", [[1000, 500], [620, 470], [350, 430], [330, 340]], 58]), ...crowd(["p30", [[480, 328], [560, 440], [1000, 506]], 92]), ...crowd(["p20", [[450, 328], [520, 440], [1030, 512]], 92]),
    ...crowd(["r22", [[930, 470], [660, 440], [560, 340], [480, 330]], 46]), stroll("boy2", .82, 58, [[-40, 480], [300, 470], [560, 490], [990, 512]], "bBoy2", 1),
    way("left", [30, 440], [34, 390], () => go("dante"), () => !G.way)]
};
let trailAt = -99; // when the prints came out of the pond
let rail = null;
const RAIL = [[775, 326], [758, 342], [746, 360], [752, 380], [774, 397], [804, 411], [838, 422], [872, 431], [906, 438], [938, 443]];
function pond(x, s) {
  if (!G.trail) for (let n = 0; n < 4; n++) { const p = (s.time * .4 + n / 4) % 1; x.strokeStyle = "rgba(215,245,255," + (.9 * (1 - p)).toFixed(2) + ")"; x.lineWidth = 1.4; x.beginPath(); x.ellipse(830, 289, 6 + p * 62, 1 + p * 14, 0, 0, 7); x.stroke(); }
  else wet(x, s, rail = rail || footsteps(soft(RAIL), y => LAGHETTO.scale(y) / 66), trailAt);
}
const deep = (far, k = .75, low = 4) => y => low + Math.max(0, y - far) * k; // height of a person, from the horizon of each picture
const DANTE = {
  plate: R + "dante.webp", zoom: 1.12, light: "rgba(60,36,70,.10)", start: { x: 470, y: 522, dir: "back" }, also: ["assets/sprites/chapter-1/face-jamie.webp", R + "negrelli.webp", P + "dante-monument.webp"], tick: dt => birds(dt),
  scale: deep(362, .72), sides: [14, 946], strip: edge([[0, 396], [330, 390], [420, 408], [600, 480], [960, 514]]), solids: [], layers: [],
  actors: [
    { id: "negrelli", x: 40, y: 430, box: [0, 330, 110, 470], mark: [34, 380], point: "left", auto: true, stand: [30, 430], reach: 60, use: act.negrelli, hidden: () => G.negrelli },
    { id: "dante", x: 660, y: 415, box: [605, 55, 850, 420], mark: [726, 50], stand: [560, 474], reach: 70, use: once("dante", act.dante), ...named("dante") },
    ...crowd(["c20", [[640, 508], [641, 508]]], ["c21", [[-60, 440], [200, 420], [350, 395]], 40], [27, [[300, 394], [240, 450], [-60, 500]], 32], ["c28", [[420, 410], [470, 460], [560, 520]], 54], ["c22", [[180, 470], [260, 440], [120, 430]], 74], ["c08", [[1010, 524], [620, 500], [400, 420]], 48]),
    ...crowd(["c27", [[380, 394], [420, 440], [700, 516], [1010, 522]], 48]), ...crowd(["r07", [[-50, 440], [180, 430], [330, 400]], 44]),
    ...crowd(["r12", [[-60, 470], [300, 480], [620, 512], [1010, 522]], 62]), ...crowd(["p19", [[380, 392], [330, 440], [200, 522]], 90]), ...crowd(["c23", [[350, 392], [300, 440], [140, 522]], 90]),
    way("down", [352, 398], [352, 366], () => go("regione"), () => !G.negrelli)]
};
const LAGHETTO = {
  plate: R + "laghetto.webp", zoom: 1.12, under: pond, tick(dt, s) { birds(dt); Sound.stream(Math.max(.1, 1 - Math.hypot(s.player.x - 830, s.player.y - 330) / 500) * .6); }, light: "rgba(30,40,80,.18)", start: { x: 60, y: 480, dir: "right" }, also: ["assets/sprites/chapter-1/face-jamie.webp"],
  scale: deep(258, .62), sides: [14, 946], strip: edge([[0, 408], [130, 360], [180, 330], [255, 325], [330, 350], [420, 370], [690, 370], [715, 326], [770, 326], [960, 366]]), solids: [], layers: [],
  actors: [
    info("chini", [470, 135, 610, 345], [540, 128]),
    { id: "lake", x: 850, y: 300, box: [700, 245, 960, 345], mark: [840, 250], stand: [800, 352], reach: 70, tall: 40, use: act.lake, tick() { if (!G.trail) barkNear(this, "bEagle", 900); } },
    ...crowd(["r05", [[250, 330], [200, 400], [330, 470], [700, 500], [1010, 510]], 50]),
    way("right", [932, 446], [930, 396], () => go("incrocio"), () => !G.trail), ...crowd([26, [[240, 330], [300, 380], [560, 400]], 30], [23, [[90, 420], [91, 420]]], ["c23", [[260, 330], [340, 420], [300, 500], [200, 440]], 60], ["r03", [[330, 360], [420, 440], [700, 510]], 44])]
};
// The road to Piazza Duomo: Jamie walks by himself, but can be stopped and moved at any time.
function road(name, from, to, far, border, next, more = {}) {
  const dx = to[0] - from[0], dy = to[1] - from[1], down = more.point || "down", trail = more.trail !== false, scale = deep(far, more.k || .75), arrow = { left: [22, -46], right: [-22, -46], down: [0, -34] }[down];
  return { plate: R + name + ".webp", zoom: 1.12, light: more.light || "rgba(52,34,96,.18)", start: { x: from[0], y: from[1], dir: "back" }, walk: { x: to[0], y: to[1] }, far: Math.floor(Math.min(...border.map(b => b[1])) / 8) - 1, also: ["assets/sprites/chapter-1/face-jamie.webp"], tick: more.tick, over: more.over,
    under: trail ? (list => (x, s) => wet(x, s, list = list || footsteps([from, to], y => Math.max(.2, scale(y) / 74), 26)))(null) : null,
    scale, sides: more.sides || [14, 946], strip: edge(border), solids: [], layers: [], actors: [...(more.actors || []), way(down, to, more.mark || [to[0] + arrow[0], to[1] + arrow[1]], next, more.hidden)] };
}
const upstreet = () => G.square; // coming back from Piazza Duomo
const PLACES = { platform: PLATFORM, hall: HALL, exterior: EXTERIOR, dante: DANTE,
  regione: road("regione", [420, 522], [612, 402], 366, [[0, 527], [190, 440], [205, 388], [620, 388], [645, 404], [960, 458]], () => go("viale"), { trail: false, tick: dt => birds(dt), actors: [...crowd(["c05", [[330, 396], [480, 430], [1010, 480]], 62], [29, [[620, 395], [520, 460], [260, 524]], 54], [16, [[250, 440], [251, 440]]], ["c12", [[-60, 500], [300, 450], [600, 400]], 100]), info("regione", [235, 262, 480, 372], [360, 254]), ...crowd(["p06", [[600, 400], [400, 440], [120, 524]], 86]), ...crowd(["c26", [[230, 400], [560, 420], [1010, 500]], 56])] }),
  viale: road("viale", [560, 524], [541, 386], 368, [[0, 527], [230, 526], [460, 396], [485, 378], [600, 378], [700, 424], [960, 484]], () => go("laghetto"), { trail: false, tick: dt => birds(dt), actors: crowd(["c09", [[560, 388], [600, 440], [760, 520]], 48], ["r02", [[500, 386], [440, 430], [330, 520]], 54]) }),
  laghetto: LAGHETTO,
  incrocio: road("incrocio", [480, 524], [496, 384], 366, [[0, 522], [230, 446], [475, 374], [515, 374], [640, 458], [960, 522]], () => go("discesa"), { tick: dt => birds(dt), actors: crowd(["c04", [[700, 480], [560, 410], [512, 380]], 66], ["c10", [[-60, 510], [230, 470], [470, 384]], 46]) }),
  discesa: road("discesa", [480, 524], [498, 390], 362, [[0, 526], [470, 380], [520, 380], [840, 526], [960, 527]], () => go("vicolo"), { actors: [...crowd(["c16", [[520, 392], [620, 450], [800, 524]], 56]), stroll("boy2", .86, 60, [[150, 500], [420, 400]], "bBoy2", 0)] }),
  vicolo: road("vicolo", [500, 524], [478, 420], 384, [[0, 527], [130, 526], [400, 412], [560, 412], [900, 526], [960, 527]], () => go("svolta"), { actors: crowd(["c01", [[440, 416], [400, 450], [300, 520]], 50], ["r06", [[540, 416], [640, 480], [760, 526]], 46], [7, [[520, 418], [600, 470], [680, 524]], 54]) }),
  svolta: road("svolta", [470, 506], [930, 525], 372, [[0, 442], [180, 426], [480, 462], [960, 527]], () => go("belenzani1"), { point: "right", mark: [926, 468], actors: [info("conti", [270, 60, 900, 320], [440, 110]),
    { id: "toGalasso", auto: true, x: 204, y: 432, point: "left", stand: [200, 432], mark: [226, 386], tall: 60, wide: 60, reach: 40, use: () => go("galasso") }, ...crowd(["c30", [[240, 436], [520, 478], [820, 520]], 46]), ...crowd([26, [[700, 505], [701, 505]]], ["r14", [[190, 432], [430, 470], [960, 527]], 52], ["c02", [[960, 527], [560, 490], [200, 436]], 54])] }),
  galasso: { ...road("galasso", [650, 512], [540, 526], 463, [[470, 526], [600, 509], [700, 486], [768, 472]], () => go("svolta", null, { x: 270, y: 446, dir: "right" }), { k: 1.45, trail: false, point: "left", mark: [540, 470], sides: [520, 768], actors: [{ id: "galasso", x: 400, y: 530, box: [150, 0, 590, 440], mark: [470, 280], stand: [585, 518], reach: 26, use: act.galasso }] }), plate: P + "arrival-palazzo-galasso.webp", walk: null },
  belenzani1: road("belenzani-1", [480, 524], [628, 318], 292, [[0, 462], [240, 388], [600, 308], [640, 306], [690, 318], [860, 526], [960, 527]], () => go("belenzani2"), { k: .62, actors: [info("belenzani", [100, 165, 215, 252], [158, 192]), info("mirana", [420, 0, 525, 300], [488, 120]), info("thun", [50, 40, 418, 350], [385, 205]), info("benvenuti", [690, 40, 960, 320], [735, 190]), ...crowd([12, [[620, 312], [540, 400], [380, 520]], 46], ["r21", [[650, 316], [660, 420], [700, 520]], 56], ["r20", [[610, 312], [480, 380], [160, 500]], 62], [5, [[120, 470], [420, 370], [600, 316]], 32])] }),
  belenzani2: road("belenzani-2", [330, 524], [206, 388], 342, [[0, 502], [165, 472], [185, 374], [225, 370], [420, 458], [640, 524], [960, 527]], () => go("geremia"), { k: .7, sides: [20, 640], actors: crowd(["r08", [[200, 380], [260, 450], [420, 520]], 48], ["r17", [[230, 372], [430, 462], [620, 524]], 52], [30, [[220, 376], [300, 430], [470, 520]], 58]) }),
  geremia: road("geremia", [470, 522], [40, 408], 368, [[0, 380], [100, 398], [290, 440], [560, 512], [700, 527], [960, 527]], () => G.square ? go("eagle", null, EAGLE_TOP) : go("belenzani3"), { point: "left", actors: [...crowd(["c24", [[250, 440], [251, 440]]], ["c25", [[30, 395], [200, 430], [360, 470]], 30]),
    // The mayor, by the door of his office: he only says the lines agreed for him (bMayor, sy1 to sy3).
    { ...stroll("sindaco", 1.2, 26, [[470, 494], [410, 482], [350, 470], [440, 492]], "bMayor", 3), id: "mayor", face: true, reach: 60, get stand() { return [this.x + 58, this.y + 18]; }, use: () => UI.say([["sindaco", "sy1"], ["sindaco", "sy2"], ...(G.friend ? [["sindaco", "sy3"]] : [])]) },
    info("geremia", [250, 130, 540, 400], [400, 190])] }),
  belenzani3: road("belenzani-3", [520, 524], [486, 316], 268, [[0, 527], [350, 526], [466, 306], [502, 306], [560, 400], [660, 524], [960, 527]], () => go("belenzani4"), { k: .58, sides: [350, 660], actors: crowd(["r27", [[492, 320], [560, 420], [600, 516]], 48]) }),
  belenzani4: road("belenzani-4", [690, 524], [706, 336], 288, [[0, 527], [410, 526], [600, 388], [680, 332], [735, 326], [770, 352], [900, 500], [960, 527]], () => go("eagle", null, G.square ? EAGLE_TOP : null), { k: .6, sides: [410, 940], actors: [...crowd(["r10", [[700, 340], [760, 430], [820, 520]], 46]), ...crowd(["r23", [[704, 345], [680, 430], [600, 520]], 60]),
    // The bookseller, out for a walk: we shall need him in chapter 3.
    { ...stroll("libraio", 1.13, 24, [[770, 500], [800, 474], [778, 440], [806, 486]], "bBook", 2), id: "libraio", face: true, reach: 24, get stand() { return [this.x - 62, this.y + 6]; }, use: () => UI.say([["libraio", "lw1"], ["jamie", "lw2"], ["libraio", "lw3"], ["libraio", "lw4"], ...(G.friend ? [["libraio", "lw5"]] : [])]) }] }),
  eagle: { ...road("aquila", [240, 312], [924, 492], 280, [[0, 382], [130, 338], [222, 304], [262, 304], [330, 352], [420, 410], [620, 420], [960, 434]], () => go("duomo", null, G.square ? { x: 530, y: 388, dir: "right" } : null), { point: "right", k: .56, over: nightingale, actors: [
    info("cazuffi", [570, 60, 900, 230], [730, 90]), stroll("p13", .9, 70, [[330, 380], [600, 470], [1010, 490]], "bBoy", 5, { hidden: () => G.awake }),
    { id: "teller1", x: 420, y: 436, sprite: "showy", size: 1.04, face: true, use: act.tale1, hidden: () => !G.awake, tick() { if (!G.awake) return; if (!G.tale1) barkNear(this, "bShowy", 400); } }, { id: "teller2", x: 604, y: 442, sprite: "boy1", size: .8, face: true, use: act.tale2, hidden: () => !G.awake }, veiled, stroll("girl2", .8, 88, [[300, 380], [560, 480], [1040, 500]], "bGirl", 5),
    { id: "eagle", x: 517, y: 398, box: [476, 210, 560, 402], mark: [517, 206], stand: [500, 428], reach: 60, tall: 180, use: act.eagle, tick() { if (!G.eagle) barkNear(this, "bEagle", 700); } },
    { id: "up", exit: true, x: 240, y: 312, box: [214, 246, 268, 316], mark: [240, 262], tall: 40, stand: [242, 316], reach: 24, use: () => go("geremia"), hidden: () => !upstreet() },
    { ...way("left", [26, 470], [30, 418], () => go("duomo", null, { x: 150, y: 366, dir: "left" }), () => !G.square), id: "toPortella" },
    ...crowd(["c19", [[700, 440], [701, 440]]], ["c30", [[660, 446], [610, 470], [680, 480]], 50], ["r11", [[-60, 420], [300, 450], [700, 510], [1010, 520]], 46], [14, [[300, 366], [350, 410], [420, 520]], 50], [27, [[80, 400], [360, 440], [820, 450]], 32]), ...crowd(["c07", [[300, 420], [700, 480], [1010, 505]], 50])] }), tick: (dt, s) => Sound.stream(Math.max(.1, 1 - Math.hypot(s.player.x - 517, s.player.y - 420) / 400) * .7) },
  duomo: PIAZZA };
PIAZZA.actors.push(elia, runner, way("right", [932, 367], [852, 322], () => go("garibaldi"), () => !G.chase)); Object.assign(PLACES, chasePlaces());
PLACES.eagle.secret = (x, s) => { s.glow(517, 390, 60, .3); if (G.spirits) s.glow(514, 222, 16 + Math.sin(s.time * 3) * 3, .9, "255,200,80"); };
for (const a of PLACES.eagle.actors) if (["c30", "p14", "c19", "p27", "mother"].includes(a.sprite)) a.hidden = () => G.awake && !G.sworn; // keep the stage clear
for (const n of ["geremia", "eagle", "duomo"]) PLACES[n].also = [...PLACES[n].also, "assets/sprites/chapter-1/face-salvanel.webp", ...["front", "back", "left", "right"].flatMap(d => [1, 2, 3].map(f => "assets/sprites/chapter-1/salvanel-" + d + "-" + f + ".webp"))];
const EAGLE_TOP = { x: 272, y: 352, dir: "front" }; PLACES.eagle.also.push(P + "eagle-fountain.webp", EAGLE_HEAD, "assets/sprites/chapter-1/nightingale.webp", "assets/sprites/chapter-1/bell.webp", ...["showy", "child", "bird", "veil"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp")); PLACES.duomo.also.push(BIKE, ...RIDE_ART, ...["elia", "alice"].map(n => "assets/sprites/chapter-1/face-" + n + ".webp"), P + "portella-door.webp", DANCE, P + "salvanel-farm.webp", P + "salvanel-jacket.webp", "assets/sprites/chapter-1/salvanel-talk.webp"); PLACES.eagle.also.push("assets/sprites/chapter-1/salvanel-talk.webp", "assets/sprites/chapter-1/eagle-alive.webp", ...["a1", "a2", "a3", "b1", "b2"].map(n => P + "eagle-tale-" + n + ".webp"));
function go(place, caption, start) {
  const to = PLACES[place], first = place === "duomo" && !G.square;
  UI.panel = false; scene.go(to, start || to.start, caption && t(caption), () => { G.place = place; if (!G.been.includes(place)) G.been.push(place); if (place === "duomo") G.square = true; hud(); Sound.music(MUSIC[place] || "water"); if (place === "platform") { Sound.train(); setTimeout(() => Sound.chime(), 2600); } }).then(done => {
    if (done === false) return; save(); if (first) { bell(); scene.target = { x: 610, y: 470 }; } else if (to.walk && !(start && start.stay) && (!G.square || to.chase)) scene.target = { ...(to.hide < G.hunt ? { x: to.actors.at(-1).stand[0], y: to.actors.at(-1).stand[1] } : to.walk) };
  });
}
let scene = null;

// ---- interface
const EARLY = { platform: "oExit", hall: "oExit", regione: "oCross", viale: "oCross" };
const chaseGoal = () => { const d = PLACES[G.place]; return G.river ? "oRiver" : G.called ? (G.bike ? "oRide" : "oFriend") : G.place.startsWith("ritorno") ? "oStroll" : G.place === "duomo" ? (G.fiera ? "oAgain" : "oTower") : G.place === "fiera" ? (!G.fiera ? "oRun" : !G.pot ? "oPot" : !G.mask ? "oThief" : !G.told ? "oTell" : !G.choice ? "oChoose" : !G.called ? "oCall" : "oRiver") : G.place === "bivio" ? (!G.two ? "oFork" : "oDull") : G.place === "mazzini1" && !G.bread ? "oBread" : d.hide >= G.hunt ? "oHide" : "oRun"; };
const goal = () => typeof Hill === "object" && Hill.on ? "oWalk" : G.ch2 ? c2.goal() : EARLY[G.place] ? EARLY[G.place] : G.place === "exterior" ? (G.way ? "oLeft" : "oAsk") : G.place === "dante" ? (G.negrelli ? "oCross" : "oNegrelli") : G.place === "laghetto" ? (G.trail ? "oOn" : "oLake") : !G.square ? "oOn" : G.friend ? (!G.seen ? "oEyes" : !G.glow ? "oShine" : !G.spirits ? "oSpirits" : !G.awake ? "oAwake" : !G.veil ? "oTales" : !G.dim ? "oVeil" : !G.sworn ? "oSwear" : !G.chase ? "oFur" : chaseGoal()) : !G.prints ? "oPrints" : !G.witness ? "oWitness" : G.milk ? "oPortella" : G.coins ? "oMilk" : "oCoin";
// After 20 seconds in the same place the next thing to do is pointed at, and the companion says it aloud. Not before.
const AIM = { oPrints: "prints", oShine: "prints", oWitness: "witness", oLake: "lake", oCoin: "tourist", oMilk: "seller", oPortella: "portella", oSpirits: "neptune", oAsk: "officer", oTales: G => G.tale1 ? "teller2" : "teller1", oVeil: "veiled", oSwear: "veiled", oNegrelli: "negrelli", oFriend: G => G.place === "fiera" ? "back" : "elia" };
const EYED = ["oEyes", "oShine", "oSpirits", "oAwake", "oVeil"], aim = () => { const g = goal(), a = AIM[g], id = G.ch2 ? c2.aimAt() : g === "oAwake" ? (G.place === "eagle" ? "eagle" : "corner") : typeof a === "function" ? a(G) : a; return id && scene.actors.find(q => q.id === id && scene.shown(q)); };
let said = -99; setInterval(() => {
  if (!scene || UI.busy() || open || opening >= 0 || scene.moving) return; const lost = scene.lost(), blind = G.friend && EYED.includes(goal()) && !scene.eyes;
  $("eyes").classList.toggle("call", blind && (!G.seen || lost)); $("tip").classList.toggle("on", blind && (!G.seen || lost)); if (lost && G.friend && !G.hunt && scene.friend && scene.time - said > 14) { said = scene.time; scene.barks = []; scene.bark(scene.friend, t(blind ? "sayEyes" : goal()), 6); }
}, 1000);
let goalAt = 0; setInterval(() => { if (!UI.busy() && !open && opening < 0) $("goal").classList.toggle("stuck", performance.now() - goalAt > 60000); }, 3000); // still the same after a minute: it asks to be tapped
function hud() {
  document.documentElement.lang = G.lang ? "en" : "it"; document.title = "SD Tridentum — " + t("title");
  { const g = t(opening >= 0 ? OPENING[opening].title : goal()); if ($("goal").textContent !== g) { $("goal").textContent = g; $("goal").classList.remove("new"); void $("goal").offsetWidth; $("goal").classList.add("new"); goalAt = performance.now(); if (scene) scene.quiet = 0; } } $("coins").textContent = G.coins; $("skip").textContent = t("skip");
  $("eyes").hidden = !G.friend; $("eyes").classList.toggle("on", !!scene && scene.eyes);  $("eyes").setAttribute("aria-label", t("eyes"));
$("map").setAttribute("aria-label", t("map")); $("menu").setAttribute("aria-label", t("menu")); $("goal").setAttribute("title", t("mHelp")); $("book").setAttribute("aria-label", t("notebook")); $("more").setAttribute("aria-label", t("next")); $("tip").textContent = t("tipEyes"); $("tip").classList.remove("on");
}
const SRC = { vanga: ["il Dolomiti, 2024, la falda lungo il vecchio corso dell'Adige", "https://www.ildolomiti.it/cronaca/2024/ladige-si-alza-e-con-lui-le-falde-lungo-il-vecchio-percorso-pompa-extra-in-azione-a-torre-vanga"], flood: [["L'alluvione del 1966, Provincia autonoma di Trento", "https://www.ufficiostampa.provincia.tn.it/Comunicati/Alluvione-del-1966-la-memoria-come-strumento-di-prevenzione"], ["Comune di Trento, piano di emergenza inondazione Adige (PDF)", "https://www.comune.trento.it/content/download/6342/139600/file/Piano_emergenza_inondazione_fiume_Adige.pdf"]], dry: ["L'Adige, 2015, Fersina in secca, scattano i controlli", "https://www.ladige.it/territori/pergine/fersina-in-secca-scattano-i-controlli-jw45wfgc"], barbel: ["Il Dolomiti, i barbi", "https://www.ildolomiti.it/blog/sergio-ferrari/i-barbi-venivano-cucinati-i-malati-e-ora-sono-cacciati-dagli-aironi-delle-dame"], nova: ["IBGE, Nova Trento, Histórico", "https://biblioteca.ibge.gov.br/visualizacao/dtb/santacatarina/novatrento.pdf"], council: ["Wikisource, Le bregostane e l Conzil de Trent", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], disfida: ["Il Dolomiti, Vigiliane verso il gran finale", "https://www.ildolomiti.it/cultura-e-spettacoli/vigiliane-verso-il-gran-finale-questa-sera-i-fuochi-e-la-disfida-dei-ciusi-e"], breg: ["Wikisource, Fiabe e leggende della Valle di Fassa", "https://it.wikisource.org/wiki/Fiabe_e_leggende_della_Valle_di_Fassa/6"], eagle: ["Wikipedia, Fontana dell'Aquila (Trento)", "https://it.wikipedia.org/wiki/Fontana_dell%27Aquila_(Trento)"], salvanel: ["Visit Trento, The Salvanel's Red Jacket", "https://www.visittrento.it/en/leggende/the-legend-the-salvanel-s-red-jacket"], guane: ["Il Dolomiti, La Guàna di Primiero", "https://www.ildolomiti.it/societa/2025/dalle-radici-della-tempesta-vaia-nasce-la-guana-di-primiero-la-nuova-scultura-di-marco-martalar-come-simbolo-di-rinascita-e-resilienza"], pond: ["Trentino Cultura, Giardini di piazza Dante", "https://www.cultura.trentino.it/Approfondimenti/Giardini-di-piazza-Dante"], galasso: ["Italia.it, Palazzo Fugger Galassio", "https://www.italia.it/it/trentino/trento/palazzo-fugger-galassio"], negrelli: ["Provincia di Trento, Luigi Negrelli, 150 anni fa il Canale di Suez", "https://www.ufficiostampa.provincia.tn.it/Comunicati/Luigi-Negrelli-150-anni-fa-il-Canale-di-Suez"], adige: ["Il Dolomiti, Dalle parole al bronzo", "https://www.ildolomiti.it/cultura/2021/dalle-parole-al-bronzo-una-mostra-letture-e-incontri-per-i-125-della-statua-di-dante-tonezzer-piazza-creata-per-dare-a-trento-un-volto-moderno"], dante: ["Anna Pegoretti, Il monumento a Dante nella Trento irredenta", "https://romatrepress.uniroma3.it/wp-content/uploads/2023/01/15-Anna-Pegoretti.pdf"], ave: ["Le bregostane e l Conzil de Trent, Wikisource", "https://wikisource.org/wiki/Le_bregostane_e_l_Conzil_de_Trent"], viv: ["Visit Trentino, Salvan, Vivane e Bregostane", "https://www.visittrentino.info/it/articoli/dolomiti/leggende-salvan-vivane-bregostane"] };
const PAUSES = ["map", "book", "bag", "menu", "help", "sure"];
let open = null; const Panel = { toggle(p) { panel(open === p ? null : p); } };
function panel(kind) {
  if (kind === "book") Sound.page(); open = kind; UI.paused = !!kind; if (!kind && !PAUSES.includes(panel.last)) UI.panel = false; /* a pause hides what happens below and never changes it */ panel.last = kind; $("panel").className = (kind ? "on" : "") + (kind === "start" ? " title" : kind === "end" ? " low" : ""); LastView.show(kind === "end"); if (!kind) return; const b = $("box"); b.innerHTML = ""; b.className = "";
  const add = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; b.appendChild(e); return e; }, button = (k, f) => { const e = add("button", t(k)); e.onclick = f; return e; };
  const again = () => panel("sure"); if (Pages[kind]) Pages[kind](b, button);
  if (kind === "start") { b.className = "title"; Title.open(b); add("p", t("help"), "how"); const old = G.opened || G.prints || G.witness || G.coins || G.tourist; const bar = add("div", "", "bar"), fill = document.createElement("div"); fill.id = "load"; bar.appendChild(fill); let gone = false;
    scene.ready.then(() => { if (open !== "start" || gone || !bar.isConnected) return; gone = true; bar.remove(); const go1 = button(old ? "resume" : "start", () => { panel(null); fullscreen(true); if (!G.opened) openingStep(0); else { Sound.music(MUSIC[G.place] || "water"); if (G.place === "duomo") bell(); } }); go1.classList.add("big"); b.insertBefore(go1, b.querySelector(".how")); const l = button("lang", () => { G.lang = 1 - G.lang; hud(); save(); panel("start"); }); l.textContent = G.lang ? "Italiano" : "English"; l.classList.add("quiet"); const from = k => () => { Pages.from = "start"; panel(k); }; button("svTitle", from("saves")).classList.add("quiet"); button("cmTitle", from("comics")).classList.add("quiet"); button("abTitle", from("about")).classList.add("quiet"); button("prvTitle", from("privacy")).classList.add("quiet"); if (old) button("restart", again).classList.add("quiet", "pale"); /* last, far from "resume" */ b.querySelector("button").focus(); }); }
  if (kind === "end") { const more = DONE2.includes(G.ch2); add("h1", t(G.ch4 >= 9 ? "finTitle" : G.ch4 >= 7 ? "end4Title" : G.months ? "end9Title" : G.ch2 === "firmato" ? "end7Title" : more ? "end2Title" : "endTitle")); if (G.months && !(G.ch4 >= 7)) { const c = document.createElement("canvas"); c.width = 1280; c.height = 720; const paint = () => { if (open !== "end") return; const x = c.getContext("2d"); x.scale(2, 2); c10.sketch(x, 640, 360, 1, 1, true); $("panel").classList.add("whole"); $("panel").style.backgroundImage = "url(" + c.toDataURL("image/webp", .85) + ")"; }, i = scene.img("assets/sprites/chapter-4/view-full.webp"); if (i.complete && i.naturalWidth) paint(); else i.addEventListener("load", paint, { once: true }); } /* the last thing seen is the drawing of the Castle: whole, above the text */ add("p", t(G.ch4 >= 9 ? "finText" : G.ch4 >= 7 ? "end4bText" : G.months ? "end9Text" : G.ch2 === "firmato" ? "end7Text" : G.ch2 === "saputo" ? "end6Text" : G.ch2 === "libere" ? "end5Text" : G.ch2 === "chiuse" ? "end4Text" : G.ch2 === "alto" ? "end3Text" : more ? "end2Text" : "endText")); add("p", t("guideTitle") + ": " + G.guide.length + "/" + Object.keys(GUIDE).length); if (!more) button("two", c2.begin); if (G.ch2 === "gate") button("goLab", c3.begin); if (G.ch2 === "alto") button("goGorge", c4.begin); if (G.ch2 === "chiuse") button("goCorni", c5.begin); if (G.ch2 === "libere") button("goVoice", c6.begin); if (G.ch2 === "saputo") button("goPact", c7.begin); if (G.ch2 === "firmato" && G.signed !== false && !G.months) button("goThree", c10.begin); if (G.months && !(G.ch4 >= 7)) button("goFour", cM.begin); if (G.ch4 === 7 || G.ch4 === 8) button("goTable", cT.begin); if (G.ch4 >= 9) button("credits", () => { Pages.from = "end"; panel("credits"); }); button("svTitle", () => { Pages.from = "end"; panel("saves"); }).classList.add("quiet"); button("explore", () => { G.end = false; save(); panel(null); scene.full = null; Sound.music(MUSIC[G.place] || "water"); hud(); }).classList.add("quiet"); button("restart", again).classList.add("quiet", "pale"); }
  if (kind === "book") Book.open(b);
  const f = b.querySelector("button"); if (f) f.focus(); b.scrollTop = 0;
}
// Full screen: asked at start, and with the button at the top. iPhone browsers do not allow it.
const canFull = !!(document.documentElement.requestFullscreen && document.fullscreenEnabled);
function fullscreen(on) { if (!canFull) return; const p = on ? (document.fullscreenElement ? null : document.documentElement.requestFullscreen({ navigationUI: "hide" })) : document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); }
