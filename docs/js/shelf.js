// Minigame of chapter 3: find the right book with three clues. Six real books: title, author and year only, drawn by us, no covers.
// A wrong book costs nothing: it opens and tells what one finds in it, then it goes back, and there is one more clue.
Object.assign(TEXT, {
  shIn: ["Dentro ci trovi:", "Inside you find:"], shBack: ["Rimettilo a posto", "Put it back"], shAgain: ["Le leggende delle valli trentine, che Giovanna Borzaga ha cercato e raccolto per anni. Da leggere una per sera.", "The legends of the Trentino valleys, which Giovanna Borzaga searched for and collected for years. One to read each evening."],
  shNoTown: ["Non è lui: nel titolo c'è il Trentino, non la città.", "Not this one: the title has Trentino, not the city."], shYoung: ["Non è lui: è troppo giovane. Ne cerchiamo uno molto più vecchio.", "Not this one: it is too young. We want a much older one."], shNoName: ["Non è lui: nel titolo la città non c'è.", "Not this one: the city is not in the title."], shAlmost: ["Quasi! Le storie sono vecchie abbastanza, ma nel titolo c'è il Trentino, non la città.", "Almost! The stories are old enough, but the title has Trentino, not the city."],
  shFount: ["Le fontane della città, con la loro storia. C'è anche quella dell'Aquila: Jamie la conosce bene.", "The fountains of the city and their story. The Eagle Fountain is there too: Jamie knows it well."],
  shAng: ["Le Anguane, le donne dell'acqua: storie illustrate, e i luoghi dove si dice che siano successe. Per chi ha voglia di andare a vedere.", "The Anguane, the women of the water: illustrated stories, and the places where they are said to have happened. For those who feel like going to see."],
  shBol: ["Le leggende che Nepomuceno Bolognini, garibaldino e alpinista di Pinzolo, raccolse nell'Ottocento. Questa è una ristampa.", "The legends that Nepomuceno Bolognini of Pinzolo, one of Garibaldi's men and a mountaineer, collected in the 1800s. This is a reprint."],
  shGor: ["Trento e i dintorni: l'ambiente, la storia, l'arte. Per girare la città sapendo che cosa si guarda.", "Trento and its surroundings: nature, history, art. For walking around the city and knowing what you are looking at."]
});
const Shelf = {
  BOOKS: [
    { title: "Le più belle leggende del Trentino", by: "Giovanna Borzaga", year: 1980, c: "#8c2f39", h: .9, in: "shAgain", not: "shNoTown" },
    { title: "Le fontane di Trento", by: "Anna Mayr", year: 1989, c: "#2f6f8f", h: .8, in: "shFount", not: "shYoung" },
    { title: "Leggende delle Anguane", by: "Andrea Foches", year: 2007, c: "#3d7a5a", h: .86, in: "shAng", not: "shNoName" },
    { title: "Trento e il suo circondario descritti al viaggiatore", by: "Francesco Ambrosi", year: 1881, c: "#6b4a2b", h: .97, right: true },
    { title: "Le leggende del Trentino", by: "Nepomuceno Bolognini", year: 1997, c: "#5a3f86", h: .84, in: "shBol", not: "shAlmost" },
    { title: "Trento città del Concilio", by: "Aldo Gorfer", year: 1995, c: "#a8672a", h: .93, in: "shGor", not: "shYoung" }],
  on: false, read: -1, pick: -1, clues: 1, no: {}, won: 0, shake: 0, end: null, box: null,
  start(end) { Object.assign(this, { on: true, read: -1, pick: -1, clues: 1, no: {}, won: 0, shake: 0, end, box: null, last: performance.now() }); UI.panel = true; scene.closeup = Shelf.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.shake = Math.max(0, this.shake - (n - this.last) / 400); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  back() { const i = this.read; this.read = -1; Sound.page(); if (!this.no[i]) { this.no[i] = true; this.clues = Math.min(4, this.clues + 1); } },
  choose(i) { if (this.won) return; if (this.no[i]) { this.pick = -1; this.read = i; Sound.page(); return; } // a book already seen can be opened again
    this.pick = i; Sound.blip(); },
  take() {
    if (this.won || this.pick < 0) return;
    if (!this.BOOKS[this.pick].right) { this.read = this.pick; this.pick = -1; Sound.page(); return; }
    this.won = performance.now(); this.listen(false); Sound.magic(); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1700);
  },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.box) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, inside = ([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h;
        if (this.read >= 0) { if (this.box.ok && inside(this.box.ok)) this.back(); return; } if (this.box.ok && inside(this.box.ok)) return this.take(); const i = this.box.books.findIndex(inside); if (i >= 0) this.choose(i); };
      this.key = e => { if (e.target.closest && e.target.closest("button")) return; const k = e.key.toLowerCase(), d = { arrowleft: -1, a: -1, arrowright: 1, d: 1 }[k];
        if (this.read >= 0) { if (!e.repeat && [" ", "enter", "e", "escape"].includes(k)) { this.back(); e.preventDefault(); } return; }
        if (d) { let n = this.pick < 0 && d < 0 ? 0 : this.pick; for (let j = 0; j < 6; j++) { n = (n + d + 6) % 6; if (!this.no[n]) break; } this.choose(n); } else if ([" ", "enter", "e"].includes(k)) { if (!e.repeat) this.take(); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  wrap(x, text, w) { const l = [""]; for (const word of text.split(" ")) { const a = l[l.length - 1], n = a ? a + " " + word : word; if (a && x.measureText(n).width > w) l.push(word); else l[l.length - 1] = n; } return l; },
  SPINES: [[0, 0, 94, 348], [96, 28, 88, 320], [186, 82, 47, 266], [235, 1, 95, 347], [332, 56, 95, 292], [429, 41, 100, 307]],
  pic: n => scene.img("assets/sprites/chapter-1/" + n + ".webp"), ready: i => i.complete && i.naturalWidth,
  // One of the covers of the sheet (6 in a row), with its title: dark on paper, or light on a coloured band.
  cover(x, n, title, by, a, b, w, dark) {
    const i = this.pic("covers"), h = w * 408 / 276; if (!this.ready(i)) return h; x.drawImage(i, n % 6 * 276 + 1, Math.floor(n / 6) * 408 + 1, 274, 406, a, b, w, h); const old = n === 3; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = old ? "#e8c46a" : dark ? "#2a1a10" : "#fff8e6";
    let size = w * .13, l; const room = old ? h * .2 : h * .19; do { size -= .5; x.font = "700 " + size + "px Georgia, serif"; l = this.wrap(x, title, w * (old ? .62 : .88)); } while (size > 4 && (l.length * size * 1.12 > room || l.some(r => x.measureText(r).width > w * (old ? .66 : .9)))); const y = b + h * (old ? .2 : .125); l.forEach((r, k) => x.fillText(r, a + w / 2, y + (k - (l.length - 1) / 2) * size * 1.12));
    x.font = "600 " + w * .058 + "px Georgia, serif"; x.fillText(by, a + w / 2, b + h * (old ? .8 : .27), w * .8); return h;
  },
  draw(x, vw, vh) {
    const S = Shelf, wide = vw > vh, F = " system-ui, sans-serif", img = scene.img("assets/plates/shelf-wide.webp"), tall = scene.img("assets/plates/shelf-tall.webp"); S.box = { books: [], ok: null };
    // the clues, all those given so far
    const bw = Math.min(vw - 16, 560), bx = (vw - bw) / 2, by = Math.max(52, 62 * vh / (scene.c.clientHeight || vh)), row = wide ? 17.5 : 15.5; x.font = (wide ? "600 14.5px" : "600 12.5px") + F; x.textAlign = "left"; x.textBaseline = "middle"; const rows = []; for (let n = 1; n <= Math.min(3, S.clues); n++) S.wrap(x, n + ". " + t("clue" + n), bw - 64).forEach(l => rows.push([l, n === S.clues])); if (S.clues > 3) S.wrap(x, t("clue4"), bw - 64).forEach(l => rows.push([l, true]));
    const clueBox = () => {
    const bh = S.bh, face = S.pic("face-libraio"); x.textAlign = "left"; x.textBaseline = "middle"; x.font = (wide ? "600 14.5px" : "600 12.5px") + F;
    x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, bw, bh, 8); x.fill(); x.stroke(); if (face.complete && face.naturalWidth) x.drawImage(face, bx + 7, by + 7, 40, 40);
    rows.forEach(([l, now], i) => { x.fillStyle = now ? "#ffe08a" : "#fff8e6"; x.fillText(l, bx + 55, by + bh / 2 + (i - (rows.length - 1) / 2) * row); }); };
    const bh = S.bh = Math.max(54, rows.length * row + 12);
    // the shelf
    const top = by + bh + (wide ? 12 : 16), cardH = 92, okH = 46, sw = wide ? Math.min(vw * .52, 430) : vw - 16, sx = wide ? Math.max(8, vw / 2 - sw - 6) : 8, low = wide ? vh - 14 : Math.min(vh - cardH - okH - 30, top + 236), sh = low - top, each = (sw - 20) / 6, wob = Math.sin(performance.now() / 28) * 3 * S.shake;
    // the picture of the shelf is placed so that its empty compartment (443, 246 - 1163, 662 of 1600 x 900) is where the books stand
    { const kx = sw / 720, ky = (sh - 14) / 416, k = wide ? Math.max(kx, ky) : kx, a = sx + sw / 2 - 803 * k, b = low - 14 - 662 * k; x.fillStyle = "#1a1030"; x.fillRect(0, 0, vw, vh); if (!wide && S.ready(tall)) { const q = vw / 700; x.drawImage(tall, -100 * q, low - 14 - 1040 * q, 900 * q, 1600 * q); } if (S.ready(img)) { if (wide) x.drawImage(img, a, b, 1600 * k, 900 * k); else x.drawImage(img, 372, 180, 860, 560, a + 372 * k, b + 180 * k, 860 * k, 560 * k); }
      x.fillStyle = "rgba(18,10,40,.34)"; x.fillRect(0, 0, vw, vh); clueBox(); }
    S.BOOKS.forEach((b, i) => {
      const [px, py, pw, ph] = S.SPINES[i], h = (sh - 34) * ph / 348, w = Math.min(each - 3, pw * .94 / 100 * each), up = i === S.pick ? 9 : 0, a = sx + 10 + i * each + (each - w) / 2 + (S.no[i] ? 0 : wob), y = low - 14 - h - up; S.box.books.push([sx + 10 + i * each, top, each, sh]); const sp = S.pic("spines");
      x.fillStyle = "rgba(0,0,0,.4)"; x.fillRect(a + 3, y + 5, w + 3, h - 5 + up); if (S.ready(sp)) x.drawImage(sp, px, py, pw, ph, a, y, w, h); else { x.fillStyle = b.c; x.fillRect(a, y, w, h); } if (S.no[i]) { x.fillStyle = "rgba(18,10,40,.55)"; x.fillRect(a, y, w, h); }
      if (i === S.pick) { x.strokeStyle = "#ffe08a"; x.lineWidth = 3; x.strokeRect(a, y, w, h); }
      let size = 14, lines; do { size -= .5; x.font = "700 " + size + "px Georgia, serif"; lines = S.wrap(x, b.title, h - 30); } while (size > 7.5 && (lines.length * size * 1.12 > w - 9 || lines.some(l => x.measureText(l).width > h - 28)));
      x.save(); x.translate(a + w / 2, y + h / 2); x.rotate(Math.PI / 2); x.fillStyle = i === 2 || i === 5 ? "#1f1420" : "#fff3d6"; if (S.no[i]) x.globalAlpha = .6; x.textAlign = "center"; if (i !== 2 && i !== 5) { x.shadowColor = "rgba(20,8,10,.95)"; x.shadowBlur = 3 * scene.k; } lines.forEach((l, n) => x.fillText(l, 0, -(n - (lines.length - 1) / 2) * -size * 1.12)); x.restore(); x.globalAlpha = 1;
    });
    if (S.read >= 0) { // the wrong book, open: what one finds in it
      const B = S.BOOKS[S.read], pw = Math.min(vw - 16, 640), px = (vw - pw) / 2, py = top - 4, ph = vh - 10 - py, serif = " Georgia, serif", bk = S.pic("open-book"); x.fillStyle = "rgba(18,10,40,.72)"; x.fillRect(0, by + bh + 4, vw, vh);
      const fh = ph - 56, fw = Math.min(vw - 16, fh / .545), fx = (vw - fw) / 2, Z = wide ? [fx + fw * .565, py + fh * .06, fw * .37, fh * .82] : [px, py + 130, pw, ph - 130 - 62];
      if (wide) { if (S.ready(bk)) x.drawImage(bk, 0, 0, bk.naturalWidth, 1100 * .545, fx, py, fw, fh); const cw = Math.min(fw * .32, fh * .74 / 408 * 276), chh = cw * 408 / 276, ca = fx + fw * .27 - cw / 2, cb = py + fh * .47 - chh / 2; x.save(); x.shadowColor = "rgba(40,20,10,.6)"; x.shadowBlur = 8 * scene.k; x.shadowOffsetY = 3 * scene.k; x.fillStyle = "#222"; x.fillRect(ca, cb, cw, chh); x.restore(); S.cover(x, S.read, B.title, B.by, ca, cb, cw, true); }
      else { x.fillStyle = B.c; x.beginPath(); x.roundRect(px - 5, py - 5, pw + 10, ph - 52, 8); x.fill(); x.fillStyle = "#f6ead0"; x.beginPath(); x.roundRect(px, py, pw, ph - 62, 5); x.fill(); S.cover(x, S.read, B.title, B.by, px + 12, py + 12, 78, true); }
      x.textAlign = "center";
      const put = (list, [a, b, w, h]) => { const rows = []; for (const [str, font, size, color, gap] of list) { x.font = font; S.wrap(x, str, w - (wide ? 8 : 30)).forEach((l, i) => rows.push([l, font, size * 1.28, color, i ? 0 : gap])); } let y = b + h / 2 - rows.reduce((n, r) => n + r[2] + r[4], 0) / 2; for (const [l, font, lh, color, gap] of rows) { y += gap + lh / 2; x.font = font; x.fillStyle = color; x.fillText(l, a + w / 2, y); y += lh / 2; } };
      if (!wide) put([[B.title, "700 15px" + serif, 15, "#2a1a10", 0], [B.by + ", " + B.year, "italic 12.5px" + serif, 12.5, "#6b4a2b", 5]], [px + 84, py + 10, pw - 88, 118]);
      const n = wide ? 14.5 : 13.5; put([...(wide ? [[B.by + ", " + B.year, "italic 13px" + serif, 13, "#6b4a2b", 0]] : []), [t("shIn"), "700 " + n * .86 + "px" + F, n * .86, "#8a5a2e", wide ? 12 : 0], [t(B.in), n + "px" + serif, n, "#2a1a10", 6], [t(B.not), "600 " + n * .88 + "px" + F, n * .88, "#a02a3a", wide ? 18 : 12]], Z);
      const ow = Math.min(pw, 320), ox = (vw - ow) / 2, oy = vh - 58; S.box.ok = [ox, oy, ow, okH]; x.fillStyle = "#f4c542"; x.beginPath(); x.roundRect(ox, oy, ow, okH, 9); x.fill(); x.fillStyle = "#221836"; x.font = "700 15px" + F; x.fillText(t("shBack"), ox + ow / 2, oy + okH / 2); return;
    }
    // the card of the book in hand
    const cx = wide ? vw / 2 + 6 : 8, cw = wide ? Math.min(vw / 2 - 14, 380) : vw - 16, cy = wide ? top : low + 8, B = S.BOOKS[S.pick]; x.fillStyle = B ? "#f6ead0" : "rgba(20,16,42,.85)"; x.beginPath(); x.roundRect(cx, cy, cw, cardH, 8); x.fill(); x.textAlign = "center";
    if (!B) { x.fillStyle = "#fff8e6"; x.font = (wide ? "600 15px" : "600 13px") + F; const l = S.wrap(x, t("shTap"), cw - 24); l.forEach((s, i) => x.fillText(s, cx + cw / 2, cy + cardH / 2 + (i - (l.length - 1) / 2) * 17)); }
    else { x.fillStyle = "#2a1a10"; x.font = (wide ? "700 16px" : "700 14px") + " Georgia, serif"; const l = S.wrap(x, B.title, cw - 20), y0 = cy + cardH / 2 - (l.length - 1) * 8.5 - 11; l.forEach((s, i) => x.fillText(s, cx + cw / 2, y0 + i * 17)); x.font = (wide ? "15px" : "13px") + " Georgia, serif"; x.fillText(B.by + ", " + B.year, cx + cw / 2, y0 + l.length * 17 + 6);
      const oy = cy + cardH + 8; S.box.ok = [cx, oy, cw, okH]; x.fillStyle = S.won ? "#7fd48a" : "#f4c542"; x.beginPath(); x.roundRect(cx, oy, cw, okH, 9); x.fill(); x.fillStyle = "#221836"; x.font = "700 15px" + F; x.fillText(S.won ? "✓" : t("shThis"), cx + cw / 2, oy + okH / 2); }
  }
};
