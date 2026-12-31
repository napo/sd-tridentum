// Scene 5: Piazza Fiera. The people of the Disfida, the portion of polenta, and the unmasking in first person:
// three tools, nine spots. A wrong spot costs nothing: she laughs, moves, and covers it for a turn.
const Unmask = {
  TOOLS: ["bell", "photo", "polenta"], on: false, tool: 0, spot: 4, done: {}, miss: 0, shut: -1, msg: "", sayer: "", shake: 0, flash: 0, laugh: 0, out: 0, end: null, box: null, keys: false,
  start(end) { Object.assign(this, { on: true, tool: 0, spot: 4, done: {}, miss: 0, shut: -1, msg: "umStart", sayer: "salvanel", shake: 0, flash: 0, laugh: 0, out: 0, end, last: performance.now(), keys: false }); UI.panel = true; scene.closeup = Unmask.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(), dt = Math.min(.05, (n - this.last) / 1000); this.last = n; for (const k of ["shake", "flash", "laugh"]) this[k] = Math.max(0, this[k] - dt * 1.6); requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  right(tool, s) { const row = Math.floor(s / 3); return tool === "bell" ? row === 0 : tool === "photo" ? row === 2 : row === 1 && s !== 4; },
  // What was found during the chase comes back as a hint, after two mistakes.
  hint() { const k = this.TOOLS.find(k => !this.done[k]); return k === "bell" ? "uhBell" : k === "photo" ? "uhPhoto" : G.bread ? "uhBread" : "uhPolenta"; },
  use(s) {
    if (!this.on || this.out) return; this.spot = s; const k = this.TOOLS[this.tool];
    if (s === this.shut) { this.msg = "umShut"; this.sayer = "jamie"; Sound.blip(); return; }
    if (k === "photo") { this.flash = 1; Sound.click(); } else if (k === "bell") Sound.jingle(true); else Sound.blip();
    if (!this.right(k, s)) { this.miss++; this.laugh = 1; this.shut = s; Sound.jingle(false); const h = this.miss % 2 === 0; this.sayer = h ? "salvanel" : "veil"; this.msg = h ? this.hint() : "umNo" + (1 + this.miss % 3); return; }
    this.done[k] = true; this.shut = -1; this.shake = 1; this.sayer = "veil"; this.msg = { bell: "umBell", photo: "umPhoto", polenta: "umPolenta" }[k]; found(); if (k === "bell") Sound.bark();
    const left = this.TOOLS.findIndex(k => !this.done[k]); if (left >= 0) { this.tool = left; return; }
    this.listen(false); setTimeout(() => { this.out = performance.now(); Sound.magic(); Sound.bark(); }, 1300); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 4200);
  },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.box) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, B = this.box; this.keys = false;
        const n = B.tools.findIndex(([a, b, w, h]) => x > a && x < a + w && y > b - 6 && y < b + h + 6); if (n >= 0) { if (!this.done[this.TOOLS[n]]) { this.tool = n; Sound.blip(); } return; }
        const i = Math.floor((x - B.x) / B.w * 3), j = Math.floor((y - B.y) / B.h * 3); if (i >= 0 && i < 3 && j >= 0 && j < 3) this.use(j * 3 + i); };
      this.key = e => { const k = e.key.toLowerCase(), d = { arrowleft: -1, a: -1, arrowright: 1, d: 1, arrowup: -3, w: -3, arrowdown: 3, s: 3 }[k]; if (e.repeat && !d) return; if (e.target.closest && e.target.closest("button") && !d) return;
        if (d) { const n = this.spot + d; if (n >= 0 && n < 9 && (Math.abs(d) === 3 || Math.floor(n / 3) === Math.floor(this.spot / 3))) this.spot = n; this.keys = true; } else if ("123".includes(k)) { if (!this.done[this.TOOLS[k - 1]]) this.tool = k - 1; } else if ([" ", "enter", "e"].includes(k)) { this.keys = true; this.use(this.spot); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  draw(x, vw, vh) {
    const U = Unmask, S = "assets/sprites/chapter-1/", T = scene.time, top = 112, low = 66, H = Math.min(vh - top - low - 14, (vw - 24) * 452 / 336), W = H * 336 / 452, X = (vw - W) / 2, Y = top + (vh - top - low - H) / 2;
    const g = x.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, "rgba(38,18,70,.93)"); g.addColorStop(1, "rgba(86,34,58,.9)"); x.fillStyle = g; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, Y + H * .55, H * .75, .35, "255,180,110");
    const q = U.out ? Math.min(1, (performance.now() - U.out) / 1200) : 0, dx = Math.sin(T * 40) * 5 * U.shake + Math.sin(T * 14) * 9 * U.laugh, dy = Math.sin(T * 2) * 3 - Math.abs(Math.sin(T * 14)) * 8 * U.laugh, put = (n, a) => { const i = scene.img(S + n + ".webp"); if (!i.complete || !i.naturalWidth || a <= 0) return; const h = n === "bregostana-revealed" ? H * .98 : H, w = h * i.naturalWidth / i.naturalHeight; x.globalAlpha = a; x.drawImage(i, vw / 2 - w / 2 + dx, Y + H - h + dy, w, h); x.globalAlpha = 1; };
    x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(vw / 2, Y + H, W * .4, 9, 0, 0, 7); x.fill();
    put(U.done.bell ? "bregostana-ears" : "bregostana-veil", 1 - q); put("bregostana-revealed", q); if (q && q < 1) for (let i = 0; i < 26; i++) { const a = i * 2.4, d = q * (50 + i * 6); x.fillStyle = i % 2 ? "#c98f52" : "#8fd8ff"; x.globalAlpha = 1 - q; x.fillRect(vw / 2 + Math.cos(a) * d, Y + H * .5 + Math.sin(a) * d, 5, 5); } x.globalAlpha = 1;
    const gy = Y + H * 70 / 452, gh = H * 382 / 452; U.box = { x: X, y: gy, w: W, h: gh, tools: [] }; // head, hands, feet: the space above is for the ears
    if (!U.out) {
      for (let s = 0; s < 9; s++) { const a = X + s % 3 * W / 3, b = gy + Math.floor(s / 3) * gh / 3; x.strokeStyle = "rgba(255,248,230,.28)"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(a + 3, b + 3, W / 3 - 6, gh / 3 - 6, 8); x.stroke(); if (s === U.shut) { x.fillStyle = "rgba(16,10,36,.62)"; x.fill(); x.strokeStyle = "#ff8a7a"; x.lineWidth = 4; x.beginPath(); x.moveTo(a + W / 6 - 9, b + gh / 6 - 9); x.lineTo(a + W / 6 + 9, b + gh / 6 + 9); x.moveTo(a + W / 6 + 9, b + gh / 6 - 9); x.lineTo(a + W / 6 - 9, b + gh / 6 + 9); x.stroke(); }
        if (U.keys && s === U.spot) { x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a + 3, b + 3, W / 3 - 6, gh / 3 - 6, 8); x.stroke(); } }
      if (U.done.photo) { x.strokeStyle = "#ffe9a0"; x.lineWidth = 3; x.setLineDash([7, 5]); x.beginPath(); x.ellipse(X + W * .45 + dx, Y + H * .93 + dy, W * .24, H * .085, 0, 0, 7); x.stroke(); x.setLineDash([]); }
    }
    // the line of text, never on the figure
    const who = U.sayer, face = scene.img(S + "face-" + who + ".webp"), bw = Math.min(vw - 16, 430), bx = (vw - bw) / 2, by = 52, bh = 54; x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, bw, bh, 8); x.fill(); x.stroke(); if (face.complete && face.naturalWidth) x.drawImage(face, bx + 6, by + 7, 40, 40);
    x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; const lines = [""]; for (const word of t(U.msg).split(" ")) { const l = lines[lines.length - 1], n = l ? l + " " + word : word; if (l && x.measureText(n).width > bw - 62) lines.push(word); else lines[lines.length - 1] = n; } lines.forEach((l, i) => x.fillText(l, bx + 54, by + bh / 2 + (i - (lines.length - 1) / 2) * 15.5));
    if (!U.out) { const n = 3, tw = Math.min(118, (vw - 32) / 3), ty = vh - low; for (let k = 0; k < n; k++) { const id = U.TOOLS[k], tx = vw / 2 + (k - 1.5) * (tw + 6) + 3, own = U.done[id]; U.box.tools.push([tx, ty, tw, 54]); x.globalAlpha = own ? .4 : 1; x.fillStyle = k === U.tool && !own ? "#f4c542" : "#2a2150"; x.beginPath(); x.roundRect(tx, ty, tw, 54, 9); x.fill(); x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.stroke(); U.icon(x, id, tx + tw / 2, ty + 20); x.fillStyle = k === U.tool && !own ? "#221836" : "#fff8e6"; x.font = "600 12px system-ui, sans-serif"; x.textAlign = "center"; x.fillText(own ? "✓" : t("u" + id), tx + tw / 2, ty + 43); x.globalAlpha = 1; } }
    if (U.flash) { x.globalAlpha = U.flash * .85; x.fillStyle = "#fff"; x.fillRect(0, 0, vw, vh); x.globalAlpha = 1; }
  },
  icon(x, id, cx, cy) {
    if (id === "polenta") { const i = scene.img("assets/sprites/chapter-1/portion.webp"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, cx - 17, cy - 13, 34, 25); x.imageSmoothingEnabled = true; } return; }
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
  return [{ ...still("strozzera", "strozzera", 1.6, 477, 336, act5.pot, "strozzera"), paint: (x, o, h) => stirring(x, o.x + 50, o.y, h * .71), face: false, dir: "front", stand: [470, 366], reach: 34, first: () => !G.pot },
    gobj("03", 412, 342, "left"), gobj("08", 398, 360, "left"), gobj("02", 432, 324, "back"), gobj("05", 560, 326, "back"), gobj("04", 578, 342, "right"), gobj("12", 566, 360, "right"),
    ciuso("04", 352, 392, "right"), ciuso("11", 386, 416, "right"), ciuso("09", 350, 446, "right"), ciuso("02", 410, 452, "right"), ciuso("12", 368, 486, "right"),
    walk("ciuso05", [[300, 500], [330, 424], [350, 400]], 60), walk("ciuso08", [[90, 500], [220, 510], [330, 514]], 42), walk("gobo01", [[620, 402], [700, 402], [790, 414]], 44), walk("gobo06", [[400, 318], [477, 312], [550, 318]], 30), walk("gobo11", [[900, 490], [850, 440], [900, 412]], 38),
    walk("stro03", [[424, 330], [470, 320], [536, 332]], 26), walk("stro12", [[536, 352], [560, 360], [584, 356]], 22), walk("stro07", [[430, 352], [404, 330], [440, 318]], 24), walk("stro06", [[620, 420], [690, 402], [760, 424]], 36), walk("stro02", [[214, 392], [246, 388], [296, 400]], 22), walk("stro10", [[880, 470], [820, 440], [760, 470]], 34),
    { id: "tug", x: 190, y: 452, box: [44, 372, 326, 456], stand: [205, 474], reach: 60, tall: 80, hidden: () => !G.fiera || Ring.off(), use: tugOfWar },
    thief, { ...still("brego", "brego", .74, 720, 438, act5.brego, "brego", "front"), hidden: () => !G.mask || G.choice === "run", first: () => !G.choice }];
}
