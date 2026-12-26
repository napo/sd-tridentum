// Scene 7: the phone call to Mesiano, the ride along the Fersina, the river that stops. End of chapter 1.
const Ride = {
  // The road on the three aerial views (1180 x 340), from the notes drawn by hand on the first prototype.
  PATHS: [[[185, 73], [255, 87], [325, 88], [395, 89], [465, 90], [535, 92], [605, 92], [675, 92], [745, 93], [815, 100], [847, 127], [862, 172], [853, 217], [858, 262], [872, 325]], [[634, 30], [623, 90], [606, 130], [582, 170], [567, 210], [544, 250], [533, 290], [528, 330]], [[524, 30], [504, 90], [481, 130], [443, 170], [417, 210], [413, 250], [400, 300]]],
  on: false, n: 0, d: 0, v: 0, push: 0, fade: 0, end: null, last: 0, cam: null, life: [],
  start(end) { Object.assign(this, { on: true, n: 0, d: 0, v: 40, push: 0, fade: 1, end, last: performance.now(), cam: null }); this.flock(); UI.panel = true; scene.closeup = Ride.draw; Sound.music("travel"); this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  // Who lives on the river, on the three views: kind, place on the water, when it takes off (part of the road done). The dipper is the last to leave.
  LIFE: [[["mallard", 545, 205, .5], ["duck", 585, 222, .53], ["mallard", 500, 236, .56], ["fish", 470, 270, 0], ["fish", 500, 285, 0], ["fish", 620, 180, 0]], [["heron", 455, 118, .16], ["duck", 372, 190, .5], ["mallard", 340, 214, .53], ["fish", 420, 150, 0], ["fish", 330, 240, 0]], [["mallard", 372, 70, .1], ["heron", 268, 150, .3], ["dipper", 226, 182, .66], ["fish", 300, 118, 0], ["fish", 190, 220, 0]]],
  flock() { this.life = this.LIFE[this.n].map(([kind, x, y, p], i) => ({ kind, x, y, p, i, t: -1 })); },
  len(k) { let l = 0; const P = this.PATHS[k]; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; },
  at(k, d) { const P = this.PATHS[k]; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l || i === P.length - 1) { const q = Math.min(1, Math.max(0, d / l)), dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1]; return [P[i - 1][0] + dx * q, P[i - 1][1] + dy * q, Math.abs(dx) > Math.abs(dy)]; } d -= l; } },
  update(dt) {
    this.push = Math.max(0, this.push - dt * .9); const L = this.len(this.n), goal = 58 + this.push * 95; this.v += (goal - this.v) * Math.min(1, dt * 3); this.d += this.v * dt * (this.n ? .62 : 1);
    for (const q of this.life) { if (q.kind !== "fish" && q.t < 0 && (this.d / L > q.p || (this.push > .8 && this.d / L > q.p - .2 && q.kind !== "dipper"))) { q.t = 0; Sound.bird(); } if (q.t >= 0) q.t += dt; }
    this.fade = this.d > L - 26 ? Math.min(1, this.fade + dt * 2.4) : Math.max(0, this.fade - dt * 2.4); Sound.stream(.35 + this.n * .2);
    if (this.d >= L + 6 && this.fade >= 1) { if (this.n < 2) { this.n++; this.d = 0; this.cam = null; this.flock(); } else { this.on = false; this.listen(false); scene.closeup = null; UI.panel = false; this.end(); } }
  },
  listen(on) { if (!this.tap) { this.ring = () => { this.push = 1; Sound.ding(); }; this.tap = e => { if (!(e.target.closest && e.target.closest("button"))) this.ring(); }; this.key = e => { if ([" ", "enter", "e", "arrowright", "arrowdown", "arrowup", "d", "s", "w"].includes(e.key.toLowerCase())) { e.preventDefault(); if (!e.repeat) this.ring(); } }; } const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key); },
  // One animal: on the water it swims or waits, then it takes off, over the road or, the dipper, low along the river. The sheets look to the left.
  animal(x, q, k, wantY) {
    const T = scene.time + q.i * 1.7, name = { mallard: "bird-mallards", duck: "bird-mallards", heron: "bird-heron", dipper: "bird-dipper", fish: "fish-barbel" }[q.kind], i = scene.img("assets/sprites/chapter-1/" + name + ".webp"); if (!i.complete || !i.naturalWidth) return; const f4 = v => Math.floor(T * v) % 4, cell = i.naturalWidth / 4; let col, row, ch = cell, size, px = q.x, py = q.y, flip = false, t = q.t;
    if (q.kind === "fish") { const d = Math.sin(T * .35) * 16; x.save(); x.translate((px + d) * k - this.cam, (py - d * .6) * k - wantY); x.rotate(-.6 + Math.sin(T * 2) * .06); if (Math.cos(T * .35) > 0) x.scale(-1, 1); x.globalAlpha = .42; const w = 21 * k; x.drawImage(i, f4(4) * cell, 0, cell, i.naturalHeight, -w / 2, -w * .95, w, w * 1.9); x.restore(); x.globalAlpha = 1; return; }
    if (t > 7) return;
    if (q.kind === "heron") { size = 74; if (t < 0) { row = 0; col = f4(1); } else if (t < .56) { row = 1; col = Math.min(3, Math.floor(t / .14)); py -= Math.max(0, t - .3) * 30; } else { const u = t - .56; row = 2; col = f4(5); flip = true; px += u * 52; py -= 8 + u * 24; } }
    else if (q.kind === "dipper") { size = 34; if (t < 0) { row = 0; col = [0, 1, 2, 0, 3, 3][Math.floor(T * 2.4) % 6]; } else { row = 1; col = f4(14); px -= t * 88; py += t * 34 - Math.sin(Math.min(1, t * 3) * Math.PI) * 5; } const w = size * k; x.drawImage(i, 0, cell * .7, cell, cell * .3, q.x * k - this.cam - w / 2, q.y * k - wantY - w * .28, w, w * .3); }
    else { size = 42; const base = q.kind === "duck" ? 1 : 0; if (t < 0) { row = base; col = f4(3); px += Math.sin(T * .5) * 7; } else { row = 2 + base; col = f4(11); flip = true; px += t * 78; py -= t * 40 + Math.sin(T * 5) * 1.5; } }
    const w = size * k, foot = q.kind === "heron" ? .84 : q.kind === "dipper" ? .98 : .72; x.save(); x.translate(px * k - this.cam, py * k - wantY); if (flip) x.scale(-1, 1); x.imageSmoothingEnabled = true; x.drawImage(i, col * cell, row * ch, cell, ch, -w / 2, -w * foot, w, w); x.restore();
  },
  draw(x, vw, vh) {
    const R = Ride, S = "assets/sprites/chapter-1/", bg = scene.img(P + "ride/fersina-" + (R.n + 1) + ".webp"), k = Math.max(vh / 340, vw / 1180) * (R.n ? 1 : 1.12), W = 1180 * k, H = 340 * k, [a, b, side] = R.at(R.n, R.d), want = Math.max(0, Math.min(W - vw, a * k - vw * (vh > vw && R.n ? .84 : .5))), wantY = Math.max(0, Math.min(H - vh, b * k - vh * .55)); R.cam = R.cam === null ? want : R.cam + (want - R.cam) * .08;
    x.fillStyle = "#120e24"; x.fillRect(0, 0, vw, vh); if (bg.complete && bg.naturalWidth) x.drawImage(bg, -R.cam, -wantY, W, H); const px = a * k - R.cam, py = b * k - wantY;
    for (const q of R.life) R.animal(x, q, k, wantY);
    const f = 1 + Math.floor(scene.time * (5 + R.v / 14)) % 3, i = scene.img(S + "bike-" + (side ? "side-" : "front-") + f + ".webp"), h = (side ? 60 : 52 + 22 * Math.min(1, R.d / R.len(R.n))) * Math.min(1.5, k); if (i.complete && i.naturalWidth) { const w = h * i.naturalWidth / i.naturalHeight, up = Math.abs(Math.sin(scene.time * 16)) * 1.2; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(px, py, side ? w * .36 : w * .3, h * .05, 0, 0, 7); x.fill(); scene.glow(px + (side ? w * .5 : 0), py - h * (side ? .4 : .12), h * .45, .5, "255,230,160"); x.drawImage(i, px - w / 2, py - h - up, w, h); }
    if (R.push > .5) { x.fillStyle = "#fff3b8"; x.font = "700 16px system-ui, sans-serif"; x.textAlign = "center"; x.fillText(t("ding"), Math.max(50, Math.min(vw - 50, px)), py - h - 16 - (1 - R.push) * 20); }
    const text = t("rideHelp"); x.font = "600 13px system-ui, sans-serif"; const bw = x.measureText(text).width + 26; x.fillStyle = "rgba(20,16,42,.9)"; x.beginPath(); x.roundRect((vw - bw) / 2, vh - 44, bw, 30, 8); x.fill(); x.fillStyle = "#fff8e6"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, vw / 2, vh - 28); if (R.fade) { x.fillStyle = "rgba(13,11,26," + R.fade + ")"; x.fillRect(0, 0, vw, vh); }
  }
};

const act7 = {
  wait: 0,
  // In Piazza Fiera, a moment after the choice, Jamie calls. If the page was closed on the way, the ride starts again.
  tick(dt, s) { if (!G.choice || G.river || s.moving || UI.busy() || runner.path || open) { this.wait = 1.2; return; } if ((this.wait -= dt) > 0) return; this.wait = 1.2; G.called ? act7.ride() : act7.call(); },
  call() {
    scene.eyes = false; hud(); scene.closeup = act7.split; UI.panel = true; Sound.phone(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "cl1"], ["alice", "cl2"], ["jamie", "cl3"], ["alice", "cl4"], ["alice", "cl5"], ["jamie", "cl6"], ["alice", "cl7"], ["alice", "cl8"], ["alice", "cl9"], ["salvanel", "cl10"]], () => { scene.closeup = null; found(); set({ called: true }); act7.ride(); }); }, 2300);
  },
  // Two places at once, cut by a slanted line. Whoever speaks is in the light.
  split(x, vw, vh) {
    const who = UI.queue.length ? UI.queue[0][0] : "", tall = vh > vw, S = "assets/sprites/chapter-1/", half = (mine, plate, focus, man, tint) => {
      x.save(); x.beginPath(); if (tall) { const y0 = vh * .56, y1 = vh * .5; if (mine) { x.moveTo(0, y0); x.lineTo(vw, y1); x.lineTo(vw, vh); x.lineTo(0, vh); } else { x.moveTo(0, 0); x.lineTo(vw, 0); x.lineTo(vw, y1); x.lineTo(0, y0); } } else { const a = vw * .54, b = vw * .46; if (mine) { x.moveTo(0, 0); x.lineTo(a, 0); x.lineTo(b, vh); x.lineTo(0, vh); } else { x.moveTo(a, 0); x.lineTo(vw, 0); x.lineTo(vw, vh); x.lineTo(b, vh); } } x.closePath(); x.clip();
      const ox = tall || mine ? 0 : vw * .44, oy = tall && mine ? vh * .48 : 0, w = tall ? vw : vw * .56, h = tall ? vh * .58 : vh, i = scene.img(plate); if (i.complete && i.naturalWidth) { const k = Math.max(w / i.naturalWidth, h / i.naturalHeight) * 1.25, iw = i.naturalWidth * k, ih = i.naturalHeight * k; x.drawImage(i, ox + Math.min(0, Math.max(w - iw, w / 2 - focus[0] * iw)), oy + Math.min(0, Math.max(h - ih, h / 2 - focus[1] * ih)), iw, ih); } x.fillStyle = tint; x.fillRect(ox - 4, oy, w + 8, h);
      const p = scene.img(S + man + "-phone.webp"), lit = who === man || !who || (who === "salvanel" && mine), mh = tall ? vh * (mine ? .42 : .4) : vh * .76, mw = p.naturalWidth ? mh * p.naturalWidth / p.naturalHeight : 0, cx = ox + w * (tall ? (mine ? .34 : .64) : (mine ? .44 : .56)), my = (tall && !mine ? vh * .56 : vh) - mh * (mine ? .95 : .985) + 3 + Math.sin(scene.time * 2 + (mine ? 0 : 2)) * 2; if (lit) scene.glow(cx, my + mh * .4, mh * .7, .4, "255,230,170"); if (mw) x.drawImage(p, cx - mw / 2, my, mw, mh);
      if (mine) { const d = scene.img("assets/sprites/chapter-1/face-salvanel.webp"); if (d.complete && d.naturalWidth) { const z = mh * .24; x.drawImage(d, cx - mw * .5 - z * .75, vh - z, z, z); } } if (!lit) { x.fillStyle = "rgba(14,8,34,.5)"; x.fillRect(ox - 4, oy, w + 8, h); } x.restore(); };
    half(true, "assets/plates/piazza-fiera-ring.webp", [.5, .4], "jamie", "rgba(20,10,50,.25)"); half(false, P + "ride/riverside.webp", [.66, .55], "alice", "rgba(20,10,50,.2)");
    x.strokeStyle = "#f4c542"; x.lineWidth = 5; x.beginPath(); if (tall) { x.moveTo(0, vh * .56); x.lineTo(vw, vh * .5); } else { x.moveTo(vw * .54, 0); x.lineTo(vw * .46, vh); } x.stroke();
    if (!who) { x.fillStyle = "rgba(20,16,42,.9)"; x.beginPath(); x.roundRect(vw / 2 - 70, vh * .5 - 17, 140, 34, 9); x.fill(); x.fillStyle = "#fff8e6"; x.font = "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t("ringing"), vw / 2 + Math.sin(scene.time * 50) * (Math.sin(scene.time * 5) > 0 ? 1.5 : 0), vh * .5); }
  },
  ride() { Ride.start(act7.arrive); },
  // The riverside: Alice comes down the stairs, the water runs. Then it stops.
  still: false, came: 0, gone: 0,
  arrive() {
    const wide = scene.vw > scene.vh; act7.still = false; act7.came = scene.time; scene.full = { src: P + "ride/riverside.webp", from: wide ? [.5, .5, 1.08] : [.62, .5, 1], to: wide ? [.52, .56, 1.12] : [.56, .5, 1], secs: 6, up: true, over: act7.bank }; Sound.music("water"); Sound.stream(1); const g = GUIDE.fersina;
    UI.say([["alice", "ar1"], ["jamie", "ar2"], ["alice", "ar3"], ...g.it.map((v, i) => ["guide", [v, g.en[i]]]), ["alice", "ar4"], ["salvanel", "ar5"]], () => {
      UI.panel = true; act7.still = true; act7.gone = scene.time; Sound.bird(); scene.full = { src: P + "ride/riverside.webp", from: scene.full.to, to: wide ? [.3, .74, 1.6] : [.27, .6, 1.15], secs: 2.4, up: true, over: act7.bank }; Sound.music(null); Sound.hush(); setTimeout(() => { UI.panel = false; UI.say([["jamie", "ar6"], ["alice", "ar7"]], () => { found(); set({ river: true, end: true, guide: G.guide.includes("fersina") ? G.guide : [...G.guide, "fersina"] }); setTimeout(() => panel("end"), 1400); }); }, 2200); });
  },
  bank(x, at, w) {
    const T = scene.time, S = "assets/sprites/chapter-1/", spr = (n, u, v, h) => { const i = scene.img(S + n + ".webp"); if (!i.complete || !i.naturalWidth) return; const [a, b] = at(u, v), hh = h * w, ww = hh * i.naturalWidth / i.naturalHeight; x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(a, b, ww * .36, hh * .05, 0, 0, 7); x.fill(); x.drawImage(i, a - ww / 2, b - hh, ww, hh); };
    for (let i = 0; i < 46; i++) { const p = (i * .618) % 1, q = act7.still ? 0 : (T * .11 + i * .37) % 1, u = .1 + p * .2 + q * .17 * (.4 + p), v = .56 + p * .36 + q * .05, [a, b] = at(u, v); if (act7.still) { if (i % 3) continue; x.fillStyle = "rgba(190,215,255,.16)"; x.fillRect(a, b, w * .05, 1.5); } else { x.fillStyle = "rgba(225,240,255," + (.55 * Math.sin(q * Math.PI)).toFixed(2) + ")"; x.fillRect(a, b, w * (.012 + p * .014), Math.max(1.5, w * .0016)); } }
    { const i = scene.img(S + "bird-dipper.webp"), q = act7.still ? T - act7.gone : -1, c = i.naturalWidth / 4, z = w * .062, [a, b] = at(.3, .8); if (c) { x.imageSmoothingEnabled = true; x.drawImage(i, 0, c * .7, c, c * .3, a - z / 2, b - z * .28, z, z * .3); const f = q < 0 ? [0, 1, 2, 0, 3, 3][Math.floor(T * 2.4) % 6] : Math.floor(T * 14) % 4; if (q < 3) x.drawImage(i, f * c, q < 0 ? 0 : c, c, c, a - z / 2 - Math.max(0, q) * w * .13, b - z * .98 - Math.max(0, q) * w * .05, z, z); } } // the dipper lives only on clean, running water
    spr("sensor-placed", .45, .84, .15); const c = Math.min(1, Math.max(.34, .34 + (T - act7.came) / 6)), st = Math.floor(c * 11) / 11, f = c < 1 ? 1 + Math.floor(T * 6) % 3 : 1; spr("alice-front-" + f, .735 - .06 * st, .29 + .36 * st, .12 + .05 * st); spr("jamie-back-1", .57, .93, .19); spr("salvanel-back-1", .655, .95, .115);
  }
};
