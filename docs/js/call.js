// Scene 7, before the ride: the sensor in Jamie's hands, the number on its back, the call dialled by hand, Alice's friend with the electric bike.
// The number is invented: 7 as the sensor, 1875 as the year the ship left.
const Dial = {
  NUMBER: "71875", on: false, step: "front", turn: 0, mud: 1, typed: "", wrong: 0, end: null, box: null, keys: [], pressed: "", pressAt: 0,
  start(end) { Object.assign(this, { on: true, step: "front", turn: 0, mud: 1, typed: "", wrong: 0, end, keys: [], pressed: "", dirt: null, hand: null, rub: 0, auto: 0 }); scene.eyes = false; hud(); UI.panel = true; scene.closeup = Dial.draw; this.listen(true); },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button")) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh; if (this.step === "dial") { const k = this.keys.find(([, a, b, w, h]) => x > a && x < a + w && y > b && y < b + h); if (k) this.press(k[0]); } else if (this.step === "front") this.touch(); else { this.held = true; this.wipe(x, y); } };
      this.slide = e => { const r = scene.c.getBoundingClientRect(); this.wipe((e.clientX - r.left) / r.width * scene.vw, (e.clientY - r.top) / r.height * scene.vh, this.held); }; this.drop = () => { this.held = false; };
      this.key = e => { const k = e.key; if (e.repeat || (e.target.closest && e.target.closest("button"))) return; if (this.step === "dial") { if (/^\d$/.test(k)) this.press(k); else if (k === "Backspace") this.press("<"); else return; } else if ([" ", "Enter", "e"].includes(k)) { if (this.step === "front") this.touch(); else this.auto = scene.time; } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("pointermove", this.slide); f("pointerup", this.drop); f("keydown", this.key); if (!on) scene.c.style.cursor = "";
  },
  // First it is turned round, then the mud is rubbed off. What Jamie reads there is why he calls.
  touch() {
    if (!UI.panel || UI.queue.length) return;
    if (this.step === "front") { this.step = "back"; this.turn = scene.time; Sound.click(); return; }
  },
  // Jamie's hand follows the mouse or the finger and takes the mud away where it passes. 0 to 294 and 0 to 112: the place of the mud on the box.
  wipe(x, y, rubs = true) {
    const was = this.hand; this.hand = [x, y]; if (was) { const vx = x - was[0]; this.lean = (this.lean || 0) * .8 + Math.max(-1, Math.min(1, vx / 14)) * .2; } if (this.step !== "back" || scene.time - this.turn < .5 || !UI.panel || UI.queue.length || !this.dirt || !rubs || !this.geo) return; const [cx, cy, u] = this.geo, put = ([a, b]) => { const p = (a - cx) / u + 58; return [p + 150, (b - cy) / u - .053 * p - 18]; }, [a, b] = put(this.hand), [c, d] = put(was || this.hand), g = this.dirt.getContext("2d");
    if (a < -40 || a > 334 || b < -40 || b > 152) return; g.globalCompositeOperation = "destination-out"; g.strokeStyle = "rgba(0,0,0,.34)"; /* dried mud: it takes a few strokes */ g.lineCap = "round"; g.lineWidth = 62; g.beginPath(); g.moveTo(c, d); g.lineTo(a + .1, b); g.stroke(); const len = Math.hypot(a - c, b - d); this.rub += len; this.fizz = (this.fizz || 0) + len; if (this.fizz > 60) { this.fizz = 0; Sound.noise(1500 + Math.random() * 600, .12, .16, 0, 800, 2); }
    if (this.rub < 260) return; const px = g.getImageData(0, 0, 294, 112).data; let left = 0, all = 0; for (let n = 3; n < px.length; n += 4 * 13) { all++; if (px[n] > 40) left++; } this.mud = left / all; if (this.mud > .09) return;
    this.mud = 0; this.step = "read"; Sound.magic(); found(); setTimeout(() => { scene.c.style.cursor = ""; UI.panel = false; UI.say([["jamie", "dl1"], ["jamie", "dl2"], ["salvanel", "dl3"], ["jamie", "dl4"]], () => { UI.panel = true; this.step = "dial"; }); }, 700);
  },
  press(k) {
    if (this.typed.length >= 5 || this.wrong > scene.time) return; this.pressed = k; this.pressAt = scene.time;
    if (k === "<") { this.typed = this.typed.slice(0, -1); Sound.blip(); return; } const n = +k; Sound.tone([941, 697, 770, 852][Math.ceil(n / 3)], .13, .05, 0, "sine"); Sound.tone([1336, 1209, 1336, 1477][n ? (n - 1) % 3 + 1 : 0], .13, .05, 0, "sine"); this.typed += k; if (this.typed.length < 5) return;
    if (this.typed === this.NUMBER) { this.listen(false); setTimeout(() => { this.on = false; this.end(); }, 550); } else { this.wrong = scene.time + 1.7; Sound.jingle(false); setTimeout(() => { this.typed = ""; }, 2350); }
  },
  draw(x, vw, vh) {
    const D = Dial, T = scene.time, tall = vh > vw, dial = D.step === "dial", q = D.step === "front" ? 0 : Math.min(1, (T - D.turn) / .5), back = q > .5; x.fillStyle = "rgba(20,12,44,.9)"; x.fillRect(0, 0, vw, vh);
    const w = Math.min(tall ? vw * (dial ? .66 : .74) : vw * .34, dial ? 330 : 300), cx = tall || !dial ? vw / 2 : vw * .3, cy = tall ? vh * (dial ? .315 : .48) : vh * .56; scene.glow(cx, cy, w * .9, .3, "160,235,255");
    // The box, 562 x 556, seen a little from the left: what is written follows the slope of its front. u: one pixel of the picture
    x.save(); x.translate(cx, cy + Math.sin(T * 1.8) * 3); x.scale(Math.max(.04, Math.abs(Math.cos(q * Math.PI))), 1); const u = w / 562, box = scene.img("assets/sprites/chapter-1/sensor-box-" + (back ? "back" : "front") + ".webp"), text = (s, y, z, f = 600, c = "#221836", max = 292 * u) => { x.fillStyle = c; x.font = f + " " + Math.max(9, z * u) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 0, y * u, max); };
    x.imageSmoothingEnabled = true; if (box.complete && box.naturalWidth) x.drawImage(box, -281 * u, -278 * u, w, 556 * u); x.translate(-58 * u, 0); x.transform(1, .053, 0, 1, 0, 0);
    if (!back) { text("A. THOMASI", -56, 46, 700); text("UNITN · Mesiano", 8, 34); text(t("sensorNo"), 62, 27, 500); }
    else { // the last days of the river: up and down, like a breath
      x.strokeStyle = "#7df0d0"; x.lineWidth = 2; x.beginPath(); for (let n = 0; n <= 60; n++) { const a = (n / 60 - .5) * 276 * u, b = (-81 - Math.sin(n * .5 + T * 1.4) * 32 * (1.15 - n / 85)) * u; if (n) x.lineTo(a, b); else x.moveTo(a, b); } x.stroke();
      text(t("sensorCall"), 34, 27); text("7 1875", 90, 70, 700); const mud = scene.img("assets/sprites/chapter-1/sensor-mud.webp"); if (mud.complete && mud.naturalWidth) { x.imageSmoothingEnabled = false; if (!D.dirt) { D.dirt = document.createElement("canvas"); D.dirt.width = 294; D.dirt.height = 112; const g = D.dirt.getContext("2d", { willReadFrequently: true }); g.imageSmoothingEnabled = false; for (let n = 0; n < 3; n++) g.drawImage(mud, n * 300, 0, 300, 180, n * 93, 0, 108, 112); } if (D.step === "back") x.drawImage(D.dirt, -150 * u, 18 * u, 294 * u, 112 * u); x.imageSmoothingEnabled = true; } }
    x.restore(); D.geo = [cx, cy + Math.sin(T * 1.8) * 3, u];
    if (D.auto && D.step === "back") { const q = (T - D.auto) * 1.1, a = -130 + 260 * (.5 - .5 * Math.cos(q * 5)), b = 30 + Math.min(1, q / 2.6) * 90; D.wipe(cx + (a - 58 + 30) * u, cy + (b + .053 * a) * u); } // with the keyboard the hand goes by itself
    if (!dial && D.step !== "read") { const flat = D.step === "back", i = scene.img("assets/sprites/chapter-1/jamie-" + (flat ? "palm" : "hand") + ".webp"), show = flat && !D.rub && !D.auto, h = show && !D.held ? [cx + (Math.cos(T * 4.2) * .2 - .08) * w, cy + (.2 + Math.sin(T * 8.4) * .035) * w] : D.hand || [cx + w * .3, cy + w * .34 + Math.sin(T * 3) * 6], z = Math.min(.62, w / (flat ? 430 : 520)); if (!D.held) D.lean = (D.lean || 0) * .9; /* at the start the hand shows the gesture by itself */ if (D.hand) scene.c.style.cursor = "none"; if (i.complete && i.naturalWidth) { x.save(); x.translate(h[0], h[1]); x.rotate(flat ? (D.lean || 0) * .3 : 0); if (flat && D.held) x.scale(1.04, .97); /* it presses */ x.shadowColor = "rgba(10,4,24,.5)"; x.shadowBlur = 10; x.shadowOffsetX = 6; x.shadowOffsetY = 8; if (flat) { /* the sleeve goes on, out of the picture */ x.save(); x.translate(-88 * z, -120 * z); x.scale(z, z); const g2 = x.createLinearGradient(300, 560, 450, 420); g2.addColorStop(0, "#188070"); g2.addColorStop(.4, "#25997f"); g2.addColorStop(1, "#2ca68d"); x.fillStyle = g2; x.strokeStyle = "#0e1c1c"; x.lineWidth = 3; x.beginPath(); x.moveTo(258, 554); x.lineTo(1000, 1420); x.lineTo(1500, 1378); x.lineTo(464, 488); x.closePath(); x.fill(); x.beginPath(); x.moveTo(258, 554); x.lineTo(1000, 1420); x.moveTo(464, 488); x.lineTo(1500, 1378); x.stroke(); x.restore(); } x.drawImage(i, (flat ? -88 : -40) * z, (flat ? -120 : 2) * z, i.naturalWidth * z, i.naturalHeight * z); x.restore(); } }
    const say = D.step === "front" ? "dlTurn" : D.step === "back" ? "dlRub" : dial ? (D.wrong > T ? "dlWrong" : "dlDial") : ""; D.keys = [];
    if (dial) { // the phone, with its keys
      const kh = tall ? Math.min(vh * .092, 58) : Math.min(vh * .125, 64), kw = kh * 1.45, px = tall ? vw / 2 : vw * .7, top = tall ? vh * .47 : vh * .23, pw = kw * 3 + 34, ph = kh * 4 + 74; x.fillStyle = "#1a1730"; x.strokeStyle = "#f4c542"; x.lineWidth = 2.5; x.beginPath(); x.roundRect(px - pw / 2, top, pw, ph, 16); x.fill(); x.stroke();
      x.fillStyle = "#0d2a30"; x.beginPath(); x.roundRect(px - pw / 2 + 12, top + 12, pw - 24, 40, 7); x.fill(); x.fillStyle = D.wrong > T ? "#ff8a7a" : "#9ff5dc"; x.font = "700 25px ui-monospace, monospace"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText((D.typed + "_____").slice(0, 5).split("").join(" "), px, top + 33);
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "<"].forEach((k, n) => { if (!k) return; const a = px - pw / 2 + 12 + n % 3 * (kw + 5), b = top + 62 + Math.floor(n / 3) * kh, hot = D.pressed === k && T - D.pressAt < .16; D.keys.push([k, a, b, kw, kh - 5]); x.fillStyle = hot ? "#f4c542" : "#322a5c"; x.beginPath(); x.roundRect(a, b, kw, kh - 5, 8); x.fill(); x.fillStyle = hot ? "#221836" : "#fff8e6"; x.font = "700 21px system-ui, sans-serif"; x.fillText(k === "<" ? "⌫" : k, a + kw / 2, b + kh / 2 - 2); });
    }
    if (say) { const s = t(say); x.font = "600 14px system-ui, sans-serif"; const bw = Math.min(vw - 16, x.measureText(s).width + 28), by = tall ? vh * (dial ? .092 : .135) : vh * .15; x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 1.5; x.beginPath(); x.roundRect((vw - bw) / 2, by, bw, 30, 8); x.fill(); x.stroke(); x.fillStyle = "#fff8e6"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, vw / 2, by + 16, bw - 16); }
  }
};

// Elia, Alice's friend, with his electric bike: Piazza Duomo, on the left, by the portella. He comes only after Jamie has talked to Alice, and lends it only after hearing her on the phone.
const BIKE = "assets/sprites/chapter-1/bike-alone.webp";
const elia = { id: "elia", x: 128, y: 366, sprite: "c18", size: 1.02, step: 0, dir: "right", face: true, reach: 46, stand: [144, 372], hidden: () => !G.called, wait: 2, pulse: 2,
  tick(dt) { if (!UI.busy() && (this.wait -= dt) < 0) { this.wait = 1.6 + Math.random() * 2.6; this.dir = ["right", "front", "right", "back", "left"][Math.floor(Math.random() * 5)]; this.look = Math.random() < .5; } if (!UI.busy()) barkNear(this, "bElia", 190); },
  paint(x, o, h) {
    const T = scene.time, i = scene.img(BIKE); if (!lent() && i.complete && i.naturalWidth) { const w = h * 1.02, bh = w * i.naturalHeight / i.naturalWidth, bx = o.x - w * 1.12, by = o.y - 2; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(bx + w / 2, by, w * .5, 2.5, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = true; x.drawImage(i, bx, by - bh, w, bh); if (Math.sin(T * 3) > .3) scene.glow(bx + w * .75, by - bh * .72, 5, .8, "255,245,190"); }
    const { paint, ...plain } = o; scene.body({ ...plain, step: o.look && !UI.busy() ? T * 3 : 0, moving: o.look && !UI.busy(), y: o.y }, "c18", h);
  },
  use() {
    if (G.river) return UI.say([["elia", "el10"]]); if (G.bike) return;
    const ask = () => UI.ask("elia", "el4", [["elCall", elia.call], ["elWait", () => {}]]); if (elia.met) return ask(); UI.say([["jamie", "el1"], ["elia", "el2"], ["jamie", "el3"]], () => { elia.met = true; ask(); });
  },
  // Jamie calls her back and puts her on speaker.
  call() { UI.panel = true; scene.closeup = act7.split; Sound.phone(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "ec1"], ["alice", "ec2"], ["elia", "ec3"], ["alice", "ec4"], ["elia", "ec5"], ["alice", "ec6"]], () => { scene.closeup = null; UI.say([["elia", "el5"], ["elia", "el6"], ["elia", "el7"], ["jamie", "el8"]], () => { found(); set({ bike: true }); act7.ride(); }); }); }, 2350); }
};
const lent = () => G.bike && !G.river;

// The lady of Via Mazzini and her shopping. She walks behind Jamie as far as Via San Vigilio: two fiorini, and a clue about the water.
const Bag = {
  take() { found(); set({ bags: 1 }); UI.say([["baker", "sp4"]], () => { const e = scene.def.walk; scene.target = { ...e }; }); },
  ask() { UI.say([["baker", G.bread ? "sp1" : "sp1b"], ["baker", "sp2"]], () => UI.ask("baker", "sp3", [["spYes", () => Bag.take()], ["spNo", () => UI.say([["baker", "sp5"], ["jamie", "sp5b"]], Bag.take)]])); },
  // In the first street she waits; after that she follows.
  lady(n) {
    const wait = n === 3, a = { id: "shopping", get sprite() { return G.bags === 1 ? "c25b" : "c25"; }, /* he has the basket, she has free hands */ size: .92, x: 628, y: 446, step: 0, dir: "left", face: true, reach: 58, hidden: () => wait ? G.bags === 2 || !G.called : G.bags !== 1 };
    Object.defineProperty(a, "use", { get: () => wait && !G.bags ? Bag.ask : null });
    a.tick = dt => {
      if (!G.bags) { a.dir = Math.sin(scene.time * .9) > 0 ? "left" : "front"; if (G.called && !Bag.heard && !scene.moving && !UI.busy() && scene.player.y < 480) { Bag.heard = true; scene.target = null; scene.bark(a, { toString: () => t(CHATTER.bShopping[0]) }, 4); } /* he hears her and stops */ if (G.called) barkNear(a, "bShopping", 420); return; } if (G.bags !== 1) return; const p = scene.player;
      if (a.on !== scene.arrived) { a.on = scene.arrived; a.t = 0; if (!wait) { a.x = p.x + 26; a.y = Math.min(526, p.y + 3); } } a.t += dt; const h = scene.scale(p.y), dx = p.x + h * .5 - a.x, dy = p.y + 2 - a.y, d = Math.hypot(dx, dy), v = Math.min(d, (46 + h * 1.2) * dt); a.moving = d > h * .3 && !UI.busy(); if (a.moving) { a.x += dx / d * v; a.y += dy / d * v; a.step += dt * 9; a.dir = Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? "left" : "right") : dy < 0 ? "back" : "front"; }
      if (UI.busy() || scene.moving || a.t < .25) return; if (n === 5 && !Bag.told) { Bag.told = true; const go = scene.target; UI.say([["baker", "sp6"], ["jamie", "sp7"], ["baker", "sp8"]], () => { scene.target = go; }); }
      if (n === 7) { scene.target = null; UI.say([["baker", "sp9"], ["jamie", "sp10"], ["baker", "sp11"], ["baker", "sp12"], ["jamie", "sp13"], ["baker", "sp14"]], () => { pay(2); found(); set({ bags: 2 }); scene.target = { ...scene.def.walk }; }); }
    }; return a;
  },
  // Her basket in Jamie's hand: it hangs from the handle and swings with his steps.
  over(x, s) {
    if (G.bags !== 1 || s.full) return; const i = s.img("assets/sprites/chapter-1/basket.webp"); if (!i.complete || !i.naturalWidth) return; const p = s.player, h = s.scale(p.y), side = p.dir === "left" ? -1 : p.dir === "right" ? 1 : 0, bh = h * .34, bw = bh * 74 / 112, sway = p.moving ? Math.sin(p.step * 2) : 0;
    x.save(); x.imageSmoothingEnabled = true; x.translate(p.x + (side ? side * h * .07 : p.dir === "back" ? -h * .2 : h * .2), p.y - h * .36); x.rotate(sway * .07); if (side < 0) x.scale(-1, 1); x.drawImage(i, -bw / 2, -bh * .05, bw, bh); x.restore();
  }
};
