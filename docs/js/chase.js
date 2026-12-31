// Scene 4: the chase, from Piazza Duomo to Piazza Fiera. Two trails, the lady with the bread, three hiding places.
// She runs along a list of points, small and fast.
const runner = { id: "runner", sprite: "veiled", size: .55, x: 0, y: 0, step: 0, path: null, hidden: () => !runner.path,
  run(pts, then) { [this.x, this.y] = pts[0]; this.path = pts.slice(1); this.then = then; Sound.dash(); },
  tick(dt) { if (!this.path) return; const [tx, ty] = this.path[0], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = (70 + scene.scale(this.y) * 2.2) * dt; this.moving = true; this.step += dt * 16;
    if (d <= v) { this.x = tx; this.y = ty; this.path.shift(); if (!this.path.length) { this.path = null; const f = this.then; this.then = null; if (f) f(); } return; }
    this.x += dx / d * v; this.y += dy / d * v; this.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); } };
// Wet fur on the ground: a pale print and a brown tuft. Through the Salvanèl's eyes it stays dull.
function tuft(x, a, b, k, i) { x.lineCap = "round"; for (const [c, w, o] of [["rgba(40,20,20,.55)", 2.6, 1], ["#c98f52", 1.6, 0]]) { x.strokeStyle = c; x.lineWidth = w * k; for (let n = -2; n < 3; n++) { x.beginPath(); x.moveTo(a, b + o * k); x.quadraticCurveTo(a + n * 3 * k, b - 5 * k + o, a + (n * 4.4 + (i % 2 ? 2 : -2)) * k, b - (8 - Math.abs(n) * 1.6) * k + o); x.stroke(); } } }
const furry = (from, to, scale) => { let list = null; return x => (list = list || footsteps([from, to], y => Math.max(.2, scale(y) / 76), 30)).forEach(([a, b, k, turn, left], i) => { if (i % 3 === 2) tuft(x, a, b, k, i); const e = scene.eyes; scene.eyes = false; sole(x, a, b, k, turn, e ? .16 : .55, left); scene.eyes = e; }); };

// ---- hide and seek: three doors or corners in each street, she peeks out of one of them
const Hide = { k: -1, at: 0, wait: 0 };
const hiding = (k, spots, lead, out) => ({
  tick(dt, s) {
    if (G.hunt !== k || s.moving) return; if (Hide.k !== k) { Hide.k = k; Hide.at = Math.floor(Math.random() * spots.length); Hide.wait = 5; if (!k) setTimeout(() => { if (!UI.busy() && G.hunt === 0) UI.say([["salvanel", "hd1"], ["jamie", "hd2"]]); }, 900); }
    if (UI.busy() || !s.friend) return; if ((Hide.wait -= dt) < 0) { Hide.wait = 8; const [px] = spots[Hide.at].feet, d = px - s.player.x, say = Math.abs(d) < 90 ? "hNear" : d < 0 ? "hLeft" : "hRight"; s.bark(s.friend, { toString: () => t(say) }); }
  },
  over(x, s) {
    if (G.hunt !== k || Hide.k !== k || s.full || s.fade === 1) return; const p = spots[Hide.at], [cx, cy, cw, ch] = p.clip, h = s.scale(p.feet[1]) * (p.size || .62), q = Math.max(0, Math.min(1, .5 + .95 * Math.sin(s.time * 1.9)));
    x.save(); x.beginPath(); x.rect(cx, cy, cw, ch); x.clip(); const w = h * .75, edge = p.side > 0 ? cx : cx + cw; s.body({ x: edge + p.side * w * (q - .55), y: p.feet[1], dir: "front", step: 0 }, "veiled", h); x.restore();
  },
  spots: spots.map((p, i) => ({ id: "spot" + i, far: true, x: p.feet[0], y: p.feet[1], box: p.box, mark: p.mark, stand: p.stand, reach: 46, hidden: () => G.hunt !== k, use() {
    if (Hide.at !== i) { Hide.wait = 1.2; if (p.no === "hw1") Sound.bird(); return UI.say([["jamie", p.no]]); }
    UI.say([["veil", "hr" + (k + 1)]], () => { found(); Hide.k = -1; set({ hunt: k + 1 }); runner.run([p.feet, ...lead], () => { if (scene.def.hide === k && !scene.target) scene.target = { x: out[0], y: out[1] }; }); });
  } }))
});

const act4 = {
  // The Bregostana keeps her word: from the morning of chapter 3 the bowl is back, clean, with a real flower in it.
  home: () => G.ch2 === "firmato" && G.signed !== false,
  flower(x, a, b, w) {
    const i = scene.img("assets/sprites/chapter-1/bowl.webp"), h = w * 78 / 122, u = w / 30, dot = (c, p, q, r) => { x.fillStyle = c; x.beginPath(); x.arc(a + p * u, b + q * u, r * u, 0, 7); x.fill(); }, bloom = (c, p, q, r) => { for (let n = 0; n < 5; n++) dot(c, p + Math.cos(n * 1.257 - 1.57) * r, q + Math.sin(n * 1.257 - 1.57) * r, r * .72); dot("#ffd257", p, q, r * .6); }; if (!i.complete || !i.naturalWidth) return;
    x.strokeStyle = "#2f7a3a"; x.lineWidth = 1.8 * u; x.beginPath(); x.moveTo(a + 2 * u, b - 12 * u); x.quadraticCurveTo(a + 3 * u, b - 20 * u, a + 7 * u, b - 25 * u); x.stroke(); x.imageSmoothingEnabled = false; x.drawImage(i, a - w / 2, b - h, w, h); x.imageSmoothingEnabled = true; bloom("#c1121f", 0, -6.5, 2.1); bloom("#f7f2ff", 7, -26, 3);
  },
  bread() { if (act4.home()) return UI.say([["baker", "pn7"], ["baker", "pn8"], ["jamie", "pn9"], ["baker", "pn10"]], () => { if (!G.flower) { found(); set({ flower: true }); } }); UI.say(G.bread ? [["baker", "pn6"]] : [["baker", "pn1"], ["baker", "pn2"], ["jamie", "pn3"], ["baker", "pn4"], ["baker", "pn5"]], () => { if (!G.bread) { found(); set({ bread: true }); } }); },
  arch() {
    if (G.angu) return UI.say([["anguana", "ng7"]]); if (!scene.eyes) { Sound.drip(); return UI.say([["jamie", "ng0"]]); }
    Sound.magic(); scene.closeup = nymphNear; UI.say([["jamie", "ng1"], ["anguana", "ng2"], ["anguana", "ng3"], ["anguana", "ng4"], ["salvanel", "ng5"], ["anguana", "ng6"]], () => { scene.closeup = null; found(); set({ angu: true }); });
  },
  fork() { if (!G.two) return UI.say([["salvanel", "fk1"]], () => { scene.target = { x: 446, y: 440 }; }); scene.eyes = false; go("mazzini1"); },
  // Piazza Duomo, coming from the eagle: she crosses the square and runs behind the tower.
  start(s) {
    if (!G.sworn || G.chase || s.moving || UI.busy() || runner.path) return; UI.panel = true; Sound.music("chase"); s.player.dir = "right"; s.eyes = false; hud();
    s.watch = runner; runner.run([[446, 366], [600, 368], [710, 381], [786, 374], [830, 366], [955, 366]], () => { scene.watch = null; UI.panel = false; UI.say([["salvanel", "ca1"], ["jamie", "ca2"]], () => { set({ chase: true }); scene.target = { x: 786, y: 376 }; }); });
  },
  arrive(s) {
    if (G.fiera || s.moving || UI.busy() || runner.path || s.player.y > 494) return; UI.panel = true;
    s.watch = runner; runner.run([[560, 450], [482, 404], [486, 362], [530, 334]], () => { scene.watch = null; UI.panel = false; UI.say([["jamie", "fi1"], ["salvanel", "fi2"], ["jamie", "fi3"], ["salvanel", "fi4"]], () => { found(); set({ fiera: true }); }); });
  }
};

// The way back from Piazza Fiera to Piazza Duomo, on foot and without hurry: Via Mazzini, Via San Vigilio, then the square from above.
function homeward() {
  const steps = [
    [[500, 522], [856, 278], 235, .45, [[0, 315], [270, 300], [460, 285], [640, 275], [790, 268], [960, 262]], [["r25", [[850, 282], [640, 400], [300, 510]], 48], ["c01", [[120, 420], [330, 360], [560, 340]], 34], ["p26", [[700, 470], [701, 470]]]], info("torrione", [450, 0, 745, 190], [600, 90])],
    [[540, 522], [556, 262], 195, .42, [[0, 430], [110, 370], [330, 310], [470, 270], [520, 248], [590, 248], [680, 272], [770, 290], [800, 370], [960, 420]], [["c21", [[560, 266], [460, 380], [260, 500]], 40], ["p08", [[590, 270], [640, 400], [760, 520]], 58]]],
    [[560, 522], [505, 320], 283, .55, [[0, 470], [190, 445], [230, 400], [400, 345], [480, 308], [525, 308], [640, 370], [830, 395], [960, 400]], [["c17", [[510, 322], [420, 420], [330, 520]], 50], ["p05", [[760, 440], [761, 440]]]]],
    [[470, 522], [424, 330], 290, .58, [[0, 527], [170, 526], [330, 432], [395, 420], [410, 330], [432, 316], [600, 392], [760, 470], [880, 527], [960, 527]], [["c12", [[430, 330], [520, 430], [640, 520]], 90], ["c15", [[440, 340], [560, 420], [760, 510]], 52]]],
    [[440, 522], [402, 326], 286, .58, [[0, 527], [60, 524], [330, 350], [385, 312], [415, 312], [560, 380], [760, 480], [860, 527], [960, 527]], [["p14", [[400, 326], [300, 430], [170, 515]], 46], ["c29", [[412, 330], [540, 420], [700, 515]], 40], ["p27", [[610, 450], [611, 450]]]]],
    [[300, 522], [416, 350], 315, .62, [[0, 490], [200, 430], [390, 344], [440, 344], [540, 420], [600, 480], [640, 527], [960, 527]], [["p03", [[420, 352], [330, 440], [150, 500]], 50], ["c22", [[430, 356], [470, 440], [540, 515]], 76]]],
    [[470, 522], [436, 368], 325, .6, [[0, 527], [180, 526], [330, 420], [420, 356], [460, 356], [480, 392], [670, 400], [690, 478], [800, 527], [960, 527]], [["c09", [[440, 370], [560, 430], [640, 500]], 46], ["p25", [[430, 372], [360, 450], [260, 515]], 54]]],
    [[440, 522], [500, 372], 325, .62, [[0, 527], [290, 526], [300, 470], [420, 400], [490, 362], [530, 362], [545, 400], [565, 527], [960, 527]], [["c04", [[505, 374], [430, 450], [340, 518]], 66]]],
    [[430, 522], [520, 362], 318, .6, [[0, 527], [200, 526], [390, 420], [500, 352], [545, 352], [620, 440], [720, 527], [960, 527]], [["p21", [[520, 362], [440, 450], [290, 518]], 40], ["c16", [[530, 364], [590, 450], [660, 518]], 56]]],
    [[500, 522], [560, 360], 315, .6, [[0, 527], [370, 526], [410, 420], [470, 360], [540, 346], [590, 346], [690, 440], [720, 527], [960, 527]], [["c27", [[560, 362], [500, 440], [440, 518]], 38], ["p13", [[575, 362], [620, 440], [660, 518]], 74]]]
  ];
  // Every street can be walked back: the arrow is at the bottom, beside the place where Jamie comes in, and he arrives at the far end of the street before.
  const farEnd = n => { const [from, to] = steps[n - 1], d = Math.hypot(from[0] - to[0], from[1] - to[1]), k = 46 / d; return { x: to[0] + (from[0] - to[0]) * k, y: to[1] + (from[1] - to[1]) * k, dir: "front", stay: true }; }; homeward.farEnd = farEnd;
  const turnBack = n => { const [from, , , , border] = steps[n - 1], g = line(...border), x = [-110, 110, -140, 140, -80, 80].map(d => from[0] + d).find(x => x > 40 && x < 920 && g(x) < 500) || from[0] - 90; return { ...way("down", [x, 518], [x, 478], () => go("ritorno" + (n - 1), null, farEnd(n - 1))), id: "back", sign: true }; };
  // The last street opens on the square, seen from above for a moment.
  const arrive = () => { scene.full = { src: P + "walk/ritorno-11.webp", from: [.6, .45, 1.5], to: [.42, .55, 1.12], secs: 4 }; UI.panel = true; setTimeout(() => { UI.panel = false; go("duomo", null, { x: 896, y: 367, dir: "left" }); }, 3400); };
  return Object.fromEntries(steps.map(([from, to, far, k, border, people, note], i) => {
    const n = i + 1, last = n === steps.length, r = road("", from, to, far, border, last ? arrive : () => go("ritorno" + (n + 1)), { k, trail: false, over: Bag.over, actors: [...(note ? [note] : []), ...crowd(...people), ...(n > 2 && n < 8 ? [Bag.lady(n)] : []), ...(n === 1 ? [{ ...way("left", [40, 470], [40, 420], () => go("fiera")), id: "back" }] : [turnBack(n)])] });
    return ["ritorno" + n, { ...r, plate: P + "walk/ritorno-" + String(n).padStart(2, "0") + ".webp", chase: true, calm: true, also: [...r.also, ...(n > 2 && n < 8 ? ["assets/sprites/chapter-1/face-baker.webp"] : []), ...(last ? [P + "walk/ritorno-11.webp"] : [])] }];
  }));
}

function chasePlaces() {
  const lane = (n, from, to, walk, far, k, border, next, more = {}) => { const r = road("", from, to, far, border, next, { ...more, k, trail: false }); return { ...r, plate: P + "walk/duomo-fiera-" + n + ".webp", walk: { x: walk[0], y: walk[1] }, chase: true, under: more.under ? more.under(r.scale) : furry(from, to, r.scale), hide: more.hide }; };
  const seek = (k, n, from, to, walk, far, kk, border, next, spots, more = {}) => { const h = hiding(k, spots, more.lead || [to], to); return lane(n, from, to, walk, far, kk, border, next, { ...more, hide: k, tick: h.tick, over: h.over, hidden: () => G.hunt <= k, actors: [runner, ...h.spots, ...(more.actors || [])] }); };
  const last = { t: 0 };
  const places = {
    garibaldi: lane("02", [470, 522], [398, 422], [398, 422], 372, .75, [[0, 527], [270, 526], [362, 414], [430, 414], [560, 464], [700, 490], [760, 527], [960, 527]], () => go("arogno"), { actors: [
      info("pretorio", [500, 60, 960, 440], [620, 180]), ...crowd(["c19", [[380, 470], [381, 470]]], ["p04", [[392, 420], [480, 470], [600, 520]], 40], ["r09", [[404, 420], [400, 470], [330, 524]], 56], ["c03", [[640, 524], [470, 450], [396, 418]], 90])] }),
    arogno: lane("03", [260, 522], [222, 312], [222, 312], 262, .55, [[0, 430], [100, 324], [165, 306], [290, 306], [430, 340], [640, 434], [800, 500], [860, 527], [960, 527]], () => go("vigilio"), { actors: [
      info("cattedrale", [825, 0, 960, 380], [880, 150]), ...crowd(["p20", [[240, 318], [330, 400], [520, 520]], 88]), ...crowd(["r29", [[430, 400], [600, 470], [700, 520]], 46], ["c07", [[200, 316], [150, 400], [60, 510]], 44], ["p24", [[560, 440], [561, 440]]])] }),
    vigilio: lane("04", [470, 522], [400, 334], [400, 334], 283, .62, [[0, 527], [140, 526], [290, 402], [360, 326], [440, 326], [470, 366], [600, 396], [760, 502], [830, 527], [960, 527]], () => go("bivio"), { actors: [
      ...crowd(["c14", [[380, 420], [300, 470], [301, 470]], 40], ["c08", [[410, 338], [480, 430], [640, 520]], 50], ["c23", [[420, 344], [380, 440], [560, 510]], 76], ["p15", [[600, 440], [601, 440]]])] }),
    bivio: lane("05", [444, 522], [384, 366], [446, 440], 318, .75, [[0, 527], [130, 526], [300, 377], [360, 354], [400, 354], [430, 366], [550, 368], [640, 434], [720, 460], [800, 526], [960, 527]], act4.fork, { hidden: () => false,
      under: scale => { const a = furry([440, 520], [384, 366], scale); const b = footsteps([[476, 508], [688, 466]], y => scale(y) / 76, 30); return (x, s) => { a(x, s); wet(x, s, b); }; },
      tick(dt, s) { Sound.stream(Math.max(.05, 1 - Math.hypot(s.player.x - 690, s.player.y - 460) / 400) * .5); if (s.eyes && !G.two && !UI.busy() && !s.moving) UI.say([["jamie", "fk2"], ["salvanel", "fk3"]], () => { found(); set({ two: true }); }); },
      actors: [{ id: "arch", x: 697, y: 456, box: [662, 250, 730, 460], mark: [697, 240], stand: [684, 468], reach: 56, use: act4.arch, tick() { if (!G.angu) barkNear(this, "bEagle", 500); } }, ...crowd(["r04", [[390, 360], [330, 420], [180, 520]], 52])] }),
    mazzini1: lane("07", [480, 522], [488, 316], [520, 440], 270, .6, [[0, 527], [290, 526], [330, 432], [440, 332], [478, 306], [500, 306], [560, 362], [700, 432], [790, 502], [820, 527], [960, 527]], () => go("mazzini2"), { actors: [
      { id: "baker", x: 640, y: 440, sprite: "c25", size: .92, face: true, reach: 70, use: act4.bread, tick() { if (!G.bread) barkNear(this, "bBread", 600); } }, ...crowd(["r15", [[484, 314], [400, 420], [340, 520]], 46], ["p12", [[500, 316], [520, 400], [730, 520]], 40]), { id: "bowl", sprite: "c25", size: 1, x: 616, y: 446, hidden: () => !act4.home(), paint: (x, o) => act4.flower(x, o.x, o.y, scene.scale(o.y) * .3) }] }),
    mazzini2: seek(0, "08", [420, 522], [392, 306], [420, 420], 262, .6, [[0, 527], [165, 526], [235, 397], [350, 304], [385, 294], [420, 296], [600, 356], [800, 400], [960, 424]], () => go("mazzini3"), [
      { clip: [742, 250, 56, 130], feet: [770, 376], side: 1, box: [730, 235, 786, 385], mark: [768, 226], stand: [744, 402], no: "hw2" },
      { clip: [230, 256, 32, 138], feet: [246, 392], side: 1, box: [205, 245, 270, 400], mark: [246, 236], stand: [262, 408], no: "hw1" },
      { clip: [867, 256, 28, 146], feet: [881, 401], side: -1, box: [850, 250, 912, 408], mark: [881, 240], stand: [882, 430], no: "hw3" }], { lead: [[520, 400], [392, 300]], actors: crowd(["c22", [[560, 380], [561, 380]]], ["r13", [[400, 300], [470, 380], [700, 510]], 44]) }),
    mazzini3: seek(1, "09", [480, 522], [378, 306], [440, 430], 265, .58, [[0, 527], [215, 526], [292, 440], [330, 330], [360, 294], [395, 294], [500, 322], [700, 366], [830, 410], [960, 428]], () => go("mazzini4"), [
      { clip: [286, 372, 60, 92], feet: [284, 456], side: 1, box: [225, 325, 330, 466], mark: [270, 318], stand: [320, 456], no: "hw4" },
      { clip: [690, 246, 62, 110], feet: [720, 354], side: 1, box: [684, 240, 760, 362], mark: [720, 230], stand: [712, 380], no: "hw3" },
      { clip: [787, 258, 62, 146], feet: [818, 401], side: -1, box: [780, 250, 860, 410], mark: [818, 240], stand: [806, 420], no: "hw2" }], { lead: [[460, 400], [378, 300]], actors: crowd(["p21", [[382, 304], [500, 400], [760, 510]], 44], ["c11", [[390, 304], [420, 400], [560, 524]], 100]) }),
    mazzini4: seek(2, "10", [240, 522], [336, 300], [270, 440], 250, .56, [[0, 412], [180, 330], [270, 290], [400, 290], [412, 345], [420, 466], [490, 474], [500, 527], [960, 527]], () => go("tower"), [
      { clip: [366, 370, 52, 92], feet: [424, 455], side: -1, box: [408, 345, 490, 462], mark: [448, 340], stand: [396, 462], no: "hw4" },
      { clip: [143, 236, 28, 90], feet: [157, 325], side: 1, box: [128, 225, 182, 332], mark: [156, 216], stand: [180, 344], no: "hw1" },
      { clip: [588, 340, 52, 110], feet: [572, 440], side: 1, box: [492, 282, 640, 500], mark: [552, 272], stand: [476, 490], no: "hw3" }], { sides: [14, 490], lead: [[380, 440], [336, 294]], actors: [info("torrione", [425, 60, 530, 230], [480, 96]), ...crowd(["c29", [[340, 296], [280, 400], [120, 500]], 44])] }),
    ...homeward(),
    // Under the Torrione: the square opens up behind it, and the drums are heard already.
    tower: lane("11", [420, 522], [588, 350], [588, 350], 296, .56, [[0, 440], [200, 398], [440, 348], [560, 336], [700, 338], [722, 404], [960, 434]], () => go("fiera"), { tick(dt) { if (Ring.on() && (last.t -= dt) < 0) { last.t = 1.9; Sound.drums(); } }, actors: [info("torrione", [755, 0, 960, 230], [810, 120]), ...crowd(["c22", [[560, 344], [540, 396], [330, 500]], 90], ["p19", [[600, 344], [560, 400], [360, 514]], 90], ["c24", [[690, 380], [691, 380]]], ["p21", [[-40, 470], [300, 450], [520, 392]], 44])] }),
    // The empty square, and on it the ring of the Disfida (js/ring.js): the benches, the pot in the middle.
    fiera: { ...lane("11", [420, 522], [477, 370], [500, 482], 276, .5, [[0, 420], [120, 390], [285, 354], [385, 350], [405, 318], [555, 318], [580, 350], [700, 350], [800, 352], [960, 396]], () => {}, { hidden: () => true, under: scale => { const f = furry([420, 522], [477, 370], scale); return (x, s) => { if (Ring.on()) f(x, s); }; }, tick(dt, s) { if (Ring.on() && (last.t -= dt) < 0) { last.t = 1.9; Sound.drums(); } tug(s); act4.arrive(s); act7.tick(dt, s); }, over: act6.over, scale: y => 60 + (y - 318) * .33, actors: [runner, { ...way("left", [34, 474], [36, 420], () => go("ritorno1"), () => !G.fiera), id: "back" }, ...fieraPeople(), info("mura", [0, 106, 296, 268], [150, 132], { use: () => { scene.full = { src: Ring.SQUARE, from: [.1, .31, 2.5], to: [.19, .3, 3], secs: 9 }; guide("mura", [], () => { scene.full = null; }); } }), info("curia", [398, 150, 632, 280], [510, 140]), info("fiera", [634, 208, 696, 262], [664, 200]),
      ...crowd(["c10", [[120, 400], [190, 392], [244, 384]], 50], ["p28", [[716, 392], [717, 392]]], ["r28", [[752, 384], [753, 384]]], ["r24", [[236, 370], [237, 370]]], ["p16", [[850, 412], [851, 412]]], ["c27", [[1000, 452], [860, 412], [780, 398]], 40])] }), plate: Ring.SQUARE, scale: y => 16 + Math.max(0, y - 276) * .48 }
  };
  const faces = n => n.map(f => "assets/sprites/chapter-1/face-" + f + ".webp"), dog = ["front", "back", "left", "right"].flatMap(d => [1, 2, 3].map(f => "assets/sprites/chapter-1/salvanel-" + d + "-" + f + ".webp"));
  for (const p of Object.values(places)) p.also = [...p.also, ...dog, ...faces(["salvanel", "veil", "guide"])];
  places.bivio.also.push(NYMPH, ...faces(["anguana"])); places.mazzini1.also.push("assets/sprites/chapter-1/bowl.webp", ...faces(["baker"]));
  places.fiera.also.push(...["ciuso07", "gobo07", "gobo09", "gobo10", "stro04"].map(n => "assets/sprites/people/" + n + ".webp"), ...faces(["gobj", "ciuso", "strozzera", "brego"]), ...["bregostana-veil", "bregostana-ears", "bregostana-revealed", "portion", "sensor"].map(n => "assets/sprites/chapter-1/" + n + ".webp"), ...Ring.files(), ...["banished", "hunger", "bread"].map(n => P + "shadow-" + n + ".webp"), ...["fersina-1", "fersina-2", "fersina-3", "riverside"].map(n => P + "ride/" + n + ".webp"), ...["face-alice", "alice-phone", "jamie-phone", "chain-people", "strozzera-parts", "pull-ciuso", "pull-gobj", "pull-jamie", "shopping-bag", "jamie-hand", "jamie-front-1", "sensor-box-front", "sensor-box-back", "sensor-mud", "bell", "bird-heron", "bird-mallards", "bird-dipper", "fish-barbel", "sensor-placed", ...["bike-side", "bike-front", "alice-front"].flatMap(n => [1, 2, 3].map(f => n + "-" + f))].map(n => "assets/sprites/chapter-1/" + n + ".webp")); places.fiera.solids = Ring.solids();
  places.fiera.layers = [...Ring.layers(), TUG];
  places.bivio.secret = (x, s) => { s.glow(697, 420, 70 + Math.sin(s.time * 2) * 4, .8); nymph(x, s, 716, 456 + Math.sin(s.time * 1.6) * 3, 104); };
  return places;
}
