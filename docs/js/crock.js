// The bowls and what they rest on. Three bowls, never mixed up: Orsola's (walnut), the one for the milk (country clay), the one with the painted flower (Via Mazzini).
// Every picture is one row of cells made by prototypes/bowls.py. W, H: a cell; w: how wide the thing is in it; base: its foot.
const Crock = {
  S: "assets/sprites/bowls/", ART: { orsola: { W: 350, H: 250, w: 293, base: 243 }, milk: { W: 350, H: 250, w: 269, base: 243 }, flower: { W: 350, H: 370, w: 299, base: 365 }, rests: { W: 350, H: 280, w: 338, base: 274 } },
  files: () => G.ch2 ? ["orsola", "orsola-top", "flower", "rests"].map(n => Crock.S + n + ".webp").concat("assets/sprites/people/jamie-bowl.webp") : [Crock.S + "milk.webp", Crock.S + "hands.webp"],
  // cx, base: the middle of its foot; w: how wide on the screen; turn: around the foot.
  put(x, kind, n, cx, base, w, turn = 0) {
    const A = this.ART[kind], i = scene.img(this.S + kind + ".webp"), k = w / A.w; if (!i.complete || !i.naturalWidth) return; x.save(); x.translate(cx, base); if (turn) x.rotate(turn); x.imageSmoothingEnabled = k * (scene.k || 1) < 1.4; x.drawImage(i, n * A.W, 0, A.W, A.H, -A.W / 2 * k, -A.base * k, A.W * k, A.H * k); x.restore(); x.imageSmoothingEnabled = true;
  },
  // Orsola's bowl. n: 0 empty, 1 a third, 2 two thirds, 3 full, 4 ripples, 5 light.
  orsola(x, n, cx, base, w, turn) { this.put(x, "orsola", n, cx, base, w, turn); },
  // Exactly from above, r: the outer edge. n: 0 empty, 1 calm, 2 ripples, 3 water to the left, 4 to the right, 5 dark mirror.
  top(x, n, cx, cy, r) { const i = scene.img(this.S + "orsola-top.webp"); if (i.complete && i.naturalWidth) { const z = r * 440 / 435; x.imageSmoothingEnabled = z * 2 * (scene.k || 1) < 616; x.drawImage(i, n * 440, 0, 440, 440, cx - z, cy - z, z * 2, z * 2); x.imageSmoothingEnabled = true; } },
  // n: 0 stone of Ponte Alto, 1 the same with light, 2 step, 3 stool, 4 straw mat, 5 linen.
  rest(x, n, cx, base, w) { this.put(x, "rests", n, cx, base, w); },
  // While Jamie carries it he walks with both hands on it (people/jamie-bowl). Who draws the place says so at every frame.
  hold() { this.at = scene.time; }, held: () => scene.time - Crock.at < .12, at: -9,
  hero: () => Crock.held() ? "jamie-bowl" : "jamie",
  // Where the rim is while he walks: x and y from his feet, in parts of his height.
  RIM: { front: [0, .56], left: [-.17, .64], right: [.165, .63] }
};
