// Two pages of the menu: "Save and load" and "The project".
// The game already saves by itself in this browser. Here one keeps up to three moments, and can carry one to another device as a file.
Object.assign(TEXT, {
  svTitle: ["Salva e carica", "Save and load"], svAuto: ["Il gioco si salva da solo in questo browser. Qui puoi tenere da parte tre momenti a cui tornare.", "The game saves by itself in this browser. Here you can keep three moments to go back to."],
  svEmpty: ["Posto libero", "Empty place"], svSave: ["Salva qui", "Save here"], svOver: ["Sostituire?", "Replace it?"], svLoad: ["Carica", "Load"], svLoadSure: ["Lasciare la partita di adesso?", "Leave the present game?"], svDone: ["Salvato.", "Saved."], svFail: ["Questo browser non permette di salvare. Usa il file.", "This browser does not allow saving. Use the file."],
  svOther: ["Su un altro dispositivo", "On another device"], svOtherText: ["Scarica la partita in un file, poi aprilo dal telefono o dal computer su cui vuoi continuare.", "Download the game as a file, then open it on the phone or computer where you want to go on."], svDown: ["Scarica il file", "Download the file"], svUp: ["Apri un file", "Open a file"], svBad: ["Questo file non è una partita di SD Tridentum.", "This file is not a game of SD Tridentum."],
  abTitle: ["Il progetto", "The project"]
});
const Saves = {
  KEY: "sd-tridentum-slots" + VISIT,
  all() { try { const l = JSON.parse(localStorage.getItem(this.KEY)); return Array.isArray(l) ? l : []; } catch (_) { return []; } },
  put(n) { save(); const l = this.all(); l[n] = { when: Date.now(), G: JSON.parse(JSON.stringify(G)) }; try { localStorage.setItem(this.KEY, JSON.stringify(l)); return true; } catch (_) { return false; } },
  // A file may come from anywhere: only plain values are taken, and the place must exist.
  clean(g) {
    if (!g || typeof g !== "object" || Array.isArray(g) || !Object.hasOwn(PLACES, g.place)) return null;
    const plain = v => typeof v === "boolean" || Number.isFinite(v) || (typeof v === "string" && /^[\w -]{0,60}$/.test(v)), out = {};
    for (const [k, v] of Object.entries(g).slice(0, 400)) { if (!/^\w{1,40}$/.test(k) || k === "__proto__") continue; if (plain(v)) out[k] = v; else if (Array.isArray(v) && v.length < 500 && v.every(plain)) out[k] = v; }
    const base = fresh(); for (const k in base) if (k in out && (typeof base[k] !== typeof out[k] || Array.isArray(base[k]) !== Array.isArray(out[k]))) delete out[k];
    return { ...base, ...out };
  },
  load(g) { const c = this.clean(g); if (!c) return false; try { localStorage.removeItem(Start.key); } catch (_) {} Start.load({ ...c, lang: G.lang, mute: G.mute }); return true; },
  down() { save(); const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify({ game: "sd-tridentum", when: Date.now(), G })], { type: "application/json" })); a.href = u; a.download = "sd-tridentum-" + new Date().toISOString().slice(0, 10) + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); },
  name(s) { const d = new Date(s.when), g = s.G || {}, n = NAMES[g.place] || (PLACES[g.place] && PLACES[g.place].name), chapter = CHAPTER_OF(g); return (G.lang ? "Chapter " : "Capitolo ") + chapter + (Array.isArray(n) ? ", " + n[G.lang] : "") + " · " + d.toLocaleString(G.lang ? "en-GB" : "it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
};
const CHAPTER_OF = g => ["castello", "biglietteria", "cammino", "mesi", "sepolta", "marzo", "valle", "cabina", "terrazza", "tavola"].includes(g.place) || g.ch4 ? 4 : g.months ? (g.leaflet ? 4 : 3) : g.inked || ["banchetto", "libreria", "palazzo", "atrio", "giura"].includes(g.place) ? 3 : g.ch2 ? 2 : 1;
Pages.saves = (b, button) => {
  b.className = "paper"; const add = (tag, text, cls, to = b) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; to.appendChild(e); return e; }; add("h1", t("svTitle")); add("p", t("svAuto"));
  const note = add("p", "", "small"); note.setAttribute("aria-live", "polite"); note.hidden = true; const tell = k => { note.hidden = false; note.textContent = t(k); };
  const list = add("div", ""), twice = (e, ask, act) => { let sure = false; const was = e.textContent; e.onclick = () => { if (sure) return act(); sure = true; e.textContent = t(ask); setTimeout(() => { sure = false; if (e.isConnected) e.textContent = was; }, 4000); }; }; // what cannot be undone is asked twice
  const rows = () => { list.innerHTML = ""; const all = Saves.all(); for (let n = 0; n < 3; n++) { const s = all[n], r = add("div", "", "slot", list); add("div", (n + 1) + ". " + (s ? Saves.name(s) : t("svEmpty")), "", r); const keep = () => { const ok = Saves.put(n); rows(); tell(ok ? "svDone" : "svFail"); }, a = add("button", t("svSave"), "", r); if (s) { twice(a, "svOver", keep); a.className = "quiet"; const l = add("button", t("svLoad"), "", r); twice(l, "svLoadSure", () => { if (!Saves.load(s.G)) tell("svBad"); }); } else a.onclick = keep; if (!G.opened) a.disabled = true; } }; rows();
  add("h2", t("svOther")); add("p", t("svOtherText")); const d = button("svDown", () => Saves.down()); if (!G.opened) d.disabled = true; const f = document.createElement("input"); f.type = "file"; f.accept = ".json,application/json"; f.hidden = true; b.appendChild(f);
  f.onchange = async () => { const file = f.files[0]; f.value = ""; if (!file) return; let ok = false; try { if (file.size < 200000) { const o = JSON.parse(await file.text()); ok = o && o.game === "sd-tridentum" && Saves.load(o.G); } } catch (_) {} if (!ok) tell("svBad"); }; button("svUp", () => f.click()).classList.add("quiet"); const c = button("close", () => panel(Pages.from || "menu")); c.classList.add("wide"); c.style.marginTop = "14px";
};
// The project, in questions and answers. [question, answer, [link name, address]?]
const ABOUT = [
  [["Perché", "Why"], [
    [["Da dove nasce?", "Where does it come from?"], ["Uno dei giochi che hanno segnato la mia adolescenza è SD Snatcher, uscito nel 1990 per i computer MSX2. L'ho ritrovato incontrando di nuovo gli amici di allora, quelli dell'MSX Club Tridentum.", "One of the games that marked my teenage years is SD Snatcher, released in 1990 for MSX2 computers. I came back to it when I met my friends of those days again, the ones of the MSX Club Tridentum."]],
    [["Perché proprio adesso?", "Why now?"], ["L'idea di un gioco così l'avevo da tempo. Grazie a Claude AI e Muse AI sono riuscito a realizzarla.", "I had had the idea of a game like this for a long time. Thanks to Claude AI and Muse AI I managed to make it."]],
    [["A che cosa serve?", "What is it for?"], ["A raccontare storie e leggende di Trento, dentro una storia che ho inventato io.", "To tell stories and legends of Trento, inside a story I made up."]],
    [["Qualcuno ci guadagna?", "Does anybody make money from it?"], ["No. Nasce senza fini di lucro, con il solo scopo di divulgare e divertire. È gratis e non serve registrarsi.", "No. It is non-profit: its only aim is to share knowledge and to entertain. It is free, and you do not need an account."]],
    [["Chi lo fa?", "Who makes it?"], ["Maurizio Napolitano, per tutti Napo.", "Maurizio Napolitano, Napo to everybody."]] ]],
  [["Il nome", "The name"], [
    [["Che cosa vuol dire SD?", "What does SD mean?"], ["Super Deformed: testa grande e corpo piccolo. È un modo di disegnare nato in Giappone, e i personaggi del gioco sono fatti così.", "Super Deformed: big head, small body. It is a way of drawing born in Japan, and the characters of the game are made like that."]],
    [["E Tridentum?", "And Tridentum?"], ["È il nome latino di Trento.", "It is the Latin name of Trento."]],
    [["Perché insieme?", "Why together?"], ["È un omaggio a SD Snatcher, di Konami: la storia a dialoghi di un'avventura grafica dentro un gioco di ruolo, con i personaggi dalla testa grande.", "It is a homage to SD Snatcher, by Konami: the talking story of a graphic adventure inside a role-playing game, with big-headed characters."], ["MobyGames", "https://www.mobygames.com/game/18597"]],
    [["È un seguito?", "Is it a sequel?"], ["No. Storia, disegni e musiche sono altri, e non c'è nessun legame con Konami.", "No. Story, art and music are different, and there is no connection with Konami."]] ]],
  [["Vero o no?", "Real or not?"], [
    [["I luoghi esistono?", "Do the places exist?"], ["Sì. Tocca un luogo per leggere la sua storia: finisce nel quaderno, con la fonte.", "Yes. Tap a place to read its story: it goes into the notebook, with its source."]],
    [["E le leggende?", "And the legends?"], ["Bregostane, anguane, il Salvanèl, il romito di Ponte Alto: si raccontano davvero. Il gioco le intreccia a modo suo.", "Bregostane, anguane, the Salvanèl, the hermit of Ponte Alto: these tales are really told. The game weaves them in its own way."]],
    [["Che cosa è inventato?", "What is made up?"], ["Jamie, Alice, il Magnate e tutta la vicenda. Nel quaderno ogni frase ha la sua etichetta: fatti reali, leggenda trentina o finzione per il gioco.", "Jamie, Alice, the Magnate and the whole plot. In the notebook every sentence has its label: real facts, legend of Trentino or fiction for the game."]],
    [["E il mese di marzo?", "And the month of March?"], ["A Torre Aquila manca davvero, e perché non si sa con certezza. Quello che succede nel gioco è inventato: non cercatelo negli altri undici mesi.", "In Torre Aquila it is really missing, and nobody knows for certain why. What happens in the game is made up: do not look for it in the other eleven months."]],
    [["Ho trovato un errore!", "I found a mistake!"], ["Bene, segnalalo qui:", "Good, report it here:"], ["GitHub", "https://github.com/napo/sd-tridentum/issues"]] ]],
  [["Com'è fatto", "How it is made"], [
    [["È finito?", "Is it finished?"], ["La storia si gioca dall'inizio alla fine: quattro capitoli e una tavola. Alcuni sfondi sono provvisori e li sostituirò con disegni fatti da foto mie.", "The story can be played from beginning to end: four chapters and a table. Some backgrounds are provisional: I will replace them with drawings made from my own photos."]],
    [["Che cosa ha fatto l'intelligenza artificiale?", "What did artificial intelligence do?"], ["Muse AI ha generato molti disegni. Claude AI ha scritto il programma e la musica, e ha aiutato con testi e ricerche. Storia, luoghi e scelte sono miei.", "Muse AI generated many of the drawings. Claude AI wrote the program and the music, and helped with texts and research. Story, places and choices are mine."]],
    [["Posso riusarlo?", "Can I reuse it?"], ["Sì. Il codice è AGPL 3.0 o successiva, testi e immagini sono CC BY 4.0. Le eccezioni sono nei crediti.", "Yes. The code is AGPL 3.0 or later, texts and images are CC BY 4.0. The exceptions are in the credits."], ["Codice su GitHub", "https://github.com/napo/sd-tridentum"]],
    [["Voglio vedere come funziona.", "I want to see how it works."], ["La documentazione è pubblica, in inglese. Attenzione: racconta anche come va a finire.", "The documents are public. Careful: they also tell how it ends."], ["Documentazione su GitHub", "https://github.com/napo/sd-tridentum#documents"]],
    [["Dove va la mia partita?", "Where does my game go?"], ["Resta nel tuo browser. Se vuoi portarla altrove, scarica il file da «Salva e carica».", "It stays in your browser. To take it elsewhere, download the file from “Save and load”."]] ]]
];
Pages.about = (b, button) => {
  b.className = "paper"; const add = (tag, text, cls, to = b) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; to.appendChild(e); return e; }; add("h1", t("abTitle")); const tabs = add("div", "", "cards"), body = add("div", ""); tabs.setAttribute("role", "tablist"); body.setAttribute("role", "tabpanel"); body.tabIndex = -1;
  const show = n => { [...tabs.children].forEach((e, i) => { e.setAttribute("aria-selected", i === n); e.tabIndex = i === n ? 0 : -1; }); body.innerHTML = ""; for (const [q, a, l] of ABOUT[n][1]) { add("h2", q[G.lang], "", body); const p = add("p", a[G.lang], "", body); if (l) { p.append(" "); const k = add("a", l[0], "", p); k.href = l[1]; k.target = "_blank"; k.rel = "noopener"; } } };
  ABOUT.forEach(([name], n) => { const e = add("button", name[G.lang], "", tabs); e.setAttribute("role", "tab"); e.onclick = () => show(n); e.onkeydown = k => { const d = k.key === "ArrowRight" ? 1 : k.key === "ArrowLeft" ? -1 : 0; if (d) { k.preventDefault(); const m = (n + d + ABOUT.length) % ABOUT.length; show(m); tabs.children[m].focus(); } }; }); show(0);
  button("credits", () => panel("credits")).classList.add("quiet"); button("close", () => panel(Pages.from || "menu"));
};
