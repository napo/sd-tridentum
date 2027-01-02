// Sounds, all synthesized: no audio files. The music is in music.js.
const Sound = {
  ac: null, out: null, noiseBuf: null, name: "", bar: 0, next: 0, timer: 0, muted: false, water: null, gain: null,
  // Browsers allow sound only after a tap, so this is called again at each sound.
  on() {
    if (this.muted) return false;
    try {
      if (!this.ac) this.attach(new (window.AudioContext || window.webkitAudioContext)());
      if (this.ac.state === "suspended" && !document.hidden) this.ac.resume(); return true;
    } catch (_) { return false; }
  },
  attach(ac) {
    this.ac = ac; this.out = ac.createDynamicsCompressor(); this.out.connect(ac.destination); this.mus = ac.createGain(); this.mus.gain.value = .62; this.mus.connect(this.out); /* the music has its own volume, below the sounds of the scene */ this.gain = ac.createGain(); this.gain.connect(this.out);
    const b = this.noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  },
  mute(v) { this.muted = v; if (this.ac) { if (v) this.ac.suspend(); else { this.next = 0; this.ac.resume(); } } },
  tone(f, d, v, at = 0, type = "triangle", to = null, bus = null) {
    if (!this.on()) return; const o = this.ac.createOscillator(), g = this.ac.createGain(), n = this.ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
    g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(v, n + .008); g.gain.exponentialRampToValueAtTime(.0005, n + d); o.connect(g).connect(bus || this.out); o.start(n); o.stop(n + d + .02);
  },
  noise(f, d, v, at = 0, to = null, q = 1) {
    if (!this.on()) return; v *= Math.max(1, Math.min(4, (1600 / f) ** .75)); /* a low band of noise holds little energy: stones and thuds were almost silent */
    const s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter(), g = this.ac.createGain(), n = this.ac.currentTime + at; s.buffer = this.noiseBuf; b.type = "bandpass"; b.Q.value = q; b.frequency.setValueAtTime(f, n); if (to) b.frequency.exponentialRampToValueAtTime(to, n + d);
    g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0005, n + d); s.connect(b).connect(g).connect(this.out); s.start(n, Math.random()); s.stop(n + d + .02);
  },
  // ---- effects
  bell() { [0, 1.1, 2.2].forEach(a => { this.tone(392, 2.4, .10, a, "sine"); this.tone(987, 1.2, .035, a, "sine"); }); },
  coin() { this.tone(988, .1, .12); this.tone(1319, .3, .12, .1); },
  blip() { this.tone(660, .05, .04); },
  found() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .25, .09, i * .1)); },
  page() { this.noise(2600, .16, .10, 0, 1200); },
  step(n) { this.noise(n % 2 ? 900 : 720, .05, .05, 0, 380, 1.5); },
  drip() { this.tone(900, .09, .07, 0, "sine", 1700); this.tone(700, .10, .05, .22, "sine", 1300); },
  bark() { this.tone(520, .09, .07, 0, "sawtooth", 260); this.tone(560, .11, .07, .16, "sawtooth", 250); },
  chime() { [659, 784, 988].forEach((f, i) => this.tone(f, .9, .06, i * .28, "sine")); },
  train() { this.noise(700, 2.4, .16, 0, 120, .7); [0, .16, .5, .66, 1.1, 1.26].forEach(a => this.noise(240, .07, .22, a, 120, 2)); },
  bird() { const f = 2400 + Math.random() * 900; for (let i = 0; i < 3; i++) this.tone(f, .07, .018, i * .11, "sine", f * 1.35); },
  slurp() { [0, .22, .44, .7, .92].forEach(a => this.noise(520, .13, .16, a, 1500, 5)); },
  // A small tongue in the milk: a wet flick and a drop.
  lap(n = 0) { this.noise(1500 + n % 3 * 160, .055, .2, 0, 3000, 3); this.tone(430 + n % 2 * 60, .06, .07, .03, "sine", 880); this.noise(700, .05, .1, .075, 300, 2); },
  magic() { [587, 740, 880, 1175, 1480].forEach((f, i) => this.tone(f, .5, .05, i * .07, "sine")); },
  sight(on) { this.tone(on ? 260 : 780, .35, .07, 0, "sine", on ? 1040 : 260); },
  stone() { this.noise(160, .6, .5, 0, 70, .9); this.noise(900, .16, .3, .08, 300, 1.5); this.tone(68, .5, .16, 0, "sine", 38); },
  jingle(good) { (good ? [1760, 2093, 2637, 2093] : [900, 760]).forEach((f, i) => this.tone(f, good ? .5 : .15, good ? .06 : .05, i * .06, "sine")); },
  // A nightingale: long whistles that grow, a fast trill, a last call. The music steps back.
  sing() { if (this.room4) this.room4(3.4); [0, .3, .58, .84].forEach((a, i) => this.tone(2050, .24, .07 + i * .035, a, "sine", 2250)); for (let i = 0; i < 16; i++) this.tone(i % 2 ? 3100 : 2500, .06, .15 - i * .003, 1.2 + i * .055, "sine", i % 2 ? 2700 : 2900); [2349, 2960, 2637, 3520].forEach((f, i) => this.tone(f, .2, .15, 2.3 + i * .2, "sine", f * 1.1)); },
  pencil() { [0, .16, .3, .5].forEach(a => this.noise(3800, .1, .05, a, 2600, 3)); },
  click() { this.noise(3200, .04, .14, 0, 1800, 2); this.noise(1500, .05, .12, .07, 800, 2); },
  thud() { this.noise(130, .2, .4, 0, 60, 1); this.tone(110, .2, .24, 0, "sine", 48); },
  ding() { this.tone(2093, .35, .06, 0, "sine"); this.tone(2093, .4, .06, .16, "sine"); },
  // Ring ring: two short trills of a bell, a pause, and again.
  phone(times = 2) { if (this.room4) this.room4(times * 1.25); if (navigator.vibrate && !this.muted) try { navigator.vibrate([350, 110, 350, 440, 350, 110, 350]); } catch (_) {} for (let n = 0; n < times; n++) for (const a of [0, .46]) for (let b = 0; b < 7; b++) { const f = b % 2 ? 1397 : 1109, at = n * 1.25 + a + b * .05; this.tone(f, .085, .2, at, "triangle"); this.tone(f * 2, .07, .08, at, "square"); this.tone(f * 2.76, .06, .05, at, "sine"); } },
  hush() { this.stream(0); this.noise(900, 1.4, .12, 0, 80, .8); },
  dash() { [0, .09, .18, .27, .36].forEach(a => this.noise(1200, .05, .07, a, 500, 2)); },
  drums() { [0, .47, .7, .94, 1.41, 1.53].forEach((a, i) => { this.tone(i % 3 ? 150 : 95, .22, i % 3 ? .07 : .13, a, "sine", 50); this.noise(i % 3 ? 420 : 200, .07, .06, a, 120, 2); }); },
  // A modem of the time: the line, the number, the two machines that recognise each other.
  modem(go = true) {
    if (this.line) { const l = this.line; l.gain.setTargetAtTime(0, this.ac.currentTime, .03); setTimeout(() => l.disconnect(), 400); this.line = null; } if (!go || !this.on()) return; const ac = this.ac, l = this.line = ac.createGain(), n = ac.currentTime + .05; l.connect(this.out);
    const osc = (f, a, d, v, type = "sine") => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, n + a); g.gain.linearRampToValueAtTime(v, n + a + .006); g.gain.setValueAtTime(v, n + a + d - .01); g.gain.linearRampToValueAtTime(0, n + a + d); o.connect(g).connect(l); o.start(n + a); o.stop(n + a + d + .01); return o; }, hiss = (f, q, a, d, v) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noiseBuf; s.loop = true; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0, n + a); g.gain.linearRampToValueAtTime(v, n + a + .04); g.gain.setValueAtTime(v, n + a + d - .05); g.gain.linearRampToValueAtTime(0, n + a + d); s.connect(b).connect(g).connect(l); s.start(n + a); s.stop(n + a + d); };
    osc(425, 0, .7, .05); [[697, 1209], [770, 1336], [852, 1209], [941, 1336], [697, 1477], [770, 1209], [852, 1477]].forEach(([p, q], i) => { osc(p, .85 + i * .13, .08, .035); osc(q, .85 + i * .13, .08, .035); }); osc(2100, 2.1, .75, .035); osc(1270, 2.95, .3, .03); const w = osc(1750, 3.3, 1.1, .03, "triangle"); for (let i = 0; i < 44; i++) w.frequency.setValueAtTime(Math.random() < .5 ? 1650 : 1850, n + 3.3 + i * .025); osc(980, 3.5, .9, .02); hiss(1800, .8, 4.45, .5, .09); osc(600, 4.95, .12, .04); osc(1200, 5.1, .2, .03); osc(2400, 5.1, .2, .02); hiss(1700, .5, 5.35, 1.7, .11); osc(1800, 5.35, 1.6, .012);
  },
  off() { this.tone(440, 1.1, .06, 0, "square", 60); this.noise(400, .8, .05, .1, 90); },
  shutter() { this.noise(500, .3, .14, 0, 160, 4); },
  // One short note while the letters appear, a different pitch for each character.
  voice(who, n) { const f = { jamie: 370, grandma: 494, lady: 523, traveller: 587, officer: 196, salvanel: 659, guide: 415, veil: 554, child: 622, anguana: 880, romit: 147, eremita: 147, minosse: 98, minotauro: 110, minotauro2: 123, grigia: 277, falsa: 700, anima1: 262, anima2: 494, anima3: 330, anima4: 220, orsola: 523, ombra1: 131, ombra2: 392, scuro: 185, baker: 466, gobj: 175, ciuso: 233, strozzera: 494, alice: 587, elia: 208, maia: 330, ai: 520, brego: 311, bird: 988, seller: 440, dog: 294 }[who] || 370; this.tone(f * [1, 1.06, .94, 1.12][n % 4], .045, .028, 0, "square"); },
  // Running water, louder when near: v from 0 to 1.
  stream(v) {
    if (!this.ac || this.muted) return; if (!this.water) { if (v <= 0) return; const s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.noiseBuf; s.loop = true; b.type = "bandpass"; b.frequency.value = 1500; b.Q.value = .5; g.gain.value = 0; s.connect(b).connect(g).connect(this.out); s.start(); this.water = g; }
    this.water.gain.setTargetAtTime(v * .05, this.ac.currentTime, .3);
  }
};
document.addEventListener("visibilitychange", () => { if (Sound.ac && !Sound.muted) document.hidden ? Sound.ac.suspend() : Sound.ac.resume(); });
