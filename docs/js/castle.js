// Chapter 4, scene 0: Sunday morning at the Castello del Buonconsiglio. The attendant gives Jamie an old leaflet, and the Castle takes its colours one part at a time (?scena=castello).
// The buildings and their dates are real; the ticket room, the attendant and the old leaflet are invented, and the view is the illustrated visitor map, used with permission.
Object.assign(TEXT, {
  custode: ["La custode", "The attendant"], march: ["Marzo", "March"], wCast: ["Il mese che manca", "The missing month"], wDesk: ["La biglietteria", "The ticket desk"],
  ogIn: ["Entra nel Castello", "Go into the Castle"], ogDesk: ["Parla con la custode", "Talk to the attendant"], ogWait: ["Continua: Torre Aquila", "To be continued: Torre Aquila"], h_ogIn: ["Sali la scala, fino al portone.", "Go up the steps, to the gate."], h_ogDesk: ["È dietro il bancone.", "She is behind the desk."], h_oFour: ["Apri la mappa e tocca il Castello del Buonconsiglio.", "Open the map and tap the Castello del Buonconsiglio."], h_ogWait: ["Il resto del capitolo 4 arriva presto.", "The rest of chapter 4 is coming soon."],
  kc1: ["Il Castello del Buonconsiglio. Da vicino è enorme.", "The Castello del Buonconsiglio. It is huge from here."], kc2: ["Cantine ottime. Ci ho dormito due secoli.", "Excellent cellars. I slept there for two centuries."], kc3: ["Torre Aquila è in fondo. Dobbiamo passare da qui.", "Torre Aquila is at the far end. We have to go through here."],
  kd1: ["Buongiorno. Vorremmo vedere Torre Aquila.", "Good morning. We would like to see Torre Aquila."], kd2: ["Un biglietto in più. Si entra ogni quarantacinque minuti, e si entra con me.", "One more ticket. You go in every forty-five minutes, and you go in with me."], kd3: ["E intanto?", "And meanwhile?"], kd4: ["Intanto c'è questo. Si apre piano: è vecchio.", "Meanwhile there is this. Open it slowly: it is old."],
  kp1: ["Il pezzo più vecchio. Milleduecento: una fortezza, vicino alle mura.", "The oldest piece. The 1200s: a fortress, by the town walls."], kp2: ["E quella, tutta sola in fondo?", "And that one, all alone at the end?"], kp3: ["Torre Aquila. Quella dopo, con me.", "Torre Aquila. That one later, with me."], kp4: ["Si chiama così perché c'era un'aquila!", "It is called that because there was an eagle!"], kp5: ["No. Perché da lì, probabilmente, partiva la strada per Aquileia.", "No. Because the road to Aquileia probably started there."], kp6: ["Io ve l'avevo detto: porta il nome dell'aquila. Quasi.", "I told you: it is named after the eagle. Almost."],
  kp7: ["Il vescovo Hinderbach voleva una loggia, per guardare la città.", "Bishop Hinderbach wanted a loggia, to look at the town."], kp8: ["Il vescovo Bernardo Cles voleva un palazzo. L'ha avuto in otto anni.", "Bishop Bernardo Cles wanted a palace. He got it in eight years."], kp9: ["Il Diavolo l'altro l'ha fatto in una notte.", "The Devil built the other one in one night."], kp10: ["E questo unisce i due. Una cucitura.", "And this one joins the two. A seam."], kp11: ["Tre palazzi che fanno finta di essere uno.", "Three palaces pretending to be one."],
  kq1: ["È quasi ora. Prima vi conto.", "It is almost time. First I count you."], kq2: ["Rileggi il pieghevole?", "Read the leaflet again?"], kqYes: ["Sì, da capo", "Yes, from the start"], kqNo: ["No, grazie", "No, thank you"], kq3: ["Di là si va alla torre. Si aspetta il turno.", "That is the way to the tower. We wait for our turn."],
  kCap1: ["Castelvecchio, Duecento", "Castelvecchio, the 1200s"], kCap2: ["Torre Aquila, 1400 circa", "Torre Aquila, around 1400"], kCap3: ["La loggia, 1475", "The loggia, 1475"], kCap4: ["Magno Palazzo, 1528-1536", "Magno Palazzo, 1528-1536"], kCap5: ["Giunta Albertiana, 1686", "Giunta Albertiana, 1686"], kCap6: ["Torre Aquila", "Torre Aquila"], kp12: ["E noi andiamo qui.", "And this is where we are going."],
  nCastle: ["Il Castello è cresciuto un pezzo alla volta: Castelvecchio nel Duecento, la loggia nel 1475, il Magno Palazzo nel 1528-1536, la Giunta Albertiana nel 1686. La veduta è la mappa illustrata per i visitatori, usata con il permesso della Provincia autonoma di Trento (credits: Museo Castello del Buonconsiglio). La biglietteria, la custode e il pieghevole sono inventati.", "The Castle grew one piece at a time: Castelvecchio in the 1200s, the loggia in 1475, the Magno Palazzo in 1528-1536, the Giunta Albertiana in 1686. The view is the illustrated visitor map, used with permission of the Autonomous Province of Trento (credits: Museo Castello del Buonconsiglio). The ticket room, the attendant and the leaflet are invented."]
});
Object.assign(PEOPLE, { custode: { size: .97, says: "bQueue" }, march: { size: .75, says: "bQueue" } });
Object.assign(TALL, { custode: .97, march: .75 });
Object.assign(NEAR, { kd2: 1, kd4: 3, kq1: 2, kq3: 1 });
{ const old = NOTES.tales; NOTES.tales = () => [...old(), [G.leaflet, "nCastle", [["Castello del Buonconsiglio", "https://www.buonconsiglio.it/en/castello-del-buonconsiglio/"], ["Comune di Trento", "https://old.comune.trento.it/Aree-tematiche/Cultura-e-turismo/Visitare/Musei/Schloss-Buonconsiglio/(language)/eng-GB"]]]]; }

// The leaflet: the view of the whole Castle, faint like an old print. Each part takes its colours when the attendant names it.
const S4 = "assets/sprites/chapter-4/";
const Paper = {
  BOX: { ground: [137, 238, 1479, 769], aquila: [1425, 240, 1491, 399], wall: [1071, 240, 1434, 404], giunta: [649, 346, 784, 519], magno: [652, 243, 1109, 498], castle: [362, 274, 673, 548] }, // where the parts lie on the page of 1600 x 900
  TIP: [40.5, -2.5], LOGGIA: [530, 406, 606, 432],
  FOLDS: [
    { show: ["castle"], x: 500, cap: "kCap1", lines: [["custode", "kp1"]] },
    { show: ["wall", "aquila"], x: 1300, cap: "kCap2", lines: [["jamie", "kp2"], ["custode", "kp3"], ["jamie", "kp4"], ["alice", "kp5"], ["salvanel", "kp6"]] },
    { show: [], ring: true, x: 560, cap: "kCap3", lines: [["custode", "kp7"]] },
    { show: ["magno", "ground"], x: 860, cap: "kCap4", lines: [["custode", "kp8"], ["salvanel", "kp9"]] },
    { show: ["giunta"], x: 700, cap: "kCap5", lines: [["custode", "kp10"], ["jamie", "kp11"]] },
    { show: [], cross: true, x: 1250, cap: "kCap6", lines: [["custode", "kp12"]] } ],
  open(end) { Object.assign(this, { end, up: {}, n: -1, x: 800, z: 0, was: 0, ring: 0, cross: 0, last: false }); scene.closeup = (...a) => this.draw(...a); UI.panel = true; Sound.page(); setTimeout(() => this.fold(0), 1300); },
  // One part at a time: it gets its colours from the ground up, in a cloud of dust, and only then somebody speaks.
  fold(n) {
    if (scene.closeup === null) return; const f = this.FOLDS[n]; if (!f) return this.shut(); this.n = n; this.t1 = scene.time; Sound.heat = Math.min(5, n + 1); UI.panel = true;
    f.show.forEach((k, i) => { this.up[k] = scene.time + .5 + i * .5; setTimeout(() => { if (scene.closeup) Sound.stone(); }, 500 + i * 500); }); if (f.ring) this.ring = scene.time + .5; if (f.cross) { this.cross = scene.time + .5; [1500, 1950].forEach(ms => setTimeout(() => scene.closeup && Sound.click(), ms)); }
    setTimeout(() => { UI.panel = false; UI.say(f.lines, () => this.fold(n + 1)); }, 1500 + f.show.length * 350);
  },
  shut() { UI.panel = true; this.last = true; setTimeout(() => { UI.panel = false; scene.closeup = null; this.end(); }, 1500); },
  // Torre Aquila lights up, at the end of chapter 3: the rest gets darker and the outline of the tower blinks. k: how dark, from 0 to 1; blink: how bright, from 0 to 1.
  SHAPE: [[1427, 266], [1459, 241], [1490, 264], [1483, 270], [1483, 390], [1452, 390], [1451, 351], [1432, 342], [1432, 271]],
  light(x, k, blink, z = 1) {
    if (k <= 0) return; const path = () => { this.SHAPE.forEach(([a, b], n) => x[n ? "lineTo" : "moveTo"](a, b)); x.closePath(); }; x.save(); x.beginPath(); x.rect(0, 0, 1600, 900); path(); x.fillStyle = `rgba(24,12,34,${.3 * k})`; x.fill("evenodd");
    x.lineJoin = "round"; for (const [w, c] of [[64, .16], [44, .24], [28, .5]]) { x.beginPath(); path(); x.lineWidth = w * z; x.strokeStyle = `rgba(255,190,60,${c * blink * k})`; x.stroke(); } x.beginPath(); path(); x.lineWidth = 15 * z; x.strokeStyle = `rgba(255,${Math.round(176 + 68 * blink)},${Math.round(30 + 150 * blink)},${k})`; x.stroke();
    const i = scene.img(S4 + "view-full.webp"); x.beginPath(); path(); x.clip(); if (i.complete && i.naturalWidth) x.drawImage(i, 0, 0, 1600, 900); x.restore(); // the light stays around the tower, not over it
  },
  // Her hand comes in from the edge, taps the tower twice and stays there.
  point(x, t) {
    const i = scene.img(S4 + "hand.webp"); if (t < 0 || !i.complete || !i.naturalWidth) return; const q = 1 - (1 - Math.min(1, t / .6)) ** 3, tap = t > .6 && t < 1.5 ? Math.abs(Math.sin((t - .6) / .45 * Math.PI)) : 0, rest = t > 1.5 ? Math.sin((t - 1.5) * 2.2) * 2.5 : 0, z = .74, d = (1 - q) * 420 + tap * 26 + rest, X = 1474 + d * .62, Y = 372 + d;
    x.save(); x.translate(X, Y); x.scale(z, z); x.imageSmoothingEnabled = true; x.shadowColor = "rgba(40,18,8,.45)"; x.shadowBlur = 14; x.shadowOffsetX = 10 + tap * 14; x.shadowOffsetY = 14 + tap * 16; x.drawImage(i, -this.TIP[0], -this.TIP[1]); x.restore();
  },
  draw(x, vw, vh) {
    const T = scene.time, tall = vh > vw, ok = i => i.complete && i.naturalWidth, f = this.FOLDS[Math.max(0, this.n)], wide = this.last || this.n < 0, e = Math.min(1, (T - (this.was || T)) * 2.2); this.was = T;
    x.fillStyle = "#24130b"; x.fillRect(0, 0, vw, vh); const s = Math.max(vw / 1600, Math.min(vh / 900, vw / 1500)), z = wide ? 1 : tall ? 2.1 : 1.12, to = wide ? 800 : f.x; this.z = (this.z || 1) + (z - (this.z || 1)) * e; this.x += (to - this.x) * e;
    const k = s * this.z, half = vw / 2 / k, cx = half * 2 >= 1600 ? 800 : Math.max(half, Math.min(1600 - half, this.x)), top = vh * (tall ? .56 : .54) - 470 * k; x.save(); x.translate(vw / 2 - cx * k, top); x.scale(k, k); x.imageSmoothingEnabled = true; const base = scene.img(S4 + "view-faint.webp"); if (ok(base)) x.drawImage(base, 0, 0, 1600, 900);
    for (const n of ["ground", "castle", "wall", "aquila", "magno", "giunta"]) {
      const u = this.up[n], i = scene.img(S4 + "view-" + n + ".webp"); if (u === undefined || T < u || !ok(i)) continue; const [a, b, c, d] = this.BOX[n], w = c - a, h = d - b, q = Math.min(1, (T - u) / 1.1), y = d - h * q; x.save(); x.beginPath(); x.rect(a, y, w, h * q + 1); x.clip(); x.drawImage(i, a, b, w, h); if (q === 1 && T - u < 1.7) { x.globalCompositeOperation = "source-atop"; x.globalAlpha = (1.7 - T + u) * .5; x.drawImage(i, a, b, w, h); } x.restore();
      if (q < 1) for (let m = 0; m < 26; m++) { const r = Math.sin(m * 91.7 + Math.floor(T * 9) * 13.1) * .5 + .5, v = Math.sin(m * 37.3 + Math.floor(T * 9) * 7.7) * .5 + .5, g = 8 + v * 20; x.fillStyle = `rgba(232,214,180,${.35 + v * .4})`; x.fillRect(Math.round((a + r * w) / 6) * 6, Math.round((y - 12 + (v - .4) * 46) / 6) * 6, Math.round(g / 6) * 6, Math.round(g / 6) * 6); }
    }
    if (this.ring && T > this.ring && this.n === 2) { const [a, b, c, d] = this.LOGGIA, q = Math.min(1, (T - this.ring) * 1.6); x.strokeStyle = "#fff3d6"; x.lineWidth = 11; x.lineCap = "round"; for (let m = 0; m < 2; m++) { x.beginPath(); x.ellipse((a + c) / 2, (b + d) / 2, (c - a) * .72, (d - b) * 1.35, -.08, -1.2, -1.2 + 6.5 * q); x.stroke(); x.strokeStyle = "#c1121f"; x.lineWidth = 5.5; } }
    if (this.cross) this.point(x, T - this.cross); x.restore();
    if (this.n < 0 || this.last) return; const cap = t(f.cap), h = Math.max(24, Math.min(46, vw * .07)), y = tall ? Math.max(170, top + 250 * k - h) : vh - h * .95; x.globalAlpha = Math.min(1, (T - this.t1) * 2); x.font = h + "px Hand, cursive"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = h * .24; x.strokeStyle = "#24130b"; x.strokeText(cap, vw / 2, y, vw - 20); x.fillStyle = "#ffe08a"; x.fillText(cap, vw / 2, y, vw - 20); x.globalAlpha = 1;
  }
};
const c12 = {
  HERE: ["castello", "biglietteria"],
  ART: [...["face-custode", "custode-talk", "face-alice", "alice-talk", "jamie-talk", "salvanel-talk"].map(n => S2 + n + ".webp"), ...["custode", "c19", "c14", "r28", "p13", "c25"].map(n => "assets/sprites/people/" + n + ".webp"), ...["faint", "ground", "castle", "wall", "aquila", "magno", "giunta"].map(n => S4 + "view-" + n + ".webp"), S4 + "hand.webp"],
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
  tick() { if (!c12.hello && !scene.moving && !UI.busy() && !G.leaflet) { c12.hello = true; UI.say([["jamie", "kc1"], ["salvanel", "kc2"], ["alice", "kc3"]]); } Sound.heat = 1; },
  actors: [{ id: "alice", sprite: "alice", size: TALL.alice, x: 236, y: 500, dir: "right", face: true, reach: 44, stand: [204, 512], use: () => UI.say([["alice", "kc3"]]) }, { ...way("up", [422, 372], [422, 300], () => go("biglietteria", "wDesk")), id: "gate" },
    ...crowd(["c19", [[640, 496], [700, 506], [610, 502]], 24], ["c25", [[900, 520], [560, 524]], 30], ["r28", [[780, 500], [860, 512]], 26])] };
PLACES.biglietteria = { plate: P + "castle-ticket.webp", zoom: 1.04, light: "rgba(255,210,140,.04)", start: { x: 250, y: 440, dir: "right" }, also: c12.ART, scale: y => 168 + (y - 400) * .42, sides: [40, 920], solids: [], layers: [],
  strip: x => [line([0, 418], [340, 412], [452, 446], [764, 410], [960, 430])(x), 530],
  tick() { if (!scene.closeup) Sound.heat = G.leaflet ? 2 : 0; },
  over(x, s) { s.glow(422, 214, 60, .35 + Math.sin(s.time * 5) * .04, "255,200,110"); },
  actors: [{ id: "custode", sprite: "custode", size: TALL.custode, x: 600, y: 344, dir: "front", face: true, reach: 70, get stand() { return [588, 446]; }, use: () => c12.desk() }, { id: "counter", sprite: "custode", size: 1, x: 600, y: 345, paint: c12.counter },
    { id: "alice", sprite: "alice", size: TALL.alice, x: 402, y: 470, dir: "right", face: true, reach: 46, stand: [350, 486], use: () => UI.say([["alice", G.leaflet ? "kp5" : "kc3"]]) }, { id: "stairs", x: 868, y: 392, box: [820, 130, 920, 390], mark: [868, 180], stand: [850, 436], reach: 40, use: () => UI.say([["custode", "kq3"]]) },
    { ...way("left", [168, 424], [180, 200], () => go("castello", null, { x: 422, y: 392, dir: "front" })), id: "out" }] };
Object.assign(MUSIC, { castello: "castle", biglietteria: "castle" });
{ const goal = c2.goal, aim = c2.aimAt; c2.goal = () => G.place === "castello" ? "ogIn" : G.place === "biglietteria" ? (G.leaflet ? "ogWait" : "ogDesk") : goal(); c2.aimAt = () => G.place === "castello" ? "gate" : G.place === "biglietteria" ? (G.leaflet ? false : "custode") : aim(); }
