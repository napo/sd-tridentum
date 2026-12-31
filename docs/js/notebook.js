// Jamie's notebook: three sections, a few notes on each page, a page that turns. Every note is written once, here.
const NOTES = {
  clues: () => [[G.months, "nMonths"], [G.trail, "nTrail"], [G.prints, "nPrints"], [G.witness, "nWitness"], [G.eagle, "nEagle"], [G.spirits, "nLight"], [G.dim, "nDim"], [G.sworn, "nBell"], [G.sworn, "nFur"], [G.two, "nTwo"], [G.bread, "nBread"], [G.flower, "nFlower"], [G.fiera, "nFiera"], [G.pot, "nChain"], [G.told, "nSensor"], [G.choice === "run", "nRun"], [G.choice === "bread", "nGave"], [G.called, "nAlice"], [G.bags === 2, "nShop"], [G.wave, "nWave"], [G.river, "nRiver"], [G.saved > 4, "nFish", SRC.barbel], [G.ch2 && G.ch2 !== "pools", "nBowl"], [G.ch2 && G.ch2 !== "pools", "nWire"], [G.song, "nSong"], [LATE.indexOf(G.ch2) > 0, "nAlto"], [G.shoes, "nShoes"], [past("chiuse"), "nShut"], [G.photo, "nPhoto"], [G.pity === "hand", "nPityA"], [G.pity === "wait", "nPityB"], [G.chart, "nChart"], [G.verse, "nVerse"], [G.signed, "nShadows"]],
  tales: () => [[G.opened, "nNova", SRC.nova], [G.opened, "nOrsola"], [G.negrelli, "nNegrelli", SRC.negrelli], [G.negrelli, "nGuane", SRC.guane], [G.negrelli, "nAdige", SRC.adige], [G.trail, "nPond", SRC.pond], [G.dante, "nDante", SRC.dante], [G.galasso, "nGalasso", SRC.galasso], [G.witness, "nAve", SRC.ave], [G.witness, "nPortella", SRC.viv], [G.friend, "nSalvanel", SRC.salvanel], [G.tale1, "nTale1", SRC.eagle], [G.tale2, "nTale2", SRC.eagle], [G.angu, "nAngu", SRC.viv], [G.pot, "nDisfida", SRC.disfida], [G.mask, "nMask", SRC.breg], [G.told, "nBanished", SRC.council], [G.told, "nMan"], [G.dry, "nDry", SRC.dry], [G.maiaSeen || LATE.indexOf(G.ch2) > 0, "nMaia", GUIDE.maia.src[0]], [past("acqua"), "nDrops"], [past("chiuse"), "nRomit", GUIDE.alto.src[2]], [G.bags === 2 && past("chiuse"), "nPane"], [G.pity, "nFlood", SRC.flood], [past("libere"), "nFree", GUIDE.cornicchio.src], [G.verse, "nWho"], [G.verse, "nVanga", SRC.vanga], [G.deep, "nPort", GUIDE.fiume.src], [G.signed, "nPact"]],
  guide: () => G.guide.map(id => [true, null, GUIDE[id].src, GUIDE[id]])
};
const Book = {
  tab: "clues", page: 0, pages: [],
  open(b) {
    b.className = "book"; b.innerHTML = '<div id="tabs" role="tablist"></div><div id="pile"><div id="leaf" class="leaf"><div id="sheet" class="sheet"></div></div><div class="writing" aria-hidden="true"></div></div><div id="turn"><button id="prev">◀</button><span id="count" aria-live="polite"></span><button id="next">▶</button><button id="shut"></button></div>';
    for (const k of Object.keys(NOTES)) { const c = document.createElement("button"); c.textContent = t("tab" + k); c.dataset.tab = k; c.setAttribute("role", "tab"); c.onclick = () => this.show(k, k === "clues" ? 99 : 0, 1); $("tabs").appendChild(c); }
    $("prev").onclick = () => this.turn(-1); $("next").onclick = () => this.turn(1); $("shut").textContent = t("close"); $("shut").onclick = () => panel(null); $("prev").setAttribute("aria-label", t("prevPage")); $("next").setAttribute("aria-label", t("nextPage"));
    let x0 = null, swiped = false; const leaf = $("leaf"); leaf.onpointerdown = e => { x0 = e.clientX; swiped = false; }; leaf.onclick = e => { if (swiped) e.preventDefault(); }; // a swipe that starts on a source does not open it
    leaf.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) { swiped = true; this.turn(e.clientX < x0 ? 1 : -1); } x0 = null; };
    this.show(this.tab, this.tab === "clues" ? 99 : this.page, 0); if (document.fonts && document.fonts.load) document.fonts.load("20px Hand").then(() => { if (open === "book") this.show(this.tab, this.page, 0); }).catch(() => {});
  },
  // Each part of a note says what it is: real facts, legend of Trentino, fiction for the game (js/truth.js). `cut` = [from, to]: only some sentences, when a note is longer than a page.
  lines([, k, , g]) { return g ? (G.lang ? g.en : g.it).map(s => ["F", s]) : Truth.list(k); },
  item(n) {
    const [, , src, g, cut] = n, p = document.createElement("p"), all = this.lines(n), [a, z] = cut || [0, all.length]; if (g) { const h = document.createElement("b"); h.textContent = g.name[G.lang] + (a ? " ..." : ""); p.append(h, document.createElement("br")); }
    Truth.join(all.slice(a, z)).forEach(([l, s], i) => { if (i) p.append(document.createElement("br")); p.append(Truth.label(l), " " + s); });
    if (src && z === all.length) for (const one of Array.isArray(src[0]) ? src : [src]) { const a = document.createElement("a"); a.href = one[1]; a.target = "_blank"; a.rel = "noopener"; a.draggable = false; a.textContent = t("source") + ": " + one[0]; p.append(document.createElement("br"), a); } return p;
  },
  // Notes are measured on the real page: when one does not fit, a new page starts.
  layout() {
    const s = $("sheet"), all = NOTES[this.tab]().filter(n => n[0]); this.pages = [[]]; s.innerHTML = "";
    // A note longer than a page goes on in the next one, with its source at the end.
    const fits = n => { s.innerHTML = ""; s.appendChild(this.item(n)); const ok = s.scrollHeight <= s.clientHeight + 1; s.innerHTML = ""; return ok; }, long = all.flatMap(n => { if (fits(n)) return [n]; const N = this.lines(n).length, out = []; let a = 0; while (a < N) { let z = N; while (z > a + 1 && !fits([n[0], n[1], n[2], n[3], [a, z]])) z--; out.push([n[0], n[1], n[2], n[3], [a, z]]); a = z; } return out; });
    for (const n of long) { const e = this.item(n), last = this.pages[this.pages.length - 1]; s.appendChild(e); if (s.scrollHeight > s.clientHeight + 1 && last.length) { this.pages.push([n]); s.innerHTML = ""; s.appendChild(e); } else last.push(n); }
    s.innerHTML = "";
  },
  // Like a real notebook with the holes on the left: going on, the page lifts on the right and turns over to the left. Going back, it returns from the left.
  show(tab, page, way) {
    const leaf = $("leaf"); let old = null; if (way) { document.querySelectorAll(".ghost").forEach(e => e.remove()); old = leaf.cloneNode(true); old.classList.remove("over"); old.classList.add("ghost"); old.removeAttribute("id"); old.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); old.setAttribute("aria-hidden", "true"); }
    this.tab = tab; this.layout(); this.page = Math.max(0, Math.min(this.pages.length - 1, page)); const s = $("sheet"), list = this.pages[this.page]; if (list.length) list.forEach(n => s.appendChild(this.item(n))); else { const p = document.createElement("p"); p.textContent = t(tab === "guide" ? "emptyGuide" : "empty"); s.appendChild(p); }
    document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === tab)); $("count").textContent = (this.page + 1) + " / " + this.pages.length + (tab === "guide" ? " · " + G.guide.length + "/" + Object.keys(GUIDE).length : ""); $("prev").disabled = !this.page; $("next").disabled = this.page === this.pages.length - 1;
    if (old) { Sound.page(); leaf.classList.remove("over"); void leaf.offsetWidth; if (way < 0) { $("pile").insertBefore(old, leaf); leaf.classList.add("over"); } else { $("pile").insertBefore(old, leaf.nextSibling); old.classList.add("off"); } setTimeout(() => { old.remove(); leaf.classList.remove("over"); }, 620); }
  },
  turn(d) { const n = this.page + d; if (n >= 0 && n < this.pages.length) this.show(this.tab, n, d); }
};
