// Walking scenes: characters seen from behind move along a path drawn on a plate.
// Usage: const w = new Walk(canvas, ROUTE, {onStage, onEnd}); w.start();
class Walk {
  constructor(canvas, route, opts = {}) {
    this.c = canvas; this.x = canvas.getContext("2d"); this.route = route; this.opts = opts;
    this.stage = 0; this.p = 0; this.clock = 0; this.view = "jamie"; this.running = false; this.done = false;
    this.seconds = opts.seconds || 4; this.last = 0; this.plates = {}; this.sprites = {};
    for (const n of ["jamie-back", "dog-right", "salvanel-back"])
      this.sprites[n] = [1, 2, 3].map(k => this.sprite("assets/sprites/walk/" + n + "-" + k + ".webp"));
    this.load(0); this.load(1);
    const loop = now => { const dt = Math.min(.05, (now - this.last) / 1000 || 0); this.last = now; this.tick(dt); this.draw(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  // Tint the sprite once, so it belongs to the dusk light of the plates.
  sprite(src) {
    const o = document.createElement("canvas"), i = new Image();
    i.onload = () => { o.width = i.naturalWidth; o.height = i.naturalHeight; const g = o.getContext("2d");
      g.drawImage(i, 0, 0); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(52,34,96,.30)"; g.fillRect(0, 0, o.width, o.height); };
    i.src = src; return o;
  }
  load(k) { if (this.route[k] && !this.plates[k]) { const i = new Image(); i.src = this.route[k].plate; this.plates[k] = i; } return this.plates[k]; }
  start() { this.running = true; this.announce(); }
  pause(on) { this.running = !on; }
  setView(v) { this.view = v; }
  announce() { if (this.opts.onStage) this.opts.onStage(this.stage, this.route[this.stage]); }
  go(k) { this.stage = k; this.p = 0; this.done = false; this.load(k); this.load(k + 1); this.announce(); }
  skip() {
    if (this.stage < this.route.length - 1) return this.go(this.stage + 1);
    if (!this.done) { this.done = true; this.p = 1; if (this.opts.onEnd) this.opts.onEnd(); }
  }
  tick(dt) {
    const i = this.plates[this.stage];
    if (!this.running || this.done || !i || !i.complete) return; // wait for slow connections
    this.clock += dt; this.p += dt / this.seconds; if (this.p >= 1) this.skip();
  }
  at(s, p) { const f = Math.max(0, Math.min(1, p)) * (s.path.length - 1), a = Math.floor(f), b = Math.min(a + 1, s.path.length - 1), r = f - a;
    return [s.path[a][0] + (s.path[b][0] - s.path[a][0]) * r, s.path[a][1] + (s.path[b][1] - s.path[a][1]) * r]; }
  height(s, y) { return Math.max(24, .85 * s.door[1] * Math.max(.18, (y - 255) / Math.max(40, s.door[0] - 255))) * (s.boost ? 1 + .32 * Math.max(0, (y - 380) / 148) : 1); }
  put(img, px, py, h, flip) {
    if (!img.width) return; const x = this.x, w = h * img.width / img.height;
    x.fillStyle = "rgba(10,5,30,.38)"; x.beginPath(); x.ellipse(px, py + 2, w * .36, Math.max(2, h * .04), 0, 0, 7); x.fill();
    x.save(); x.translate(px, py); if (flip) x.scale(-1, 1); x.drawImage(img, -w / 2, -h, w, h); x.restore();
  }
  draw() {
    const x = this.x, s = this.route[this.stage], bg = this.plates[this.stage];
    if (!bg || !bg.complete || !bg.naturalWidth) return;
    const magic = this.view === "salvanel", step = this.running && !this.done ? Math.floor(this.clock * 7) % 3 : 0;
    x.drawImage(bg, 0, 0, 960, 540);
    if (magic) { x.fillStyle = "rgba(10,60,90,.38)"; x.fillRect(0, 0, 960, 540); this.prints(s); }
    const p = this.p * .7, [cx, y] = this.at(s, p), [nx] = this.at(s, p + .08), h = this.height(s, y);
    const pet = this.sprites[magic ? "salvanel-back" : "dog-right"][step];
    this.put(this.sprites["jamie-back"][step], cx, y, h);
    this.put(pet, cx - h * .52, y + h * .03, h * (magic ? .44 : .34), !magic && nx < cx - 1);
    for (const r of s.front) { x.drawImage(bg, r[0] * bg.naturalWidth / 960, r[1] * bg.naturalHeight / 540, r[2] * bg.naturalWidth / 960, r[3] * bg.naturalHeight / 540, ...r);
      if (magic) { x.fillStyle = "rgba(10,60,90,.38)"; x.fillRect(...r); } }
  }
  // Wet prints only the Salvanèl can see.
  prints(s) {
    const x = this.x; x.save(); x.globalCompositeOperation = "lighter";
    for (let k = 0; k < 11; k++) { const [px, y] = this.at(s, .06 + k * .088), h = this.height(s, y), r = h * .055, a = .45 + .3 * Math.sin(this.clock * 3 - k * .7);
      x.fillStyle = "rgba(110,225,255," + a.toFixed(2) + ")"; x.beginPath(); x.ellipse(px + (k % 2 ? 1 : -1) * h * .07 + h * .22, y, r, r * .55, 0, 0, 7); x.fill(); }
    x.restore();
  }
}
