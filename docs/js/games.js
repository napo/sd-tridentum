// The small games: a tune of their own, and the sounds of what the hands do. The games where one has to listen (the drops, the choir, the duet, MAIA's code, the pact) stay without music.
Object.assign(Sound, {
  laugh() { [0, .13, .26, .39, .52].forEach((a, i) => this.tone(700 - i * 55, .1, .06, a, "sawtooth", 560 - i * 45)); },
  sizzle() { this.noise(5200, .5, .3, 0, 3000, .8); this.noise(2600, .35, .16, .05, 1500, 1.5); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, i > 3 ? .5 : .16, .08, i * .1, "triangle")); }
});
{
  const TUNES = [[Bowl, "tiptoe"], [Scoop, "tiptoe"], [Bell, "contest"], [Chain, "contest"], [Pull, "contest"], [Unmask, "puzzle"], [Dial, "puzzle"], [Solder, "work"], [Wheel, "work"], [Shelf, "puzzle"], [Nest, "puzzle"], [Lens, "tiptoe"], [Twin, "tiptoe"], [Ride, "bike"], [Bugs, "worm"]];
  for (const [g, tune] of TUNES) { const start = g.start; g.start = function (...a) { const was = Sound.name, i = a.length - 1, end = a[i]; if (typeof end === "function") a[i] = (...r) => { if (Sound.name === tune) Sound.music(was || MUSIC[G.place] || "water"); return end(...r); }; const out = start.apply(this, a); Sound.music(tune); return out; }; }
  const after = (g, name, f) => { const old = g[name]; g[name] = function (...a) { const before = { ...this }, out = old.apply(this, a); f.call(this, before, ...a); return out; }; };
  // milk in the bowl: it slops from side to side, then the bowl touches the step
  after(Bowl, "update", function (b, dt) { if (Math.sign(b.tilt) !== Math.sign(this.tilt) && b.tilt) Sound.noise(700, .22, .14, 0, 1100, 2); if (!b.placed && this.placed) { Sound.thud(); if (this.milk >= .7) Sound.win(); } });
  // the fountain: a splash for every fish in the bowl
  after(Scoop, "lift", function (b) { if (this.got > b.got) { Sound.splash(); Sound.coin(); } }); after(Scoop, "update", function (b) { if (this.inside && !b.inside) Sound.noise(900, .3, .16, 0, 400, 1); });
  // the bell: a small tick says when the circle is in the right place
  after(Bell, "update", function (b) { const on = r => Math.abs(r - 30) < 11; if (this.on && on(this.r) && !on(b.r)) Sound.tone(1320, .06, .05, 0, "sine"); }); after(Bell, "ring", function (b) { if (this.hits > b.hits) { Sound.bell && Sound.tone(1568, 1.1, .07, 0, "sine"); if (this.hits === 3) Sound.win(); } });
  after(Chain, "pull", function (b, k) { if (this.foes.some(f => f.k === k && f.st === 1)) Sound.noise(420, .12, .2, 0, 210, 2); });
  after(Pull, "update", function (b) { if (this.say === "tfGood" && b.say !== "tfGood") Sound.noise(520, .3, .2, 0, 820, 1.2); if (this.out && !b.out) Sound.crowd(); });
  after(Unmask, "use", function (b) { if (this.miss > b.miss) setTimeout(() => Sound.laugh(), 160); else if (Object.keys(this.done).length === 3) setTimeout(() => Sound.growl(), 900); });
  after(Solder, "update", function (b) { if (this.hold && (this.fry = (this.fry || 0) - 1) < 0) { this.fry = 16; Sound.noise(4800, .32, .1 + this.heat * .12, 0, 3000, .8); } }); after(Solder, "release", function (b) { if (this.done > b.done) Sound.sizzle(); });
  after(Wheel, "update", function (b) { if (this.clank > b.clank && this.clank % 2) Sound.creak(); if (this.full && !b.full) { Sound.slab(); setTimeout(() => Sound.splash(), 1300); } });
  after(Shelf, "back", () => Sound.tone(330, .3, .06, .1, "triangle", 247)); after(Shelf, "take", function (b) { if (this.won && !b.won) Sound.once(); });
  after(Nest, "take", function (b) { if (this.open && !b.open) { Sound.creak(); Sound.tone(660 + this.level * 110, .3, .07, .25, "triangle"); } else if (this.bad !== b.bad) [0, .09, .18].forEach(a => Sound.noise(2300, .04, .16, a, 1200, 5)); });
  // the lens: the closer, the faster it ticks
  after(Lens, "tick", function (b, dt) { if (this.done || !this.spot || this.x === null) return; const d = Math.hypot(this.x - this.spot[0], (this.y - this.spot[1]) * 1.6); if ((this.beep = (this.beep || 0) - dt) < 0 && d < 240) { this.beep = .08 + d / 340; Sound.tone(d < 26 ? 1760 : 1175, .04, .045, 0, "sine"); } });
  // the two signatures: the note comes into tune while they come together
  after(Twin, "tick", function (b) { const n = Math.round(this.off * 40); if (!this.done && n !== this.notch) { this.notch = n; Sound.tone(523 * (1 + Math.abs(this.off) * .6), .09, .05, 0, "triangle"); Sound.tone(523, .09, .035, 0, "triangle"); } });
  after(Ride, "update", function (b, dt) { if (this.push > .3 && b.push <= .3) Sound.noise(900, .3, .16, 0, 1700, 1); if (Math.floor(this.d / 26) !== Math.floor(b.d / 26)) Sound.noise(3400, .02, .07, 0, 2000, 5); });
}
