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
  run() { UI.say([["jamie", "lg1"], ["gobj", "lg2"], ["brego", "lg3"], ["jamie", "lg4"]], () => { UI.panel = true; set({ choice: "run" }); runner.sprite = "brego"; runner.size = .74; scene.watch = runner; runner.run([[800, 478], [880, 466], [985, 470]], () => { runner.sprite = "veiled"; runner.size = .55; scene.watch = null; UI.panel = false; UI.say([["salvanel", "lg5"]], act6.end); }); }); },
  end() { found(); Sound.music("square"); UI.say([["jamie", "bs18"]], () => { set({ end: true }); setTimeout(() => panel("end"), 1200); }); },
  // The sensor she stole, with its label. The writing is real text, so it stays sharp.
  draw(x, vw, vh) {
    const i = scene.img("assets/sprites/chapter-1/sensor.webp"), w = Math.min(vw - 24, 380), h = w * .6, a = (vw - w) / 2, b = Math.max(118, (vh - h) / 2 + 20); x.fillStyle = "rgba(20,12,44,.82)"; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, b + h / 2, w * .75, .35, "160,235,255"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, a, b, w, h); x.imageSmoothingEnabled = true; }
    x.fillStyle = "#221836"; x.textAlign = "center"; x.textBaseline = "middle"; const cx = a + w * 76 / 120, u = w / 380; [["A. THOMASI", 700, 22, 28], ["UNITN · Mesiano", 600, 15, 36], [t("sensorNo"), 500, 12, 43], [t("sensorCall"), 500, 12, 50]].forEach(([s, f, z, y]) => { x.font = f + " " + z * u + "px system-ui, sans-serif"; x.fillText(s, cx, b + h * y / 72, w * .48); });
    if (Math.sin(scene.time * 6) > 0) scene.glow(a + w / 2, b + h * .03, 16 * u, .9, "255,107,94");
  }
};
