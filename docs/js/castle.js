// Chapter 4, scene 0: Sunday morning at the Castello del Buonconsiglio. The attendant gives Jamie an old leaflet, and the Castle rises from the page (?scena=castello).
// The buildings and their dates are real; the ticket room, the attendant and the leaflet are invented, and what stood there before is our reconstruction.
Object.assign(TEXT, {
  custode: ["La custode", "The attendant"], march: ["Marzo", "March"], wCast: ["Il mese che manca", "The missing month"], wDesk: ["La biglietteria", "The ticket desk"],
  ogIn: ["Entra nel Castello", "Go into the Castle"], ogDesk: ["Parla con la custode", "Talk to the attendant"], ogWait: ["Continua: Torre Aquila", "To be continued: Torre Aquila"], h_ogIn: ["Sali la scala, fino al portone.", "Go up the steps, to the gate."], h_ogDesk: ["È dietro il bancone.", "She is behind the desk."], h_oFour: ["Il capitolo 3 è finito. Il capitolo 4 arriva presto.", "Chapter 3 is over. Chapter 4 is coming soon."], h_ogWait: ["Il resto del capitolo 4 arriva presto.", "The rest of chapter 4 is coming soon."],
  kc1: ["Il Castello del Buonconsiglio. Da vicino è enorme.", "The Castello del Buonconsiglio. It is huge from here."], kc2: ["Cantine ottime. Ci ho dormito due secoli.", "Excellent cellars. I slept there for two centuries."], kc3: ["Torre Aquila è in fondo. Dobbiamo passare da qui.", "Torre Aquila is at the far end. We have to go through here."],
  kd1: ["Buongiorno. Vorremmo vedere Torre Aquila.", "Good morning. We would like to see Torre Aquila."], kd2: ["Un biglietto in più. Si entra ogni quarantacinque minuti, e si entra con me.", "One more ticket. You go in every forty-five minutes, and you go in with me."], kd3: ["E intanto?", "And meanwhile?"], kd4: ["Intanto c'è questo. Si apre piano: è vecchio.", "Meanwhile there is this. Open it slowly: it is old."],
  kp1: ["Il pezzo più vecchio. Milleduecento: una fortezza, vicino alle mura.", "The oldest piece. The 1200s: a fortress, by the town walls."], kp2: ["E quella, tutta sola in fondo?", "And that one, all alone at the end?"], kp3: ["Torre Aquila. Quella dopo, con me.", "Torre Aquila. That one later, with me."], kp4: ["Si chiama così perché c'era un'aquila!", "It is called that because there was an eagle!"], kp5: ["No. Perché da lì, probabilmente, partiva la strada per Aquileia.", "No. Because the road to Aquileia probably started there."], kp6: ["Io ve l'avevo detto: porta il nome dell'aquila. Quasi.", "I told you: it is named after the eagle. Almost."],
  kp7: ["Il vescovo Hinderbach voleva una loggia, per guardare la città.", "Bishop Hinderbach wanted a loggia, to look at the town."], kp8: ["Il vescovo Bernardo Cles voleva un palazzo. L'ha avuto in otto anni.", "Bishop Bernardo Cles wanted a palace. He got it in eight years."], kp9: ["Il Diavolo l'altro l'ha fatto in una notte.", "The Devil built the other one in one night."], kp10: ["E questo unisce i due. Una cucitura.", "And this one joins the two. A seam."], kp11: ["Tre palazzi che fanno finta di essere uno.", "Three palaces pretending to be one."],
  kq1: ["È quasi ora. Prima vi conto.", "It is almost time. First I count you."], kq2: ["Rileggi il pieghevole?", "Read the leaflet again?"], kqYes: ["Sì, da capo", "Yes, from the start"], kqNo: ["No, grazie", "No, thank you"], kq3: ["Di là si va alla torre. Si aspetta il turno.", "That is the way to the tower. We wait for our turn."],
  kCap0: ["Prima", "Before"], kCap1: ["Duecento", "The 1200s"], kCap2: ["1400 circa", "around 1400"], kCap3: ["1475", "1475"], kCap4: ["1528-1536", "1528-1536"], kCap5: ["1686", "1686"], kOpen: ["Il pieghevole della custode", "The attendant's leaflet"],
  nCastle: ["Il Castello è cresciuto un pezzo alla volta: Castelvecchio nel Duecento, la loggia nel 1475, il Magno Palazzo nel 1528-1536, la Giunta Albertiana nel 1686. Com'era il posto prima di ogni pezzo lo abbiamo ricostruito noi. La biglietteria, la custode e il pieghevole sono inventati.", "The Castle grew one piece at a time: Castelvecchio in the 1200s, the loggia in 1475, the Magno Palazzo in 1528-1536, the Giunta Albertiana in 1686. How the place looked before each piece is our reconstruction. The ticket room, the attendant and the leaflet are invented."]
});
Object.assign(PEOPLE, { custode: { size: .97, says: "bQueue" }, march: { size: .75, says: "bQueue" } });
Object.assign(TALL, { custode: .97, march: .75 });
Object.assign(NEAR, { kd2: 1, kd4: 3, kq1: 2, kq3: 1 });
{ const old = NOTES.tales; NOTES.tales = () => [...old(), [G.leaflet, "nCastle", [["Castello del Buonconsiglio", "https://www.buonconsiglio.it/en/castello-del-buonconsiglio/"], ["Comune di Trento", "https://old.comune.trento.it/Aree-tematiche/Cultura-e-turismo/Visitare/Musei/Schloss-Buonconsiglio/(language)/eng-GB"]]]]; }

// The leaflet: pieces of card that stand up on the page, one century after the other.
const S4 = "assets/sprites/chapter-4/";
const Paper = {
  // name: middle and base on the page (1600 x 900), scale
  AT: { cloud: [330, 300, .62], cloud2: [1040, 270, .5], mountain: [700, 520, 1.7], vines: [930, 585, .8], house: [560, 575, .6], house2: [1080, 640, .55], wall: [1180, 590, .82], old: [302, 640, .82], castle: [344, 642, .82], giunta: [636, 650, .78], magno: [930, 646, .74], gate: [1385, 630, .64], aquila: [1385, 630, .8], garden: [1210, 690, .5], outer: [780, 778, 1.1], tree: [180, 735, .66], tree2: [1290, 735, .6], crane: [650, 665, .85] },
  FOLDS: [
    { show: ["mountain", "cloud", "cloud2", "vines", "house", "house2", "tree", "tree2"], x: 800, cap: "kCap0", lines: [] },
    { show: ["wall", "gate", "crane", "old"], x: 330, cap: "kCap1", lines: [["custode", "kp1"]] },
    { show: ["aquila"], hide: ["gate"], x: 1330, cap: "kCap2", lines: [["jamie", "kp2"], ["custode", "kp3"], ["jamie", "kp4"], ["alice", "kp5"], ["salvanel", "kp6"]] },
    { show: ["castle"], hide: ["old", "crane"], x: 372, cap: "kCap3", lines: [["custode", "kp7"]] },
    { show: ["magno", "garden", "outer"], hide: ["house", "house2", "vines", "tree", "tree2"], x: 900, cap: "kCap4", lines: [["custode", "kp8"], ["salvanel", "kp9"]] },
    { show: ["giunta"], x: 650, cap: "kCap5", lines: [["custode", "kp10"], ["jamie", "kp11"]] } ],
  open(end) { Object.assign(this, { end, up: {}, down: {}, n: -1, x: 800, t0: scene.time }); scene.closeup = (...a) => this.draw(...a); UI.panel = true; Sound.page(); setTimeout(() => this.fold(0), 700); },
  // One fold: what goes lies down, what comes stands up with a rustle, and only then somebody speaks.
  fold(n) {
    if (scene.closeup === null) return; const f = this.FOLDS[n]; if (!f) return this.shut(); this.n = n; this.t1 = scene.time; UI.panel = true; for (const k of f.hide || []) { this.down[k] = scene.time; }
    const wait = f.hide ? 380 : 120; f.show.forEach((k, i) => { this.up[k] = scene.time + (wait + i * (n ? 260 : 110)) / 1000; setTimeout(() => { if (scene.closeup) { Sound.page(); if (n && i === f.show.length - 1) Sound.stone(); } }, wait + i * (n ? 260 : 110)); });
    setTimeout(() => { UI.panel = false; if (f.lines.length) UI.say(f.lines, () => this.fold(n + 1)); else this.fold(n + 1); }, wait + f.show.length * (n ? 260 : 110) + 900);
  },
  shut() { UI.panel = true; Sound.page(); this.x1 = scene.time; setTimeout(() => { UI.panel = false; scene.closeup = null; this.end(); }, 1500); },
  // Standing: 0 flat on the page, 1 upright; it swings a little past the middle, like card.
  stand(k) { const T = scene.time, u = this.up[k], d = this.down[k]; if (u === undefined || T < u) return 0; let q = Math.min(1, (T - u) / .55) - 1, s = 1 + 2.7 * q ** 3 + 1.7 * q ** 2; if (d !== undefined && d > u) s = Math.max(0, 1 - (T - d) / .3); return s; },
  draw(x, vw, vh) {
    const T = scene.time, tall = vh > vw, page = scene.img(S4 + "page.webp"), ok = i => i.complete && i.naturalWidth, f = this.FOLDS[Math.max(0, this.n)], last = this.x1 && this.x1 > this.t0;
    x.fillStyle = "#24130b"; x.fillRect(0, 0, vw, vh); const s = tall ? vw / 780 : Math.max(vw / 1600, Math.min(vh / 900, vw / 1500)), want = tall ? (last ? 800 : f.x) : 800, e = Math.min(1, (T - (this.was || T)) * 2.4); this.was = T; this.x += (want - this.x) * e;
    const zoom = tall && (last || this.n < 1) ? vw / 1560 / s : 1; this.z = (this.z || zoom) + (zoom - (this.z || zoom)) * e; const k = s * this.z, half = vw / 2 / k, cx = half * 2 >= 1600 ? 800 : Math.max(half, Math.min(1600 - half, this.x)); x.save(); x.translate(vw / 2 - cx * k, vh * (tall ? .56 : .55) - 450 * k); x.scale(k, k); x.imageSmoothingEnabled = true;
    if (ok(page)) x.drawImage(page, 0, 0, 1600, 900);
    const list = Object.entries(this.AT).map(([n, [a, b, z]]) => ({ n, a, b, z, q: this.stand(n) })).filter(o => o.q > .01).sort((p, r) => p.b - r.b);
    for (const o of list) {
      const i = scene.img(S4 + o.n.replace("2", "") + ".webp"); if (!ok(i)) continue; const w = i.naturalWidth * o.z, h = i.naturalHeight * o.z, sky = o.n.startsWith("cloud"), a = o.a + (sky ? Math.sin(T * .35 + o.a) * 10 : 0);
      if (!sky) { x.save(); x.translate(a, o.b - 3); x.transform(1, 0, -.55, 1, 0, 0); x.fillStyle = "rgba(70,38,14,.24)"; x.fillRect(-w * .47, -h * .28 * Math.min(1, o.q), w * .94, h * .28 * Math.min(1, o.q)); x.restore(); }
      x.save(); x.translate(a, o.b); x.transform(1, 0, (1 - Math.min(1, o.q)) * .25 + Math.sin(T * 1.1 + o.a) * .004, o.q, 0, 0); x.drawImage(i, -w / 2, -h, w, h); x.restore();
    }
    x.restore();
    const cap = t(last ? "kOpen" : f.cap), z = Math.max(24, Math.min(46, vw * .07)), y = tall ? vh * .56 - 450 * k - z * .9 : vh - z * .95, on = this.n < 0 ? 0 : Math.min(1, (T - this.t1) * 2); x.globalAlpha = on; x.font = z + "px Hand, cursive"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = z * .2; x.strokeStyle = "#24130b"; x.strokeText(cap, vw / 2, y); x.fillStyle = "#ffe08a"; x.fillText(cap, vw / 2, y); x.globalAlpha = 1;
  }
};
const c12 = {
  HERE: ["castello", "biglietteria"],
  ART: [...["face-custode", "custode-talk", "face-alice", "alice-talk", "jamie-talk", "salvanel-talk"].map(n => S2 + n + ".webp"), ...["custode", "c19", "c14", "r28", "p13", "c25"].map(n => "assets/sprites/people/" + n + ".webp"), ...["page", "old", "castle", "magno", "giunta", "gate", "aquila", "wall", "garden", "outer", "tree", "vines", "cloud", "mountain", "crane", "house"].map(n => S4 + n + ".webp")],
  read() { Paper.open(() => { found(); set({ leaflet: true }); Sound.ding(); UI.say([["custode", "kq1"]]); }); },
  desk() {
    if (!G.leaflet) return UI.say([["jamie", "kd1"], ["custode", "kd2"], ["jamie", "kd3"], ["custode", "kd4"]], () => c12.read());
    UI.ask("custode", "kq2", [["kqYes", () => c12.read()], ["kqNo", () => UI.say([["custode", "kq1"]])]]);
  },
  // The desk is part of the plate: it is drawn again over the attendant, so that she stands behind it.
  counter(x) { const i = scene.img(P + "castle-ticket.webp"); if (!i.complete || !i.naturalWidth) return; x.save(); x.beginPath(); [[351, 256], [452, 291], [764, 266], [764, 392], [452, 424], [351, 372]].forEach(([a, b], n) => x[n ? "lineTo" : "moveTo"](a, b)); x.closePath(); x.clip(); x.drawImage(i, 0, 0, 960, 540); x.restore(); }
};
PLACES.castello = { plate: P + "castle-entrance.webp", zoom: 1.04, light: "rgba(255,220,150,.03)", start: { x: 120, y: 508, dir: "right" }, also: c12.ART, scale: y => 70 + (y - 368) * .3, sides: [30, 930], solids: [], layers: [],
  strip: x => [x < 268 || x > 446 ? 484 : Math.max(368, line([268, 474], [398, 366], [446, 366])(x)), 532],
  tick() { if (!c12.hello && !scene.moving && !UI.busy() && !G.leaflet) { c12.hello = true; UI.say([["jamie", "kc1"], ["salvanel", "kc2"], ["alice", "kc3"]]); } },
  actors: [{ id: "alice", sprite: "alice", size: TALL.alice, x: 236, y: 500, dir: "right", face: true, reach: 44, stand: [204, 512], use: () => UI.say([["alice", "kc3"]]) }, { ...way("up", [422, 372], [422, 300], () => go("biglietteria", "wDesk")), id: "gate" },
    ...crowd(["c19", [[640, 496], [700, 506], [610, 502]], 24], ["c25", [[900, 520], [560, 524]], 30], ["r28", [[780, 500], [860, 512]], 26])] };
PLACES.biglietteria = { plate: P + "castle-ticket.webp", zoom: 1.04, light: "rgba(255,210,140,.04)", start: { x: 250, y: 440, dir: "right" }, also: c12.ART, scale: y => 168 + (y - 400) * .42, sides: [40, 920], solids: [], layers: [],
  strip: x => [line([0, 418], [340, 412], [452, 446], [764, 410], [960, 430])(x), 530],
  over(x, s) { s.glow(422, 214, 60, .35 + Math.sin(s.time * 5) * .04, "255,200,110"); },
  actors: [{ id: "custode", sprite: "custode", size: TALL.custode, x: 600, y: 344, dir: "front", face: true, reach: 70, get stand() { return [588, 446]; }, use: () => c12.desk() }, { id: "counter", sprite: "custode", size: 1, x: 600, y: 345, paint: c12.counter },
    { id: "alice", sprite: "alice", size: TALL.alice, x: 402, y: 470, dir: "right", face: true, reach: 46, stand: [350, 486], use: () => UI.say([["alice", G.leaflet ? "kp5" : "kc3"]]) }, { id: "stairs", x: 868, y: 392, box: [820, 130, 920, 390], mark: [868, 180], stand: [850, 436], reach: 40, use: () => UI.say([["custode", "kq3"]]) },
    { ...way("left", [168, 424], [180, 200], () => go("castello", null, { x: 422, y: 392, dir: "front" })), id: "out" }] };
Object.assign(MUSIC, { castello: "square", biglietteria: "square" });
{ const goal = c2.goal, aim = c2.aimAt; c2.goal = () => G.place === "castello" ? "ogIn" : G.place === "biglietteria" ? (G.leaflet ? "ogWait" : "ogDesk") : goal(); c2.aimAt = () => G.place === "castello" ? "gate" : G.place === "biglietteria" ? (G.leaflet ? false : "custode") : aim(); }
