// The ring of the Disfida in Piazza Fiera: benches, flags, the paving of the circle and the pot. The square itself is an empty plate.
// The ring is there only in chapter 1, from the rehearsal until Jamie reaches the river. After that evening, and in every other scene,
// the square is free: nothing is drawn, nothing is in the way, nobody plays the drums.
const Ring = {
  SQUARE: "assets/plates/piazza-fiera-clean.webp", S: "assets/sprites/chapter-1/",
  // In units of the world (960 x 540): left, top, width, height, and the line on the ground that says who is in front.
  PIECES: [["back", 259.2, 261, 442.8, 130.8, 0], ["left", 259.2, 336.6, 177.6, 52.2, 384], ["right", 518.4, 329.4, 185.4, 61.8, 384]],
  POT: { src: "assets/sprites/chapter-1/pot-boiling.webp", x: 477, y: 346, body: 34 }, // four moments, 260 x 300 each; the pot itself is 218 wide, and its rim is at the waist of who stirs
  on: () => !G.river && !G.ch2, off: () => !Ring.on(),
  src: n => Ring.S + "fiera-ring-" + n + ".webp",
  files: () => [Ring.SQUARE, Ring.POT.src, ...Ring.PIECES.map(p => Ring.src(p[0]))],
  layers: () => Ring.PIECES.map(([n, x, top, w, h, y]) => ({ src: Ring.src(n), x, top, w, h, y, hidden: Ring.off })).concat({ src: Ring.POT.src, y: Ring.POT.y, hidden: Ring.off, draw: c => Ring.pot(c, Ring.POT.x, Ring.POT.y, Ring.POT.body) }),
  // The pot on its fire: the middle of the feet, the ground, how wide the pot is.
  pot(c, cx, base, body) {
    const i = scene.img(Ring.POT.src), w = body * 260 / 218, h = w * 300 / 260, T = scene.time; if (!i.complete || !i.naturalWidth) return; scene.glow(cx, base - h * .08, body * .9, .5 + Math.sin(T * 9) * .06 + Math.sin(T * 23) * .04, "255,140,60");
    c.fillStyle = "rgba(10,5,30,.35)"; c.beginPath(); c.ellipse(cx, base - h * .04, body * .5, body * .1, 0, 0, 7); c.fill(); c.drawImage(i, Math.floor(T * 5) % 4 * 260, 0, 260, 300, cx - w * 118 / 260, base - h, w, h);
  },
  // Where one cannot walk: the pot, the rope, the benches. The way in is between the two benches in front.
  solids: () => [{ x: 477, y: 342, rx: 22, ry: 7 }, { x: 190, y: 450, rx: 150, ry: 12 }, { x: 394, y: 377, rx: 45, ry: 9 }, { x: 560, y: 377, rx: 43, ry: 9 }, { x: 318, y: 358, rx: 56, ry: 21 }, { x: 645, y: 358, rx: 56, ry: 21 }].map(o => ({ ...o, hidden: Ring.off })),
  // The square behind the close-up games of the Disfida, with the same ring: a part (x, y, w, h of the world) drawn to fill a rectangle.
  view(c, [a, b, w, h], X, Y, W, H, pot = true) {
    const s = scene.img(Ring.SQUARE), kx = W / w, ky = H / h; if (!s.complete || !s.naturalWidth) return; const u = s.naturalWidth / 960; c.imageSmoothingEnabled = true; c.save(); c.beginPath(); c.rect(X, Y, W, H); c.clip(); c.drawImage(s, a * u, b * u, w * u, h * u, X, Y, W, H);
    if (Ring.on()) for (const [n, x, top, pw, ph] of Ring.PIECES) { const i = scene.img(Ring.src(n)); if (i.complete && i.naturalWidth) c.drawImage(i, X + (x - a) * kx, Y + (top - b) * ky, pw * kx, ph * ky); } if (Ring.on() && pot) Ring.pot(c, X + (Ring.POT.x - a) * kx, Y + (Ring.POT.y - b) * ky, Ring.POT.body * kx); c.restore();
  }
};
