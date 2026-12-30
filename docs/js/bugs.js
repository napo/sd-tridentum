// Chapter 2, FBK: once the riddle is solved MAIA asks for a game, like those of her time: the bugs are chased out of her memory. An original game on a green screen,
// in three rounds: 1988, 1989, 1990, the years when she went around the corridors.
// It cannot be lost: if the bugs reach the floor they start again from the top, and after a while MAIA shoots faster. It can be skipped and played again.
Object.assign(TEXT, {
  bg1: ["DATO STRANO. CONSERVO. ENIGMA RISOLTO.", "STRANGE DATA. I KEEP IT. RIDDLE SOLVED."], bg2: ["Grazie, MAIA. Possiamo fare qualcosa per te?", "Thank you, MAIA. Can we do something for you?"], bg3: ["GIOCARE. TRENTACINQUE ANNI SENZA UNA PARTITA.", "PLAY. THIRTY-FIVE YEARS WITHOUT A GAME."], bg4: ["CACCIA AI BACHI. GIOCO DEI MIEI TEMPI. GIOCHI?", "BUG HUNT. GAME OF MY TIMES. WILL YOU PLAY?"],
  bgYes: ["Giochiamo!", "Let us play!"], bgNo: ["Un'altra volta", "Another time"], bg5: ["BEI TEMPI. DIVERTIMENTO: 100 PER CENTO.", "GOOD TIMES. FUN: 100 PER CENT."], bg6: ["Bachi dappertutto, e neanche uno da mangiare.", "Bugs everywhere, and not one to eat."], bg6b: ["Guardate: ha acceso tutte le lucine!", "Look: she has all her little lights on!"], bg7: ["CAPITO. BACHI PAZIENTI. ANCHE IO.", "UNDERSTOOD. BUGS ARE PATIENT. ME TOO."],
  bgAgain: ["Una partita, piano piano, senza svegliarla?", "One game, very quietly, without waking her?"], bgTitle: ["BACHI!", "BUGS!"], bgMove: ["Trascina MAIA con il dito", "Drag MAIA with your finger"], bgKeys: ["Mouse o frecce per muovere MAIA", "Mouse or arrow keys to move MAIA"], bgBack: ["RICOMINCIANO DA CAPO!", "THEY START AGAIN!"], bgDone: ["BACHI: ZERO", "BUGS: ZERO"], bgExit: ["Basta così", "That is enough"],
  nBugs: ["Il gioco dei bachi l'abbiamo inventato noi, nello stile delle sale giochi di allora. I bachi però esistono: nel 1947, a Harvard, dentro un calcolatore trovarono una falena vera. La incollarono sul registro: «primo caso di un baco trovato davvero».", "We invented the game of the bugs, in the style of the arcades of that time. But bugs exist: in 1947, at Harvard, a real moth was found inside a computer. They taped it in the logbook, as the first bug actually found."]
});
const Bugs = {
  on: false, W: 160, H: 200, A: ["#0d3a20", "#1f8a48", "#6dff9d", "#d8ffe4"],
  // Our own drawings: a moth, a beetle, a caterpillar (two moments each), and MAIA.
  ART: [
    [["#..#....#..#", ".#..#..#..#.", "###.####.###", "############", "#####..#####", "####.##.####", ".##..##..##.", "....#..#...."], ["...#....#...", "....#..#....", ".#..####..#.", "############", "#####..#####", ".###.##.###.", "..#..##..#..", "...#....#..."]],
    [["....####....", "#..######..#", "############", "..##.##.##..", "############", "..##.##.##..", ".#.######.#.", "#...####...#"], ["....####....", "...######...", "############", "#.##.##.##.#", "..########..", "#.##.##.##.#", ".##########.", "....####...."]],
    [["............", "............", "..##....###.", ".####..#####", "##..####.#.#", "#....##.####", "#..#..#.#..#", "............"], ["............", "............", "........###.", "..#########.", "########.#.#", "############", ".#.#.#.#.#.#", "............"]]
  ],
  MAIA: [".....####.....", "...########...", "#..#.#.#.#..##", "#############.", "..##########..", "..##.....###..", "..##########..", "..#.#.#.#.##..", ".###......###.", ".###......###."], // the dome, the arm, the screen, the wheels
  start(end) {
    Object.assign(this, { on: true, end, x: 80, aim: 80, shots: [], drops: [], pops: [], next: 0, still: 0, score: 0, time: 0, done: 0, dir: 1, back: 0, level: 0, sign: 3, beat: 0, foot: 0, moved: false, quit: null }); this.fill(); Sound.music(null); Sound.jingle(true); Hands.open(this);
  },
  fill() { this.ox = 14; this.oy = this.top(); this.list = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) this.list.push({ r, c, live: true }); },
  top() { return 26 + this.level * 8; },
  at(b) { return [this.ox + b.c * 19, this.oy + b.r * 15]; },
  leave(good) { if (this.done) return; this.done = this.time || .01; if (good) Sound.found(); else Sound.click(); Hands.shut(this, good ? 1900 : 250); },
  down(x, y) { const q = this.quit; if (q && x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]) return this.leave(false); this.held = true; this.move(x, y); }, up() { this.held = false; },
  move(x) { if (!this.box || this.done) return; this.aim = Math.max(9, Math.min(this.W - 9, (x - this.box[0]) / this.box[2] * this.W)); this.moved = true; },
  tick(dt, key) {
    this.time += dt; if (this.done) return; const live = this.list.filter(b => b.live), late = this.time > 90; this.sign = Math.max(0, this.sign - dt); if (key === -1 || key === 1) { this.aim = Math.max(9, Math.min(this.W - 9, this.x + key * 14)); this.moved = true; }
    const d = this.aim - this.x, v = 190 * dt; this.x += Math.abs(d) < v ? d : Math.sign(d) * v; this.still = Math.max(0, this.still - dt);
    if ((this.next -= dt) < 0 && !this.still) { this.next = late ? .26 : .46; this.shots.push([this.x, this.H - 26]); Sound.tone(880, .07, .03, 0, "square", 330); }
    for (const s of this.shots) { s[1] -= 170 * dt; for (const b of live) { if (!b.live) continue; const [a, q] = this.at(b); if (s[0] > a - 1 && s[0] < a + 13 && s[1] > q - 1 && s[1] < q + 9) { b.live = false; s[1] = -9; this.score += 30 - b.r * 10; this.pops.push([a + 6, q + 4, .3]); Sound.tone(520, .12, .06, 0, "square", 90); break; } } } this.shots = this.shots.filter(s => s[1] > 14);
    for (const p of this.pops) p[2] -= dt; this.pops = this.pops.filter(p => p[2] > 0); this.back = Math.max(0, this.back - dt);
    const left = this.list.filter(b => b.live); if (!left.length) { if (this.level === 2) return this.leave(true); this.level++; this.sign = 2; this.dir = 1; this.shots = []; this.drops = []; this.fill(); Sound.jingle(true); return; } if (this.sign > 1) return;
    if ((this.beat -= dt) < 0) { this.beat = (.1 + left.length * .022) * (1 - this.level * .2); this.foot = 1 - this.foot; Sound.tone([98, 87, 82, 73][this.note = ((this.note || 0) + 1) % 4], .09, .05, 0, "square"); const xs = left.map(b => this.at(b)[0]); if (this.dir > 0 ? Math.max(...xs) + 14 > this.W - 4 : Math.min(...xs) - 2 < 4) { this.dir = -this.dir; this.oy += 6; } else this.ox += this.dir * 2.5; }
    if (Math.max(...left.map(b => this.at(b)[1])) + 8 > this.H - 30) { this.oy = this.top(); this.back = 1.6; Sound.off(); }
    if (Math.random() < dt * (.45 + this.level * .25) && this.drops.length < 2 + this.level && this.time > 3) { const b = left[Math.floor(Math.random() * left.length)], [a, q] = this.at(b); this.drops.push([a + 6, q + 9, Math.random() < .5 ? "0" : "1"]); }
    for (const p of this.drops) { p[1] += 46 * dt; if (!this.still && Math.abs(p[0] - this.x) < 8 && p[1] > this.H - 26 && p[1] < this.H - 12) { p[1] = 999; this.still = 1.1; Sound.thud(); } } this.drops = this.drops.filter(p => p[1] < this.H - 10); // a wrong bit: she is dazed for a second
  },
  art(x, rows, a, b, color) { x.fillStyle = color; rows.forEach((l, j) => { for (let i = 0; i < l.length; i++) if (l[i] === "#") { let n = 1; while (l[i + n] === "#") n++; x.fillRect(a + i, b + j, n + .05, 1.05); i += n; } }); },
  draw(x, vw, vh) {
    const S = Bugs, A = S.A, tall = vh > vw, bg = scene.img("assets/plates/fbk-corridor.webp"), s = Math.max(vw / 700, vh / 500); x.fillStyle = "#0b0a20"; x.fillRect(0, 0, vw, vh); if (bg.complete && bg.naturalWidth) x.drawImage(bg, 800 - vw / s / 2, 330, vw / s, vh / s, 0, 0, vw, vh); x.fillStyle = "rgba(10,8,34,.78)"; x.fillRect(0, 0, vw, vh);
    const top = 58, foot = 40, room = vh - top - foot - 18, w = tall ? vw - 30 : Math.min(vw * .56, room * 1.45), H = Math.min(room, w / S.W * (tall ? 205 : 130)), k = w / S.W, a = tall ? (vw - w) / 2 : vw * .62 - w / 2, b = top + 6; S.H = Math.max(110, H / k); S.box = [a, b, w, H];
    if (!tall) drawMaia(x, a / 2, vh * .9, Math.min(vh * .56, a * .8), 0, S.done || Math.sin(scene.time * 9) > -.3);
    x.fillStyle = "#8d8878"; x.beginPath(); x.roundRect(a - 11, b - 11, w + 22, H + 22, 14); x.fill(); x.fillStyle = "#6d6a5c"; x.beginPath(); x.roundRect(a - 5, b - 5, w + 10, H + 10, 9); x.fill(); x.save(); x.beginPath(); x.roundRect(a, b, w, H, 8); x.clip(); x.fillStyle = "#04140c"; x.fillRect(a, b, w, H); x.translate(a, b); x.scale(k, k);
    const say = (str, u, v, size, align = "center", color = A[2]) => { x.font = "700 " + size + 'px "Courier New", Courier, monospace'; x.textAlign = align; x.textBaseline = "middle"; x.fillStyle = color; x.fillText(str, u, v, S.W - 6); };
    say("MAIA " + String(S.score).padStart(4, "0"), 5, 9, 8, "left"); say("IRST " + (1988 + S.level), S.W - 5, 9, 8, "right", A[1]); x.fillStyle = A[1]; x.fillRect(4, 15, S.W - 8, .8); x.fillRect(4, S.H - 9, S.W - 8, .8);
    for (const q of S.list) if (q.live) { const [u, v] = S.at(q); S.art(x, S.ART[q.r][S.foot], u, v, q.r === 1 ? "#a5ffc3" : A[2]); }
    for (const [u, v] of S.shots) { x.fillStyle = A[3]; x.fillRect(u - .7, v, 1.4, 5); } for (const [u, v, c] of S.drops) say(c, u, v, 9, "center", A[3]);
    for (const [u, v, q] of S.pops) { x.fillStyle = A[3]; const r = (1 - q / .3) * 9 + 2; for (let n = 0; n < 8; n++) x.fillRect(u + Math.cos(n * .785) * r - .7, v + Math.sin(n * .785) * r - .7, 1.5, 1.5); }
    if (!S.still || Math.sin(S.time * 30) > 0) S.art(x, S.MAIA, S.x - 7, S.H - 20, S.still ? A[1] : A[3]);
    if (S.sign && !S.done) say(S.level ? String(1988 + S.level) : t("bgTitle"), S.W / 2, S.H * .62, 17, "center", A[3]); if (S.back) say(t("bgBack"), S.W / 2, S.H * .55, 9, "center", A[3]); if (S.done && !S.list.some(q => q.live)) { say(t("bgDone"), S.W / 2, S.H * .42, 14, "center", A[3]); say("100%", S.W / 2, S.H * .42 + 17, 14); }
    x.restore(); x.fillStyle = "rgba(0,0,0,.17)"; for (let y = b; y < b + H; y += 3) x.fillRect(a, y, w, 1); scene.glow(a + w / 2, b + H / 2, w * .7, .1, "120,255,170");
    const y = b + H + 13 + foot / 2, hint = !S.moved || S.time < 5; x.font = "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; if (hint) { x.fillStyle = "#fff8e6"; x.fillText(t(matchMedia("(hover: hover)").matches ? "bgKeys" : "bgMove"), a + w / 2, y, w); S.quit = null; }
    else { const q = x.measureText(t("bgExit")).width + 28; S.quit = [a + w / 2 - q / 2, y - 15, q, 30]; x.fillStyle = "rgba(255,248,230,.14)"; x.beginPath(); x.roundRect(...S.quit, 15); x.fill(); x.fillStyle = "#fff8e6"; x.fillText(t("bgExit"), a + w / 2, y); }
  },
  play(then) { this.start(() => { Sound.music("maia"); const won = !this.list.some(b => b.live); if (won && !G.bugs) { found(); set({ bugs: true }); } then(won); }); },
  // The riddle is solved: MAIA asks for a game. Whoever does not feel like it goes on with the story.
  offer(then) { UI.say([["maia", "bg1"], ["jamie", "bg2"], ["maia", "bg3"]], () => UI.ask("maia", "bg4", [["bgYes", () => Bugs.play(won => UI.say(won ? [["maia", "bg5"], ["salvanel", "bg6"], ["alice", "bg6b"]] : [["maia", "bg7"]], then))], ["bgNo", () => UI.say([["maia", "bg7"]], then)]])); },
  again() { UI.say([["jamie", "mz"]], () => UI.ask("jamie", "bgAgain", [["bgYes", () => Bugs.play(() => {})], ["bgNo", () => {}]])); }
};
{ const old = NOTES.tales; NOTES.tales = () => [...old(), [G.bugs, "nBugs", [["Smithsonian, il registro con la falena", "https://www.si.edu/object/log-book-computer-bug:nmah_334663"]]]]; }
