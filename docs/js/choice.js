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
  pass() { scene.full = null; act6.near(() => { UI.panel = false; act6.hand(); }); },
  hand() {
    const b = scene.actors.find(a => a.id === "brego"), p = scene.player; if (b) p.dir = b.x > p.x ? "right" : "left"; act6.gift = 0;
    UI.say([["brego", "bs9"], ["jamie", "bs9b"]], () => { act6.gift = scene.time; act6.given = false; Sound.noise(1800, .3, .2, 0, 700, 1); UI.say([["brego", "bs9c"]], () => { act6.given = scene.time; UI.panel = true; Sound.page(); setTimeout(() => { Sound.thud(); }, 1000); setTimeout(() => { UI.panel = false; act6.gift = 0; act6.sensor(); }, 1700); }); });
  },
  over(x, s) {
    const b = act6.gift && s.actors.find(a => a.id === "brego"), i = s.img("assets/sprites/chapter-1/sensor-box-front.webp"); if (!b || !i.complete || !i.naturalWidth) return; const p = s.player, hb = s.scale(b.y) * b.size, hp = s.scale(p.y), side = p.x > b.x ? 1 : -1, q = act6.given ? Math.min(1, (s.time - act6.given) / 1) : 0, e = q * q * (3 - 2 * q), up = Math.min(1, (s.time - act6.gift) / .5);
    const x0 = b.x + side * hb * .3, y0 = b.y - hb * (.2 + .32 * up), x1 = p.x - side * hp * .2, y1 = p.y - hp * .42, w = hp * .2, X = x0 + (x1 - x0) * e, Y = y0 + (y1 - y0) * e - Math.sin(e * Math.PI) * 10; s.glow(X, Y, w * 1.3, .35 + Math.sin(s.time * 6) * .15, "150,235,255"); x.imageSmoothingEnabled = true; x.drawImage(i, X - w / 2, Y - w / 2, w, w * i.naturalHeight / i.naturalWidth);
  },
  sensor() { scene.full = null; scene.closeup = act6.draw; Sound.thud(); UI.say([["jamie", "bs10"], ["salvanel", "bs11"], ["jamie", "bs12"], ["brego", "bs13"]], () => { scene.closeup = null; found(); set({ told: true }); UI.say([["strozzera", "bs14"], ["ciuso", "bs15"], ["gobj", "bs16"]], act6.ask); }); },
  ask() { UI.ask("jamie", "bs17", [["chGive", act6.give], ["chRun", act6.run]]); },
  // Jamie goes and stands in front of her, near enough to touch her.
  near(then) { const b = scene.actors.find(a => a.id === "brego"), p = scene.player, f = scene.friend; if (!b) return then(); UI.panel = true; scene.target = null; const tx = b.x - scene.scale(b.y) * .62, ty = b.y + 4; if (f) { f.dir = "right"; } Stairs.walk([[p.x, p.y, scene.scale(p.y)], [tx, ty, scene.scale(ty)]], 110, null, () => { Stairs.settle(); p.x = tx; p.y = ty; p.dir = "right"; b.dir = "left"; if (f) { f.x = tx - scene.scale(ty) * .75; f.y = ty + 8; f.dir = "right"; } then(); }); },
  // Seen from close by, the two of them alone: he holds the plate out, she takes it in her hands, sniffs, and eats it in four bites.
  food: 0, meal(then) {
    act6.food = scene.time; UI.panel = true; scene.closeup = act6.feast; setTimeout(() => Sound.page(), 1100); [2900, 3500, 4100, 4700].forEach((ms, n) => setTimeout(() => { Sound.noise(900 - n * 90, .12, .25, 0, 300, 2); Sound.noise(1900, .05, .12, .1, 900, 2); Sound.noise(700, .1, .14, .2, 260, 2); }, ms)); setTimeout(() => Sound.found(), 5200);
    setTimeout(() => { act6.food = 0; scene.closeup = null; UI.panel = false; then(); }, 6300);
  },
  feast(x, vw, vh) {
    const tall = vh > vw, T = scene.time, q = T - act6.food, ease = v => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); }, z = Math.max(tall ? 2 : 1.9, vw / 940, vh / 402), w = vw / z, h = vh / z;
    Ring.view(x, [Math.max(0, Math.min(960 - w, 690 - w / 2)), 540 - h, w, h], 0, 0, vw, vh, false); x.fillStyle = "rgba(34,18,66,.34)"; x.fillRect(0, 0, vw, vh);
    const H = tall ? Math.min(vh * .36, vw * .74) : Math.min(vh * .62, 360), B = H * .84, foot = tall ? vh * .74 : vh * .93, gap = H * (.66 - .12 * ease(q / .9)), jx = vw / 2 - gap / 2, bx = vw / 2 + gap / 2, e = ease((q - 1.1) / .9), bites = q < 2.9 ? 0 : Math.min(4, Math.floor((q - 2.9) / .6) + 1), chew = q > 2.9 && q < 5.3 ? Math.abs(Math.sin((q - 2.9) * 5.2)) : 0, joy = q > 5.2 ? Math.abs(Math.sin((q - 5.2) * 6)) * H * .05 : 0;
    scene.glow(vw / 2, foot - H * .5, H * .8, .42, "255,190,110"); const man = (who, dir, px, hh, step, up = 0) => { const i = scene.sprite(who, dir, step); if (!i) return; const ww = hh * i.width / i.height; x.fillStyle = "rgba(10,5,30,.45)"; x.beginPath(); x.ellipse(px, foot, hh * .2, hh * .04, 0, 0, 7); x.fill(); x.imageSmoothingEnabled = false; x.drawImage(i, px - ww / 2, foot - hh - up, ww, hh); };
    man("jamie", "right", jx, H, q < .9 ? Math.floor(T * 6) : 0); man("brego", "left", bx, B, 0, joy + chew * H * .008);
    const X0 = jx + H * .17, Y0 = foot - H * .44, X1 = bx - B * .17, Y1 = foot - B * (.43 + .1 * ease((q - 2.2) / .6)) - chew * H * .02, X = X0 + (X1 - X0) * e, Y = Y0 + (Y1 - Y0) * e - Math.sin(e * Math.PI) * H * .03 - joy, i = scene.img("assets/sprites/chapter-1/portion.webp"), pw = H * .3, left = 1 - bites * .25;
    const hand = (px, py, a, col, dark) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = dark; x.beginPath(); x.ellipse(0, 0, H * .034, H * .026, 0, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.ellipse(0, 0, H * .026, H * .019, 0, 0, 7); x.fill(); x.restore(); };
    if (i.complete && i.naturalWidth) { const ph = pw * i.naturalHeight / i.naturalWidth; x.imageSmoothingEnabled = true; if (left > 0) x.drawImage(i, 0, 0, i.naturalWidth * left, i.naturalHeight, X - pw / 2, Y - ph / 2, pw * left, ph); if (e < 1) hand(X0 + (X - X0) * (e < .5 ? 1 : 1 - (e - .5) * 2) - pw * .42, Y0 + ph * .2, .2, "#f3b083", "#3a1d18"); if (e > .35 && left > 0) hand(X + pw * (left - .5) * .8 + (1 - Math.min(1, (e - .35) * 3)) * H * .06, Y + ph * .26, -.2, "#a8632c", "#3a1d10");
      if (q < 3.4) for (let n = 0; n < 4; n++) { const u = (T * .7 + n / 4) % 1; x.globalAlpha = (1 - u) * .55; x.strokeStyle = "#fff"; x.lineWidth = 2.5; x.lineCap = "round"; x.beginPath(); x.moveTo(X + (n - 1.5) * pw * .2, Y - ph * .4 - u * H * .14); x.quadraticCurveTo(X + (n - 1.5) * pw * .2 + 5, Y - ph * .4 - u * H * .14 - 6, X + (n - 1.5) * pw * .2, Y - ph * .4 - u * H * .14 - 12); x.stroke(); } x.globalAlpha = 1; }
    if (q > 2.9 && q < 5.4) for (let n = 0; n < 7; n++) { const u = (q * 1.7 + n * .143) % 1; x.globalAlpha = 1 - u; x.fillStyle = n % 2 ? "#f2b632" : "#ffe08a"; const s = H * .014; x.fillRect(X1 + Math.cos(n * 2.1) * H * .09 * u, Y1 - H * .03 + u * u * H * .22, s, s); } x.globalAlpha = 1;
    if (q > 2.9 && q < 5.2) { x.font = "800 " + Math.round(H * .085) + "px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = 6; x.strokeStyle = "#221836"; const s = t(["GNAM!", "YUM!"]), sx = bx + B * .1 + (bites % 2 ? 0 : B * .1), sy = foot - B * 1.08 - chew * 4; x.strokeText(s, sx, sy); x.fillStyle = "#ffe08a"; x.fillText(s, sx, sy); }
    if (joy || q > 5.2) for (let n = 0; n < 5; n++) { const u = (T * .9 + n / 5) % 1; x.globalAlpha = 1 - u; x.fillStyle = "#ffd76a"; x.font = "700 " + Math.round(H * .07) + "px system-ui, sans-serif"; x.textAlign = "center"; x.fillText("✦", bx + Math.cos(n * 2.5) * B * .3, foot - B * (.9 + u * .3)); } x.globalAlpha = 1;
  },
  give() { act6.near(() => { UI.panel = false; UI.say([["jamie", "gv1"]], () => act6.meal(act6.thanks)); }); },
  thanks() { UI.say([["brego", "gv2"], ["jamie", "gv3"], ["brego", "gv4"], ["strozzera", "gv5"]], () => { set({ choice: "bread" }); act6.end(); }); },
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
