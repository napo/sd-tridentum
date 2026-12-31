// What is true, what is told, what is ours: every note of the notebook says it, part by part. Rule of the author: what is invented is declared.
// F = real facts, L = legend of Trentino, G = fiction for the game, M = Greek myth (only the Minotaur). One letter for each sentence (a semicolon counts as an end); a single letter is for the whole note.
// A new note without its letters is shown as fiction, and tests/truth.test.mjs fails.
Object.assign(TEXT, { trF: ["Fatti reali", "Real facts"], trL: ["Leggenda trentina", "Legend of Trentino"], trG: ["Finzione per il gioco", "Fiction for the game"], trM: ["Mito greco", "Greek myth"] });
const TRUTH = {
  nNegrelli: "F", nAdige: "F", nGuane: "LG", nMonths: "G", nPond: "F", nTrail: "G", nGalasso: "FL", nDante: "F", nSalvanel: "LLG", nLight: "G", nTale1: "L", nTale2: "L", nDim: "G", nBell: "G", nFur: "G", nTwo: "G", nAngu: "GGL", nBread: "G", nFlower: "G", nFiera: "G", nChain: "FFG", nDisfida: "FFL", nMask: "GLG", nBanished: "L", nMan: "G", nSensor: "G", nGave: "G", nRun: "G", nWave: "G", nShop: "G", nAlice: "G", nRiver: "G",
  nNova: "F", nOrsola: "G", nPrints: "G", nEagle: "FG", nWitness: "G", nAve: "L", nPortella: "LG", nDry: "GF", nFish: "GF", nBowl: "G", nWire: "G", nSong: "G", nMaia: "FFG", nAlto: "G", nPane: "G", nRomit: "LLG", nShoes: "G", nDrops: "GLG", nShut: "G", nPhoto: "GF", nFlood: "FG", nPityA: "G", nPityB: "G", nFree: "GFG", nChart: "G", nVerse: "G", nWho: "G", nVanga: "F", nPort: "FFG", nPact: "GGGGF", nShadows: "G",
  nSilk: "F", nBugs: "GFF", nMino: "MMFG", nGrey: "GL", nMinos: "FFG", nFires: "F", nBed: "FFG", nBook: "L", nNotice: "G", nSame: "G", nInk: "G", nCasa: "FG", nBoxes: "G", nGrain: "G", nPalace: "FFG", nDue: "F", nRemarks: "FG", nOath: "G", nMarch: "G", nCycle: "FFFG", nRule: "FFG", nCastle: "FFG", nBirds: "FFG", nTwenty: "G", nMonthsRoom: "FFFG", nCall: "FFG", nSard: "FFG", nReply: "G", nTable: "FG", nSorry: "G"
};
const Truth = {
  units: s => s.split(/(?<=(?<!\b[A-Z])[.!?][»"”]?)\s+|(?<=;)\s+/), // "A. Thomasi" is not the end of a sentence
  // One [letter, sentence] for each sentence.
  list(k) { const c = TRUTH[k] || "G"; return this.units(t(k)).map((s, i) => [c[Math.min(i, c.length - 1)], (s[0].toUpperCase() + s.slice(1)).replace(/;$/, ".")]); },
  // Sentences of the same kind stay together.
  join(list) { const out = []; for (const [l, s] of list) out.length && out[out.length - 1][0] === l ? out[out.length - 1][1] += " " + s : out.push([l, s]); return out; },
  label(l) { const e = document.createElement("i"); e.className = "truth " + l; e.textContent = t("tr" + l); return e; }
};
