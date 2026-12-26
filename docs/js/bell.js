// Scene 3: ring the Salvanèl's bell when the circle closes on it. Three good strokes, no way to lose.
const Bell = {
  on: false, r: 0, hits: 0, tries: 0, flash: 0, good: false, step: null, end: null, last: 0, swing: 0,
  start(step, end) { Object.assign(this, { on: true, r: 92, hits: 0, tries: 0, flash: 0, swing: 0, step, end, last: performance.now() }); UI.panel = true; scene.closeup = Bell.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  update(dt) { this.r -= dt * (46 + this.hits * 8); if (this.r < 8) this.r = 92; this.flash = Math.max(0, this.flash - dt * 2.5); this.swing = Math.max(0, this.swing - dt * 1.6); },
  ring() {
    if (!this.on || this.flash > .55) return; this.tries++; this.good = Math.abs(this.r - 30) < 11 || this.tries >= 6; this.flash = 1; this.swing = 1; this.r = 92; Sound.jingle(this.good);
    if (!this.good) return; this.hits++; this.step(this.hits); if (this.hits === 3) { this.on = false; this.listen(false); setTimeout(() => { scene.closeup = null; UI.panel = false; this.end(); }, 900); }
  },
  listen(on) { if (!this.tap) { this.tap = e => { if (!(e.target.closest && e.target.closest("button"))) this.ring(); }; this.key = e => { if (!e.repeat && [" ", "enter", "e"].includes(e.key.toLowerCase())) { e.preventDefault(); this.ring(); } }; } const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key); },
  draw(x, vw, vh) {
    const B = Bell, cx = vw / 2, cy = vh * .34; x.fillStyle = "rgba(20,16,42,.72)"; x.beginPath(); x.roundRect(cx - 104, cy - 116, 208, 226, 16); x.fill();
    x.fillStyle = "#fff8e6"; x.font = "600 13px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t("bell"), cx, cy - 102); x.save(); x.translate(cx, cy - 26); x.rotate(Math.sin(scene.time * 26) * .3 * B.swing);
    x.fillStyle = "#e8b62f"; x.strokeStyle = "#5b3d0c"; x.lineWidth = 2.5; x.beginPath(); x.arc(0, 26, 22, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-15, 32); x.lineTo(15, 32); x.stroke(); x.fillStyle = "#5b3d0c"; x.beginPath(); x.arc(0, 38, 3.4, 0, 7); x.fill(); x.fillStyle = "rgba(255,250,220,.7)"; x.fillRect(-12, 14, 6, 6); x.strokeStyle = "#5b3d0c"; x.beginPath(); x.arc(0, 1, 5, 0, 7); x.stroke(); x.restore();
    x.strokeStyle = "rgba(127,212,138,.9)"; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, 30, 0, 7); x.stroke(); if (B.on) { x.strokeStyle = Math.abs(B.r - 30) < 11 ? "#fff8e6" : "#8fd8ff"; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, B.r, 0, 7); x.stroke(); }
    if (B.flash) { x.globalAlpha = B.flash * .6; x.strokeStyle = B.good ? "#ffe9a0" : "#9a93b8"; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, 34 + (1 - B.flash) * 60, 0, 7); x.stroke(); x.globalAlpha = 1; }
    for (let i = 0; i < 3; i++) { x.fillStyle = i < B.hits ? "#f4c542" : "#3a3160"; x.beginPath(); x.arc(cx - 22 + i * 22, cy + 96, 6, 0, 7); x.fill(); }
  }
};
