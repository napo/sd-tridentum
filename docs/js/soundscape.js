// What one hears besides the music: water, places, creatures, stones, and the stories that open with a sound and a theme of their own.
Object.assign(Sound, {
  // ---- water. Four seconds of a real-looking stream, made once: a low body, a hiss, and hundreds of small bubbles.
  brook() {
    if (this.brookBuf) return this.brookBuf; const sr = this.ac.sampleRate, n = sr * 6, b = this.ac.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lo = 0, lo2 = 0, hi = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1, slow = .75 + .25 * Math.sin(i / sr * 6.283 / 3 + c) + .15 * Math.sin(i / sr * 6.283 / 1.2); lo += (w - lo) * .07; lo2 += (lo - lo2) * .3; hi += (w - hi) * .45; d[i] = lo2 * 1.5 * slow + (w - hi) * .085; }
      for (let k = 0; k < 420; k++) { const at = Math.floor(Math.random() * n), f0 = 380 + Math.random() ** 2 * 1700, len = Math.floor(sr * (.018 + Math.random() * .05)), a = .05 + Math.random() * .16; for (let i = 0; i < len; i++) { const t = i / len; d[(at + i) % n] += Math.sin(6.283 * f0 * (1 + t * .5) * i / sr) * a * (1 - t) ** 2 * Math.min(1, i / 40); } } }
    return this.brookBuf = b;
  },
  // v from 0 to 1, louder when near. The place decides how the water sounds: a waterfall is wide and deep, a river is dark, a fountain is bright.
  WATER: { fall: [.62, 5200, .95], river: [.7, 1500, .8], fountain: [1, 7000, .62] },
  stream(v) {
    if (!this.ac || this.muted) return; if (!this.water) { if (v <= 0) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.brook(); s.loop = true; f.type = "lowpass"; g.gain.value = 0; s.connect(f).connect(g).connect(this.out); s.start(); this.water = g; this.spring = [s, f]; }
    const kind = ["sopra", "scalini", "scala", "passerella", "forra", "dietro", "cornicchio", "sentiero", "bocca"].includes(G.place) ? "fall" : ["fiume", "river", "notte", "aperta", "pietra", "canale", "verde", "vanga", "riva"].includes(G.place) ? "river" : "fountain", [rate, cut, k] = this.WATER[kind], now = this.ac.currentTime; if (kind === this.kind && Math.abs(v - (this.wet || 0)) < .015 && now - (this.wetAt || 0) < 1) return; this.kind = kind; this.wetAt = now; this.spring[0].playbackRate.setTargetAtTime(rate, now, .2); this.spring[1].frequency.setTargetAtTime(cut, now, .2);
    this.wet = v; this.water.gain.setTargetAtTime(Math.max(0, v) ** .8 * k * .78, now, .3); this.balance();
  },
  // The music makes room for loud water, for the big effects and, a little, for whoever is speaking.
  aside: 0, balance() { if (!this.ac) return; const busy = typeof UI === "object" && UI.queue.length, v = .62 * (1 - Math.min(.45, (this.wet || 0) * .5)) * (busy ? .82 : 1) * (this.ac.currentTime < this.aside ? .3 : 1); this.mus.gain.setTargetAtTime(v, this.ac.currentTime, .18); },
  room4(s) { if (this.on()) { this.aside = this.ac.currentTime + s; this.balance(); } },
  // ---- the eagle and the stone
  // Stone eyelids that scrape, a deep breath, and a light behind them.
  eye() { this.room4(1.6); this.noise(210, 1.1, .5, 0, 420, 3); this.noise(900, .8, .16, .1, 1500, 5); [0, .13, .29, .42, .6].forEach(a => this.noise(1700 + a * 900, .05, .14, a, 700, 4)); this.tone(55, 1.6, .22, .1, "sine", 82); this.tone(110, 1.3, .06, .15, "sawtooth", 73); [880, 1109, 1319].forEach((f, i) => this.tone(f, 1.5, .035, .65 + i * .08, "sine")); },
  // The crack: dry snaps that run, the block that gives way, pebbles.
  crack(big = 1) { this.room4(1.4); let t = 0; for (let i = 0; i < 7 * big; i++) { this.noise(1500 + Math.random() * 2600, .035, .5 * big * (1 - i * .06), t, 500, 1.2); this.noise(330, .06, .34 * big, t, 90, 1); t += .025 + Math.random() * .09; } this.noise(120, .9, .75 * big, .05, 45, .9); this.tone(70, .8, .28 * big, .03, "sine", 34); for (let i = 0; i < 9; i++) this.noise(1100 + Math.random() * 1500, .03, .11, .45 + i * .08 + Math.random() * .06, 600, 6); },
  // Stone that climbs up a body for almost three seconds.
  petrify() { this.room4(3); for (let i = 0; i < 26; i++) this.noise(260 + i * 34, .12, .16 + i * .006, i * .1, 180 + i * 20, 2.5); this.tone(98, 2.7, .1, 0, "sawtooth", 49); this.noise(140, .5, .6, 2.65, 50, 1); this.tone(65, .9, .3, 2.65, "sine", 36); },
  screech() { this.room4(1); [0, .34].forEach((a, i) => { this.tone(2100 - i * 200, .42, .13, a, "sawtooth", 980); this.noise(2600, .36, .4, a, 1300, 2); }); },
  wings(n = 5) { for (let i = 0; i < n; i++) this.noise(420, .18, .6, i * .2, 150, .7); },
  slab() { this.room4(2.2); for (let i = 0; i < 16; i++) this.noise(150 + Math.random() * 120, .2, .4, i * .11, 70, 1.4); this.noise(110, .5, .7, 1.8, 45, 1); this.tone(52, .9, .3, 1.8, "sine", 32); },
  // ---- things
  // A bottle that fills: the note goes up with the water.
  pour(s = 2.4) { if (!this.on()) return; this.room4(s); const ac = this.ac, n = ac.currentTime + .1, o = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), h = ac.createGain(); o.buffer = this.brook(); o.loop = true; o.playbackRate.value = 1.25; f.type = "bandpass"; f.Q.value = 5; f.frequency.setValueAtTime(330, n); f.frequency.exponentialRampToValueAtTime(1500, n + s); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(3.2, n + .15); g.gain.setValueAtTime(3.2, n + s - .15); g.gain.linearRampToValueAtTime(0, n + s); h.gain.value = .22; o.connect(f).connect(g).connect(this.out); o.connect(h).connect(g); o.start(n); o.stop(n + s + .1); for (let i = 0; i < 12; i++) this.tone(420 + i * 65, .06, .06, .2 + i * s / 13, "sine", 620 + i * 80); this.tone(1320, .5, .08, s + .1, "sine"); },
  splash() { this.noise(1300, .55, .7, 0, 420, .6); this.noise(3600, .35, .35, .04, 1600, .7); [.16, .27, .4, .52].forEach((a, i) => this.tone(520 + i * 130, .08, .07, a, "sine", 900 + i * 120)); },
  creak() { this.tone(95, .9, .09, 0, "sawtooth", 150); this.noise(520, .8, .5, 0, 880, 7); this.noise(300, .3, .16, .7, 120, 2); },
  wind(s = 3) { this.noise(260, s, .6, 0, 620, 1); this.noise(700, s * .8, .4, s * .2, 320, 2); },
  sea(s = 4) { for (let i = 0; i < 2; i++) { this.noise(240, s * .6, .4, i * s * .5, 700, .6); this.noise(1500, s * .5, .1, i * s * .5 + .4, 500, .6); } },
  horn() { [110, 165].forEach(f => this.tone(f, 1.8, .1, 0, "sawtooth", f * .98)); },
  growl() { for (let i = 0; i < 9; i++) this.tone(82 + Math.random() * 22, .1, .13, i * .08, "sawtooth", 62); this.noise(340, .8, .2, 0, 170, 2); },
  crowd() { this.noise(620, 1.8, .6, 0, 900, .6); for (let i = 0; i < 14; i++) this.noise(420 + Math.random() * 700, .14, .42, Math.random() * 1.2, 380, 4); },
  toll() { this.tone(196, 2.8, .13, 0, "sine"); this.tone(470, 1.8, .05, 0, "sine"); this.tone(98, 3, .08, 0, "sine"); },
  sheep() { [0, .7].forEach((a, i) => { for (let k = 0; k < 5; k++) this.tone(410 - i * 70, .08, .08, a + k * .075, "sawtooth", 360 - i * 60); }); [0, .5, .85, 1.5].forEach(a => this.tone(1245, .5, .03, a, "sine")); },
  // A page, then a harp that goes up: once upon a time. dark: it goes down.
  once(dark) { this.page(); const k = [294, 349, 440, 587, 698, 880, 1175]; (dark ? k.slice().reverse() : k).forEach((f, i) => this.tone(f, 1.3, .06, .12 + i * .075, "triangle")); },
  close() { this.page(); [880, 587, 440].forEach((f, i) => this.tone(f, .7, .04, .06 + i * .09, "triangle")); },

  // ---- the places. Each has a bed of small sounds, very low, that never repeats in the same way.
  AIR: { town: ["station hall exterior dante regione viale incrocio discesa vicolo svolta galasso belenzani1 belenzani2 geremia belenzani3 belenzani4 eagle duomo fiera ritorno1 ritorno2 ritorno3 ritorno4 ritorno5 ritorno6 ritorno7 ritorno8 ritorno9 ritorno10 banchetto sera castello sepolta valle terrazza tavola platform laghetto", .5], night: ["river notte aperta cornicchio bocca libreria manzoni palazzo mezzanotte giura fuori riva", .5], room: ["torre fbk bottega retro atrio sala biglietteria cammino mesi marzo cabina", .5], cave: ["forra dietro fiume pietra canale verde vanga", .6] },
  air() {
    if (!this.ac || this.muted || document.hidden || this.ac.state !== "running" || open === "start") return; const place = G.place, r = Math.random; let kind = ""; for (const k in this.AIR) if (this.AIR[k][0].split(" ").includes(place)) kind = k; if (opening >= 0 || scene.moving) kind = "";
    if (kind === "town") { for (let i = 0; i < 3; i++) this.noise(330 + r() * 500, .16 + r() * .2, .03 + r() * .035, r() * .9, 300, 5); if (r() < .06) this.tone(1500 + r() * 700, .09, .02, 0, "sine", 1900); if (r() < .05) for (let i = 0; i < 4; i++) this.noise(900, .07, .035, i * .13, 600, 6); if (r() < .02) this.toll(); }
    if (kind === "night") { const f = 4150 + r() * 160; if (r() < .7) for (let i = 0; i < 5; i++) this.tone(f, .035, .012, i * .055 + r() * .01, "sine"); if (r() < .03) { this.tone(392, .5, .03, 0, "sine", 350); this.tone(370, .7, .03, .75, "sine", 330); } if (r() < .1) this.noise(300, 1.4, .05, 0, 180, 1); }
    if (kind === "room") { if (r() < .5) this.noise(2300, .02, .035, 0, 1500, 6); if (r() < .06) this.noise(420, .4, .035, 0, 520, 9); if (["atrio", "sala"].includes(place)) for (let i = 0; i < 2; i++) this.noise(420 + r() * 500, .2, .045, r() * .8, 330, 5); }
    if (kind === "cave" && r() < .45) { const f = 700 + r() * 900; [0, .23, .46].forEach((a, i) => this.tone(f, .1, .05 / (i * 1.8 + 1), a, "sine", f * 1.7)); }
    // the fountains that had no voice
    if (place === "eagle" && !scene.moving) this.stream(scene.full ? .14 : Math.max(.12, 1 - Math.hypot(scene.player.x - 517, scene.player.y - 420) / 420) * .7);
  }
});
// ---- the eyes and the cracks follow the pictures: every time the eagle's head reaches a new frame there is its sound.
{ const draw = eagleHead; let was = 9, at = -9; eagleHead = function (x, W, H, f, show, shake) { const n = Math.min(7, Math.floor(f + .02)); if (scene.time - at > 1.2) was = n > 0 && n < 4 ? n - 1 : n === 4 ? 4 : n; at = scene.time; if (n > was) { if (was < 1 && n >= 1) Sound.eye(); else if (n >= 5 && was < 7) Sound.crack(n === 7 ? 1.3 : .8); } was = n; return draw(x, W, H, f, show, shake); }; }
{ const old = petrify, fn = (x, at, w) => { const f = scene.full; if (f && !f.cracked && f.t0 !== undefined && scene.time - f.t0 > 2.6) { f.cracked = true; Sound.petrify(); } old(x, at, w); }; TOLD.ta3[5] = fn; }

// ---- the stories: which lines belong to them, how they open, which music they have. The music of the place comes back when they end.
const STORIES = [
  { id: "legend", lines: "ta1 ta2 ta2b ta3 ta4", music: "legend", open: () => Sound.once(true) }, { id: "crayon", lines: "tb1 tb2 tb3", music: "crayon", open: () => Sound.once() }, { id: "farm", lines: "sv2 sv3 sv4 sv5", music: "farm", open: () => Sound.once() },
  { id: "hermit", lines: "he6 he6b he6c he7 he8 he9 he10 he11 he12 he13", music: "hermit", open: () => { Sound.wind(3); Sound.once(true); } }, { id: "voice", lines: "he1 he2 he3 he3b", music: null, open: () => Sound.wind(3) },
  { id: "ladies", lines: "x1 x2 x3 x4", music: "pact", open: () => { Sound.splash(); Sound.magic(); } }, { id: "devil", lines: "q1 q2 q3", music: "legend", open: () => Sound.once(true) }, { id: "negrelli", lines: "k1 k2 k3 k4", music: "books", open: () => Sound.once() },
  { id: "maia", lines: "nw1 nw2 nw2b nw3 ny1 ms4 naHow1 naHow2 ms5", music: null, open: () => Sound.once() }, { id: "banished", lines: "bs2 bs3 bs4 bs5 bs6 bs7 bs8 bs9", music: null, open: () => { Sound.growl(); Sound.once(true); } } ].map(s => ({ ...s, lines: new Set(s.lines.split(" ")) }));
// Single lines with a sound of their own.
const CUES = {
  ta1: () => Sound.wings(4), ta2: () => { Sound.noise(180, .5, .5, .3, 60, 1); setTimeout(() => Sound.sing(), 1300); }, ta2b: () => Sound.screech(), ta4: () => Sound.crowd(), tb1: () => Sound.wings(3), tb2: () => { Sound.crowd(); setTimeout(() => Sound.crack(.7), 900); }, tb3: () => [0, .15, .3].forEach((a, i) => Sound.tone([659, 784, 1047][i], .4, .08, a)),
  sv2: () => Sound.sheep(), sv3: () => Sound.jingle(true), sv5: () => Sound.wind(2.4), he1: () => Sound.growl(), he7: () => { for (let i = 0; i < 8; i++) Sound.noise(520, .06, .14, i * .16, 260, 1.5); }, he8: () => Sound.toll(), he12: () => Sound.creak(), q2: () => Sound.thud(), k1: () => Sound.sea(3),
  bs3: () => Sound.toll(), bs5: () => Sound.wind(3), bs7: () => { for (let i = 0; i < 5; i++) Sound.noise(240, .1, .2, i * .42, 110, 1.4); }, pr3: () => { Sound.sea(4); Sound.horn(); }, pr4: () => Sound.creak(), pr5: () => Sound.splash(), pr7: () => Sound.growl(), pr8: () => { Sound.toll(); setTimeout(() => Sound.creak(), 1300); }, pr9: () => Sound.splash(), pr10: () => Sound.crowd(), pr11: () => Sound.drip(),
  mi1: () => Sound.splash(), mi3: () => Sound.crowd(), mi4: () => Sound.splash(), mi7: () => Sound.sea(3), mi11: () => Sound.wind(2), or1: () => Sound.splash(), nn1: () => Sound.splash(), nn4: () => Sound.creak(), nk1: () => Sound.wind(3), gm1: () => Sound.splash(), kd4: () => Sound.page(), yu5: () => Sound.wings(3)
};
{
  let now = null, place = "", back = 0; const stage = UI.stage, hide = UI.hide, end = () => { if (!now) return; const s = now; now = null; if (s.music && Sound.name === s.music) Sound.music(place.at !== G.place ? MUSIC[G.place] || "water" : place.was); if (s.music) Sound.close(); };
  UI.stage = function (k) { const s = typeof k === "string" && STORIES.find(s => s.lines.has(k)); clearTimeout(back); if (s !== now) { if (now && !s) end(); if (s) { const was = now && now.music ? place.was : Sound.name; now = s; place = { was, at: G.place }; s.open(); if (s.music) Sound.music(s.music); } } if (typeof k === "string" && CUES[k]) CUES[k](); Sound.balance(); return stage.call(this, k); };
  UI.hide = function (...a) { clearTimeout(back); if (now) back = setTimeout(end, 700); setTimeout(() => Sound.balance(), 50); return hide.apply(this, a); };
}
// ---- doors, falls and the bottle
{ const fill = c10.fill; c10.fill = () => { if (G.sent && !G.bottle) Sound.pour(2.6); return fill(); }; const arrive = go; go = function (p, caption, start) { if (/^(bottega|retro|atrio|sala|biglietteria|fbk|libreria)$/.test(p) && p !== G.place) Sound.creak(); return arrive(p, caption, start); }; }
Object.assign(MUSIC, { banchetto: "fair", libreria: "books", manzoni: "books", bottega: "books", retro: "books", sala: "palace", dante: "station", regione: "station", viale: "station", incrocio: "square", discesa: "square", vicolo: "square", svolta: "square", galasso: "square" });
Object.defineProperty(MUSIC, "palazzo", { get: () => G.refused ? "march" : "palace", enumerable: true, configurable: true });
Object.defineProperty(MUSIC, "atrio", { get: () => G.refused ? "march" : "palace", enumerable: true, configurable: true });
// ---- ?suoni opens a page to listen to everything, one thing at a time.
if (new URLSearchParams(location.search).has("suoni")) window.addEventListener("load", () => {
  const box = document.createElement("div"), add = (tag, text, to = box) => { const e = document.createElement(tag); e.textContent = text; to.appendChild(e); return e; }; box.style.cssText = "position:fixed;inset:0;z-index:99;overflow:auto;background:#fff8e6;color:#221836;font:17px/1.4 system-ui,sans-serif;padding:18px max(18px,calc(50% - 360px)) 60px";
  const name = { travel: "Il viaggio", station: "La stazione e piazza Dante", water: "Acqua e mistero", square: "La città di sera", chase: "L'inseguimento", pact: "Il patto, la canzone della nonna", gorge: "La forra di notte", march: "La marcia (cresce)", joy: "La festa dopo la verità", serene: "La borraccia è piena", fair: "La fiera di giorno", books: "La libreria", palace: "Il ricevimento del Magnate", legend: "Storia: l'aquila della signora", crayon: "Storia: l'aquila del bambino", hermit: "Storia: il romito", farm: "Storia: il Salvanèl e la malga", castle: "Il Castello (cresce)", maia: "MAIA", tiptoe: "Gioco: in punta di piedi", puzzle: "Gioco: il rompicapo", work: "Gioco: al lavoro", contest: "Gioco: la sfida", bike: "Gioco: in bicicletta", worm: "Gioco: il baco da seta" };
  const fx = { eye: "L'aquila apre gli occhi", crack: "La crepa", petrify: "L'aquila diventa pietra", screech: "Il grido dell'aquila", wings: "Le ali", pour: "La borraccia si riempie", splash: "Acqua che si apre", drip: "Goccia", creak: "Porta di legno", stone: "Pietra", slab: "Lastra che si muove", wind: "Vento", sea: "Mare e nave", horn: "Sirena della nave", growl: "Bregostana", crowd: "Folla", toll: "Campana", sheep: "Malga", once: "Si apre una storia", close: "Si chiude una storia", sing: "Usignolo", magic: "Magia", found: "Trovato", page: "Pagina", phone: "Telefono", modem: "Modem di MAIA", dipper: "Merlo acquaiolo", wagtail: "Ballerina gialla", laugh: "Risata della finta Anguana", sizzle: "Saldatore", win: "Gioco vinto" };
  const button = (label, f, to) => { const b = add("button", label, to); b.style.cssText = "margin:0 8px 8px 0;padding:10px 14px;font:inherit;border:2px solid #221836;border-radius:8px;background:#f4c542;color:#221836"; b.onclick = () => { Sound.on(); f(b); }; return b; };
  add("h1", "Musiche e suoni di SD Tridentum"); add("p", "Tocca per ascoltare. Ogni voce ha un numero, così puoi dirmi quale cambiare."); add("h2", "Musiche"); let n = 1; button("■ Ferma tutto", () => { Sound.music(null); Sound.stream(0); }); add("br", "");
  const heat = add("p", "Quanto cresce (solo 8 e 18): "), bar = document.createElement("input"); bar.type = "range"; bar.min = 0; bar.max = 5; bar.step = .5; bar.value = 2; bar.oninput = () => { Sound.heat = +bar.value; }; heat.appendChild(bar);
  for (const k in name) if (THEMES[k]) button(n++ + ". " + name[k], () => { Sound.heat = +bar.value; Sound.name = "-"; Sound.music(k); }); add("h2", "Acqua"); for (const [l, p] of [["Fontana", "duomo"], ["Cascata", "forra"], ["Fiume", "fiume"]]) button(n++ + ". " + l, () => { G.place = p; Sound.stream(.9); }); add("h2", "Effetti"); for (const k in fx) button(n++ + ". " + fx[k], () => Sound[k]()); document.body.appendChild(box); UI.panel = true;
});
setInterval(() => { try { Sound.air(); Sound.balance(); } catch (_) {} }, 900);
