// "The comics": the story told on paper, to download, read and print. Also opened by the address sdtridentum.it/#fumetti
Object.assign(TEXT, {
  cmTitle: ["I fumetti", "The comics"], cmRead: ["Leggi", "Read"], cmPrint: ["Da stampare", "To print"], cmPages: ["pagine", "pages"],
  cmText: ["La storia del gioco in quattro fumetti, più uno che racconta com'è nato. Sono gratis.", "The story of the game in four comics, and a fifth one on how it was made. They are free, in Italian."],
  cmSpoil: ["Attenzione: raccontano anche come va a finire.", "Careful: they also tell how it ends."],
  cmHow: ["Come si stampano", "How to print them"], cmHowText: ["Scegli «Da stampare». Usa fogli A4, fronte e retro, girando sul lato corto. Poi piega tutto a metà: viene un libretto.", "Choose “To print”. Use A4 paper, on both sides, flipped on the short edge. Then fold everything in half: it makes a booklet."],
  cmUse: ["Si possono copiare e distribuire citando SD Tridentum. Alcuni disegni hanno altre licenze: sono scritte nell'ultima pagina di ogni fumetto.", "You can copy and share them, naming SD Tridentum. Some drawings have other licences: they are on the last page of each comic."]
});
// Title, what it tells, pages, and the size in MB of the two files.
const COMICS = [
  ["L'acqua chiama", ["Capitolo 1", "Chapter 1"], 20, 4.8, 8.6],
  ["Il fiume fermo", ["Capitolo 2", "Chapter 2"], 32, 7.1, 13.2],
  ["L'acqua in bottiglia", ["Capitolo 3", "Chapter 3"], 20, 4.4, 7.8],
  ["Il mese che manca", ["Capitolo 4", "Chapter 4"], 20, 4.6, 8.3],
  ["Il giornalino perduto", ["Dietro le quinte", "Behind the scenes"], 16, 3.3, 6.2]
];
Pages.comics = (b, button) => {
  const add = (tag, text, to = b, cls = "") => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; to.appendChild(e); return e; }, size = n => n.toFixed(1).replace(".", G.lang ? "." : ",") + " MB";
  add("h1", t("cmTitle")); add("p", t("cmText") + " " + t("cmSpoil"));
  COMICS.forEach(([title, what, pages, mb, print], i) => {
    const row = add("div", "", b, "comic"), img = add("img", "", row), side = add("div", "", row), file = "comics/sd-tridentum-fumetto-" + (i + 1); img.src = "comics/cover-" + (i + 1) + ".webp"; img.alt = ""; img.width = 84; img.height = 119;
    add("h2", title, side).lang = "it"; add("p", what[G.lang] + ", " + pages + " " + t("cmPages"), side);
    for (const [key, end, n] of [["cmRead", ".pdf", mb], ["cmPrint", "-stampa-a4.pdf", print]]) { const a = add("a", t(key) + " ", side), s = add("small", "PDF, " + size(n), a); a.href = file + end; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", title + ": " + t(key) + ", " + s.textContent); }
  });
  add("h2", t("cmHow")); add("p", t("cmHowText")); add("p", t("cmUse")); button("close", () => panel(Pages.from || "menu"));
};
