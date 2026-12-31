// The birds of the gorge of Ponte Alto, both named by the Ecomuseo dell'Argentario: the dipper and the grey wagtail go to and fro among the spray, looking for food.
// Jamie, Alice and the Salvanel have woken them up: at night they would sleep.
Object.assign(TEXT, {
  bd1: ["Guarda: un merlo acquaiolo. Lui cammina sott'acqua.", "Look: a dipper. That one walks under the water."], bd2: ["E quella gialla, che scodinzola?", "And the yellow one, wagging its tail?"], bd3: ["Una ballerina gialla. Se loro stanno qui, l'acqua è viva.", "A grey wagtail. If they live here, the water is alive."], bd4: ["E di notte dormono. Li avete svegliati voi.", "And at night they sleep. It was you who woke them."],
  birdsName: ["Il merlo acquaiolo e la ballerina gialla", "The dipper and the grey wagtail"],
  nBirds: ["Nell'Orrido di Ponte Alto vivono il merlo acquaiolo e la ballerina gialla: vanno e vengono tra gli spruzzi, in cerca di cibo. Il merlo acquaiolo cammina anche sott'acqua. Di notte però dormono: qui li abbiamo svegliati noi.", "The dipper and the grey wagtail live in the gorge of Ponte Alto: they come and go among the spray, looking for food. The dipper also walks under the water. At night they sleep, though: here we woke them up."]
});
{ const old = NOTES.tales; NOTES.tales = () => [...old(), [G.birds, "nBirds", [["Ecomuseo dell'Argentario, l'Orrido di Ponte Alto", "https://ecoargentario.it/l-orrido-di-ponte-alto/"], ["MUSE, gli uccelli del Fersina", "https://www2.muse.it/pubblicazioni/8/56a/NAFersina.pdf"], ["Comune di Trento, chi fa il nido sul Fersina", "https://www.comune.trento.it/Novita/Comunicati/Ripulite-dalla-vegetazione-le-sponde-del-Fersina-ma-senza-disturbare-la-fauna-selvatica"]]]]; }
Object.assign(Sound, {
  dipper() { for (let i = 0; i < 5; i++) this.tone(3300 + (i % 2) * 500, .05, .045, i * .075, "sine", 4300 - i * 160); },
  wagtail() { [0, .13].forEach(a => { this.tone(5200, .05, .04, a, "sine", 6300); this.tone(6100, .04, .025, a + .03, "sine", 5000); }); }
});
const Birds = {
  // Where they stop, in each place. The dipper keeps to the stones in the water, the wagtail to rails and ledges.
  HOME: {
    forra: [["dipper", 42, [[506, 478], [610, 506], [430, 474]]], ["wagtail", 34, [[262, 396], [330, 432], [560, 372], [215, 362]]]],
    dietro: [["wagtail", 42, [[548, 354], [742, 366], [470, 352]]], ["dipper", 44, [[886, 352], [650, 360]]]]
  }, list: [], place: "",
  settle(p) { this.place = p; this.list = (this.HOME[p] || []).map(([kind, size, spots], i) => ({ kind, size, spots, at: 0, x: spots[0][0], y: spots[0][1], wait: 3 + i * 2.5, t: -1, dive: -1, flip: i % 2 === 1 })); },
  tick(dt, s) {
    if (this.place !== G.place) this.settle(G.place); for (const b of this.list) {
      if (b.t >= 0) { const [x0, y0] = b.from, [x1, y1] = b.spots[b.at], d = Math.hypot(x1 - x0, y1 - y0); b.t += dt * (b.kind === "dipper" ? 210 : 150) / Math.max(60, d); const q = Math.min(1, b.t), e = q * q * (3 - 2 * q); b.x = x0 + (x1 - x0) * e; b.y = y0 + (y1 - y0) * e - (b.kind === "dipper" ? Math.sin(q * Math.PI) * 9 : Math.sin(q * Math.PI) * 26 + Math.abs(Math.sin(q * d / 28)) * 9 * (1 - q)); if (q === 1) { b.t = -1; b.wait = 4 + Math.random() * 6; } continue; }
      if (b.dive >= 0) { const was = b.dive; b.dive += dt; if (was < .5 && b.dive >= .5) Sound.noise(1500, .22, .16, 0, 600, 1); if (b.dive > 2.6) b.dive = -1; continue; }
      b.wait -= dt; const near = Math.hypot(b.x - s.player.x, (b.y - s.player.y) * 1.4) < 52; if (b.wait > 0 && !near) continue; if (b.kind === "dipper" && !near && Math.random() < .5) { b.dive = 0; b.wait = 3 + Math.random() * 4; continue; }
      const free = b.spots.map((p, i) => i).filter(i => i !== b.at && Math.hypot(b.spots[i][0] - s.player.x, (b.spots[i][1] - s.player.y) * 1.4) > 60); if (!free.length) { b.wait = 1; continue; } b.from = [b.x, b.y]; b.at = free[Math.floor(Math.random() * free.length)]; b.flip = b.spots[b.at][0] > b.x; b.t = 0; if (!UI.busy()) Sound[b.kind]();
    }
  },
  draw(x, s) {
    const T = s.time; if (this.place !== G.place) return; for (const b of this.list) {
      const dip = b.kind === "dipper", i = s.img(S2 + "bird-" + b.kind + ".webp"); if (!i.complete || !i.naturalWidth) continue; const w = i.naturalWidth / 4, h = dip ? i.naturalHeight / 3 : i.naturalHeight / 2; let col, row = 0;
      if (b.t >= 0) { row = 1; col = Math.floor(T * (dip ? 16 : b.t % .24 < .15 ? 14 : 0)) % 4; } else if (b.dive >= 0) { row = 2; col = b.dive < .25 ? 0 : b.dive < .5 ? 1 : b.dive < 2.2 ? 2 + Math.floor(T * 4) % 2 : 0; } else col = dip ? [0, 0, 1, 0, 2, 2, 3, 3][Math.floor(T * 1.7 + b.size) % 8] : [0, 1, 2, 3][Math.floor(T * 7) % 4] * (Math.floor(T * .9) % 3 ? 1 : 0);
      const W = b.size * (dip ? 1 : 1.12), H = W * h / w, foot = dip ? .96 : .9; if (b.t < 0 && !dip) { x.fillStyle = "rgba(8,4,24,.4)"; x.beginPath(); x.ellipse(b.x, b.y, W * .2, 1.6, 0, 0, 7); x.fill(); } x.save(); x.translate(b.x, b.y); if (b.flip) x.scale(-1, 1); if (row === 2) { x.beginPath(); x.ellipse(0, -H * .3, W * .36, H * .36, 0, 0, 7); x.clip(); } /* only the splash, not the strip of water of the sheet */ x.imageSmoothingEnabled = true; x.drawImage(i, col * w, row * h, w, h, -W / 2, -H * foot, W, H); x.restore();
    }
  }
};
for (const p in Birds.HOME) {
  const P = PLACES[p], tick = P.tick, under = P.under; P.also = [...P.also, S2 + "bird-dipper.webp", S2 + "bird-wagtail.webp"]; P.tick = (dt, s) => { Birds.tick(dt, s); return tick(dt, s); }; P.under = (x, s) => { under(x, s); Birds.draw(x, s); };
}
// One tap on them and Alice says who they are.
PLACES.forra.actors.push({ id: "info-birds", info: true, far: true, stand: [-900, -900], get bird() { return Birds.list[0] || { x: 506, y: 478 }; }, get x() { return this.bird.x; }, get y() { return this.bird.y; }, get box() { return [this.x - 24, this.y - 40, this.x + 24, this.y + 8]; }, get mark() { return [this.x, this.y - 44]; }, known: () => !!G.birds, name: () => t("birdsName"), use: () => UI.say([["alice", "bd1"], ["jamie", "bd2"], ["alice", "bd3"], ["salvanel", "bd4"]], () => { if (!G.birds) { found(); set({ birds: true }); } }) });
