// Minigame of scene 2: carry the bowl of milk to the door step without spilling it. It cannot be lost.
const Bowl = {
  LAST: 8, on: false, placed: false, t: 0, tilt: 0, speed: 0, milk: 1, push: 0, keys: 0, drops: [], end: null, last: 0,
  start(end) { Object.assign(this, { on: true, placed: false, licked: false, t: 0, tilt: 0, speed: 0, milk: 1, push: 0, keys: 0, drops: [], end, last: performance.now() }); UI.panel = true; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  update(dt) {
    this.t += dt; const force = this.push || this.keys, w = Math.sin(this.t * 1.7) + Math.sin(this.t * 2.9 + 1);
    this.speed += (this.tilt * 1.1 + w * .55 * Math.min(1, this.t / 1.5) + force * 3) * dt; this.speed *= 1 - 1.3 * dt; this.tilt += this.speed * dt; if (Math.abs(this.tilt) > .7) { this.tilt = Math.sign(this.tilt) * .7; this.speed = 0; }
    if (Math.abs(this.tilt) > .27 && this.milk > .15) { this.milk = Math.max(.15, this.milk - dt * .32 * Math.abs(this.tilt)); if (Math.random() < dt * 40) this.drops.push({ side: Math.sign(this.tilt), t: 0, v: Math.random() }); if (Math.random() < dt * 9) Sound.drip(); }
    for (const d of this.drops) d.t += dt; this.drops = this.drops.filter(d => d.t < .8);
    if (this.t >= this.LAST) { this.on = false; this.placed = true; this.tilt = 0; this.drops = []; this.listen(false); UI.panel = false; Sound.shutter(); this.end(this.milk < .7); }
  },
  listen(on) {
    if (!this.down) {
      this.down = e => { if (e.target.closest && e.target.closest("button")) return; this.push = e.clientX < innerWidth / 2 ? -1 : 1; }; this.up = () => this.push = 0;
      this.key = e => { const k = { arrowleft: -1, a: -1, arrowright: 1, d: 1 }[e.key.toLowerCase()]; if (!k) return; e.preventDefault(); if (e.type === "keydown") this.keys = k; else if (this.keys === k) this.keys = 0; };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.down); f("pointerup", this.up); f("pointercancel", this.up); f("keydown", this.key); f("keyup", this.key);
  },
  // Drawn over the picture of the door. at(u, v) gives a point of the picture, w is its width on screen.
  draw(x, at, w, W, H) {
    const B = Bowl, p = B.placed ? 1 : B.on ? Math.min(1, B.t / B.LAST) : 0, q = Math.max(0, (p - .74) / .26), e = q * q * (3 - 2 * q), [sx, sy] = at(409 / 960, 472 / 540), near = Math.min(w * .15, W * .54), size = near + (w * .060 - near) * e, cx = W / 2 + (sx - W / 2) * e, cy = H * .62 + (sy - H * .62) * e, h = size * .8, foot = cy + h * .5;
    // his hands hold it until it is on the step
    const hands = scene.img(Crock.S + "hands.webp"), away = Math.max(0, (e - .55) / .45); if (!B.placed && hands.complete && hands.naturalWidth && away < 1) { const hw = size * 1.62, hh = hw * 344 / 436, y = foot - hh * .43 + away * H * .6; x.save(); x.translate(cx, foot); x.rotate(B.tilt * .35); x.translate(-cx, -foot); x.imageSmoothingEnabled = false; x.drawImage(hands, cx - hw / 2, y, hw, hh); if (y + hh < H + 40) x.drawImage(hands, 0, 340, 436, 3, cx - hw / 2, y + hh - 1, hw, H + 40 - y - hh); x.restore(); }
    else if (B.placed) { x.fillStyle = "rgba(30,10,20,.4)"; x.beginPath(); x.ellipse(cx + size * .06, foot, size * .36, size * .05, 0, 0, 7); x.fill(); }
    Crock.put(x, "milk", B.licked ? 4 : B.milk > .82 ? 0 : B.milk > .5 ? 1 : B.milk > .25 ? 2 : 3, cx, foot, size, B.tilt);
    x.fillStyle = "#fbf5e2"; for (const d of B.drops) { const r = size * (.012 + d.v * .016); x.beginPath(); x.arc(cx + d.side * (size * .46 + d.t * size * .35 * (1 + d.v)), cy - h * .1 + d.t * d.t * size * 2.4, r, 0, 7); x.fill(); }
    if (!B.on) return;
    const u = Math.min(W, H) / 100, bw = Math.min(W * .5, u * 70), y = H * .2, a = B.tilt / .7; x.fillStyle = "rgba(20,16,42,.85)"; x.beginPath(); x.roundRect(W / 2 - bw / 2 - u * 2, y - u * 4, bw + u * 4, u * 13, u * 1.5); x.fill(); x.fillStyle = "#3a3160"; x.fillRect(W / 2 - bw / 2, y + u * 4, bw, u * 2); x.fillStyle = "#7fd48a"; x.fillRect(W / 2 - bw * .19, y + u * 4, bw * .38, u * 2); x.fillStyle = Math.abs(B.tilt) > .27 ? "#ff6b5e" : "#fff8e6"; x.fillRect(W / 2 + a * bw / 2 - u * .7, y + u * 3, u * 1.4, u * 4);
    x.fillStyle = "#fff8e6"; x.font = "600 " + u * 3.2 + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t("bowl"), W / 2, y);
    x.font = "700 " + u * 9 + "px system-ui, sans-serif"; for (const k of [-1, 1]) { x.globalAlpha = (B.push || B.keys) === k ? 1 : .55; x.fillText(k < 0 ? "◀" : "▶", W / 2 + k * (W / 2 - u * 9), H * .55); } x.globalAlpha = 1;
  }
};
