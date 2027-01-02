// Scene 5: Piazza Fiera. The people of the Disfida, the portion of polenta, and the unmasking in first person.
// Her disguise gives her away in three ways: ears under the hair, feet that stamp, a belly that rumbles. To each sign its tool,
// in time. A right one takes a piece of the disguise away, a wrong one gives a piece back: trying at random leads nowhere.
const Unmask = {
  TOOLS: ["bell", "photo", "polenta"], NEED: 6, on: false, out: 0, end: null, box: null, t: 0,
  start(end) {
    Object.assign(this, { on: true, end, got: 0, miss: 0, cue: "", last: "", plan: [], seen: {}, t: 0, wait: 2.6, left: 0, span: 0, msg: "umStart", sayer: "salvanel", shake: 0, flash: 0, laugh: 0, pop: 0, out: 0, tick: performance.now() }); UI.panel = true; scene.closeup = Unmask.draw; this.listen(true);
    const loop = () => { if (!this.on) return; const n = performance.now(), dt = Math.min(.05, (n - this.tick) / 1000); this.tick = n; if (!open) this.update(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  },
  ears() { return this.got >= 3; },
  update(dt) {
    this.t += dt; for (const k of ["shake", "flash", "laugh"]) this[k] = Math.max(0, this[k] - dt * 1.6); this.pop += ((this.cue === "bell" ? 1 : 0) - this.pop) * Math.min(1, dt * 9); if (this.out) return;
    if (!this.cue) { if ((this.wait -= dt) <= 0) this.show(); return; }
    const was = Math.floor(this.t * 2.5 - dt * 2.5), now = Math.floor(this.t * 2.5); if (was !== now) { if (this.cue === "polenta") Sound.noise(95, .3, .35, 0, 60, 2); else if (this.cue === "photo") Sound.noise(1300, .09, .14, 0, 600, 2); else Sound.noise(2600, .05, .1, 0, 1800, 2); }
    if (this.span && (this.left -= dt) <= 0) this.wrong("umLate");
  },
  // What she cannot hide: each thing comes at least once every three times, never twice in a row. The first time there is no hurry.
  show() {
    if (!this.plan.length) { const l = this.TOOLS.slice().sort(() => Math.random() - .5); if (l[0] === this.last) l.push(l.shift()); this.plan = l; }
    const k = this.cue = this.last = this.plan.shift(), first = !this.seen[k]; this.seen[k] = true; this.span = this.left = first ? 0 : Math.max(2.6, 4.6 - this.got * .35); this.sayer = first ? "salvanel" : "jamie"; this.msg = first || this.miss > 2 ? "uc" + k : "ucWatch";
  },
  wrong(msg) { this.miss++; this.got = Math.max(0, this.got - 1); this.laugh = 1; this.seen[this.cue] = this.miss % 2 === 0 ? false : this.seen[this.cue]; if (this.miss % 2 === 0) this.plan.unshift(this.cue); this.cue = ""; this.wait = 1.9; this.sayer = "veil"; this.msg = msg; Sound.jingle(false); },
  use(n) {
    if (!this.on || this.out) return; const k = this.TOOLS[n]; if (k === "photo") { this.flash = 1; Sound.click(); } else if (k === "bell") Sound.jingle(true); else Sound.blip();
    if (!this.cue) { this.sayer = "salvanel"; this.msg = "umWait"; this.wait = Math.max(this.wait, 1.4); return; } // too early: wait for the sign
    if (k !== this.cue) return this.wrong("umNo" + (1 + this.miss % 3));
    this.got++; this.cue = ""; this.wait = 1.8; this.shake = 1; this.sayer = "veil"; this.msg = "um" + { bell: "Bell", photo: "Photo", polenta: "Polenta" }[k] + (this.got > 3 ? "2" : ""); found(); if (k === "bell") Sound.bark(); if (k === "polenta") Sound.noise(900, .12, .2, .2, 300, 2);
    if (this.got < this.NEED) return;
    this.listen(false); setTimeout(() => { this.out = performance.now(); Sound.magic(); Sound.bark(); }, 1300); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 4200);
  },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (open || e.target.closest && e.target.closest("button") || !this.box) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, n = this.box.findIndex(([a, b, w, h]) => x > a && x < a + w && y > b - 8 && y < b + h + 8); if (n >= 0) this.use(n); };
      this.key = e => { if (open || e.repeat || !"123".includes(e.key) || !e.key) return; this.use(e.key - 1); e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  draw(x, vw, vh) {
    const U = Unmask, S = "assets/sprites/chapter-1/", T = scene.time, top = 126, low = 78, H = Math.min(vh - top - low - 10, (vw - 24) * 452 / 336), W = H * 336 / 452, X = (vw - W) / 2, Y = top + (vh - top - low - H) / 2;
    const g = x.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, "rgba(38,18,70,.93)"); g.addColorStop(1, "rgba(86,34,58,.9)"); x.fillStyle = g; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, Y + H * .55, H * .75, .35, "255,180,110");
    const q = U.out ? Math.min(1, (performance.now() - U.out) / 1200) : 0, dx = Math.sin(T * 40) * 5 * U.shake + Math.sin(T * 14) * 9 * U.laugh, dy = Math.sin(T * 2) * 3 - Math.abs(Math.sin(T * 14)) * 8 * U.laugh, img = n => { const i = scene.img(S + n + ".webp"); return i.complete && i.naturalWidth ? i : null; };
    x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(vw / 2, Y + H, W * .4, 9, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true;
    const veil = img("bregostana-veil"), ears = img("bregostana-ears"), bare = img("bregostana-revealed"), L = vw / 2 - W / 2 + dx, O = Y + dy;
    // a piece of a picture, moved: u, v, w, h in parts of it
    const piece = (i, u, v, w, h, mx = 0, my = 0) => x.drawImage(i, u * i.naturalWidth, v * i.naturalHeight, w * i.naturalWidth, h * i.naturalHeight, L + u * W + mx, O + v * H + my, w * W, h * H);
    if (veil && ears && q < 1) {
      x.globalAlpha = 1 - q; const up = U.ears() ? 1 : U.pop * (.55 + .25 * Math.sin(T * 13)), twitch = U.cue === "bell" ? Math.sin(T * 26) * W * .012 : 0;
      if (up > .02) { x.save(); x.beginPath(); x.rect(0, 0, vw, O + H * .245); x.clip(); piece(ears, .1, 0, .28, .245, twitch, H * .24 * (1 - up)); piece(ears, .5, 0, .3, .245, -twitch, H * .24 * (1 - up)); x.restore(); }
      const stamp = U.cue === "photo", rum = U.cue === "polenta", foot = n => stamp ? -Math.max(0, Math.sin(T * 15 + n * Math.PI)) * H * .045 : 0, cut = .858;
      piece(veil, .18, cut, .28, 1 - cut, 0, foot(0)); piece(veil, .46, cut, .2, 1 - cut, 0, foot(1)); piece(veil, 0, cut, .18, 1 - cut); piece(veil, .66, cut, .34, 1 - cut); const sway = rum ? Math.sin(T * 30) * 1.6 : 0; piece(veil, 0, 0, 1, cut, sway, 0);
      x.lineCap = "round"; const mark = (u, v, a, r, n = 3) => { x.strokeStyle = "#ffe9a0"; x.lineWidth = 3.5; for (let k = 0; k < n; k++) { const b = a + (k - (n - 1) / 2) * .42, r1 = r + Math.sin(T * 12) * 3, px = L + u * W, py = O + v * H; x.beginPath(); x.moveTo(px + Math.cos(b) * r1, py + Math.sin(b) * r1); x.lineTo(px + Math.cos(b) * (r1 + 12), py + Math.sin(b) * (r1 + 12)); x.stroke(); } };
      if (U.cue === "bell") { mark(.24, .13, -2.1, W * .15); mark(.66, .1, -1, W * .17); }
      if (stamp) { mark(.2, .97, Math.PI - .2, W * .06); mark(.66, .97, .2, W * .03); for (let k = 0; k < 6; k++) { const u = (T * 1.6 + k / 6) % 1; x.globalAlpha = (1 - u) * .6; x.fillStyle = "#d9c6a8"; x.beginPath(); x.arc(L + W * (.42 + (k % 2 ? 1 : -1) * (.12 + u * .25)), O + H - u * 16, 3 + u * 5, 0, 7); x.fill(); } x.globalAlpha = 1; }
      if (rum) for (let k = 0; k < 3; k++) { const u = (T * 1.1 + k / 3) % 1; x.globalAlpha = 1 - u; x.strokeStyle = "#ffcf5c"; x.lineWidth = 4; x.beginPath(); for (let n = 0; n <= 40; n++) { const a = n / 40 * Math.PI * 2, r = W * (.06 + u * .17) + Math.sin(a * 9 + T * 20) * 3; x[n ? "lineTo" : "moveTo"](L + W * .4 + Math.cos(a) * r, O + H * .69 + Math.sin(a) * r * .8); } x.stroke(); } x.globalAlpha = 1;
      if (U.cue) { x.font = "800 " + Math.round(W * .085) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = 6; x.strokeStyle = "#221836"; const s = { bell: "FRR FRR", photo: "TUP TUP", polenta: "BRRR..." }[U.cue], [u, v] = { bell: [.47, .05], photo: [.9, .93], polenta: [.9, .66] }[U.cue], sx = Math.min(vw - W * .22, L + u * W), sy = O + v * H + Math.sin(T * 9) * 3; x.strokeText(s, sx, sy); x.fillStyle = "#fff8e6"; x.fillText(s, sx, sy); }
    }
    if (bare && q) { const h = H * .98, w = h * bare.naturalWidth / bare.naturalHeight; x.globalAlpha = q; x.drawImage(bare, vw / 2 - w / 2 + dx, Y + H - h + dy, w, h); } if (q && q < 1) for (let i = 0; i < 26; i++) { const a = i * 2.4, d = q * (50 + i * 6); x.fillStyle = i % 2 ? "#c98f52" : "#8fd8ff"; x.globalAlpha = 1 - q; x.fillRect(vw / 2 + Math.cos(a) * d, Y + H * .5 + Math.sin(a) * d, 5, 5); } x.globalAlpha = 1;
    // the line of text, never on the figure; under it, how much of the disguise is gone
    const face = scene.img(S + "face-" + U.sayer + ".webp"), bw = Math.min(vw - 16, 430), bx = (vw - bw) / 2, by = 52, bh = 54; x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, bw, bh, 8); x.fill(); x.stroke(); if (face.complete && face.naturalWidth) x.drawImage(face, bx + 6, by + 7, 40, 40);
    x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; const lines = [""]; for (const word of t(U.msg).split(" ")) { const l = lines[lines.length - 1], n = l ? l + " " + word : word; if (l && x.measureText(n).width > bw - 62) lines.push(word); else lines[lines.length - 1] = n; } lines.forEach((l, i) => x.fillText(l, bx + 54, by + bh / 2 + (i - (lines.length - 1) / 2) * 15.5));
    const pw = Math.min(40, (bw - 20) / U.NEED - 5); for (let k = 0; k < U.NEED; k++) { const a = vw / 2 + (k - U.NEED / 2) * (pw + 5) + 2.5; x.fillStyle = k < U.got ? "#f4c542" : "rgba(20,16,42,.85)"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(a, by + bh + 7, pw, 9, 4); x.fill(); x.stroke(); }
    U.box = []; if (!U.out) { const tw = Math.min(138, (vw - 32) / 3), th = 64, ty = vh - low + 2; U.TOOLS.forEach((id, k) => { const tx = vw / 2 + (k - 1.5) * (tw + 6) + 3; U.box.push([tx, ty, tw, th]); x.fillStyle = "#2a2150"; x.beginPath(); x.roundRect(tx, ty, tw, th, 10); x.fill(); x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.stroke(); U.icon(x, id, tx + tw / 2, ty + 24); x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "center"; x.fillText(t("u" + id), tx + tw / 2, ty + 51, tw - 12); });
      if (U.cue && U.span) { const k = Math.max(0, U.left / U.span), w = 3 * (tw + 6) - 6; x.fillStyle = "rgba(20,16,42,.8)"; x.fillRect(vw / 2 - w / 2, ty - 10, w, 5); x.fillStyle = k < .35 ? "#ff6b5e" : "#7fd48a"; x.fillRect(vw / 2 - w / 2, ty - 10, w * k, 5); } }
    if (U.flash) { x.globalAlpha = U.flash * .85; x.fillStyle = "#fff"; x.fillRect(0, 0, vw, vh); x.globalAlpha = 1; }
  },
  icon(x, id, cx, cy) {
    if (id === "polenta") { const i = scene.img("assets/sprites/chapter-1/portion.webp"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, cx - 18, cy - 14, 36, 27); x.imageSmoothingEnabled = true; } return; }
    if (id === "bell") { const i = scene.img("assets/sprites/chapter-1/bell.webp"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, 0, 0, 240, 240, cx - 23, cy - 25, 46, 46); } return; }
    x.fillStyle = "#3b3648"; x.strokeStyle = "#0c0a14"; x.lineWidth = 2; x.beginPath(); x.roundRect(cx - 9, cy - 13, 18, 26, 3); x.fill(); x.stroke(); x.fillStyle = "#8fd8ff"; x.fillRect(cx - 6, cy - 9, 12, 16); x.fillStyle = "#fff"; x.beginPath(); x.arc(cx, cy - 1, 4, 0, 7); x.fill();
  }
};

const thief = { id: "thief", sprite: "veiled", size: .62, x: 990, y: 440, step: 0, dir: "left", face: true, reach: 70, get use() { return G.pot && !G.mask && !this.moving ? act5.face : null; }, hidden: () => !G.pot || G.mask || Ring.off(),
  tick(dt) { if (!G.pot || G.mask || UI.busy()) { this.moving = false; return; } const d = 720 - this.x; this.moving = Math.abs(d) > 2; if (this.moving) { this.x += Math.sign(d) * Math.min(Math.abs(d), 80 * dt); this.dir = "left"; this.step += dt * 12; if (Math.abs(720 - this.x) <= 2) { this.dir = "front"; UI.say([["salvanel", "st1"]]); } } } };
const act5 = {
  gobj() { UI.say(G.mask ? [["gobj", "gb4"]] : [["gobj", "gb1"], ["jamie", "gb2"], ["gobj", "gb3"]]); },
  ciuso() { if (G.pot) return UI.ask("ciuso", "ch8", [["chYes", () => Chain.start(act5.held)], ["chNo", () => {}]]); UI.say([["ciuso", "cs1"], ["ciuso", "cs2"]]); },
  held(all, then) { UI.say([["gobj", all ? "ch4" : "ch5"]], () => { if (all && !G.chain) { pay(1); set({ chain: true }); } if (then) then(); }); },
  pot() { UI.say(G.mask ? [["strozzera", G.choice === "bread" ? "sz8" : "sz6"]] : G.pot ? [["strozzera", "sz5"]] : [["strozzera", "sz1"], ["strozzera", "sz7"], ["jamie", "sz2"], ["ciuso", "ch1"], ["gobj", "ch2"], ["jamie", "ch2b"], ["gobj", "ch3"]], () => { if (!G.pot) Chain.start(all => act5.held(all, act5.missing)); }); },
  // The circle held, yet a portion is gone: somebody small went under the legs.
  missing() { UI.say([["strozzera", "sz3"], ["jamie", "ch6"], ["salvanel", "ch7"], ["strozzera", "sz4"]], () => { found(); thief.x = 990; set({ pot: true }); }); },
  brego() { if (!G.told) return act6.tell(); if (!G.choice) return act6.ask(); UI.say([["brego", "rv6"]]); },
  face() { UI.say([["veil", "st2"], ["jamie", "st3"], ["salvanel", "st4"]], () => Unmask.start(() => {
    set({ mask: true }); scene.player.dir = "right"; UI.say([["jamie", "rv1"], ["salvanel", "rv2"], ["brego", "rv3"], ["gobj", "rv4"], ["brego", "rv5"]], () => { hud(); }); })); }
};
// Who is in Piazza Fiera for the rehearsal: the circle of the Gobj round the Strozzera and her pot, the Ciusi waiting, three against three at the rope.
// The pot and the rope are layers, so people pass in front and behind.
const TUG = { src: "assets/sprites/chapter-1/tug.webp", y: 450, x: 30, top: 0, w: 300, h: 0, hidden: () => Ring.off() };
function tug(s) { TUG.h = TUG.w * 189 / 720; const i = s.img(TUG.src); if (i.naturalWidth) TUG.h = TUG.w * i.naturalHeight / i.naturalWidth; TUG.x = 38 + Math.sin(s.time * .7) * 9 + Math.sin(s.time * 5.5) * 1.6; TUG.top = TUG.y - TUG.h + Math.max(0, Math.sin(s.time * 5.5)) * -1.2; }
function fieraPeople() {
  const near = {}, still = (id, sprite, size, x, y, use, bark, dir) => ({ id, sprite, size, x, y, dir, face: true, reach: 46, step: 0, hidden: () => !G.fiera || Ring.off(), use, tick(dt) { near[bark] = (near[bark] || 0) - dt; if (near[bark] <= 0) barkNear(this, bark, 260); if (this.b > 6.9) near[bark] = 3; } });
  const gobj = (n, x, y, dir) => still("gobj" + n, "gobo" + n, PEOPLE["gobo" + n].size, x, y, act5.gobj, "gobj", dir), ciuso = (n, x, y, dir) => still("ciuso" + n, "ciuso" + n, PEOPLE["ciuso" + n].size, x, y, act5.ciuso, "ciuso", dir);
  const walk = (n, pts, v) => { const a = crowd([n, pts, v])[0]; a.hidden = () => !G.fiera || Ring.off(); return a; };
  return [{ ...still("strozzera", "strozzera", 1.6, 477, 336, act5.pot, "strozzera"), paint: (x, o, h) => stirring(x, o.x + 27, o.y, h * .71), face: false, dir: "front", stand: [470, 366], reach: 34, first: () => !G.pot },
    gobj("03", 412, 342, "left"), gobj("08", 398, 360, "left"), gobj("02", 432, 324, "back"), gobj("05", 560, 326, "back"), gobj("04", 578, 342, "right"), gobj("12", 566, 360, "right"),
    ciuso("04", 352, 392, "right"), ciuso("11", 386, 416, "right"), ciuso("09", 350, 446, "right"), ciuso("02", 410, 452, "right"), ciuso("12", 368, 486, "right"),
    walk("ciuso05", [[300, 500], [330, 424], [350, 400]], 60), walk("ciuso08", [[90, 500], [220, 510], [330, 514]], 42), walk("gobo01", [[620, 402], [700, 402], [790, 414]], 44), walk("gobo06", [[400, 318], [477, 312], [550, 318]], 30), walk("gobo11", [[900, 490], [850, 440], [900, 412]], 38),
    walk("stro03", [[424, 330], [470, 320], [536, 332]], 26), walk("stro12", [[536, 352], [560, 360], [584, 356]], 22), walk("stro07", [[430, 352], [404, 330], [440, 318]], 24), walk("stro06", [[620, 420], [690, 402], [760, 424]], 36), walk("stro02", [[214, 392], [246, 388], [296, 400]], 22), walk("stro10", [[880, 470], [820, 440], [760, 470]], 34),
    { id: "tug", x: 190, y: 452, box: [44, 372, 326, 456], stand: [205, 474], reach: 60, tall: 80, hidden: () => !G.fiera || Ring.off(), use: tugOfWar },
    thief, { ...still("brego", "brego", .74, 720, 438, act5.brego, "brego", "front"), hidden: () => !G.mask || G.choice === "run", first: () => !G.choice }];
}
