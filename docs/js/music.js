// The score: original, written for the game and played by small synthesized instruments, no audio files.
// Every piece grows out of grandma's song: E G A G D, then D E A E C. The player hears it long before knowing it.
const note = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1); };
const HZ = k => 440 * 2 ** ((k - 69) / 12);
// Root in the bass, then the other voices close together around middle C.
const CHORDS = Object.fromEntries(Object.entries({ C: "C G3 C4 E4", G: "G G3 B3 D4", D: "D F#3 A3 D4", Em: "E G3 B3 E4", Am: "A A3 C4 E4", F: "F A3 C4 F4", Dm: "D A3 D4 F4", Bb: "Bb Bb3 D4 F4", Gm: "G G3 Bb3 D4", A: "A A3 C#4 E4", E: "E G#3 B3 E4", Bm: "B F#3 B3 D4", CM7: "C G3 B3 E4", Am7: "A G3 C4 E4", Dm7: "D F3 C4 F4", G7: "G F3 B3 D4", Em7: "E G3 B3 D4", A7: "A G3 C#4 E4", FM7: "F A3 C4 E4", Fm6: "F Ab3 C4 D4" }).map(([k, v]) => { const [r, ...n] = v.split(" "); return [k, [note(r + (/^[A-G][#b]?$/.test(r) && "GAB".includes(r[0]) ? 1 : 2)), ...n.map(note)]]; }));
const THEMES = {
  // The journey, and the bus: a waltz for accordion and guitar
  travel: { bpm: 100, beats: 6, lead: "accordion", gain: .9, comp: "waltz", chords: "C G Am F Dm Am G C F C Dm Am F C G C", tune: "E5:2 G5:2 A5:2|G5:3 D5:3|r:1 B4:1 C5:2 E5:2|D5:1 C5:1 A4:4|D5:2 E5:2 A5:2|E5:3 C5:3|D5:2 B4:2 G4:2|C5:5 r:1|A5:3 G5:1 F5:2|E5:4 G5:2|F5:3 E5:1 D5:2|C5:4 E5:2|A5:2 C6:2 A5:2|G5:4 E5:2|D5:2 E5:1 D5:1 B4:2|C5:5 r:1" },
  // The station: arriving, curious
  station: { bpm: 108, beats: 8, lead: "whistle", gain: 1, comp: "stroll", chords: "G D C D Em C Am D Em Bm C G Am G C D", tune: "B4:1 D5:1 E5:2 D5:3 r:1|A4:2 F#4:1 A4:1 D5:4|E5:1 D5:1 C5:1 E5:1 G5:3 r:1|F#5:1 E5:1 D5:2 A4:3 r:1|B4:1 D5:1 E5:2 G5:2 E5:2|E5:2 D5:1 C5:1 G4:3 r:1|A4:1 B4:1 C5:2 E5:2 C5:2|D5:5 r:3|G5:3 F#5:1 E5:2 B4:2|F#5:3 D5:1 B4:4|E5:3 D5:1 C5:2 G4:2|B4:6 r:2|C5:1 D5:1 E5:2 A5:3 G5:1|G5:2 D5:2 B4:4|E5:2 G5:2 E5:1 D5:1 C5:2|D5:4 r:4" },
  // Water and mystery: harp, flute, strings
  water: { bpm: 74, beats: 8, lead: "flute", gain: 1, comp: "harp", pad: true, chords: "Am G F E Dm Am F E F C Dm Am F G Am E", tune: "E5:3 G5:1 A5:4|G5:4 D5:3 r:1|r:2 C5:2 F5:2 E5:2|E5:5 D5:1 B4:2|D5:3 E5:1 A5:4|E5:4 C5:3 r:1|C5:2 D5:2 A4:4|B4:4 G#4:3 r:1|A5:4 C6:2 A5:2|G5:6 E5:2|F5:3 E5:1 D5:4|E5:6 r:2|A4:2 C5:2 F5:4|D5:2 G5:2 B5:4|A5:4 E5:4|E5:5 r:3" },
  // The town in the evening. Jamie comes from Brazil: a slow bossa nova
  square: { bpm: 116, beats: 8, lead: "flute", gain: .95, comp: "bossa", chords: "CM7 Am7 Dm7 G7 Em7 A7 Dm7 G7 FM7 Fm6 Em7 A7 Dm7 G7 CM7 G7", tune: "E5:3 G5:1 A5:2 G5:2|D5:1 E5:1 C5:4 r:2|F5:3 A5:1 G5:1 F5:3|D5:4 B4:2 r:2|G5:3 E5:1 B4:2 D5:2|C#5:4 E5:2 r:2|D5:1 E5:1 F5:1 A5:3 F5:2|E5:2 D5:5 r:1|A5:3 G5:1 E5:4|Ab5:3 G5:1 F5:4|G5:3 E5:1 D5:2 B4:2|C#5:6 r:2|F5:2 A5:2 C6:3 A5:1|B5:2 G5:2 F5:2 D5:2|E5:6 r:2|r:8" },
  // The chase: a tarantella
  chase: { bpm: 152, beats: 6, lead: "accordion", gain: .95, comp: "tarantella", chords: "Am Am Dm E Am F E Am F C Dm Am F G E E", tune: "E5:1 E5:1 G5:1 A5:2 G5:1|E5:1 D5:1 C5:1 A4:3|D5:1 E5:1 F5:1 A5:2 F5:1|E5:1 D5:1 B4:1 G#4:3|A5:1 A5:1 G5:1 E5:2 C5:1|F5:1 E5:1 F5:1 A5:3|G#5:1 F5:1 E5:1 D5:1 C5:1 B4:1|A4:5 r:1|C6:3 A5:2 F5:1|G5:3 E5:3|A5:1 G5:1 F5:1 D5:3|E5:3 C5:3|C5:1 F5:1 A5:1 C6:3|B5:1 A5:1 G5:1 D5:3|E5:1 G#5:1 B5:1 D6:2 B5:1|E5:3 r:3" },
  // The portella and the pacts: a music box, and the song almost as grandma sings it
  pact: { bpm: 68, beats: 8, lead: "box", gain: 1, comp: "lull", pad: true, chords: "C G Am F Dm C F G F C Dm G F Em F C", tune: "E5:2 G5:2 A5:4|G5:4 D5:4|r:2 C5:2 E5:4|A4:4 C5:4|D5:2 E5:2 A5:4|E5:4 C5:4|A5:2 G5:2 E5:4|D5:6 r:2|C5:4 A4:4|E5:6 r:2|F5:4 E5:4|D5:6 r:2|A5:6 r:2|G5:6 r:2|C5:4 D5:4|C5:6 r:2" },
  // The gorge at night: almost nothing, and far away
  gorge: { bpm: 60, beats: 8, lead: "flute", gain: .95, comp: "drops", pad: true, chords: "Dm Dm C Dm Bb F Gm A Dm C Bb F Gm Dm A A", tune: "r:8|A4:3 C5:1 D5:4|C5:4 G4:4|r:8|D5:2 F5:2 F5:4|C5:6 r:2|Bb4:3 A4:1 G4:4|A4:6 r:2|r:2 D5:2 F5:4|E5:4 C5:4|D5:6 r:2|A4:2 C5:2 F5:4|D5:4 Bb4:4|A4:6 r:2|E5:4 C#5:4|r:8" },
  // The walk to the Eagle Fountain: a heart that beats, then a march that grows. Sound.heat, from 0 to 5, adds the instruments one after the other and makes it faster.
  march: { get bpm() { return 80 + Sound.heat * 9; }, beats: 8, lead: "whistle", gain: 1, comp: "march", pad: true, from: 3, chords: "Am Am Dm E Am F Dm E F F Dm Am Bb Dm E E", tune: "E5:2 G5:2 A5:4|G5:2 E5:2 D5:4|F5:2 A5:2 D6:4|B5:4 G#5:4|A5:2 C6:2 E6:4|C6:2 A5:2 F5:4|A5:2 F5:2 D5:4|E5:6 r:2|C6:3 A5:1 F5:4|A5:3 F5:1 C5:4|D5:2 F5:2 A5:4|E5:8|Bb5:3 F5:1 D5:4|F5:2 A5:2 D6:4|E6:4 D6:4|B5:4 G#5:4" },
  // After the truth: grandma's song again, but in a major key and dancing. The accordion opens like a window.
  joy: { bpm: 138, beats: 6, lead: "accordion", gain: 1, comp: "tarantella", chords: "C G Am F C G F G F C Dm Am F G C C", tune: "E5:1 G5:1 A5:1 G5:2 D5:1|D5:1 G5:1 B5:1 G5:3|A5:1 G5:1 E5:1 C5:3|A5:2 F5:1 A5:3|E5:1 G5:1 C6:1 G5:3|B5:1 A5:1 G5:1 D5:3|D5:1 E5:1 A5:1 E5:2 C5:1|D5:3 G5:3|A5:1 C6:1 A5:1 F5:3|G5:1 E5:1 G5:1 C6:3|D5:1 F5:1 A5:1 D6:3|C6:2 A5:1 E5:3|F5:1 A5:1 C6:1 A5:3|B5:1 G5:1 B5:1 D6:3|C6:2 G5:1 E5:3|C5:5 r:1" },
  // The bottles are full: grandma's song in a major key, at the pace of a walk home.
  serene: { bpm: 84, beats: 8, lead: "whistle", gain: 1, comp: "stroll", pad: true, chords: "C F C G Am F C G F C Dm C F G C C", tune: "E5:2 G5:2 A5:3 G5:1|A5:2 G5:2 C5:4|E5:2 G5:2 C6:3 B5:1|D5:6 r:2|C5:2 E5:2 A5:3 G5:1|F5:3 E5:1 C5:4|G5:3 E5:1 C5:2 D5:2|D5:6 r:2|A5:3 G5:1 F5:4|G5:3 E5:1 C5:4|D5:2 E5:2 F5:2 A5:2|G5:6 r:2|A5:2 C6:2 A5:2 F5:2|G5:2 B5:2 D6:4|C6:3 G5:1 E5:4|C5:6 r:2" },
  // The market in Piazza Fiera, by day: voices, crates, people
  fair: { bpm: 126, beats: 8, lead: "accordion", gain: .92, comp: "stroll", chords: "G C D G G C A D Em C D G C G D G", tune: "D5:1 G5:1 B5:2 A5:1 G5:1 E5:2|E5:1 G5:1 C6:2 B5:1 A5:1 G5:2|A5:1 F#5:1 D5:2 E5:1 F#5:1 A5:2|G5:4 r:4|B5:1 B5:1 A5:1 G5:1 D5:2 G5:2|C6:1 B5:1 A5:1 G5:1 E5:4|C#5:1 E5:1 A5:2 G5:1 E5:1 C#5:2|D5:5 r:3|E5:2 G5:1 B5:1 A5:2 G5:2|E5:2 G5:2 C6:4|A5:2 F#5:1 D5:1 F#5:2 A5:2|B5:6 r:2|C6:2 B5:1 A5:1 G5:2 E5:2|D5:2 G5:2 B5:4|A5:2 C6:1 B5:1 A5:2 F#5:2|G5:5 r:3" },
  // The bookshop: a small waltz for a music box, as if somebody turned the pages
  books: { bpm: 92, beats: 6, lead: "box", gain: 1, comp: "waltz", pad: true, chords: "F Dm Gm C F A Dm G C Am Dm G F Bb C F", tune: "A5:2 C6:1 A5:3|F5:2 A5:1 D5:3|G5:2 Bb5:1 G5:2 D5:1|E5:4 r:2|C5:1 F5:1 A5:1 C6:3|A5:2 E5:1 C#5:3|D5:2 F5:1 A5:3|B5:2 G5:1 D5:3|E5:2 G5:1 C6:3|A5:2 C6:1 E5:3|F5:1 E5:1 D5:1 F5:3|G5:3 B5:3|A5:2 C6:1 F5:3|D5:2 F5:1 Bb5:3|A5:1 G5:1 E5:1 G5:3|F5:5 r:1" },
  // The Magnate receives: a minuet that thinks it is very elegant
  palace: { bpm: 112, beats: 6, lead: "accordion", gain: .95, comp: "waltz", chords: "Gm D Gm Gm Dm A Dm D Bb F Gm D Gm Fm6 D Gm", tune: "D5:1 r:1 D5:1 G5:3|F#5:1 r:1 A5:1 D5:3|G5:1 A5:1 Bb5:1 D6:3|Bb5:2 G5:1 D5:3|F5:1 r:1 F5:1 A5:3|G5:1 E5:1 C#5:1 A4:3|D5:1 F5:1 A5:1 D6:3|C6:1 A5:1 F#5:1 D5:3|D6:1 r:1 Bb5:1 F5:3|A5:1 r:1 C6:1 F5:3|G5:1 Bb5:1 A5:1 G5:3|A5:1 F#5:1 D5:1 F#5:3|G5:1 D5:1 Bb4:1 D5:3|Ab5:3 F5:3|F#5:1 A5:1 C6:1 F#5:3|G5:3 r:3" },
  // ---- the stories. "now": no introduction, the tune starts with the first picture
  // The eagle as the lady tells it: old, dark, a friend betrayed
  legend: { now: true, bpm: 66, beats: 8, lead: "flute", gain: 1.05, comp: "harp", pad: true, chords: "Dm C Bb A Dm Gm A Dm", tune: "A4:2 D5:2 E5:2 F5:2|E5:3 D5:1 C5:4|D5:2 F5:2 Bb5:4|A5:6 r:2|F5:3 E5:1 D5:4|Bb5:3 A5:1 G5:4|E5:2 C#5:2 A4:4|D5:6 r:2" },
  // The same eagle as the child tells it: wax crayons
  crayon: { now: true, bpm: 132, beats: 8, lead: "box", gain: 1.1, comp: "stroll", chords: "C F C G C F G C", tune: "E5:1 E5:1 G5:1 r:1 C6:2 G5:2|A5:1 A5:1 C6:1 r:1 A5:4|G5:1 E5:1 C5:1 E5:1 G5:2 E5:2|D5:1 r:1 D5:1 E5:1 D5:4|E5:1 E5:1 G5:1 r:1 C6:2 G5:2|A5:1 C6:1 A5:1 F5:1 A5:4|B5:1 A5:1 G5:1 F5:1 E5:1 D5:1 B4:2|C5:2 E5:2 C5:4" },
  // The hermit: one voice in a cave
  hermit: { now: true, bpm: 56, beats: 8, lead: "whistle", gain: 1.05, comp: "drops", pad: true, chords: "Am Em F C Dm Am E Am", tune: "A4:3 B4:1 C5:4|B4:2 G4:2 E5:4|A5:3 G5:1 F5:4|E5:6 r:2|F5:2 D5:2 A5:4|E5:3 D5:1 C5:4|B4:2 D5:2 G#4:4|A4:6 r:2" },
  // The Salvanel in the mountain hut, and his red jacket
  farm: { now: true, bpm: 120, beats: 6, lead: "whistle", gain: 1, comp: "tarantella", chords: "D G D A D G A D", tune: "A5:1 F#5:1 D5:1 F#5:3|B5:1 A5:1 G5:1 D5:3|F#5:1 A5:1 D6:1 A5:3|G5:1 E5:1 C#5:1 A4:3|A5:1 F#5:1 D5:1 A5:3|B5:1 D6:1 B5:1 G5:3|E5:1 C#5:1 E5:1 G5:3|D5:5 r:1" },
  // ---- the small games. Short tunes that start at once and go round.
  tiptoe: { now: true, bpm: 100, beats: 8, lead: "whistle", gain: .95, comp: "sneak", chords: "Am Dm E Am F Dm E Am", tune: "A4:1 r:1 C5:1 r:1 E5:2 r:2|D5:1 r:1 F5:1 r:1 A5:2 r:2|G#5:1 r:1 E5:1 r:1 B4:2 r:2|C5:1 B4:1 A4:2 r:4|F5:1 r:1 A5:1 r:1 C6:2 A5:2|F5:1 E5:1 D5:2 A4:2 r:2|B4:1 r:1 D5:1 r:1 G#5:2 E5:2|A5:2 r:6" },
  puzzle: { now: true, bpm: 88, beats: 8, lead: "box", gain: 1.05, comp: "clock", chords: "Em C G D Em Am D G", tune: "E5:2 G5:1 B5:1 A5:2 G5:2|E5:3 C5:1 G5:4|D5:2 G5:1 A5:1 B5:4|A5:3 F#5:1 D5:4|E5:1 F#5:1 G5:2 B5:2 E5:2|C6:2 A5:2 E5:4|F#5:2 A5:1 G5:1 F#5:2 D5:2|G5:6 r:2" },
  work: { now: true, bpm: 112, beats: 8, lead: "accordion", gain: .9, comp: "hammer", chords: "Dm Dm C Dm Bb F C Dm", tune: "D5:2 F5:1 D5:1 A5:2 F5:2|G5:1 F5:1 E5:1 F5:1 D5:4|E5:2 G5:1 E5:1 C6:2 G5:2|A5:1 G5:1 F5:1 E5:1 D5:4|Bb5:2 A5:1 G5:1 F5:2 D5:2|C6:2 A5:1 F5:1 A5:4|G5:1 A5:1 G5:1 E5:1 C5:2 E5:2|D5:6 r:2" },
  // In the tug of war it keeps the time of the rope: a bar is two pulls.
  contest: { now: true, get bpm() { return typeof Pull === "object" && Pull.on ? 90 / Pull.BEAT : 144; }, beats: 6, lead: "accordion", gain: .95, comp: "tarantella", chords: "G D G C G D C G", tune: "G5:1 B5:1 D6:1 B5:3|A5:1 F#5:1 D5:1 A5:3|B5:1 G5:1 B5:1 D6:3|E5:1 G5:1 C6:1 G5:3|D6:1 B5:1 G5:1 D5:3|F#5:1 A5:1 C6:1 A5:3|G5:1 E5:1 C5:1 E5:3|D5:1 G5:1 B5:1 G5:3" },
  bike: { now: true, bpm: 132, beats: 8, lead: "whistle", gain: 1, comp: "stroll", chords: "F C Dm Bb F C Bb F", tune: "F5:1 A5:1 C6:2 A5:1 C6:1 A5:2|G5:1 E5:1 C5:2 E5:1 G5:1 C6:2|A5:1 F5:1 D5:2 F5:1 A5:1 D6:2|Bb5:2 D6:1 Bb5:1 F5:4|C6:1 A5:1 F5:2 A5:2 C6:2|G5:1 C6:1 E6:2 C6:1 G5:1 E5:2|D6:2 Bb5:1 G5:1 F5:2 D5:2|F5:6 r:2" },
  // The silkworm of 1988: faster with every cocoon
  worm: { now: true, get bpm() { return 126 + (typeof Bugs === "object" && Bugs.on ? Bugs.made.length * 9 : 0); }, beats: 8, lead: "chip", gain: .95, comp: "machine", chords: "C Am F G C Am Dm G", tune: "C5:1 E5:1 G5:1 E5:1 C6:1 G5:1 E5:1 G5:1|A4:1 C5:1 E5:1 C5:1 A5:1 E5:1 C5:1 E5:1|F5:1 A5:1 C6:1 A5:1 F5:2 A5:2|G5:1 B5:1 D6:1 B5:1 G5:2 r:2|E5:1 G5:1 C6:1 G5:1 E6:2 C6:2|A5:1 C6:1 E6:1 C6:1 A5:2 E5:2|D5:1 F5:1 A5:1 D6:1 C6:1 A5:1 F5:1 D5:1|G5:1 F5:1 E5:1 D5:1 B4:2 r:2" },
  // The Castle: an old dance for lute and recorder, in the D mode. Twelve bars, one for each month: in the third there is only a drum, because March is missing.
  // Sound.heat, from 0 to 5, adds an instrument for every part of the Castle that takes its colours.
  castle: { bpm: 92, beats: 6, lead: "flute", gain: 1, comp: "lute", gap: 2, get pad() { return Sound.heat >= 4; }, chords: "Dm C Dm F C Dm F G Am C Bb Dm", tune: "D5:2 F5:1 G5:2 F5:1|E5:2 D5:1 C5:3|r:6|A5:2 G5:1 F5:2 A5:1|G5:3 E5:3|F5:1 E5:1 D5:1 D5:3|C6:2 A5:1 F5:2 A5:1|B5:2 A5:1 G5:3|A5:2 G5:1 E5:2 G5:1|G5:1 F5:1 E5:1 C5:3|F5:1 G5:1 F5:1 D5:2 E5:1|F5:1 E5:1 C5:1 D5:3" },
  // MAIA: a polite machine of 1988
  maia: { bpm: 96, beats: 8, lead: "chip", gain: .9, comp: "machine", pad: true, chords: "C D Bm Em C D G D", tune: "E5:1 r:1 G5:1 A5:1 G5:2 r:2|D5:1 r:1 F#5:2 A5:1 r:3|D5:1 F#5:1 B5:1 r:5|G5:2 E5:1 B4:1 r:4|G5:1 r:1 E5:1 D5:1 C5:2 r:2|D5:1 E5:1 A5:2 F#5:1 r:3|B5:2 A5:1 G5:1 D5:2 r:2|A4:3 r:5" }
};
for (const m of Object.values(THEMES)) { m.chords = m.chords.split(" "); m.tune = m.tune.split("|").map(b => b.trim().split(" ").map(s => { const [k, l] = s.split(":"); return [k === "r" ? 0 : note(k), +l]; })); }

Object.assign(Sound, {
  strings: {}, room: null, stage: [], heat: 0,
  // The room: a soft tail of two seconds, shared by all the instruments.
  bus() {
    const ac = this.ac; if (!this.room) { const n = Math.floor(ac.sampleRate * 2.1), b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const t = i / n; y += (Math.random() * 2 - 1 - y) * (.55 - .42 * t); d[i] = y * (1 - t) ** 3.2 * (i < 900 ? i / 900 : 1); } } this.room = ac.createConvolver(); this.room.buffer = b; const g = ac.createGain(); g.gain.value = .5; this.room.connect(g).connect(this.mus); }
    const g = ac.createGain(); g.connect(this.mus); g.connect(this.room);
    // three places on the stage, shared by all the notes: a panner for each note is too much for a phone
    this.stage = [-.4, 0, .4].map(v => { if (!ac.createStereoPanner) return g; const p = ac.createStereoPanner(); p.pan.value = v; p.connect(g); return p; }); return g;
  },
  music(name) {
    if (this.name === name) return; this.name = name; this.bar = name && THEMES[name].now ? 2 : 0; /* the stories start singing at once */ this.next = 0;
    if (this.gain) { const old = this.gain; old.gain.setTargetAtTime(0, this.ac.currentTime, .35); setTimeout(() => old.disconnect(), 3000); this.gain = this.bus(); }
    clearInterval(this.timer); if (name) { this.timer = setInterval(() => this.ahead(), 120); this.ahead(); }
  },
  ahead() {
    if (!this.name || document.hidden || !this.on() || this.ac.state !== "running") return; if (!this.room) this.gain = this.bus(); const now = this.ac.currentTime; if (this.next < now) this.next = now + .15;
    while (this.next < now + .6) { this.next += this.play(THEMES[this.name], this.bar, this.next - now); this.bar++; }
  },
  // Form: two bars alone, the whole tune, the first half again, four bars of rest.
  play(m, n, at) {
    const e = 30 / m.bpm, N = m.chords.length, half = N / 2, loop = 2 + N + half + 4, first = n < loop, p = n % loop, i = p < 2 ? p : p < 2 + N ? p - 2 : p < 2 + N + half ? p - 2 - N : (p - 2 - N - half) % N, sings = p >= 2 && p < 2 + N + half && (m.from === undefined || this.heat >= m.from), again = p >= 2 + N && sings, t0 = this.ac.currentTime + at, c = CHORDS[m.chords[i]], next = CHORDS[m.chords[(i + 1) % N]], G = m.gain, late = () => Math.random() * .012;
    const pl = (k, b, l, v, pan) => this.pluck(HZ(k), t0 + b * e + late(), l * e, v * G * (.9 + Math.random() * .2), pan), ba = (k, b, l, v = .2) => this.bass(HZ(k), t0 + b * e, l * e, v * G), dr = (kind, b, v) => this.hit(kind, t0 + b * e + late(), v * G);
    if (m.gap === i) { dr("drum", 0, .16); dr("drum", 3, .09); return m.beats * e; } // the empty bar
    ({
      waltz: () => { ba(i % 2 ? c[0] + 7 : c[0], 0, 2); for (const b of [2, 4]) c.slice(1).forEach((k, q) => pl(k, b + q * .04, 1.6, .09, -.3)); if (!first || p > 9) { dr("brush", 2, .05); dr("brush", 4, .04); } },
      stroll: () => { ba(c[0], 0, 3); ba(c[0] + 7, 4, 3, .15); [1, 2, 3, 2, 1, 3, 2, 3].forEach((q, b) => pl(c[q], b, 2.2, b % 2 ? .07 : .1, -.35)); if (p > 1) [2, 6].forEach(b => dr("brush", b, .06)); if (p % 4 === 3) pl(c[3] + 12, 7, 2, .06, .4); },
      harp: () => { ba(c[0], 0, 7, .13); [0, 1, 2, 3, 4, 3, 2, 1].forEach((q, b) => pl(q ? c[(q - 1) % 3 + 1] + (q > 3 ? 12 : 0) : c[0] + 12, b, 4, .095 - (b % 2) * .02, -.4 + b * .1)); if (p % 4 === 3) [1, 2, 3].forEach((q, b) => pl(c[q] + 24, 6 + b * .4, 4, .035, .5)); },
      bossa: () => { ba(c[0], 0, 2.6); ba(c[0] + 7, 3, 1, .11); ba(c[0] + 7, 4, 2.6, .17); ba(next[0], 7, 1, .11); for (const b of p % 2 ? [1, 3, 6] : [0, 2, 5]) c.slice(1).forEach((k, q) => pl(k, b + q * .03, 1.3, .085, -.3)); for (let b = 0; b < 8; b++) dr("shaker", b, b % 4 ? .018 : .032); if (p > 1) for (const b of p % 2 ? [2, 5] : [0, 3, 6]) dr("rim", b, .05); },
      tarantella: () => { ba(c[0], 0, 1.6); ba(c[0] + 7, 3, 1.6, .16); for (const b of [1, 2, 4, 5]) c.slice(1).forEach((k, q) => pl(k, b + q * .03, .7, .06, -.3)); for (let b = 0; b < 6; b++) dr("jingle", b, b % 3 ? .02 : .05); dr("drum", 0, .22); dr("drum", 3, .15); if (p % 4 === 3) dr("drum", 5, .12); },
      lull: () => { ba(c[0], 0, 6, .1); [1, 3, 2, 3].forEach((q, b) => this.box(HZ(c[q] + 12), t0 + (b * 2) * e, 1.6, .022 * G, -.35)); },
      march: () => {
        const h = this.heat; ba(c[0], 0, 3, .15); ba(c[0], 4, 3, .12); dr("drum", 0, .12 + h * .025); dr("drum", 1, .07 + h * .012);
        if (h >= 1) for (let b = 0; b < 8; b++) pl(c[[1, 2, 1, 3, 1, 2, 1, 3][b]], b, .9, .04 + h * .009, b % 2 ? .35 : -.35);
        if (h >= 2) { dr("drum", 4, .1 + h * .022); dr("drum", 5, .06 + h * .01); } if (h >= 3) { for (let b = 0; b < 8; b++) dr("shaker", b, b % 2 ? .016 : .03); dr("rim", 2, .05); dr("rim", 6, .05); }
        if (h >= 4) for (let b = 0; b < 8; b++) pl(c[b % 3 + 1] + 12, b + .5, .5, .045, b % 2 ? -.35 : .35); if (h >= 4.5) { [6, 6.5, 7, 7.5].forEach((b, q) => dr("drum", b, .1 + q * .03)); for (const b of [0, 4]) dr("jingle", b, .06); }
      },
      sneak: () => { ba(c[0], 0, .7, .18); ba(c[0] + 7, 4, .7, .13); for (const b of [2, 6]) c.slice(1).forEach(k => pl(k, b, .3, .07, -.3)); [3, 7].forEach(b => dr("rim", b, .045)); if (p % 4 === 3) [5, 5.5, 6, 6.5].forEach((b, q) => pl(c[0] + 24 - q, b, .3, .05, .4)); },
      clock: () => { ba(c[0], 0, 5, .12); for (let b = 0; b < 8; b += 2) dr("rim", b, b % 4 ? .03 : .055); [1, 2, 3, 2].forEach((q, b) => pl(c[q], b * 2 + 1, 2, .07, -.35)); if (p % 2) pl(c[2] + 12, 6, 2, .05, .4); },
      hammer: () => { ba(c[0], 0, 1.4); ba(c[0], 3, 1, .12); ba(c[0] + 7, 4, 1.4, .16); dr("drum", 0, .2); dr("drum", 4, .16); [2, 6, 7].forEach((b, q) => { dr("rim", b, .08); this.box(q ? 2093 : 2637, t0 + b * e, .3, .012 * G, .4); }); for (const b of [1, 5]) c.slice(1).forEach(k => pl(k, b, .6, .06, -.3)); },
      lute: () => {
        const h = this.heat; ba(c[0], 0, 5.5, .15); pl(c[0] + 12, 0, 3, .08, -.3); [1, 2, 3, 2, 3].forEach((q, b) => pl(c[q], b + 1, 1.8, b === 2 ? .1 : .07, -.35)); if (p % 4 === 3) [3, 2, 1].forEach((q, b) => pl(c[q] + 12, 3 + b, 1.2, .05, .4));
        if (h >= 1) { dr("drum", 0, .13); dr("drum", 3, .08); if (p % 2) dr("drum", 5, .06); } if (h >= 2) for (const b of [0, 2, 3, 5]) dr("jingle", b, b % 3 ? .018 : .035); if (h >= 3) [0, 3].forEach((b, q) => pl(c[3 - q] + 12, b, 2.6, .075, .4)); if (h >= 5) { ba(c[0] + 7, 3, 2.4, .12); [1, 4].forEach(b => c.slice(1).forEach((k, q) => pl(k + 12, b + q * .05, 1.2, .045, .35))); }
      },
      drops: () => { if (p % 2 === 0) ba(c[0], 0, 8, .13); [[1.5, 3, 12], [4.8, 2, 24], [6.2, 1, 24]].forEach(([b, q, o], x) => { if ((p + x) % 3) pl(c[q] + o, b, 5, .05, x - 1 ? .5 : -.5); }); },
      machine: () => { ba(c[0], 0, 1.4, .16); ba(c[0], 3, 1, .11); ba(c[0] + 7, 6, 1, .11); [1, 2, 3, 2, 1, 2, 3, 2].forEach((q, b) => this.chip(HZ(c[q] + 12), t0 + b * e, e * .45, .016 * G, b % 2 ? .4 : -.4)); [2, 6].forEach(b => dr("rim", b, .035)); [0, 1, 2, 3, 4, 5, 6, 7].forEach(b => dr("shaker", b, .012)); }
    })[m.comp]();
    if (m.pad) this.pad(c.slice(1).map(HZ), t0, m.beats * e, .021 * G);
    if (sings) { let b = 0; const soft = again ? .8 : 1, turn = Math.floor(n / loop) % 2, who = turn ? { flute: "whistle", whistle: "accordion", accordion: "whistle", box: "flute", chip: "chip" }[m.lead] : again && m.lead === "flute" ? "whistle" : m.lead; /* the second time round another instrument sings */ for (const [k, l] of m.tune[i]) { if (k) this[who](HZ(k), t0 + b * e + late(), l * e, soft * G, .12); if (k && again && l > 1) { const under = c.slice(1).map(q => q + (k - q > 14 ? 12 : 0)).filter(q => q < k - 2).pop(); if (under) this.pluck(HZ(under), t0 + b * e + .02, l * e, .06 * G, .45); } b += l; } }
    return m.beats * e;
  },
  // ---- the instruments
  chain(nodes, pan = 0) { nodes.reduce((a, b) => a.connect(b)).connect(this.stage[pan < -.2 ? 0 : pan > .2 ? 2 : 1]); },
  // A plucked string (Karplus and Strong): a burst of noise that goes round and softens. One sample every four semitones.
  string(k) {
    if (this.strings[k]) return this.strings[k]; const sr = this.ac.sampleRate, f = HZ(k), P = Math.round(sr / f - .5), n = Math.floor(sr * (k < 48 ? 2.6 : 2)), b = this.ac.createBuffer(1, n, sr), d = b.getChannelData(0), ring = new Float32Array(P), keep = .9995 - Math.max(0, k - 45) * .00005; let y = 0, mean = 0, top = 0, lp = 0; const soft = .32 + Math.max(0, k - 55) * .006;
    for (let i = 0; i < P; i++) { y += (Math.random() * 2 - 1 - y) * soft; ring[i] = y; mean += y / P; } for (let i = 0; i < P; i++) ring[i] -= mean; for (let i = 0; i < n; i++) { const j = i % P, v = ring[j]; lp += (v - lp) * .34; d[i] = lp; ring[j] = (v + ring[(j + 1) % P]) * .5 * keep; top = Math.max(top, Math.abs(lp)); } for (let i = 0; i < n; i++) d[i] = d[i] / top * Math.min(1, (n - i) / 4000);
    return this.strings[k] = { b, f: sr / (P + .5) };
  },
  pluck(f, t, l, v, pan) { const k = Math.round((69 + 12 * Math.log2(f / 440)) / 4) * 4, q = this.string(k), ac = this.ac, s = ac.createBufferSource(), g = ac.createGain(), end = t + l + .1; s.buffer = q.b; s.playbackRate.value = f / q.f; g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, end); g.gain.setTargetAtTime(0, end, .12); this.chain([s, g], pan); s.start(t); s.stop(end + .5); },
  bass(f, t, l, v) { this.pluck(f, t, l, v * .8, 0); const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .55, t + .02); g.gain.setTargetAtTime(0, t + l * .6, .14); this.chain([o, g], 0); o.start(t); o.stop(t + l + 1); },
  // Two voices slightly out of tune, as in a real accordion
  accordion(f, t, l, v, pan) { const ac = this.ac, w = ac.createBiquadFilter(), g = ac.createGain(), end = t + Math.max(.08, l * .92); w.type = "lowpass"; w.frequency.value = 1500 + f; w.Q.value = .4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.044 * v, t + .035); g.gain.linearRampToValueAtTime(.035 * v, end); g.gain.setTargetAtTime(0, end, .035); this.chain([w, g], pan); for (const [type, m, c, a] of [["sawtooth", 1, -7, .5], ["sawtooth", 1, 7, .5], ["triangle", .5, 0, .8]]) { const o = ac.createOscillator(), h = ac.createGain(); o.type = type; o.frequency.value = f * m; o.detune.value = c; h.gain.value = a; o.connect(h).connect(w); o.start(t); o.stop(end + .3); } },
  blow(f, t, l, v, pan, over, breath, deep) {
    const ac = this.ac, g = ac.createGain(), end = t + Math.max(.1, l * .94), lfo = ac.createOscillator(), depth = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .07); g.gain.linearRampToValueAtTime(v * .8, end); g.gain.setTargetAtTime(0, end, .06); this.chain([g], pan); lfo.frequency.value = 5.1; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(f * deep, t + .5); lfo.connect(depth); lfo.start(t); lfo.stop(end + .5);
    for (const [m, a] of over) { const o = ac.createOscillator(), h = ac.createGain(); o.frequency.value = f * m; h.gain.value = a; depth.connect(o.frequency); o.connect(h).connect(g); o.start(t); o.stop(end + .5); }
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), h = ac.createGain(); s.buffer = this.noiseBuf; s.loop = true; b.type = "bandpass"; b.frequency.value = f * 2; b.Q.value = 1.4; h.gain.value = breath; s.connect(b).connect(h).connect(g); s.start(t, Math.random()); s.stop(end + .5);
  },
  flute(f, t, l, v, pan) { this.blow(f, t, l, .085 * v, pan, [[1, 1], [2, .22], [3, .07]], .16, .006); },
  whistle(f, t, l, v, pan) { this.blow(f, t, l, .07 * v, pan, [[1, 1], [2, .04]], .07, .009); },
  box(f, t, l, v, pan) { if (v === undefined || v > .2) v = .07 * (v || 1); const ac = this.ac; for (const [m, a, d] of [[1, 1, 1.9], [2.0, .22, 1.1], [5.4, .1, .22]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .004); g.gain.exponentialRampToValueAtTime(.0002, t + d); this.chain([o, g], pan); o.start(t); o.stop(t + d + .02); } },
  chip(f, t, l, v, pan) { if (v > .2) v *= .05; const ac = this.ac, o = ac.createOscillator(), w = ac.createBiquadFilter(), g = ac.createGain(); o.type = "square"; o.frequency.value = f; w.type = "lowpass"; w.frequency.value = 2200; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setTargetAtTime(v * .45, t + .02, .06); g.gain.setTargetAtTime(0, t + l, .05); this.chain([o, w, g], pan); o.start(t); o.stop(t + l + .4); },
  pad(fs, t, l, v) { const ac = this.ac, w = ac.createBiquadFilter(), g = ac.createGain(); w.type = "lowpass"; w.frequency.value = 850; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(1, l * .4)); g.gain.setValueAtTime(v, t + l * .85); g.gain.setTargetAtTime(0, t + l * .85, .45); this.chain([w, g], 0); for (const f of fs) for (const c of [-6, 6]) { const o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = c; o.connect(w); o.start(t); o.stop(t + l + 2); } },
  hit(kind, t, v) {
    const ac = this.ac, g = ac.createGain(); if (kind === "drum") { const o = ac.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(58, t + .12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + .3); this.chain([o, g], 0); o.start(t); o.stop(t + .32); return; }
    const [f, d, q] = { brush: [3200, .13, .6], shaker: [6800, .05, .9], rim: [1700, .035, 5], jingle: [7600, .09, 2.5] }[kind], s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = this.noiseBuf; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (kind === "shaker" ? .015 : .002)); g.gain.exponentialRampToValueAtTime(.0003, t + d); this.chain([s, b, g], kind === "shaker" ? .35 : .2); s.start(t, Math.random()); s.stop(t + d + .03);
  }
});
