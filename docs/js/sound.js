// Music and sounds, all synthesized: no audio files. Melodies are original, written for the game.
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
    this.ac = ac; this.out = ac.createDynamicsCompressor(); this.out.connect(ac.destination); this.gain = ac.createGain(); this.gain.connect(this.out);
    const b = this.noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  },
  mute(v) { this.muted = v; if (this.ac) { if (v) this.ac.suspend(); else { this.next = 0; this.ac.resume(); } } },
  tone(f, d, v, at = 0, type = "triangle", to = null, bus = null) {
    if (!this.on()) return; const o = this.ac.createOscillator(), g = this.ac.createGain(), n = this.ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
    g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(v, n + .008); g.gain.exponentialRampToValueAtTime(.0005, n + d); o.connect(g).connect(bus || this.out); o.start(n); o.stop(n + d + .02);
  },
  noise(f, d, v, at = 0, to = null, q = 1) {
    if (!this.on()) return; const s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter(), g = this.ac.createGain(), n = this.ac.currentTime + at; s.buffer = this.noiseBuf; b.type = "bandpass"; b.Q.value = q; b.frequency.setValueAtTime(f, n); if (to) b.frequency.exponentialRampToValueAtTime(to, n + d);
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
  magic() { [587, 740, 880, 1175, 1480].forEach((f, i) => this.tone(f, .5, .05, i * .07, "sine")); },
  sight(on) { this.tone(on ? 260 : 780, .35, .07, 0, "sine", on ? 1040 : 260); },
  stone() { this.noise(160, .5, .3, 0, 70, 1.2); this.noise(900, .12, .12, .08, 300, 2); },
  jingle(good) { (good ? [1760, 2093, 2637, 2093] : [900, 760]).forEach((f, i) => this.tone(f, good ? .5 : .15, good ? .06 : .05, i * .06, "sine")); },
  sing() { [2093, 2637, 2349, 3136, 2794, 2637].forEach((f, i) => this.tone(f, .14, .035, i * .13, "sine", f * 1.12)); },
  pencil() { [0, .16, .3, .5].forEach(a => this.noise(3800, .1, .05, a, 2600, 3)); },
  click() { this.noise(3200, .04, .14, 0, 1800, 2); this.noise(1500, .05, .12, .07, 800, 2); },
  thud() { this.noise(130, .16, .26, 0, 60, 1.4); this.tone(120, .14, .1, 0, "sine", 55); },
  ding() { this.tone(2093, .35, .06, 0, "sine"); this.tone(2093, .4, .06, .16, "sine"); },
  phone() { [0, .9].forEach(a => [0, .08, .16, .24, .32].forEach(b => this.tone(b * 100 % 16 ? 1175 : 988, .07, .045, a + b, "sine"))); },
  hush() { this.stream(0); this.noise(900, 1.4, .12, 0, 80, .8); },
  dash() { [0, .09, .18, .27, .36].forEach(a => this.noise(1200, .05, .07, a, 500, 2)); },
  drums() { [0, .47, .7, .94, 1.41, 1.53].forEach((a, i) => { this.tone(i % 3 ? 150 : 95, .22, i % 3 ? .07 : .13, a, "sine", 50); this.noise(i % 3 ? 420 : 200, .07, .06, a, 120, 2); }); },
  shutter() { this.noise(500, .3, .14, 0, 160, 4); },
  // One short note while the letters appear, a different pitch for each character.
  voice(who, n) { const f = { jamie: 370, grandma: 494, lady: 523, traveller: 587, officer: 196, salvanel: 659, guide: 415, veil: 554, child: 622, anguana: 880, baker: 466, gobj: 175, ciuso: 233, strozzera: 494, alice: 587, elia: 208, maia: 330, brego: 311, bird: 988, seller: 440, dog: 294 }[who] || 370; this.tone(f * [1, 1.06, .94, 1.12][n % 4], .045, .028, 0, "square"); },
  // Running water, louder when near: v from 0 to 1.
  stream(v) {
    if (!this.ac || this.muted) return; if (!this.water) { if (v <= 0) return; const s = this.ac.createBufferSource(), b = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.noiseBuf; s.loop = true; b.type = "bandpass"; b.frequency.value = 1500; b.Q.value = .5; g.gain.value = 0; s.connect(b).connect(g).connect(this.out); s.start(); this.water = g; }
    this.water.gain.setTargetAtTime(v * .05, this.ac.currentTime, .3);
  },
  // ---- music: chords, one per bar, and a melody. Lengths are in eighths.
  music(name) {
    if (this.name === name) return; this.name = name; this.bar = 0; this.next = 0;
    if (this.gain) { const old = this.gain; old.gain.setTargetAtTime(0, this.ac.currentTime, .25); setTimeout(() => old.disconnect(), 2500); this.gain = this.ac.createGain(); this.gain.connect(this.out); }
    clearInterval(this.timer); if (name) { this.timer = setInterval(() => this.ahead(), 120); this.ahead(); }
  },
  ahead() {
    if (!this.name || document.hidden || !this.on() || this.ac.state !== "running") return; const now = this.ac.currentTime; if (this.next < now) this.next = now + .15;
    while (this.next < now + .6) { this.next += this.play(THEMES[this.name], this.bar, this.next - now); this.bar++; }
  },
  play(m, n, at) {
    const e = 30 / m.bpm, i = n % m.chords.length, chord = CHORDS[m.chords[i]], hz = k => 440 * 2 ** ((k - 69) / 12), pass = Math.floor(n / m.chords.length) % 3;
    for (let b = 0; b < m.beats; b += m.beats === 6 ? 3 : 4) this.tone(hz(chord[0] - 12 + (b && m.beats === 8 ? 7 : 0)), e * 2.6, .075, at + b * e, "triangle", null, this.gain);
    for (let b = 0; b < m.beats; b++) if (m.arp[b % m.arp.length] !== ".") this.tone(hz(chord[+m.arp[b % m.arp.length]] + 12), e * 1.1, .016, at + b * e, m.box ? "sine" : "square", null, this.gain);
    if (pass < 2) { let p = 0; for (const s of m.lead[i].split(" ")) { const [k, l] = s.split(":"); if (k !== "r") { this.tone(hz(note(k)), e * l * 1.05, m.box ? .055 : .042, at + p * e, m.wave || "triangle", null, this.gain); if (m.box) this.tone(hz(note(k) + 12), e * l * .6, .014, at + p * e, "sine", null, this.gain); } p += +l; } } // every third time the melody rests
    return m.beats * e;
  }
};
const note = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
const CHORDS = Object.fromEntries(Object.entries({ C: "C3 E3 G3", G: "G2 B2 D3", D: "D3 F#3 A3", Em: "E3 G3 B3", Am: "A2 C3 E3", F: "F2 A2 C3", Dm: "D3 F3 A3", Bb: "Bb2 D3 F3", Gm: "G2 Bb2 D3", A: "A2 C#3 E3", E: "E3 G#3 B3", B: "B2 D#3 F#3" }).map(([k, v]) => [k, v.split(" ").map(note)]));
const THEMES = {
  // Nova Trento and the journey: a slow waltz
  travel: { bpm: 92, beats: 6, arp: "012121", wave: "triangle", chords: ["C", "Am", "F", "G", "C", "Am", "Dm", "G"], lead: ["E4:2 G4:2 C5:2", "C5:3 B4:1 A4:2", "A4:2 C5:2 F5:2", "E5:1 D5:5", "E5:2 C5:2 G4:2", "A4:3 C5:1 E5:2", "D5:2 F5:1 E5:1 D5:2", "B4:4 r:2"] },
  // The station: arriving, curious
  station: { bpm: 118, beats: 8, arp: "0.1.2.1.", wave: "square", chords: ["G", "D", "Em", "C", "G", "D", "C", "D"], lead: ["D5:1 B4:1 G4:1 B4:1 D5:2 E5:1 D5:1", "A4:2 F#4:1 A4:1 D5:3 r:1", "E5:1 D5:1 B4:1 G4:1 B4:2 E5:2", "G5:2 E5:1 C5:1 E5:3 r:1", "D5:1 D5:1 B4:1 D5:1 G5:2 D5:2", "F#5:2 E5:1 D5:1 A4:3 r:1", "E5:1 G5:1 E5:1 C5:1 G4:2 C5:2", "D5:5 r:3"] },
  // Piazza Dante and the prints: water and mystery
  water: { bpm: 82, beats: 8, arp: "01212121", wave: "triangle", chords: ["Dm", "Bb", "Gm", "A", "Dm", "Bb", "Gm", "A"], lead: ["D5:3 F5:1 E5:2 D5:2", "D5:4 Bb4:2 A4:2", "G4:3 Bb4:1 D5:4", "C#5:4 E5:2 r:2", "F5:3 E5:1 D5:2 A4:2", "Bb4:3 D5:1 F5:4", "G5:2 F5:2 D5:2 Bb4:2", "A4:6 r:2"] },
  // Piazza Duomo: a summer evening with people around
  square: { bpm: 104, beats: 8, arp: "0.12.121", wave: "square", chords: ["Am", "F", "C", "G", "Am", "F", "E", "E"], lead: ["A4:1 C5:1 E5:2 D5:1 C5:1 B4:2", "A4:2 C5:2 F5:3 E5:1", "G5:2 E5:2 C5:2 E5:2", "D5:4 B4:2 r:2", "E5:1 E5:1 A5:2 G5:1 E5:1 C5:2", "F5:2 E5:1 C5:1 A4:4", "B4:2 D5:2 E5:2 G#4:2", "E5:5 r:3"] },
  // The chase
  chase: { bpm: 148, beats: 8, arp: "02120212", wave: "square", chords: ["Em", "Em", "C", "D", "Em", "Em", "Am", "B"], lead: ["E5:1 E5:1 G5:1 E5:1 B4:2 r:2", "E5:1 E5:1 G5:1 A5:1 G5:2 E5:2", "C5:1 E5:1 G5:2 E5:1 C5:1 E5:2", "D5:1 F#5:1 A5:2 F#5:2 D5:2", "B5:2 G5:1 E5:1 B4:2 r:2", "G5:1 F#5:1 E5:1 D5:1 E5:3 r:1", "A5:1 G5:1 E5:1 C5:1 A4:2 C5:2", "B4:1 D#5:1 F#5:2 B5:3 r:1"] },
  // The portella: a music box
  pact: { bpm: 76, beats: 8, arp: "01210121", box: true, wave: "sine", chords: ["F", "C", "Dm", "C"], lead: ["C5:2 F5:2 A5:4", "G5:2 E5:2 C5:4", "D5:2 F5:2 A5:2 F5:2", "E5:6 r:2"] }
};
document.addEventListener("visibilitychange", () => { if (Sound.ac && !Sound.muted) document.hidden ? Sound.ac.suspend() : Sound.ac.resume(); });
