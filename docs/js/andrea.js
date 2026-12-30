// A homage: Andrea Borruso crosses the corridor of FBK while Jamie and Alice go to MAIA. He comes from the far end, stops, says one line, goes on.
// Once in the whole game, nothing to do and nothing to choose: it is a balloon, not a dialogue, so it never stops the player.
const Andrea = {
  id: "andrea", sprite: "andrea", size: PEOPLE.andrea.size, x: 482, y: 318, dir: "front", step: 0, at: 0, wait: 2.2, stop: null,
  hidden: () => G.ch2 !== "povo" || (G.andrea && !Andrea.at) || Andrea.at === 4,
  tick(dt, s) {
    if (this.hidden()) return; if (UI.busy()) { this.moving = false; for (const b of s.barks) if (b.a === this) b.t += dt; return; } // he waits while others talk
    if (this.at === 0) { if ((this.wait -= dt) > 0) return; const p = s.player.x, near = Math.min(112, s.vw * .34); this.stop = [Math.max(200, Math.min(610, p < 470 ? p + near : p - near)), 508]; this.path = [[478, 372], this.stop]; this.at = 1; }
    if (this.at === 2) { this.moving = false; this.dir = "front"; s.barks = s.barks.filter(b => b.a === this); /* the others listen */ if ((this.wait -= dt) < 0) { this.at = 3; this.path = [[this.x + 20, 690]]; } return; }
    const [tx, ty] = this.path[0], dx = tx - this.x, dy = ty - this.y, d = Math.hypot(dx, dy), v = (26 + s.scale(this.y) * .28) * dt; this.moving = true; this.step += dt * 6.5; this.dir = Math.abs(dx) > Math.abs(dy) * 1.1 ? (dx < 0 ? "left" : "right") : dy < 0 ? "back" : "front";
    if (d > v) { this.x += dx / d * v; this.y += dy / d * v; return; } this.x = tx; this.y = ty; this.path.shift(); if (this.path.length) return;
    if (this.at === 1) { this.at = 2; this.wait = 8.5; const say = CHATTER.bAndrea[0]; s.barks = [{ a: this, who: "Andrea Borruso", text: { toString: () => t(say) }, t: 8.5 }]; set({ andrea: true }); return; }
    this.at = 4; const n = s.actors.find(a => a.id === "napo"); if (n) { n.dir = "front"; n.look = 5; s.barks = [{ a: n, text: "aborruso is my friend", t: 5 }]; } // Napo, the author, says it in English in both languages
  }
};
PLACES.fbk.actors.push(Andrea); PLACES.fbk.also.push("assets/sprites/people/andrea.webp");
