// Clashes in turns, a homage to SD Snatcher: you choose the part to aim at and the tool to use. No weapons: a bell, a light, water, a song.
// Your turn: tool, then part. Their turn: touch when the ring closes, and you dodge. It cannot be lost: without courage you take a breath and go on.
Object.assign(TEXT, {
  oClash: ["Scegli dove mirare", "Choose where to aim"], h_Clash: ["Scegli un oggetto in basso, poi tocca una parte. Se non funziona, la risposta ti dà un indizio. Quando attacca, tocca appena il cerchio si chiude.", "Choose a tool below, then tap a part. If it does not work, the answer gives you a clue. When it attacks, tap as the ring closes."],
  clBell: ["Campanella", "Bell"], clLight: ["Luce", "Light"], clWater: ["Acqua", "Water"], clSong: ["Canzone", "Song"],
  clPick: ["Scegli un oggetto, poi dove mirare.", "Choose a tool, then where to aim."], clDodge: ["Tocca quando il cerchio si chiude!", "Tap when the ring closes!"], clSafe: ["Schivato!", "Dodged!"], clHit: ["Ahi! Un po' di coraggio in meno.", "Ouch! A bit less courage."],
  clBreath: ["Respirate. Nessuno vi corre dietro. Si ricomincia da qui.", "Breathe. Nobody is chasing you. We go on from here."], clEmpty: ["Finito! Aspetta che lo ricarico.", "Run out! Wait, I will refill it."], clLast: ["Quella no. Prima le altre.", "Not that one. The others first."], clYes: ["Preso!", "Got it!"]
});
const Clash = {
  TOOLS: ["Bell", "Light", "Water", "Song"], RGB: { Bell: "255,214,110", Light: "255,255,235", Water: "120,205,255", Song: "255,170,220" }, FOES: {}, on: false,
  start(id, end) {
    const F = this.FOES[id]; Object.assign(this, { on: true, id, F, end, mode: "wait", tool: 0, spot: 0, keys: false, done: {}, n: [3, 3, 3, 9], heart: 5, t0: scene.time, at: scene.time, act: null, clue: null, msg: "clPick", who: "alice", shake: 0, flash: 0, turn: 0, mid: false, boxes: [], tools: [], last: performance.now(), held: scene.closeup }); UI.panel = true; scene.closeup = Clash.draw; scene.eyes = !!F.eyes; Sound.music("chase"); hud(); this.listen(true);
    const loop = () => { if (!this.on) return; const n = performance.now(); this.update(Math.min(.05, (n - this.last) / 1000)); this.last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop); this.talk(F.intro(), () => this.pick());
  },
  talk(lines, done) { this.mode = "talk"; if (!lines.length) return done(); UI.panel = false; UI.say(lines, () => { UI.panel = true; done(); }); },
  say(who, k) { this.who = who; this.msg = k; },
  pick() { this.mode = "pick"; this.at = scene.time; const left = this.F.parts.map((p, i) => i).filter(i => !this.done[this.F.parts[i].id]); if (!left.includes(this.spot)) this.spot = left[0]; if (this.n[this.tool] < 1) this.tool = 3; if (this.clue) this.say(...this.clue); }, // the last clue stays in sight
  locked(p) { return p.last && this.F.parts.some(q => !q.last && !this.done[q.id]); },
  use(i) {
    if (this.mode !== "pick") return; const p = this.F.parts[i]; if (!p || this.done[p.id]) return; const k = this.TOOLS[this.tool]; this.spot = i;
    if (this.locked(p)) { Sound.blip(); return this.say(p.who || "alice", p.lock || "clLast"); }
    if (this.tool < 3) this.n[this.tool]--; this.mode = "act"; this.act = { i, k, t: scene.time, ok: k === p.tool }; ({ Bell: () => Sound.jingle(true), Light: () => Sound.click(), Water: () => { Sound.drip(); setTimeout(() => Sound.drip(), 160); }, Song: () => Song.play("C") })[k](); if (k === "Light") this.flash = 1;
    setTimeout(() => {
      if (!this.on) return; if (this.act.ok) { this.done[p.id] = scene.time; this.shake = .6; found(); Sound.stone(); this.clue = null; this.say(p.yesWho || "jamie", p.yes || "clYes"); } else { Sound.blip(); this.clue = [p.who || "salvanel", p.hint]; this.say(...this.clue); }
    }, k === "Song" ? 1500 : 750);
    setTimeout(() => { if (!this.on) return; this.act = null; const F = this.F, left = F.parts.filter(q => !this.done[q.id]); if (!left.length) return this.win(); if (F.mid && !this.mid && left.every(q => q.last)) { this.mid = true; return this.talk(F.mid(), () => this.pick()); } if (this.tool < 3 && !this.n[this.tool]) { this.n = [3, 3, 3, 9]; this.say("alice", "clEmpty"); } this.foe(); }, k === "Song" ? 3300 : 2300);
  },
  foe() { this.mode = "foe"; this.at = scene.time; this.pressed = 0; this.turn++; this.secs = Math.max(1.15, (this.F.slow || 1.7) - this.turn * .04); Sound[this.F.cry || "jingle"](false); if (this.F.cryMsg) this.say(this.F.cryWho || "salvanel", this.turn === 1 ? "clDodge" : this.F.cryMsg); else this.say("salvanel", "clDodge"); },
  dodge() { if (this.mode !== "foe" || this.pressed) return; this.pressed = scene.time; const q = (scene.time - this.at) / this.secs; this.after(q > .70 && q < 1.12); },
  after(safe) {
    this.mode = "hit"; this.safe = safe; this.hitAt = scene.time; if (safe) { Sound.wind ? Sound.noise(1500, .25, .2, 0, 500, 1) : 0; this.say("jamie", "clSafe"); } else { this.heart--; this.shake = .5; Sound.thud(); this.say("jamie", "clHit"); }
    setTimeout(() => { if (!this.on) return; if (this.heart < 1) { this.heart = 5; this.n = [3, 3, 3, 9]; this.say("alice", "clBreath"); Sound.ding(); } this.pick(); }, 1100);
  },
  update(dt) { this.shake = Math.max(0, this.shake - dt); this.flash = Math.max(0, this.flash - dt * 1.8); if (this.mode === "foe" && scene.time - this.at > this.secs * 1.14) this.after(false); },
  win() { this.mode = "win"; this.at = scene.time; Sound.magic(); setTimeout(() => { this.talk(this.F.out ? this.F.out() : [], () => { this.on = false; this.listen(false); scene.closeup = this.held || null; scene.eyes = false; UI.panel = !!this.held; hud(); this.end(); }); }, this.F.fade || 1700); },
  listen(on) {
    if (!this.tap) {
      const at = e => { const r = scene.c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * scene.vw, (e.clientY - r.top) / r.height * scene.vh]; };
      this.tap = e => { if (open || e.target.closest && e.target.closest("button, #talk")) return; if (this.mode === "foe") return this.dodge(); if (this.mode !== "pick") return; const [x, y] = at(e); this.keys = false; const n = this.tools.findIndex(b => x > b[0] && x < b[0] + b[2] && y > b[1] - 6 && y < b[1] + b[3] + 6); if (n >= 0) { if (this.n[n] > 0) { this.tool = n; Sound.blip(); } return; }
        const near = this.boxes.map(b => [Math.hypot(x - b.x, y - b.y) / Math.max(b.r, 34), b.i]).sort((a, b) => a[0] - b[0])[0]; if (near && near[0] < 1.25) this.use(near[1]); };
      this.key = e => { if (open || e.target.closest && e.target.closest("button")) return; const k = e.key.toLowerCase(); if ([" ", "enter", "e"].includes(k)) { if (["foe", "pick"].includes(this.mode)) e.preventDefault(); if (e.repeat) return; if (this.mode === "foe") return this.dodge(); if (this.mode === "pick") this.use(this.spot); return; } if (this.mode !== "pick") return;
        if ("1234".includes(k)) { if (this.n[k - 1] > 0) { this.tool = k - 1; Sound.blip(); } } const d = { arrowleft: -1, a: -1, arrowup: -1, w: -1, arrowright: 1, d: 1, arrowdown: 1, s: 1 }[k]; if (d) { e.preventDefault(); this.keys = true; const N = this.F.parts.length; for (let j = 1; j <= N; j++) { const q = (this.spot + d * j + N * 4) % N; if (!this.done[this.F.parts[q].id]) { this.spot = q; break; } } } };
    }
    const f = on ? addEventListener : removeEventListener; f("pointerdown", this.tap); f("keydown", this.key);
  },
  room(x, src, vw, vh, fx = 800, fy = 450) { const i = scene.img(src), s = Math.max(vw / 1600, vh / 900), a = Math.max(vw - 1600 * s, Math.min(0, vw / 2 - fx * s)), b = Math.max(vh - 900 * s, Math.min(0, vh * .5 - fy * s)); x.fillStyle = "#0d0c26"; x.fillRect(0, 0, vw, vh); x.imageSmoothingEnabled = true; if (i.complete && i.naturalWidth) x.drawImage(i, a, b, 1600 * s, 900 * s); return { a, b, s }; },
  draw(x, vw, vh) {
    const C = Clash, F = C.F, T = scene.time, tall = vh > vw, low = tall ? 74 : 70, R = C.room(x, F.room, vw, vh, F.fx, F.fy), jx = C.shake ? Math.sin(T * 60) * 9 * C.shake : 0, q = C.mode === "foe" ? Math.min(1, (T - C.at) / C.secs) : 0, state = C.mode === "win" ? "break" : q > .45 || C.mode === "hit" && T - C.hitAt < .5 ? "attack" : "calm";
    x.fillStyle = F.dim || "rgba(10,8,34,.28)"; x.fillRect(0, 0, vw, vh);
    const G0 = { x, vw, vh, T, tall, low, top: 118, jx, q, state, R, win: C.mode === "win" ? T - C.at : 0 }, places = F.draw(G0); C.boxes = [];
    if (C.mode === "pick" || C.mode === "act") F.parts.forEach((p, i) => { if (C.done[p.id]) return; const [u, v, r] = places[p.id], sel = i === C.spot && (C.keys || C.act), z = r * (1 + Math.sin(T * 4 + i) * .05); C.boxes.push({ x: u, y: v, r, i }); if (C.act && C.act.i !== i) return; x.strokeStyle = C.locked(p) ? "rgba(200,190,230,.5)" : sel ? "#fff" : "#ffd65c"; x.lineWidth = sel ? 4 : 2.5; for (let k = 0; k < 4; k++) { const a = k * 1.5708 + .7854; x.beginPath(); x.arc(u, v, z, a - .42, a + .42); x.stroke(); } x.beginPath(); x.moveTo(u - 5, v); x.lineTo(u + 5, v); x.moveTo(u, v - 5); x.lineTo(u, v + 5); x.stroke(); });
    if (C.act) C.effect(x, C.act, places[F.parts[C.act.i].id], vw, vh, low);
    if (C.mode === "foe" || C.mode === "hit" && T - C.hitAt < .45) { const u = vw / 2, v = vh - low - (tall ? 120 : 84), r = 30, k = C.mode === "hit" ? 1 : 1 + 2.4 * (1 - Math.min(1, (T - C.at) / C.secs)), good = C.mode === "hit" ? C.safe : q > .70; x.fillStyle = "rgba(20,16,42,.8)"; x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = good ? "#8ff0a8" : "#fff3cf"; x.stroke(); x.strokeStyle = C.mode === "hit" ? (C.safe ? "#8ff0a8" : "#ff7a6a") : good ? "#8ff0a8" : "#ffd65c"; x.lineWidth = 5; x.beginPath(); x.arc(u, v, r * k, 0, 7); x.stroke(); x.fillStyle = "#fff3cf"; x.font = "800 20px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", u, v + 1); }
    if (C.flash) { x.globalAlpha = C.flash * .7; x.fillStyle = "#fff"; x.fillRect(0, 0, vw, vh); x.globalAlpha = 1; } if (C.mode === "hit" && !C.safe && T - C.hitAt < .35) { x.fillStyle = "rgba(255,70,60,.28)"; x.fillRect(0, 0, vw, vh); }
    if (C.mode === "talk" || C.mode === "wait" || C.mode === "win") return;
    // the line of text, the courage and the tools
    const face = scene.img(Bugs.face(C.who)), bw = Math.min(vw - 16, 460), bx = (vw - bw) / 2, by = 52, bh = 54; x.fillStyle = "rgba(20,16,42,.95)"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, bw, bh, 8); x.fill(); x.stroke(); if (face.complete && face.naturalWidth) x.drawImage(face, bx + 6, by + 7, 40, 40);
    x.fillStyle = "#fff8e6"; x.font = "600 13.5px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; const lines = [""]; for (const w of t(C.msg).split(" ")) { const l = lines[lines.length - 1], n = l ? l + " " + w : w; if (l && x.measureText(n).width > bw - 64) lines.push(w); else lines[lines.length - 1] = n; } lines.forEach((l, i) => x.fillText(l, bx + 54, by + bh / 2 + (i - (lines.length - 1) / 2) * 16));
    for (let k = 0; k < 5; k++) C.heart_(x, vw / 2 + (k - 2) * 24, vh - low - 16, 8, k < C.heart);
    C.tools = []; const tw = Math.min(116, (vw - 24) / 4 - 5), ty = vh - low + 6; C.TOOLS.forEach((id, k) => { const tx = vw / 2 + (k - 2) * (tw + 5) + 2, on = k === C.tool, off = C.n[k] < 1 || C.mode !== "pick"; C.tools.push([tx, ty, tw, 58]); x.globalAlpha = off ? .5 : 1; x.fillStyle = on ? "#f4c542" : "#2a2150"; x.strokeStyle = "#f4c542"; x.lineWidth = 2; x.beginPath(); x.roundRect(tx, ty, tw, 58, 9); x.fill(); x.stroke(); C.icon(x, id, tx + tw / 2, ty + 21); x.fillStyle = on ? "#221836" : "#fff8e6"; x.font = "600 12px system-ui, sans-serif"; x.textAlign = "center"; x.fillText(t("cl" + id) + (k < 3 ? " ×" + C.n[k] : ""), tx + tw / 2, ty + 47, tw - 6); x.globalAlpha = 1; });
  },
  heart_(x, a, b, r, full) { x.fillStyle = full ? "#ff6f7f" : "rgba(20,16,42,.75)"; x.strokeStyle = "#fff3cf"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(a, b + r); x.bezierCurveTo(a - r * 1.8, b - r * .2, a - r * .9, b - r * 1.4, a, b - r * .4); x.bezierCurveTo(a + r * .9, b - r * 1.4, a + r * 1.8, b - r * .2, a, b + r); x.fill(); x.stroke(); },
  icon(x, id, a, b) {
    if (id === "Bell") return Unmask.icon(x, "bell", a, b); if (id === "Water") { const i = scene.img(S2 + "bowl.webp"); if (i.complete && i.naturalWidth) { x.imageSmoothingEnabled = false; x.drawImage(i, a - 21, b - 14, 42, 27); x.imageSmoothingEnabled = true; x.fillStyle = "#4b93cc"; x.beginPath(); x.ellipse(a, b - 7.5, 15.5, 3.6, 0, 0, 7); x.fill(); } return; }
    if (id === "Light") return Unmask.icon(x, "photo", a, b); x.fillStyle = "#c2457f"; x.font = "700 27px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("♫", a, b + 1);
  },
  effect(x, A, [u, v, r], vw, vh, low) {
    const T = scene.time, q = T - A.t, rgb = this.RGB[A.k]; if (A.k === "Bell") for (let n = 0; n < 4; n++) { const k = q * 1.5 - n * .22; if (k > 0 && k < 1) { x.strokeStyle = `rgba(${rgb},${(1 - k).toFixed(2)})`; x.lineWidth = 4; x.beginPath(); x.arc(u, v, r * (.4 + k * 2), 0, 7); x.stroke(); } }
    if (A.k === "Light" && q < 1) { const g = x.createLinearGradient(vw / 2, vh - low, u, v); g.addColorStop(0, "rgba(255,255,235,.05)"); g.addColorStop(1, `rgba(255,255,235,${(.7 * (1 - q)).toFixed(2)})`); x.fillStyle = g; x.beginPath(); x.moveTo(vw / 2 - 6, vh - low); x.lineTo(u - r, v); x.lineTo(u + r, v); x.lineTo(vw / 2 + 6, vh - low); x.fill(); scene.glow(u, v, r * 2.2, 1 - q, rgb); }
    if (A.k === "Water") for (let n = 0; n < 16; n++) { const k = Math.min(1, q * 1.7 - n * .035); if (k <= 0 || k >= 1) continue; const a = vw / 2 + (u - vw / 2) * k + Math.sin(n * 7) * 22 * k, b = vh - low + (v - vh + low) * k - Math.sin(k * 3.14) * 90; Drops.bead(x, a, b, 5 + n % 3 * 2); }
    if (A.k === "Song") for (let n = 0; n < 7; n++) { const k = q * .8 - n * .16; if (k <= 0 || k >= 1) continue; x.fillStyle = `rgba(${rgb},${(1 - k * .6).toFixed(2)})`; x.font = "700 " + (22 + n % 3 * 6) + "px serif"; x.textAlign = "center"; x.fillText(n % 2 ? "♪" : "♫", vw / 2 + (u - vw / 2) * k + Math.sin(k * 9 + n) * 26, vh - low + (v - vh + low) * k); }
    if (A.ok && q > .7) scene.glow(u, v, r * 2, Math.max(0, 1.4 - q), rgb);
  },
  // A creature in one picture for each state; its parts are given as shares of the picture.
  sprite(o, name, w0, h0, parts, size) { const { x, vw, vh, tall, T } = o, room = vh - o.top - o.low - 40, H = Math.min(room * (tall ? .62 : .96), vw * .98 * h0 / w0) * (size || 1), W = H * w0 / h0, grow = o.q ? 1 + o.q * o.q * .14 : 1, a = vw / 2 + o.jx, b = o.top + room * (tall ? .46 : .5) + Math.sin(T * 2.1) * 6 * (o.state === "break" ? 0 : 1), i = scene.img(name); if (o.win) x.globalAlpha = Math.max(0, 1 - Math.max(0, o.win - .7) / .9); if (i.complete && i.naturalWidth) x.drawImage(i, a - W * grow / 2, b - H * grow / 2, W * grow, H * grow); x.globalAlpha = 1; const P = {}; for (const k in parts) P[k] = [a + (parts[k][0] - .5) * W, b + (parts[k][1] - .5) * H, Math.max(26, parts[k][2] * H)]; return P; }
};
