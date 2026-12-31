// Scene 6: what the Bregostana wanted, told as a shadow theatre, the sensor, and Jamie's choice. Neither answer is wrong.
const act6 = {
  tell() {
    const tall = scene.vh > scene.vw, show = (n, wide, narrow, lines, next) => { const [from, to] = tall ? narrow : wide; scene.full = { src: P + "shadow-" + n + ".webp", secs: tall ? 5 : 8, from, to, up: true }; UI.say(lines, next); };
    UI.say([["jamie", "bs1"], ["brego", "bs2"]], () => { Sound.music("pact");
      show("banished", [[.3, .6, 1.2], [.62, .5, 1.2]], [[.18, .5, 1], [.62, .5, 1]], [["brego", "bs3"], ["brego", "bs4"]], () =>
        show("hunger", [[.5, .3, 1], [.5, .8, 1.4]], [[.5, .5, 1], [.52, .7, 1.15]], [["brego", "bs5"], ["brego", "bs6"]], () =>
          show("bread", [[.6, .4, 1.05], [.4, .75, 1.35]], [[.3, .5, 1], [.46, .5, 1]], [["brego", "bs7"], ["brego", "bs8"]], act6.pass))); });
  },
  // Back in the square: she takes it from under her cloak and hands it over. Only then one looks at it.
  gift: 0,
  pass() {
    scene.full = null; const b = scene.actors.find(a => a.id === "brego"), p = scene.player; if (b) p.dir = b.x > p.x ? "right" : "left"; act6.gift = 0;
    UI.say([["brego", "bs9"], ["jamie", "bs9b"]], () => { act6.gift = scene.time; act6.given = false; Sound.noise(1800, .3, .2, 0, 700, 1); UI.say([["brego", "bs9c"]], () => { act6.given = scene.time; UI.panel = true; Sound.page(); setTimeout(() => { Sound.thud(); }, 1000); setTimeout(() => { UI.panel = false; act6.gift = 0; act6.sensor(); }, 1700); }); });
  },
  over(x, s) {
    const b = act6.gift && s.actors.find(a => a.id === "brego"), i = s.img("assets/sprites/chapter-1/sensor-box-front.webp"); if (!b || !i.complete || !i.naturalWidth) return; const p = s.player, hb = s.scale(b.y) * b.size, hp = s.scale(p.y), side = p.x > b.x ? 1 : -1, q = act6.given ? Math.min(1, (s.time - act6.given) / 1) : 0, e = q * q * (3 - 2 * q), up = Math.min(1, (s.time - act6.gift) / .5);
    const x0 = b.x + side * hb * .3, y0 = b.y - hb * (.2 + .32 * up), x1 = p.x - side * hp * .2, y1 = p.y - hp * .42, w = hp * .2, X = x0 + (x1 - x0) * e, Y = y0 + (y1 - y0) * e - Math.sin(e * Math.PI) * 10; s.glow(X, Y, w * 1.3, .35 + Math.sin(s.time * 6) * .15, "150,235,255"); x.imageSmoothingEnabled = true; x.drawImage(i, X - w / 2, Y - w / 2, w, w * i.naturalHeight / i.naturalWidth);
  },
  sensor() { scene.full = null; scene.closeup = act6.draw; Sound.thud(); UI.say([["jamie", "bs10"], ["salvanel", "bs11"], ["jamie", "bs12"], ["brego", "bs13"]], () => { scene.closeup = null; found(); set({ told: true }); UI.say([["strozzera", "bs14"], ["ciuso", "bs15"], ["gobj", "bs16"]], act6.ask); }); },
  ask() { UI.ask("jamie", "bs17", [["chGive", act6.give], ["chRun", act6.run]]); },
  give() { UI.say([["jamie", "gv1"], ["brego", "gv2"], ["jamie", "gv3"], ["brego", "gv4"], ["strozzera", "gv5"]], () => { set({ choice: "bread" }); act6.end(); }); },
  run() { UI.say([["jamie", "lg1"], ["gobj", "lg2"], ["brego", "lg3"], ["jamie", "lg4"]], () => { UI.panel = true; set({ choice: "run" }); runner.sprite = "brego"; runner.size = .74; scene.watch = runner; runner.run([[720, 438], [850, 436], [985, 446]], () => { runner.sprite = "veiled"; runner.size = .55; scene.watch = null; UI.panel = false; UI.say([["salvanel", "lg5"]], act6.end); }); }); },
  end() { found(); Sound.music("square"); UI.say([["jamie", "bs18"]], () => hud()); }, // and he calls: js/ride.js
  // The sensor in Jamie's hands: as big as a lunch box. The label is shown larger, beside it; the writing is real text, so it stays sharp.
  draw(x, vw, vh) {
    const j = scene.img("assets/sprites/chapter-1/jamie-front-1.webp"), i = scene.img("assets/sprites/chapter-1/sensor-box-front.webp"), tall = vh > vw, T = scene.time, h = tall ? Math.min(vh * .46, 370) : Math.min(vh * .72, 420), cx = tall ? vw * .3 : vw * .36, foot = tall ? vh * .86 : vh * .98, breath = Math.sin(T * 2) * h * .004; x.fillStyle = "rgba(20,12,44,.86)"; x.fillRect(0, 0, vw, vh);
    const w = h * .23, bx = cx, by = foot - h * .4 + breath; scene.glow(bx, by, h * .34, .4 + Math.sin(T * 3) * .06, "160,235,255"); if (j.complete && j.naturalWidth) { x.imageSmoothingEnabled = false; const jw = h * j.naturalWidth / j.naturalHeight; x.drawImage(j, cx - jw / 2, foot - h - breath, jw, h + breath); }
    if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = true; x.drawImage(i, bx - w / 2, by - w / 2, w, w * i.naturalHeight / i.naturalWidth); } for (const k of [-1, 1]) { x.fillStyle = "#3a1d18"; x.beginPath(); x.ellipse(bx + k * w * .5, by + w * .16, w * .13, w * .17, 0, 0, 7); x.fill(); x.fillStyle = "#f3a55f"; x.beginPath(); x.ellipse(bx + k * w * .5, by + w * .16, w * .1, w * .14, 0, 0, 7); x.fill(); }
    const lw = tall ? Math.min(vw * .56, 230) : Math.min(vw * .3, 290), u = lw / 230, lh = 138 * u, lx = tall ? vw * .68 : vw * .66, ly = tall ? vh * .36 : vh * .5; x.strokeStyle = "rgba(255,248,230,.7)"; x.setLineDash([5, 5]); x.lineWidth = 2; x.beginPath(); x.moveTo(bx + w * .3, by - w * .1); x.lineTo(lx - lw * .46, ly + lh * .3); x.stroke(); x.setLineDash([]);
    x.save(); x.translate(lx, ly); x.rotate(.02 + Math.sin(T * 1.8) * .01); x.fillStyle = "#fffdf4"; x.strokeStyle = "#9a9483"; x.beginPath(); x.roundRect(-lw / 2, -lh / 2, lw, lh, 7); x.fill(); x.stroke(); x.fillStyle = "#221836"; x.textAlign = "center"; x.textBaseline = "middle"; [["A. THOMASI", 700, 27, -.27], ["UNITN · Mesiano", 600, 18, 0], [t("sensorNo"), 500, 15, .26]].forEach(([s, f, z, y]) => { x.font = f + " " + Math.max(10, z * u) + "px system-ui, sans-serif"; x.fillText(s, 0, lh * y, lw - 20); }); x.restore();
  }
};
