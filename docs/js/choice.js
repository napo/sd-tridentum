// Scene 6: what the Bregostana wanted, told as a shadow theatre, the sensor, and Jamie's choice. Neither answer is wrong.
const act6 = {
  tell() {
    const tall = scene.vh > scene.vw, show = (n, wide, narrow, lines, next) => { const [from, to] = tall ? narrow : wide; scene.full = { src: P + "shadow-" + n + ".webp", secs: tall ? 5 : 8, from, to, up: true }; UI.say(lines, next); };
    UI.say([["jamie", "bs1"], ["brego", "bs2"]], () => { Sound.music("pact");
      show("banished", [[.3, .5, 1.2], [.7, .4, 1.2]], [[.42, .5, 1.05], [.72, .5, 1.05]], [["brego", "bs3"], ["brego", "bs4"]], () =>
        show("hunger", [[.5, .3, 1], [.48, .8, 1.35]], [[.5, .5, 1], [.47, .7, 1.1]], [["brego", "bs5"], ["brego", "bs6"]], () =>
          show("bread", [[.6, .4, 1.05], [.38, .7, 1.35]], [[.3, .5, 1], [.41, .5, 1]], [["brego", "bs7"], ["brego", "bs8"], ["brego", "bs9"]], act6.sensor))); });
  },
  sensor() { scene.full = null; scene.closeup = act6.draw; Sound.thud(); UI.say([["jamie", "bs10"], ["salvanel", "bs11"], ["jamie", "bs12"], ["brego", "bs13"]], () => { scene.closeup = null; found(); set({ told: true }); UI.say([["strozzera", "bs14"], ["ciuso", "bs15"], ["gobj", "bs16"]], act6.ask); }); },
  ask() { UI.ask("jamie", "bs17", [["chGive", act6.give], ["chRun", act6.run]]); },
  give() { UI.say([["jamie", "gv1"], ["brego", "gv2"], ["jamie", "gv3"], ["brego", "gv4"], ["strozzera", "gv5"]], () => { set({ choice: "bread" }); act6.end(); }); },
  run() { UI.say([["jamie", "lg1"], ["gobj", "lg2"], ["brego", "lg3"], ["jamie", "lg4"]], () => { UI.panel = true; set({ choice: "run" }); runner.sprite = "brego"; runner.size = .74; scene.watch = runner; runner.run([[720, 438], [850, 436], [985, 446]], () => { runner.sprite = "veiled"; runner.size = .55; scene.watch = null; UI.panel = false; UI.say([["salvanel", "lg5"]], act6.end); }); }); },
  end() { found(); Sound.music("square"); UI.say([["jamie", "bs18"]], () => hud()); }, // and he calls: js/ride.js
  // The sensor she stole, with its label. The writing is real text, so it stays sharp.
  draw(x, vw, vh) {
    const i = scene.img("assets/sprites/chapter-1/sensor.webp"), tall = vh > vw, h = tall ? 300 : Math.min(vh - 150, 330), w = h * 143 / 340, lw = tall ? 122 : 230, u = lw / 230, a = vw / 2 - (w + lw * .92) / 2, b = Math.max(122, (vh - h) / 2 + 30); x.fillStyle = "rgba(20,12,44,.84)"; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, b + h * .4, h * .8, .35, "160,235,255"); if (i.complete && i.naturalWidth) x.drawImage(i, a, b, w, h);
    const lx = a + w * .92, ly = b + h * .24, lh = 132 * (tall ? .82 : 1); x.strokeStyle = "#cfc6a8"; x.lineWidth = 2; x.beginPath(); x.moveTo(a + w * .66, b + h * .34); x.lineTo(lx + 9, ly + lh / 2); x.stroke(); x.save(); x.translate(lx + lw / 2, ly + lh / 2); x.rotate(.03 + Math.sin(scene.time * 1.8) * .012); x.fillStyle = "#fffdf4"; x.strokeStyle = "#9a9483"; x.beginPath(); x.roundRect(-lw / 2, -lh / 2, lw, lh, 7); x.fill(); x.stroke(); x.fillStyle = "#3a3160"; x.beginPath(); x.arc(-lw / 2 + 9, 0, 3.5, 0, 7); x.fill();
    x.fillStyle = "#221836"; x.textAlign = "center"; x.textBaseline = "middle"; [["A. THOMASI", 700, 25, -.31], ["UNITN · Mesiano", 600, 17, -.07], [t("sensorNo"), 500, 14, .15], [t("sensorCall"), 600, 14, .34]].forEach(([s, f, z, y]) => { x.font = f + " " + Math.max(10, z * u) + "px system-ui, sans-serif"; x.fillText(s, 5, lh * y, lw - 26); }); x.restore();
    if (Math.sin(scene.time * 6) > 0) scene.glow(a + w * .52, b + h * .02, 14, .9, "120,240,255");
  }
};
