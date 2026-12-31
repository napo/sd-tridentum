// The books one can take in hand in the bookshop. Real books, seen in its window: title, author and publisher only, the covers are drawn by us.
// Jamie and the Salvanel comment; the booksellers say nothing here.
Object.assign(TEXT, {
  bnIn: ["Quanti libri! Ne guardo qualcuno.", "So many books! I will look at a few."],
  bn1: ["In copertina c'è la Torre Verde!", "Torre Verde is on the cover!"], bn1b: ["Centoundici luoghi. E noi quanti ne abbiamo visti?", "A hundred and eleven places. And how many have we seen?"],
  bn2: ["Un libro sull'acqua. Questo è per Alice.", "A book about water. This one is for Alice."], bn2b: ["No, per me. Io ci sto attento, all'acqua.", "No, for me. I watch over the water."],
  bn3: ["La storia di una montagna, raccontata per intero.", "The story of a mountain, told from start to finish."], bn3b: ["Le montagne le conosco di persona.", "I know the mountains in person."],
  bn4: ["Anche lui ci ha messo un po' a tornare a casa.", "He took a while to get home, too."], bn4b: ["Vent'anni! E il cane l'ha riconosciuto subito.", "Twenty years! And the dog knew him at once."],
  bn5: ["«Vero viaggio è il ritorno». Come il mio, da Nova Trento.", "\"True journey is return\". Like mine, from Nova Trento."], bn5b: ["Tu sei tornato dove non eri mai stato.", "You came back to where you had never been."],
  bn6: ["Un lupo che cammina da solo.", "A wolf that walks alone."], bn6b: ["Solo? Bastava chiedere.", "Alone? He only had to ask."],
  bn7: ["Un anno sul Mare del Nord.", "A year on the North Sea."], bn7b: ["Tanta acqua. E nessuno che la imbottiglia.", "So much water. And nobody bottles it."],
  bn8: ["Un libro intero su come si ascolta.", "A whole book on how to listen."], bn8b: ["Con queste orecchie, l'ho scritto io.", "With these ears, I might have written it."],
  bn9: ["«La pigrizia non esiste.»", "\"Laziness does not exist.\""], bn9b: ["Dillo al gatto.", "Tell that to the cat."],
  bnBoard: ["Presentazioni, gruppi di lettura, musica da ascoltare insieme, laboratori...", "Book launches, reading groups, music to listen to together, workshops..."], bnBoardB: ["Allora non si viene qui solo per comprare un libro.", "So one does not come here only to buy a book."], bnBoardC: ["No. Ci si incontra, si scambiano idee, e si esce un po' migliori.", "No. People meet, share ideas, and walk out a little better."],
  nDue: ["La libreria «due punti» c'è davvero, nel quartiere di San Martino, dal settembre 2018. È indipendente: sceglie libri di piccoli editori, ordina quelli che mancano, fa incontri, gruppi di lettura e laboratori. Si entra anche in sedia a rotelle, e sono tutti benvenuti. Le sue grafiche sono di Alice Lotti.", "The bookshop \"due punti\" is real, in the San Martino district, since September 2018. It is independent: it picks books by small publishers, orders the ones it does not have, and runs talks, reading groups and workshops. It is wheelchair accessible, and everybody is welcome. Its graphics are by Alice Lotti."]
});
const Books = {
  LIST: {
    luoghi: { title: "111 luoghi di Trento che devi proprio scoprire", by: "Beatrice Barzaghi", more: "Fotografie di Elisa Vettori", pub: "Emons", c: "#4a3a86", tower: true, say: [["jamie", "bn1"], ["salvanel", "bn1b"]] },
    acqua: { title: "Illuminati dall'acqua", by: "Malachy Tallack", pub: "Iperborea", c: "#5f8f98", say: [["jamie", "bn2"], ["salvanel", "bn2b"]] },
    montagna: { title: "Storia di una montagna", by: "Élisée Reclus", pub: "elèuthera", c: "#6f8a3c", say: [["jamie", "bn3"], ["salvanel", "bn3b"]] },
    odissea: { title: "Odissea", by: "Omero", c: "#2f7fa3", say: [["jamie", "bn4"], ["salvanel", "bn4b"]] },
    ritorno: { title: "Vero viaggio è il ritorno", by: "Valentina Pigmei", c: "#c9a25a", say: [["jamie", "bn5"], ["salvanel", "bn5b"]] },
    lupo: { title: "Il lupo solitario", by: "Adam Weymouth", pub: "Iperborea", c: "#6d7488", say: [["jamie", "bn6"], ["salvanel", "bn6b"]] },
    mare: { title: "Una linea nel mondo", by: "Dorthe Nors", pub: "Iperborea", c: "#4f6a5c", say: [["jamie", "bn7"], ["salvanel", "bn7b"]] },
    ascolto: { title: "Deep Listening", by: "Pauline Oliveros", c: "#3b3fa0", say: [["jamie", "bn8"], ["salvanel", "bn8b"]] },
    pigrizia: { title: "La pigrizia non esiste", by: "Devon Price", c: "#8a4fb0", say: [["jamie", "bn9"], ["salvanel", "bn9b"]] }
  },
  open(id) { const b = this.LIST[id], t0 = scene.time; Sound.page(); scene.closeup = (x, vw, vh) => this.draw(x, vw, vh, b, scene.time - t0); UI.say(b.say, () => { scene.closeup = null; if (!G.read.includes("book-" + id)) set({ read: [...G.read, "book-" + id] }); }); },
  spot(id, box) { const b = this.LIST[id]; return { id: "book-" + id, info: true, far: true, x: (box[0] + box[2]) / 2, y: box[3], box, mark: [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2], stand: [-900, -900], use: () => this.open(id), known: () => G.read.includes("book-" + id), name: () => b.title.length > 26 ? b.title.slice(0, b.title.lastIndexOf(" ", 24)) + "…" : b.title }; },
  PICS: { acqua: 7, montagna: 8, ritorno: 10, lupo: 11, mare: 12, ascolto: 13, pigrizia: 14 }, // covers drawn for the game, not those of the real books
  draw(x, vw, vh, b, T) {
    const tall = vh > vw, e = 1 - (1 - Math.min(1, T / .35)) ** 3, h = Math.min(vh * (tall ? .5 : .66), vw * 1.05), w = h * .68, cy = vh * (tall ? .56 : .58) + (1 - e) * 60; x.fillStyle = `rgba(18,10,40,${.82 * e})`; x.fillRect(0, 0, vw, vh); scene.glow(vw / 2, cy, h * .8, .28 * e, "255,214,150");
    x.save(); x.globalAlpha = e; x.translate(vw / 2, cy); x.rotate(-.035 + Math.sin(scene.time * 1.1) * .008); x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(-w / 2 + 8, -h / 2 + 10, w, h); x.fillStyle = "#efe6d2"; x.fillRect(-w / 2 + 4, -h / 2 + 4, w + 3, h); const n = this.PICS[Object.keys(this.LIST).find(k => this.LIST[k] === b)]; if (n) { x.fillStyle = b.c; x.fillRect(-w / 2, -h / 2, w, h); Shelf.cover(x, n, b.title, b.by, -w / 2, -h / 2, w); if (b.pub) { x.font = "italic " + h * .03 + "px Georgia, serif"; x.fillStyle = "rgba(20,10,30,.55)"; const m = x.measureText(b.pub).width + h * .04; x.fillRect(-m / 2, h * .43, m, h * .05); x.fillStyle = "#fff8e6"; x.fillText(b.pub, 0, h * .456); } x.fillStyle = "rgba(0,0,0,.2)"; x.fillRect(-w / 2, -h / 2, w * .035, h); x.restore(); return; } x.fillStyle = b.c; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "rgba(0,0,0,.22)"; x.fillRect(-w / 2, -h / 2, w * .045, h); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(-w / 2 + w * .05, -h / 2, w * .02, h);
    if (b.tower) { x.fillStyle = "#c9657f"; x.fillRect(-w / 2 + w * .07, h * .22, w * .93, h * .28); x.fillStyle = "#2f7a4a"; x.fillRect(-w / 2 + w * .07, h * .4, w * .93, h * .1); } x.strokeStyle = "rgba(255,248,230,.55)"; x.lineWidth = 2; x.strokeRect(-w / 2 + w * .11, -h / 2 + h * .06, w * .82, h * .88); if (b.tower) { const i = scene.img(S2 + "tower-book.webp"); if (i.complete && i.naturalWidth) { const H = h * .56, W = H * i.naturalWidth / i.naturalHeight; x.imageSmoothingEnabled = true; x.drawImage(i, w * .2, h * .47 - H, W, H); } } x.fillStyle = "#fff8e6"; x.textAlign = "center"; x.textBaseline = "middle"; const mid = w * .02, F = " Georgia, serif"; x.font = "600 " + h * .042 + "px" + F; x.fillText(b.by, mid, -h * .36, w * .74);
    const tw = b.tower ? w * .56 : w * .72, tx = b.tower ? -w * .1 : mid; let size = h * .1, l; do { size -= 1; x.font = "700 " + size + "px" + F; l = Shelf.wrap(x, b.title, tw); } while (size > 9 && (l.length * size * 1.15 > h * .46 || l.some(s => x.measureText(s).width > tw * 1.03))); l.forEach((s, i) => x.fillText(s, tx, -h * .02 + (i - (l.length - 1) / 2) * size * 1.15));
    x.font = "italic " + h * .034 + "px" + F; if (b.more) x.fillText(b.more, tx, h * .3, tw); if (b.pub) x.fillText(b.pub, tx, h * .38, tw); x.restore();
  }
};
PLACES.bottega.also.push(S2 + "tower-book.webp"); PLACES.bottega.actors.push(...[["luoghi", [788, 294, 842, 362]], ["acqua", [84, 290, 206, 330]], ["odissea", [706, 188, 776, 238]], ["montagna", [544, 206, 612, 250]], ["lupo", [786, 172, 872, 228]], ["ritorno", [734, 78, 786, 132]], ["mare", [872, 96, 930, 152]]].map(a => Books.spot(...a)));
PLACES.retro.actors.push(...[["pigrizia", [586, 446, 684, 510]], ["ascolto", [638, 392, 704, 440]]].map(a => Books.spot(...a)));
for (const k of ["bottega", "retro"]) { const d = PLACES[k], over = d.over, tick = d.tick; // a small light on the books not yet taken in hand
  d.over = (x, s) => { over(x, s); s.actors.forEach((a, i) => { if (a.id.startsWith("book-") && !a.known()) s.glow(a.mark[0], a.mark[1], 24, .3 + Math.sin(s.time * 2.2 + i * 1.7) * .2, "255,226,150"); }); };
  d.tick = (dt, s) => { if (tick) tick(dt, s); if (!Books.hello && !UI.busy() && !scene.moving) { Books.hello = true; if (!G.book && !G.read.some(r => r.startsWith("book-"))) UI.say([["jamie", "bnIn"]]); } }; }
{ const say = () => UI.say([["jamie", "bnBoard"], ["salvanel", "bnBoardB"], ["jamie", "bnBoardC"]]);
  PLACES.manzoni.actors.push({ id: "board", x: 795, y: 466, box: [728, 246, 862, 464], mark: [795, 240], stand: [748, 492], reach: 40, use: say });
  PLACES.retro.actors.push({ id: "board", x: 341, y: 440, box: [310, 46, 376, 240], mark: [341, 96], stand: [404, 520], reach: 30, use: say });
  const old = NOTES.tales; NOTES.tales = () => [...old(), [G.been.includes("bottega"), "nDue", [["Sanbaradio, Cultural.Trento: due punti, libreria laboratorio", "https://www.sanbaradio.it/culturaltrento-3-due-punti-libreria-laboratorio/"]]]]; }
