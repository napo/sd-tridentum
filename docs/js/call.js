// Scene 7, before the ride: the sensor in Jamie's hands, the number on its back, the call dialled by hand, Alice's friend with the electric bike.
// The number is invented: 7 as the sensor, 1875 as the year the ship left.
const Dial = {
  NUMBER: "71875", on: false, step: "front", turn: 0, mud: 1, typed: "", wrong: 0, end: null, box: null, keys: [], pressed: "", pressAt: 0,
  start(end) { Object.assign(this, { on: true, step: "front", turn: 0, mud: 1, typed: "", wrong: 0, end, keys: [], pressed: "" }); scene.eyes = false; hud(); UI.panel = true; scene.closeup = Dial.draw; this.listen(true); },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh; if (this.step === "dial") { const k = this.keys.find(([, a, b, w, h]) => x > a && x < a + w && y > b && y < b + h); if (k) this.press(k[0]); } else this.touch(); };
      this.key = e => { const k = e.key; if (e.repeat || (e.target.closest && e.target.closest("button"))) return; if (this.step === "dial") { if (/^\d$/.test(k)) this.press(k); else if (k === "Backspace") this.press("<"); else return; } else if ([" ", "Enter", "e"].includes(k)) this.touch(); else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  // First it is turned round, then the mud is rubbed off. What Jamie reads there is why he calls.
  touch() {
    if (!UI.panel || UI.queue.length) return;
    if (this.step === "front") { this.step = "back"; this.turn = scene.time; Sound.click(); return; }
    if (this.step === "back" && scene.time - this.turn > .5) { this.mud = Math.max(0, this.mud - .34); Sound.noise(1500, .16, .1, 0, 700, 2); if (this.mud > .01) return; this.mud = 0; this.step = "read"; found(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "dl1"], ["jamie", "dl2"], ["salvanel", "dl3"], ["jamie", "dl4"]], () => { UI.panel = true; this.step = "dial"; }); }, 700); }
  },
  press(k) {
    if (this.typed.length >= 5 || this.wrong > scene.time) return; this.pressed = k; this.pressAt = scene.time;
    if (k === "<") { this.typed = this.typed.slice(0, -1); Sound.blip(); return; } const n = +k; Sound.tone([941, 697, 770, 852][Math.ceil(n / 3)], .13, .05, 0, "sine"); Sound.tone([1336, 1209, 1336, 1477][n ? (n - 1) % 3 + 1 : 0], .13, .05, 0, "sine"); this.typed += k; if (this.typed.length < 5) return;
    if (this.typed === this.NUMBER) { this.listen(false); setTimeout(() => { this.on = false; this.end(); }, 550); } else { this.wrong = scene.time + 1.7; Sound.jingle(false); setTimeout(() => { this.typed = ""; }, 1700); }
  },
  draw(x, vw, vh) {
    const D = Dial, T = scene.time, tall = vh > vw, dial = D.step === "dial", q = D.step === "front" ? 0 : Math.min(1, (T - D.turn) / .5), back = q > .5; x.fillStyle = "rgba(20,12,44,.9)"; x.fillRect(0, 0, vw, vh);
    const w = Math.min(tall ? vw * (dial ? .62 : .78) : vw * .34, 300), h = w * .82, cx = tall || !dial ? vw / 2 : vw * .3, cy = tall ? vh * (dial ? .315 : .48) : vh * .52; scene.glow(cx, cy, w * .9, .3, "160,235,255");
    x.save(); x.translate(cx, cy + Math.sin(T * 1.8) * 3); x.scale(Math.max(.04, Math.abs(Math.cos(q * Math.PI))), 1); const u = w / 300, text = (s, y, z, f = 600, c = "#221836", max = w * .8) => { x.fillStyle = c; x.font = f + " " + Math.max(9, z * u) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 0, y * u, max); };
    x.fillStyle = "#8d93a8"; x.strokeStyle = "#10101c"; x.lineWidth = 3; x.beginPath(); x.roundRect(-w / 2, -h / 2 + 5, w, h, 16 * u); x.fill(); x.fillStyle = "#dfe3ec"; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h - 4, 16 * u); x.fill(); x.stroke();
    x.fillStyle = "#5e6480"; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.beginPath(); x.arc(a * (w / 2 - 15 * u), b * (h / 2 - 15 * u) - 2, 5 * u, 0, 7); x.fill(); }
    x.fillStyle = "#fffdf4"; x.strokeStyle = "#9a9483"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(-w * .42, back ? -h * .06 : -h * .34, w * .84, back ? h * .42 : h * .66, 6); x.fill(); x.stroke();
    if (!back) { text("A. THOMASI", -46, 30, 700); text("UNITN · Mesiano", -8, 21); text(t("sensorNo"), 28, 17, 500); }
    else { // the last days of the river: up and down, like a breath
      x.fillStyle = "#12343a"; x.beginPath(); x.roundRect(-w * .42, -h * .4, w * .84, h * .28, 5); x.fill(); x.strokeStyle = "#7df0d0"; x.lineWidth = 2; x.beginPath(); for (let n = 0; n <= 60; n++) { const a = -w * .39 + n / 60 * w * .78, b = -h * .26 - Math.sin(n * .5 + T * 1.4) * h * .075 * (1.15 - n / 85); if (n) x.lineTo(a, b); else x.moveTo(a, b); } x.stroke();
      text(t("sensorCall"), 9, 17); text("7 1875", 51, 44, 700); for (let n = 0; n < 34; n++) { if (n / 34 >= D.mud) break; const r = (Math.sin(n * 91.7) * 4375.5) % 1, a = ((n * .618) % 1 - .5) * w * .68, b = h * .17 + r * h * .12; x.fillStyle = n % 3 ? "#5a3d2b" : "#7a563a"; x.beginPath(); x.ellipse(a, b, (17 + n % 4 * 3) * u, (11 + n % 3 * 2) * u, n, 0, 7); x.fill(); } }
    x.restore(); const say = D.step === "front" ? "dlTurn" : D.step === "back" ? "dlRub" : dial ? (D.wrong > T ? "dlWrong" : "dlDial") : ""; D.keys = [];
    if (dial) { // the phone, with its keys
      const kh = tall ? Math.min(vh * .092, 58) : Math.min(vh * .125, 64), kw = kh * 1.45, px = tall ? vw / 2 : vw * .7, top = tall ? vh * .47 : vh * .23, pw = kw * 3 + 34, ph = kh * 4 + 74; x.fillStyle = "#1a1730"; x.strokeStyle = "#f4c542"; x.lineWidth = 2.5; x.beginPath(); x.roundRect(px - pw / 2, top, pw, ph, 16); x.fill(); x.stroke();
      x.fillStyle = "#0d2a30"; x.beginPath(); x.roundRect(px - pw / 2 + 12, top + 12, pw - 24, 40, 7); x.fill(); x.fillStyle = D.wrong > T ? "#ff8a7a" : "#9ff5dc"; x.font = "700 25px ui-monospace, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText((D.typed + "_____").slice(0, 5).split("").join(" "), px, top + 33);
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "<"].forEach((k, n) => { if (!k) return; const a = px - pw / 2 + 12 + n % 3 * (kw + 5), b = top + 62 + Math.floor(n / 3) * kh, hot = D.pressed === k && T - D.pressAt < .16; D.keys.push([k, a, b, kw, kh - 5]); x.fillStyle = hot ? "#f4c542" : "#322a5c"; x.beginPath(); x.roundRect(a, b, kw, kh - 5, 8); x.fill(); x.fillStyle = hot ? "#221836" : "#fff8e6"; x.font = "700 21px system-ui, sans-serif"; x.fillText(k === "<" ? "⌫" : k, a + kw / 2, b + kh / 2 - 2); });
    }
    if (say) { const s = t(say); x.font = "600 14px system-ui, sans-serif"; const bw = Math.min(vw - 16, x.measureText(s).width + 28), by = tall ? vh * (dial ? .092 : .135) : vh * .15; x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - bw) / 2, by, bw, 30, 8); x.fill(); x.stroke(); x.fillStyle = "#fff8e6"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, vw / 2, by + 16, bw - 16); }
  }
};

// Elia, Alice's friend, with his electric bike: Piazza Duomo, on the left, by the portella. He lends it only after hearing Alice on the phone.
const BIKE = "assets/sprites/chapter-1/bike-alone.webp";
const elia = { id: "elia", x: 128, y: 366, sprite: "c18", size: 1.02, step: 0, dir: "right", face: true, reach: 46, stand: [144, 372], hidden: () => !G.friend, wait: 2, pulse: 2,
  tick(dt) { if (!UI.busy() && (this.wait -= dt) < 0) { this.wait = 1.6 + Math.random() * 2.6; this.dir = ["right", "front", "right", "back", "left"][Math.floor(Math.random() * 5)]; this.look = Math.random() < .5; } if (!UI.busy()) barkNear(this, "bElia", 190); },
  paint(x, o, h) {
    const T = scene.time, i = scene.img(BIKE); if (!lent() && i.complete && i.naturalWidth) { const w = h * 1.02, bh = w * i.naturalHeight / i.naturalWidth, bx = o.x - w * 1.12, by = o.y - 2; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(bx + w / 2, by, w * .5, 2.5, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; x.drawImage(i, bx, by - bh, w, bh); if (Math.sin(T * 3) > .3) scene.glow(bx + w * .75, by - bh * .72, 5, .8, "255,245,190"); }
    const { paint, ...plain } = o; scene.body({ ...plain, step: o.look && !UI.busy() ? T * 3 : 0, moving: o.look && !UI.busy(), y: o.y }, "c18", h);
  },
  use() {
    if (G.river) return UI.say([["elia", "el10"]]); if (!G.called) return UI.say([["elia", "el0"]]); if (G.bike) return;
    const ask = () => UI.ask("elia", "el4", [["elCall", elia.call], ["elWait", () => {}]]); if (elia.met) return ask(); UI.say([["jamie", "el1"], ["elia", "el2"], ["jamie", "el3"]], () => { elia.met = true; ask(); });
  },
  // Jamie calls her back and puts her on speaker.
  call() { UI.panel = true; scene.closeup = act7.split; Sound.phone(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "ec1"], ["alice", "ec2"], ["elia", "ec3"], ["alice", "ec4"], ["elia", "ec5"], ["alice", "ec6"]], () => { scene.closeup = null; UI.say([["elia", "el5"], ["elia", "el6"], ["elia", "el7"], ["jamie", "el8"]], () => { found(); set({ bike: true }); act7.ride(); }); }); }, 1700); }
};
const lent = () => G.bike && !G.river;

// The lady of Via Mazzini and her shopping. She walks behind Jamie as far as Via San Vigilio: two fiorini, and a clue about the water.
const Bag = {
  ask() { UI.say([["baker", G.bread ? "sp1" : "sp1b"], ["baker", "sp2"]], () => UI.ask("baker", "sp3", [["spYes", () => { found(); set({ bags: 1 }); UI.say([["baker", "sp4"]], () => { const e = scene.def.walk; scene.target = { ...e }; }); }], ["spNo", () => UI.say([["baker", "sp5"]])]])); },
  // In the first street she waits; after that she follows.
  lady(n) {
    const wait = n === 3, a = { id: "shopping", sprite: "c25", size: .92, x: 628, y: 446, step: 0, dir: "left", face: true, reach: 58, hidden: () => wait ? G.bags === 2 || !G.called : G.bags !== 1 };
    Object.defineProperty(a, "use", { get: () => wait && !G.bags ? Bag.ask : null });
    a.tick = dt => {
      if (!G.bags) { a.dir = Math.sin(scene.time * .9) > 0 ? "left" : "front"; if (G.called && !Bag.heard && !scene.moving && !UI.busy() && scene.player.y < 480) { Bag.heard = true; scene.target = null; scene.bark(a, { toString: () => t(CHATTER.bShopping[0]) }, 4); } /* he hears her and stops */ if (G.called) barkNear(a, "bShopping", 420); return; } if (G.bags !== 1) return; const p = scene.player;
      if (a.on !== scene.arrived) { a.on = scene.arrived; a.t = 0; if (!wait) { a.x = p.x + 26; a.y = Math.min(526, p.y + 3); } } a.t += dt; const h = scene.scale(p.y), dx = p.x + h * .5 - a.x, dy = p.y + 2 - a.y, d = Math.hypot(dx, dy), v = Math.min(d, (46 + h * 1.2) * dt); a.moving = d > h * .3 && !UI.busy(); if (a.moving) { a.x += dx / d * v; a.y += dy / d * v; a.step += dt * 9; a.dir = Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? "left" : "right") : dy < 0 ? "back" : "front"; }
      if (UI.busy() || scene.moving || a.t < .25) return; if (n === 5 && !Bag.told) { Bag.told = true; const go = scene.target; UI.say([["baker", "sp6"], ["jamie", "sp7"], ["baker", "sp8"]], () => { scene.target = go; }); }
      if (n === 7) { scene.target = null; UI.say([["baker", "sp9"], ["jamie", "sp10"], ["baker", "sp11"]], () => { pay(2); found(); set({ bags: 2 }); scene.target = { ...scene.def.walk }; }); }
    }; return a;
  },
  // A paper bag with leeks and bread, in Jamie's arms.
  over(x, s) {
    if (G.bags !== 1 || s.full) return; const p = s.player, h = s.scale(p.y), w = h * .24, side = { left: -.2, right: .2, front: .2, back: -.22 }[p.dir] * h, a = p.x + side, b = p.y - h * .16 + (p.moving ? Math.sin(p.step * 2) * h * .012 : 0); x.save(); x.lineCap = "round"; for (const [q, c] of [[-.24, "#7fae58"], [0, "#9cc66e"], [.24, "#d79a4e"]]) { x.strokeStyle = "#1c1420"; x.lineWidth = w * .3; x.beginPath(); x.moveTo(a + q * w, b - w); x.lineTo(a + q * w * 1.5, b - w * 1.65); x.stroke(); x.strokeStyle = c; x.lineWidth = w * .2; x.stroke(); }
    x.fillStyle = "#c99b62"; x.strokeStyle = "#1c1420"; x.lineWidth = Math.max(1, h * .012); x.beginPath(); x.moveTo(a - w / 2, b - w * 1.15); x.lineTo(a + w / 2, b - w * 1.15); x.lineTo(a + w * .44, b); x.lineTo(a - w * .44, b); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "rgba(90,50,20,.3)"; x.fillRect(a + w * .12, b - w * 1.1, w * .3, w * 1.06); x.restore();
  }
};
