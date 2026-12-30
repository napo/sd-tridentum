// A link that opens the game at one scene, to show it to someone: ?scena=maia, ?scena=andrea, ?scena=ponte-alto, ?scena=ponte-cornicchio, ?scena=orsola, ?scena=patto, ?scena=fiera, ?scena=libreria, ?scena=palazzo.
// It has its own save, so the visitor's real game is not touched.
const VISIT = (() => {
  const SCENES = { fiera: { ch2: "firmato", place: "banchetto", x: 120, y: 508 }, libreria: { ch2: "firmato", place: "libreria", x: 640, y: 481 }, palazzo: { ch2: "firmato", inked: true, same: true, filler: true, book: true, place: "palazzo", x: 600, y: 512 }, andrea: { ch2: "povo", place: "fbk", x: 250, y: 486, guide: ["mesiano", "fbk"] }, maia: { ch2: "povo", place: "fbk", x: 250, y: 486, guide: ["mesiano", "fbk"] }, "ponte-alto": { ch2: "sopra", place: "sopra", x: 470, y: 506, maiaSeen: true, woke: true, guide: ["mesiano", "fbk", "maia"] }, "ponte-cornicchio": { ch2: "ponte", place: "cornicchio", x: 520, y: 478, maiaSeen: true, woke: true, quiet: true, knocks: true, shoes: true, balcony: true, guide: ["mesiano", "fbk", "maia", "alto"] }, orsola: { ch2: "torna", place: "sopra", x: 470, y: 506, maiaSeen: true, woke: true, quiet: true, knocks: true, shoes: true, balcony: true, corni: true, photo: true, metman: true, pity: "hand", chart: true, guide: ["mesiano", "fbk", "maia", "alto", "cornicchio"] }, patto: { ch2: "notte", place: "notte", x: 640, y: 508, maiaSeen: true, woke: true, quiet: true, knocks: true, shoes: true, balcony: true, corni: true, photo: true, metman: true, pity: "hand", chart: true, bare: true, voices: true, verse: true, guide: ["mesiano", "fbk", "maia", "alto", "cornicchio"] } };
  const name = new URLSearchParams(location.search).get("scena"); if (!Object.hasOwn(SCENES, name || "")) return "";
  try {
    if (sessionStorage.getItem("sd-tridentum-visit") !== name) {
      const done = {}; for (const k of "opened square way negrelli trail prints witness milk eagle friend seen glow spirits awake tale1 tale2 veil dim sworn chase two angu bread fiera pot mask told called bike wave river dry song".split(" ")) done[k] = true;
      localStorage.setItem("sd-tridentum-chapter-1-visit", JSON.stringify({ ...done, tourist: 1, hunt: 3, choice: "bread", coins: 3, pools: [0, 1, 2], saved: 5, end: false, ...SCENES[name] })); localStorage.removeItem("sd-tridentum-chapter-1-scene-visit"); sessionStorage.setItem("sd-tridentum-visit", name);
    }
  } catch (_) {}
  return "-visit";
})();
