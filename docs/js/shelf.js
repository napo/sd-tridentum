// Minigame of chapter 3: find the right book with three clues. Six real books: title, author and year only, drawn by us, no covers.
// A wrong book costs nothing: it goes back, and the bookseller gives the next clue.
const Shelf = {
  BOOKS: [
    { title: "Le più belle leggende del trentino", by: "Giovanna Borzaga", year: 1980, c: "#8c2f39", h: .9 },
    { title: "Fontane di Trento", by: "Anna Mayr", year: 1989, c: "#2f6f8f", h: .8 },
    { title: "Leggende delle Anguane", by: "Andrea Foches", year: 2007, c: "#3d7a5a", h: .86 },
    { title: "Trento e il suo circondario descritti al viaggiatore", by: "Francesco Ambrosi", year: 1881, c: "#6b4a2b", h: .97, right: true },
    { title: "Le leggende del trentino", by: "Nepomuceno Bolognini", year: 1997, c: "#5a3f86", h: .84 },
    { title: "Trento città del Concilio", by: "Aldo Gorfer", year: 1995, c: "#a8672a", h: .93 }],
  on: false, pick: -1, clues: 1, no: {}, won: 0, shake: 0, end: null, box: null,
  start(end) { Object.assign(this, { on: true, pick: -1, clues: 1, no: {}, won: 0, shake: 0, end, box: null, last: performance.now() }); UI.panel = true; scene.closeup = Shelf.draw; this.listen(true); const loop = () => { if (!this.on) return; const n = performance.now(); this.shake = Math.max(0, this.shake - (n - this.last) / 400); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); },
  choose(i) { if (this.won || this.no[i]) return; this.pick = i; Sound.blip(); },
  take() {
    if (this.won || this.pick < 0) return;
    if (!this.BOOKS[this.pick].right) { this.no[this.pick] = true; this.pick = -1; this.shake = 1; this.clues = Math.min(4, this.clues + 1); Sound.click(); return; }
    this.won = performance.now(); this.listen(false); Sound.magic(); setTimeout(() => { this.on = false; scene.closeup = null; UI.panel = false; this.end(); }, 1700);
  },
  listen(on) {
    if (!this.tap) {
      this.tap = e => { if (e.target.closest && e.target.closest("button") || !this.box) return; const r = scene.c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * scene.vw, y = (e.clientY - r.top) / r.height * scene.vh, inside = ([a, b, w, h]) => x > a && x < a + w && y > b && y < b + h;
        if (this.box.ok && inside(this.box.ok)) return this.take(); const i = this.box.books.findIndex(inside); if (i >= 0) this.choose(i); };
      this.key = e => { if (e.target.closest && e.target.closest("button")) return; const k = e.key.toLowerCase(), d = { arrowleft: -1, a: -1, arrowright: 1, d: 1 }[k];
        if (d) { let n = this.pick < 0 && d < 0 ? 0 : this.pick; for (let j = 0; j < 6; j++) { n = (n + d + 6) % 6; if (!this.no[n]) break; } this.choose(n); } else if ([" ", "enter", "e"].includes(k)) { if (!e.repeat) this.take(); } else return; e.preventDefault(); };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  wrap(x, text, w) { const l = [""]; for (const word of text.split(" ")) { const a = l[l.length - 1], n = a ? a + " " + word : word; if (a && x.measureText(n).width > w) l.push(word); else l[l.length - 1] = n; } return l; },
  draw(x, vw, vh) {
    const S = Shelf, wide = vw > vh, F = " system-ui, sans-serif", img = scene.img("assets/plates/bookshop-room.webp"); S.box = { books: [], ok: null };
    if (img.complete && img.naturalWidth) { const k = Math.max(vw / img.naturalWidth, vh / img.naturalHeight) * 1.3, w = img.naturalWidth * k, h = img.naturalHeight * k; x.drawImage(img, (vw - w) * .8, (vh - h) / 2, w, h); } x.fillStyle = "rgba(18,10,40,.8)"; x.fillRect(0, 0, vw, vh);
    // the clues, all those given so far
    const bw = Math.min(vw - 16, 560), bx = (vw - bw) / 2, by = Math.max(52, 62 * vh / (scene.c.clientHeight || vh)), row = wide ? 17.5 : 15.5; x.font = (wide ? "600 14.5px" : "600 12.5px") + F; x.textAlign = "left"; x.textBaseline = "middle"; const rows = []; for (let n = 1; n <= Math.min(3, S.clues); n++) S.wrap(x, n + ". " + t("clue" + n), bw - 64).forEach(l => rows.push([l, n === S.clues])); if (S.clues > 3) S.wrap(x, t("clue4"), bw - 64).forEach(l => rows.push([l, true]));
    const bh = Math.max(54, rows.length * row + 12), face = scene.img("assets/sprites/chapter-1/face-libraio.webp"); x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, bw, bh, 8); x.fill(); x.stroke(); if (face.complete && face.naturalWidth) x.drawImage(face, bx + 7, by + 7, 40, 40);
    rows.forEach(([l, now], i) => { x.fillStyle = now ? "#ffe08a" : "#fff8e6"; x.fillText(l, bx + 55, by + bh / 2 + (i - (rows.length - 1) / 2) * row); });
    // the shelf
    const top = by + bh + (wide ? 12 : 16), cardH = 92, okH = 46, sw = wide ? Math.min(vw * .52, 430) : vw - 16, sx = wide ? Math.max(8, vw / 2 - sw - 6) : 8, low = wide ? vh - 14 : Math.min(vh - cardH - okH - 30, top + 236), sh = low - top, each = (sw - 20) / 6, wob = Math.sin(performance.now() / 28) * 3 * S.shake;
    x.fillStyle = "#3a2112"; x.beginPath(); x.roundRect(sx, top, sw, sh, 6); x.fill(); x.fillStyle = "#1d1024"; x.fillRect(sx + 7, top + 7, sw - 14, sh - 21); x.fillStyle = "#8a5a2e"; x.fillRect(sx, low - 14, sw, 14); x.fillStyle = "#b47a42"; x.fillRect(sx, low - 14, sw, 3);
    S.BOOKS.forEach((b, i) => {
      const w = each - 4, h = (sh - 30) * b.h, up = i === S.pick ? 9 : 0, a = sx + 10 + i * each + 2 + (S.no[i] ? 0 : wob), y = low - 14 - h - up; S.box.books.push([sx + 10 + i * each, top, each, sh]); x.globalAlpha = S.no[i] ? .3 : 1;
      x.fillStyle = b.c; x.beginPath(); x.roundRect(a, y, w, h, [4, 4, 0, 0]); x.fill(); x.fillStyle = "rgba(255,255,255,.16)"; x.fillRect(a + 2, y + 3, 3, h - 3); x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(a + w - 4, y + 3, 4, h - 3); x.fillStyle = "#e2bd62"; x.fillRect(a, y + 9, w, 2); x.fillRect(a, y + h - 10, w, 2);
      if (i === S.pick) { x.strokeStyle = "#f4c542"; x.lineWidth = 3; x.beginPath(); x.roundRect(a, y, w, h, [4, 4, 0, 0]); x.stroke(); }
      let size = 14, lines; do { size -= .5; x.font = "700 " + size + "px Georgia, serif"; lines = S.wrap(x, b.title, h - 30); } while (size > 7.5 && (lines.length * size * 1.12 > w - 9 || lines.some(l => x.measureText(l).width > h - 28)));
      x.save(); x.translate(a + w / 2, y + h / 2); x.rotate(Math.PI / 2); x.fillStyle = "#fff3d6"; x.textAlign = "center"; lines.forEach((l, n) => x.fillText(l, 0, -(n - (lines.length - 1) / 2) * -size * 1.12)); x.restore(); x.globalAlpha = 1;
    });
    // the card of the book in hand
    const cx = wide ? vw / 2 + 6 : 8, cw = wide ? Math.min(vw / 2 - 14, 380) : vw - 16, cy = wide ? top : low + 8, B = S.BOOKS[S.pick]; x.fillStyle = B ? "#f6ead0" : "rgba(20,16,42,.85)"; x.beginPath(); x.roundRect(cx, cy, cw, cardH, 8); x.fill(); x.textAlign = "center";
    if (!B) { x.fillStyle = "#fff8e6"; x.font = (wide ? "600 15px" : "600 13px") + F; const l = S.wrap(x, t("shTap"), cw - 24); l.forEach((s, i) => x.fillText(s, cx + cw / 2, cy + cardH / 2 + (i - (l.length - 1) / 2) * 17)); }
    else { x.fillStyle = "#2a1a10"; x.font = (wide ? "700 16px" : "700 14px") + " Georgia, serif"; const l = S.wrap(x, B.title, cw - 20), y0 = cy + cardH / 2 - (l.length - 1) * 8.5 - 11; l.forEach((s, i) => x.fillText(s, cx + cw / 2, y0 + i * 17)); x.font = (wide ? "15px" : "13px") + " Georgia, serif"; x.fillText(B.by + ", " + B.year, cx + cw / 2, y0 + l.length * 17 + 6);
      const oy = cy + cardH + 8; S.box.ok = [cx, oy, cw, okH]; x.fillStyle = S.won ? "#7fd48a" : "#f4c542"; x.beginPath(); x.roundRect(cx, oy, cw, okH, 9); x.fill(); x.fillStyle = "#221836"; x.font = "700 15px" + F; x.fillText(S.won ? "✓" : t("shThis"), cx + cw / 2, oy + okH / 2); }
  }
};
