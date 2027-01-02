// Exploration scenes: the player walks freely on a painted plate, talks and examines things.
// World units are those of the plate (960x540). The scene fills the screen and the camera follows the player.
const area = a => (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]);
const SEERS = ["alice", "orsola", "romit", "eremita", "anguana", "bird", "brego", "march"]; // who honours the old pact, or belongs to it
class Scene {
  constructor(canvas, def, ui) {
    this.c = canvas; this.x = canvas.getContext("2d", { alpha: false }); this.def = def; this.ui = ui; this.W = def.width || 960; this.H = 540; this.fade = 0; this.caption = ""; this.friend = null; this.eyes = false; this.arrived = 0; this.quiet = 0; this.found = null; this.foundAt = -9; this.pointer = null;
    this.player = { ...def.player, dir: "front", step: 0, moving: false }; this.actors = def.actors; this.keys = {}; this.target = null; this.held = false;
    this.time = 0; this.last = 0; this.cam = null; this.camY = 0; this.vw = this.W; this.vh = this.H; this.watch = null; this.barks = []; this.closeup = null; this.full = null; this.images = {}; this.used = {}; this.tints = {};
    this.input(); this.ready = this.preload(!G.opened && def === PLATFORM ? { ...def, actors: [], also: def.first } : def); this.resize(); addEventListener("resize", () => this.resize());
    const loop = now => { requestAnimationFrame(loop); const dt = Math.min(.05, (now - this.last) / 1000 || 0); this.last = now; this.time += dt; this.update(dt); this.draw(); }; // asked first: one error must not freeze the game
    requestAnimationFrame(loop);
  }
  img(src) { this.used[src] = this.time; if (!this.images[src]) { const i = new Image(); i.src = src; this.images[src] = i; } return src.includes("alice-") && Bugs.wears() ? Bugs.wear(src, this.images[src]) : this.images[src]; }
  // Change place: dark, optional caption, wait for the pictures, light again.
  async go(def, player, caption, ready) {
    const trip = this.trip = (this.trip || 0) + 1, late = () => trip !== this.trip; // two changes of place together: the last one wins, the first one stops (false)
    const cut = this.cut; this.cut = null; // no dark: a picture that moves is already joining the two places
    this.moving = true; this.target = null; this.keys = {}; this.held = false; this.barks = []; this.watch = null; if (typeof Sound === "object") Sound.stream(0); const wait = ms => new Promise(ok => setTimeout(ok, ms)), to = async v => { while (this.fade !== v && !late()) { this.fade = v ? Math.min(1, this.fade + .08) : Math.max(0, this.fade - .08); await wait(25); } };
    if (!cut || cut.dark) await to(1); this.caption = caption || ""; const slow = setTimeout(() => { if (!this.caption) this.caption = G.lang ? "One moment..." : "Un attimo..."; }, 1800); await Promise.all([this.preload(def), wait(cut && !cut.dark ? 0 : caption ? 1900 : 150)]);
    clearTimeout(slow); if (late()) return false; this.caption = ""; this.full = null; this.def = def; this.W = def.width || 960; this.actors = def.actors; this.tints = {}; this.player = { dir: "front", step: 0, moving: false, ...player }; if (this.friend) this.joined(this.friend.sprite); this.resize(); if (ready) ready(); if (cut && cut.dark) cut(); /* they are already moving when the light comes back */ await to(0); if (late()) return false; if (!this.parade) this.moving = false; this.arrived = this.time; this.quiet = 0; this.found = null; if (cut && !cut.dark) { this.closeup = null; cut(); } this.ahead();
  }
  // While one plays, the pictures of the next three places arrive, one place at a time; those not seen for two minutes are let go. The whole game is 65 MB: a phone must not hold it all.
  async ahead() {
    const here = this.def, list = Object.values(PLACES), n = list.indexOf(here); for (const d of list.slice(n + 1, n + 4)) { await this.preload(d, true); if (this.def !== here) return; }
    for (const src in this.images) if (this.time - this.used[src] > 120) { delete this.images[src]; delete this.used[src]; }
  }
  // A companion who walks behind the player.
  joined(sprite, at) { const p = this.player; this.friend = { sprite, size: .66, dir: p.dir, step: 0, moving: false, x: at ? at.x : p.x - 8, y: at ? at.y : p.y - 1 }; }
  follow(dt) {
    const f = this.friend, p = this.player, h = this.scale(p.y), gap = 10 + h * .5, dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy * 1.5); f.moving = false; if (this.ui.busy() || d < gap) { if (!p.moving && Math.abs(dx) > 6) f.dir = dx < 0 ? "left" : "right"; return; }
    const v = Math.min(d - gap + 1, (this.def.pace || 1) * (this.def.walk && (!this.def.chase || this.def.calm) ? 40 + h * 1.25 : 130 + h * 1.7) * dt), m = Math.hypot(dx, dy); [f.x, f.y] = this.ground(f.x + dx / m * v, f.y + dy / m * v); f.moving = true; f.step += dt * (this.def.pace && !this.def.run ? 8 : 11); f.dir = Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front");
  }
  // Everything is downloaded before playing, so nobody blinks at the first step.
  preload(d, quiet) {
    const list = [d.plate, ...d.layers.map(l => l.src).filter(Boolean), ...(d.also || []), ...Crock.files()], base = "assets/sprites/chapter-1/";
    for (const [n, dirs] of [["jamie", null], ...d.actors.filter(a => a.sprite && !PEOPLE[a.sprite]).map(a => [a.sprite, a.only ? [a.only] : null])]) for (const dir of dirs || ["front", "back", "left", "right"]) for (const f of [1, 2, 3]) list.push(base + n + "-" + dir + "-" + f + ".webp");
    for (const a of d.actors) if (PEOPLE[a.sprite]) list.push("assets/sprites/people/" + a.sprite + ".webp");
    if (this.friend) for (const dir of ["front", "back", "left", "right"]) for (const f of [1, 2, 3, 4]) list.push(base + "dog-" + dir + "-" + f + ".webp");
    let done = 0; const all = [...new Set(list)];
    return Promise.all(all.map(src => this.load(src).then(() => { done++; if (this.ui.progress && !quiet) this.ui.progress(done / all.length); })));
  }
  // One picture. If it failed before (no network for a moment) it is asked again; if it fails now, one goes on without it: waiting for ever would leave the game in the dark.
  load(src) {
    this.img(src); let i = this.images[src]; if (i.complete && !i.naturalWidth) { delete this.images[src]; this.img(src); i = this.images[src]; }
    return new Promise(ok => { if (i.complete && i.naturalWidth) return ok(); i.addEventListener("load", ok, { once: true }); i.addEventListener("error", ok, { once: true }); setTimeout(ok, 20000); });
  }
  // Sprites are tinted once to belong to the dusk light.
  tint(src, col, row) {
    const id = src + (row === undefined ? "" : "#" + col + row); if (this.tints[id]) return this.tints[id];
    const i = this.img(src); if (!i.complete || !i.naturalWidth) return null; const w = row === undefined ? i.naturalWidth : i.naturalWidth / 3, h = row === undefined ? i.naturalHeight : i.naturalHeight / 4;
    const o = document.createElement("canvas"); o.width = w; o.height = h; const g = o.getContext("2d");
    g.drawImage(i, (col || 0) * w, (row || 0) * h, w, h, 0, 0, w, h); g.globalCompositeOperation = "source-atop"; g.fillStyle = this.def.light || "rgba(52,34,96,.22)"; g.fillRect(0, 0, w, h); return this.tints[id] = o;
  }
  resize() {
    const r = this.c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1, Math.sqrt(1600 * 900 / Math.max(1, r.width * r.height))); if (!r.width || !r.height) return; // the plate has no more detail than this
    this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d); const wide = r.width > r.height; this.k = Math.max(this.c.width / this.W, this.c.height / this.H) * (wide ? this.def.zoom || 1 : 1); this.vw = this.c.width / this.k; this.vh = this.c.height / this.k; this.cam = null;
  }
  input() {
    const map = { arrowleft: "l", a: "l", arrowright: "r", d: "r", arrowup: "u", w: "u", arrowdown: "d", s: "d" };
    addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase(), onButton = e.target.closest && e.target.closest("button,a");
      if (this.moving) return; if (this.ui.busy()) { if (!onButton && (k === "e" || k === " " || k === "enter")) { e.preventDefault(); if (!e.repeat) this.ui.advance(); } return; }
      if (map[k]) { this.keys[map[k]] = 1; this.target = null; e.preventDefault(); }
      if (!onButton && !e.repeat && (k === "e" || k === " " || k === "enter")) { e.preventDefault(); let t = this.near(); const v = t && t.exit && { left: [-1, 0], right: [1, 0], back: [0, -1], front: [0, 1] }[this.player.dir]; if (v && v[0] * (t.x - this.player.x) + v[1] * (t.y - 30 - this.player.y) <= 4 || t && t.auto && { left: "right", right: "left", up: "front", down: "back" }[t.point] === this.player.dir) t = null; /* a way out is taken only by who looks at it */ const who = (!t || t.auto || t.exit) && this.beside(); if (who) { const d = who.x - this.player.x; who.chat(); this.player.dir = d < 0 ? "left" : "right"; } else if (t) this.use(t); }
    });
    addEventListener("keyup", e => { const m = map[e.key.toLowerCase()]; if (m) this.keys[m] = 0; });
    addEventListener("blur", () => { this.keys = {}; this.held = false; });
    const at = e => { const r = this.c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * this.vw + this.cam, (e.clientY - r.top) / r.height * this.vh + this.camY]; };
    this.c.addEventListener("pointerdown", e => {
      if (this.moving) return; if (this.ui.busy()) return this.ui.advance();
      const [x, y] = at(e); let a = this.actors.filter(a => this.shown(a) && a.use && this.hit(a, x, y)).sort((p, q) => (q.first && q.first() ? 1 : 0) - (p.first && p.first() ? 1 : 0) || (p.info ? 1 : 0) - (q.info ? 1 : 0) || (p.info ? area(p) - area(q) : q.y - p.y))[0]; // of two notes the smaller wins: a detail on a palace
      if (e.pointerType === "touch" && a && a.info && this.found !== a) { this.found = a; this.foundAt = this.time; a = null; } // no hover on a phone: the first tap finds the sign, the second reads it
      const arrow = (this.ways().filter(w => Math.hypot(w.x - x, w.y - y) < 32).sort((p, q) => Math.hypot(p.x - x, p.y - y) - Math.hypot(q.x - x, q.y - y))[0] || {}).a; if (arrow) a = arrow; // the arrows can be tapped, also at the edge of the screen
      const exit = q => q.auto || q.exit, onMark = a && a.mark && Math.hypot(x - a.mark[0], y - a.mark[1] + 3) < 20;
      if (!a || a.info || exit(a) && !arrow && !onMark) { const who = this.passer(x, y), p = this.player; if (who) { who.chat(); const d = who.x - p.x, near = Math.hypot(d, who.y - p.y) < 130 || this.actors.some(q => exit(q) && this.shown(q) && Math.hypot(this.spot(q)[0] - who.x, this.spot(q)[1] - who.y) < 110); /* whoever stands on a way out is a person, not the way out */ if (near) { this.target = null; p.dir = d < 0 ? "left" : "right"; } else this.target = { x: who.x - Math.sign(d) * 58, y: who.y + 4 }; return; } } // they stop and answer, and Jamie goes near them
      if (a && a.known && a.known()) { this.found = a; this.foundAt = this.time; if (a.far || a.info) return; } // already read: only its name
      if (a && a.far) return this.use(a); // signs and posters can be read from a distance
      this.target = a ? { actor: a } : { x, y }; this.held = !a; if (!a) try { this.c.setPointerCapture(e.pointerId); } catch (_) {}
    });
    this.c.addEventListener("pointermove", e => { if (e.pointerType !== "touch") this.pointer = e; });
    this.c.addEventListener("pointerleave", () => this.pointer = null); this.toWorld = at;
    this.c.addEventListener("pointermove", e => { if (this.held && !this.ui.busy()) { const [x, y] = at(e); if (this.target && !this.target.actor) { this.target.x = x; this.target.y = y; } else this.target = { x, y }; } });
    for (const n of ["pointerup", "pointercancel"]) this.c.addEventListener(n, () => this.held = false);
  }
  passer(x, y) { const h = q => Math.max(40, this.scale(q.y) * (q.size || 1)); return this.actors.filter(q => q.chat && this.shown(q) && Math.abs(x - q.x) < Math.max(16, this.scale(q.y) * .35) && y < q.y + 8 && y > q.y - h(q)).sort((a, b) => Math.hypot(x - a.x, y - a.y + h(a) / 2) - Math.hypot(x - b.x, y - b.y + h(b) / 2))[0]; } // far away they are small: never less than a fingertip
  // With the keys: the passer-by next to Jamie, if he is turned towards them.
  beside() { const p = this.player, to = { left: [-1, 0], right: [1, 0], back: [0, -1], front: [0, 1] }[p.dir] || [0, 1]; return this.actors.filter(q => q.chat && !q.use && this.shown(q) && Math.hypot(q.x - p.x, (q.y - p.y) * 1.5) < 64 && (q.x - p.x) * to[0] + (q.y - p.y) * to[1] > -6).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0]; }
  // Nobody is led by the hand: the way out is pointed at only after 20 seconds in the same place, or when the pointer passes over it.
  lost() { return this.quiet > 20; }
  // What the pointer is passing over: a way out, or something to know about the place.
  over() {
    if (!this.pointer) return null; const [x, y] = this.toWorld(this.pointer), hit = this.actors.filter(a => (a.auto || a.info || (a.known && a.known())) && this.shown(a) && (this.hit(a, x, y) || (a.auto && Math.hypot(...this.markAt(a).map((v, i) => v - [x, y][i])) < 44)));
    return hit.find(a => a.auto) || hit.sort((p, q) => area(p) - area(q))[0] || null;
  }
  shown(a) { return !a.hidden || !a.hidden(); }
  scale(y) { return this.def.scale(y); }
  hit(a, x, y) { if (a.mark && a.use && !a.info && Math.hypot(x - a.mark[0], y - a.mark[1] + 3) < 17) return true; /* the arrow above a thing is the thing */ if (a.box) return x > a.box[0] && x < a.box[2] && y > a.box[1] && y < a.box[3]; const h = a.tall || this.scale(a.y) * (a.size || 1), w = a.wide || h * .7; return Math.abs(x - a.x) < Math.max(30, w / 2 + 8) && y > a.y - Math.max(h, 50) - (a.use ? 30 : 8) && y < a.y + 22; }
  spot(a) { return a.stand || [a.x, a.y]; }
  near() { const p = this.player; let b = null, bd = 1e9; for (const a of this.actors) if (a.use && this.shown(a)) { const [x, y] = this.spot(a), d = Math.hypot(p.x - x, (p.y - y) * 1.5); if (d < (a.reach || 62) && d < bd) { b = a; bd = d; } } return b; }
  use(a) { if (!a.use) { this.target = null; return; } /* he had something to say when Jamie set off, not any more */ if (a.known && a.known()) { this.target = null; this.found = a; this.foundAt = this.time; return; } this.target = null; this.keys = {}; this.held = false; this.player.moving = false; const dx = a.x - this.player.x, dy = a.y - this.player.y; this.player.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front"); if (a.face) a.dir = Math.abs(dx) > 14 ? (dx > 0 ? "left" : "right") : "front"; a.use(); }
  // Keep a point on the ground: outside solid ellipses and inside the walkable strip.
  ground(x, y) {
    for (let n = 0; n < 3; n++) {
      for (const o of this.def.solids) { if (o.hidden && o.hidden()) continue; const dx = (x - o.x) / o.rx, dy = (y - o.y) / o.ry, d = Math.hypot(dx, dy) || .001; if (d < 1) { x = o.x + dx / d * o.rx; y = o.y + dy / d * o.ry; } }
      const [x0, x1] = this.def.sides || [12, this.W - 12]; x = Math.max(x0, Math.min(x1, x)); const [lo, hi] = this.def.strip(x); y = Math.max(lo, Math.min(hi, y));
    }
    return [x, y];
  }
  blocked(x, y) { const [a, b] = this.ground(x, y); return Math.hypot(a - x, b - y) > 1.2; }
  // Route on a coarse grid, so a tap behind the fountain walks around it.
  route(sx, sy, tx, ty) {
    const S = 12, V = 8, key = (i, j) => j * 100 + i, gi = v => Math.round(v / S), gj = v => Math.round(v / V), open = (i, j) => i > 0 && i * S < this.W && j > (this.def.far || 38) && j < 67 && !this.blocked(i * S, j * V);
    const snap = (x, y) => { let b = null, bd = 1e9; for (let i = gi(x) - 4; i <= gi(x) + 4; i++) for (let j = gj(y) - 4; j <= gj(y) + 4; j++) if (open(i, j)) { const d = Math.hypot(i * S - x, j * V - y); if (d < bd) { bd = d; b = [i, j]; } } return b; };
    const a = snap(sx, sy), z = snap(tx, ty); if (!a || !z) return [[tx, ty]];
    const cost = { [key(...a)]: 0 }, from = {}, q = [a];
    while (q.length) { let m = 0; for (let n = 1; n < q.length; n++) if (cost[key(...q[n])] < cost[key(...q[m])]) m = n; const [i, j] = q.splice(m, 1)[0]; if (i === z[0] && j === z[1]) break;
      for (let di = -1; di < 2; di++) for (let dj = -1; dj < 2; dj++) if ((di || dj) && open(i + di, j + dj)) { const c = cost[key(i, j)] + Math.hypot(di * S, dj * V * 1.4), k = key(i + di, j + dj); if (!(k in cost) || c < cost[k] - .01) { if (!(k in cost)) q.push([i + di, j + dj]); cost[k] = c; from[k] = [i, j]; } } }
    const path = []; let c = z; while (c && !(c[0] === a[0] && c[1] === a[1])) { path.unshift([c[0] * S, c[1] * V]); c = from[key(...c)]; } if (!this.blocked(tx, ty)) path.push([tx, ty]); return path.length ? path : [[tx, ty]];
  }
  update(dt) {
    if (this.def.tick && !this.moving) this.def.tick(dt, this);
    for (const a of this.actors) if (a.tick) a.tick(dt, this);
    const p = this.player; p.moving = false; if (!this.moving && !this.ui.busy()) this.quiet += dt;
    if (!this.moving && !this.ui.busy()) {
      const way = this.actors.find(a => a.auto && this.shown(a) && (Math.hypot(a.stand[0] - p.x, a.stand[1] - p.y) < 20 || (((a.point === "right" && this.keys.r) || (a.point === "left" && this.keys.l)) && Math.abs(a.stand[0] - p.x) < 26 && Math.abs(a.stand[1] - p.y) < 40)) && (!this.target || this.target.actor === a || (a.pass && !this.target.actor && this.target.x > a.stand[0] && this.target.y < 400) || (!this.target.actor && Math.hypot(a.stand[0] - this.target.x, a.stand[1] - this.target.y) < 45))); if (way) return this.use(way);
      let dx = (this.keys.r || 0) - (this.keys.l || 0), dy = (this.keys.d || 0) - (this.keys.u || 0), stop = 1e9;
      if (!dx && !dy && this.target) {
        const t = this.target, goal = t.actor ? this.spot(t.actor) : this.ground(t.x, t.y);
        if (t.actor && this.near() === t.actor && Math.hypot(goal[0] - p.x, goal[1] - p.y) < 46) return this.use(t.actor);
        if (!t.path || (Math.hypot(t.goal[0] - goal[0], t.goal[1] - goal[1]) > 10 && this.time - t.at > .15)) { t.at = this.time; t.goal = goal; t.path = this.route(p.x, p.y, ...goal); }
        while (t.path.length && Math.hypot(t.path[0][0] - p.x, t.path[0][1] - p.y) < 4) t.path.shift();
        if (!t.path.length) { this.target = null; if (t.actor) return this.use(t.actor); }
        else { dx = t.path[0][0] - p.x; dy = t.path[0][1] - p.y; stop = Math.hypot(dx, dy); }
      }
      if (dx || dy) {
        const m = Math.hypot(dx, dy), v = Math.min(stop, (this.def.pace || 1) * (this.def.walk && (!this.def.chase || this.def.calm) ? 34 + this.scale(p.y) * 1.1 : 115 + this.scale(p.y) * 1.5) * dt), ox = p.x, oy = p.y;
        [p.x, p.y] = this.ground(p.x + dx / m * v, p.y + dy / m * v);
        if (stop === 1e9 && Math.hypot(p.x - ox, p.y - oy) < v * .35) { const s = dy && Math.abs(dy) >= Math.abs(dx) && !(dy < 0 && p.y <= this.def.strip(p.x)[0] + 1) && !(dy > 0 && p.y >= this.def.strip(p.x)[1] - 1) ? (p.x < 270 ? -1 : 1) : 0; if (s) [p.x, p.y] = this.ground(p.x + s * v * .8, p.y); }
        p.moving = Math.hypot(p.x - ox, p.y - oy) > v * .1; { const f = Math.floor(p.step / 2); p.step += dt * (this.def.pace && !this.def.run ? 6.4 : 9); if (p.moving && Math.floor(p.step / 2) !== f && this.ui.step) this.ui.step(f); } p.dir = Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? "left" : "right") : (dy < 0 ? "back" : "front");
      }
    }
    if (this.parade) Stairs.update(dt); else if (this.friend) this.follow(dt);
    const eye = this.watch || p, want = Math.max(0, Math.min(this.W - this.vw, eye.x - this.vw / 2)); const wantY = Math.max(0, Math.min(this.H - this.vh, p.y - this.vh * .7));
    if (this.cam === null) { this.cam = want; this.camY = wantY; } else { const e = Math.min(1, dt * 6); this.cam += (want - this.cam) * e; this.camY += (wantY - this.camY) * e; }
    this.barks = this.barks.filter(b => (b.t -= dt) > 0);
  }
  bark(a, text, t = 3) { if (!this.moving && !this.ui.busy() && this.barks.length < 2 && !this.barks.some(b => b.a === a || Math.abs(b.a.x - a.x) < 170)) return this.barks.push({ a, text, t }); }
  sprite(name, dir, step) { if (PEOPLE[name]) return this.tint("assets/sprites/people/" + name + ".webp", [0, 1, 0, 2][step % 4], ["front", "back", "left", "right"].indexOf(dir)); return this.tint("assets/sprites/chapter-1/" + name + "-" + dir + "-" + (name === "dog" ? [1, 2, 3, 4] : [1, 2, 1, 3])[step % 4] + ".webp"); }
  // To the eyes of the city the Salvanèl is a little red dog. One sees him as he is with his own eyes (the eye button), or while talking with him or with someone who can see him.
  guise() {
    const f = this.friend, T = this.time, talk = this.ui.busy(), cast = this.ui.cast || []; if (f.sprite !== "salvanel") return this.body(f, f.sprite, this.scale(f.y) * f.size);
    if (talk) f.seen = cast.includes("salvanel") || cast.some(w => SEERS.includes(w)) ? T : -9; const elf = this.eyes || (this.sparkle && T - this.sparkle < 4) || (f.seen !== undefined && T - f.seen < .8); if (elf !== f.elf) { f.turned = f.elf === undefined ? -9 : T; f.elf = elf; }
    const q = T - f.turned, h = this.scale(f.y); if (q >= 0 && q < .5) this.glow(f.x, f.y - h * .3, h * .8, 1 - q * 2, "255,232,170"); if (elf) return this.body(f, "salvanel", h * f.size);
    if (this.sprite("dog", f.dir, 0)) this.body(f, "dog", h * .5);
  }
  body(o, name, h) {
    if (o.paint) return o.paint(this.x, o, h); // drawn in moving pieces
    const x = this.x, dir = o.only || o.dir || "front", i = this.sprite(name, dir, o.moving ? Math.floor(o.step) : 0); if (!i) return; const w = h * i.width / i.height;
    if (!o.air) { x.fillStyle = "rgba(10,5,30,.4)"; x.beginPath(); x.ellipse(o.x, o.y, w * .4, Math.max(2, h * .05), 0, 0, 7); x.fill(); }
    x.save(); x.translate(o.x, o.y + h * .02); if (o.flip) x.scale(-1, 1);
    if (!o.moving) { if (o.pulse === undefined) o.pulse = Math.random() * 9; const T = this.time + o.pulse, hop = (T * .23) % 1; x.transform(1, 0, Math.sin(T * 1.25) * .018, 1 + Math.sin(T * 2.7) * .016, 0, hop < .05 ? -Math.sin(hop / .05 * Math.PI) * h * .025 : 0); } // nobody is a statue: they breathe, sway, shift their weight
    x.drawImage(i, -w / 2, -h, w, h); if (o.holds) o.holds(x, o, i, w, h); x.restore();
  }
  // A picture on the whole screen hides the place: then it is not painted at all.
  covered() { if (!this.full) return false; const i = this.img(this.full.src || this.full); return i.complete && i.naturalWidth > 0; }
  world(x, bg) {
    x.setTransform(this.k, 0, 0, this.k, -this.cam * this.k, -this.camY * this.k); x.drawImage(bg, 0, 0, this.W, this.H);
    if (this.def.under && !this.eyes) this.def.under(x, this);
    const list = this.actors.filter(a => this.shown(a) && a.sprite && !((this.parade || this.aboard) && a.id === "alice")).map(a => ({ y: a.y, sees: SEERS.includes(a.sprite), f: () => this.body(a, a.sprite, this.scale(a.y) * (a.size || 1)) }));
    for (const l of this.def.layers) if (!l.hidden || !l.hidden()) list.push({ y: l.y, f: () => { if (l.draw) return l.draw(x); const i = this.img(l.src); if (i.complete && i.naturalWidth) x.drawImage(i, l.x, l.top, l.w, l.h); } });
    const us = this.aboard ? [] : this.parade ? Stairs.figures(this.parade) : [{ y: this.player.y, f: () => this.body(this.player, Crock.hero(), this.scale(this.player.y)) }]; if (this.friend && !this.parade && !this.aboard) us.push({ y: this.friend.y, f: () => this.guise() });
    const paint = l => l.sort((a, b) => a.y - b.y).forEach(o => o.f());
    if (!this.eyes) paint(list.concat(us));
    else { // through the eyes of the companion: the world goes dark, what is magic shines
      paint(list); x.globalCompositeOperation = "multiply"; x.fillStyle = "rgb(62,52,150)"; x.fillRect(this.cam - 1, this.camY - 1, this.vw + 2, this.vh + 2); x.globalCompositeOperation = "source-over";
      if (this.def.under) this.def.under(x, this); if (this.def.secret) this.def.secret(x, this); if (this.friend) this.glow(this.friend.x, this.friend.y - this.scale(this.friend.y) * .3, this.scale(this.friend.y) * .7, .35, "255,190,90"); paint(us.concat(list.filter(o => o.sees))); // whoever honours the pact, like Alice, does not fade
    }
    if (this.sparkle && this.time - this.sparkle < 1.6 && this.friend) { const q = this.time - this.sparkle, f = this.friend; this.glow(f.x, f.y - 24, 70 * (1.2 - q * .5), Math.max(0, 1 - q / 1.4), "255,235,170"); x.fillStyle = "#fff3b8"; for (let i = 0; i < 18; i++) { const an = i * 2.4, d = q * (30 + i * 3); x.globalAlpha = Math.max(0, 1 - q / 1.6); x.fillRect(f.x + Math.cos(an) * d, f.y - 24 + Math.sin(an) * d * .8, 3, 3); } x.globalAlpha = 1; }
    if (this.def.over) this.def.over(x, this);
    if (this.def.behind && !this.parade && this.def.behind(this.player)) { x.globalAlpha = .4; this.body(this.player, Crock.hero(), this.scale(this.player.y)); x.globalAlpha = 1; } // still visible behind the fountain
    if (this.target && !this.target.actor && !this.held && this.target.goal) { x.strokeStyle = "#ffd96a"; x.lineWidth = 2; x.beginPath(); x.ellipse(...this.target.goal, 10, 4, 0, 0, 7); x.stroke(); }
    if (!this.ui.busy() && this.time - this.arrived < 4) { const p = this.player, y = p.y - this.scale(p.y) - 14 + Math.sin(this.time * 6) * 2; x.fillStyle = "#7fe0b0"; x.strokeStyle = "#14102a"; x.lineWidth = 2; x.beginPath(); x.moveTo(p.x - 7, y - 8); x.lineTo(p.x + 7, y - 8); x.lineTo(p.x, y + 3); x.closePath(); x.fill(); x.stroke(); } // here is Jamie
    if (!this.ui.busy()) { const ways = this.ways(), n = this.near(), h = this.over(), goal = this.lost() && this.aim && this.aim(); if (goal && goal !== n && !goal.auto) this.mark(goal); if (n && !ways.some(w => w.a === n)) this.mark(n);
      if (this.found && this.time - this.foundAt > 5) this.found = null; const below = this.actors.filter(a => a.info && Math.abs(a.mark[0] - this.player.x) < 34).sort((a, b) => Math.abs(a.mark[0] - this.player.x) - Math.abs(b.mark[0] - this.player.x))[0]; // Jamie walks under it
      for (const a of new Set([h && !h.auto ? h : null, this.found, below])) if (a) this.badge(a); this.c.style.cursor = h || this.pointer && this.passer(...this.toWorld(this.pointer)) ? "pointer" : "";  for (const b of this.barks) if (this.shown(b.a)) this.balloon(b.a, String(b.text)); for (const w of ways) this.arrow(w, goal === w.a); } // the ways out go over everything: people, balloons
  }
  draw() {
    const x = this.x, bg = this.img(this.def.plate); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#120e24"; x.fillRect(0, 0, this.c.width, this.c.height);
    if (!bg.complete || !bg.naturalWidth) return;
    if (!this.covered() && opening < 0) this.world(x, bg); // in the opening it stays dark until the next picture is there
    if (this.ui.near && !this.full && !this.closeup) { x.setTransform(this.k, 0, 0, this.k, 0, 0); this.ui.portrait(x, this.vw, this.vh); }
    if (this.full) this.picture(x, typeof this.full === "string" ? { src: this.full } : this.full);
    if (this.closeup) { x.setTransform(this.k, 0, 0, this.k, 0, 0); this.closeup(x, this.vw, this.vh); }
    if (this.fade) { x.setTransform(this.k, 0, 0, this.k, 0, 0); x.fillStyle = "rgba(13,11,26," + this.fade + ")"; x.fillRect(0, 0, this.vw, this.vh); if (this.caption) { x.fillStyle = "#fff8e6"; x.font = "600 20px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const L = [""]; for (const w of this.caption.split(" ")) { const n = L[L.length - 1] ? L[L.length - 1] + " " + w : w; if (L[L.length - 1] && x.measureText(n).width > this.vw - 28) L.push(w); else L[L.length - 1] = n; } L.forEach((l, i) => x.fillText(l, this.vw / 2, this.vh / 2 + (i - (L.length - 1) / 2) * 27)); } }
  }
  // Soft light, drawn once and reused.
  glow(px, py, r, alpha, rgb = "160,235,255") {
    this.lights = this.lights || {}; let c = this.lights[rgb]; if (!c) { c = this.lights[rgb] = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "rgba(" + rgb + ",1)"); d.addColorStop(.35, "rgba(" + rgb + ",.45)"); d.addColorStop(1, "rgba(" + rgb + ",0)"); g.fillStyle = d; g.fillRect(0, 0, 64, 64); }
    const x = this.x, a = x.globalAlpha; x.globalAlpha = alpha; x.drawImage(c, px - r, py - r, r * 2, r * 2); x.globalAlpha = a;
  }
  // Full picture, with an optional slow move. from/to: [centre x, centre y, zoom], centre from 0 to 1.
  picture(x, f) {
    const i = this.img(f.src); x.setTransform(1, 0, 0, 1, 0, 0); if (!i.complete || !i.naturalWidth) return; if (f.t0 === undefined) f.t0 = this.time;
    const a = f.from || [.5, .5, 1], b = f.to || a, p = Math.min(1, (this.time - f.t0) / (f.secs || 1)), e = p * p * (3 - 2 * p), [cx, cy, z] = a.map((v, n) => v + (b[n] - v) * e), W = this.c.width, H = this.c.height;
    const s = Math.max(W / i.naturalWidth, H / i.naturalHeight) * z, w = i.naturalWidth * s, h = i.naturalHeight * s;
    const left = Math.min(0, Math.max(W - w, W / 2 - cx * w)), top = Math.min(0, Math.max(H - h, H / 2 - cy * h)) + (f.drop || 0) * H * p; if (top > 0) { x.fillStyle = "#1c1430"; x.fillRect(0, 0, W, H); } x.drawImage(i, left, top, w, h);
    if (f.dark) { x.globalCompositeOperation = "multiply"; x.fillStyle = f.dark; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "source-over"; } if (f.over) f.over(x, (u, v) => [left + u * w, top + v * h], w, W, H);
  }
  top(a) { return a.y - (a.tall || this.scale(a.y) * (a.size || 1)); }
  markAt(a) { const m = a.mark || [a.x, this.top(a) - 16]; return [Math.max(this.cam + 16, Math.min(this.cam + this.vw - 16, m[0])), Math.max(this.camY + 74, m[1])]; }
  // The ways out to show now, and where. On a narrow screen always, also those out of view, at the edge; on a wide one when Jamie is near,
  // when the pointer passes over them, or after a while in the same place. Two arrows never cover each other.
  ways() {
    if (this.ui.busy() || this.moving) return []; const tall = this.vw < 420, h = this.pointer && this.over(), p = this.player, out = [];
    for (const a of this.actors) {
      if (!(a.auto || a.exit) || !a.mark || !this.shown(a)) continue; const inside = a.mark[0] > this.cam + 8 && a.mark[0] < this.cam + this.vw - 8; if (a.exit && !a.auto && !(inside && (tall || this.near() === a))) continue;
      if (!tall && !this.lost() && a !== h && Math.hypot(p.x - a.mark[0], p.y - this.spot(a)[1]) > 190) continue;
      const x = Math.max(this.cam + 24, Math.min(this.cam + this.vw - 24, a.mark[0])), side = inside ? a.point : a.mark[0] < this.cam + 8 ? "left" : "right"; let y = Math.max(this.camY + 82, Math.min(this.camY + this.vh - 34, a.mark[1])); while (out.some(o => Math.abs(o.x - x) < 42 && Math.abs(o.y - y) < 42)) y += 44; out.push({ a, x, y, side: side && side !== "down" ? side : this.spot(a)[1] < 470 ? "up" : "down" }); // far away: that is the way one walks
    }
    return out;
  }
  // A chubby pixel arrow with two eyes, looking where it points. It hops; when somebody is lost, the right one also glows.
  arrow(w, here) {
    const x = this.x, T = this.time, [u, v] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[w.side], hop = Math.abs(Math.sin(T * 3.4)) * 5, shut = (T + w.a.mark[0]) % 3.7 < .13, key = w.side + shut, all = this.arrows = this.arrows || {}; let c = all[key];
    if (!c) {
      c = all[key] = document.createElement("canvas"); c.width = c.height = 24; const g = c.getContext("2d"), on = (a, b) => { const q = u ? a * u : b * v, k = u ? Math.abs(b + .5) : Math.abs(a + .5); return q > 8 ? false : q >= -1 ? k < 9.5 - q : q > -9 && k < 5; }; // q along the way it points, k across
      for (let b = -12; b < 12; b++) for (let a = -12; a < 12; a++) { const edge = on(a - 1, b) || on(a + 1, b) || on(a, b - 1) || on(a, b + 1) || on(a, b - 2); if (on(a, b)) { g.fillStyle = !on(a, b - 1) ? "#fff0a8" : !on(a, b + 1) ? "#e8912a" : "#ffcb3d"; g.fillRect(a + 12, b + 12, 1, 1); } else if (edge) { g.fillStyle = "#221836"; g.fillRect(a + 12, b + 12, 1, 1); } }
      const ex = 12 + (u ? u * 1 : 0), ey = 11 + (v > 0 ? 0 : v < 0 ? 1 : -1); for (const s of [-3, 2]) { g.fillStyle = "#221836"; if (shut) g.fillRect(ex + s - 1, ey + 1, 3, 1); else { g.fillRect(ex + s - 1, ey - 1, 3, 4); g.fillStyle = "#fff"; g.fillRect(ex + s - 1 + (u > 0 ? 1 : 0), ey - 1, 2, 2); } }
    }
    if (here) this.glow(w.x, w.y, 44 + Math.sin(T * 5) * 7, .8, "255,214,110"); else this.glow(w.x, w.y, 30, .45, "255,225,150"); const z = here ? 46 : 40; x.imageSmoothingEnabled = false; x.drawImage(c, w.x - z / 2 + u * (hop - 3), w.y - z / 2 + v * (hop - 3), z, z); x.imageSmoothingEnabled = true;
  }
  mark(a) {
    if (a.known && a.known()) return this.badge(a);
    const x = this.x, b = Math.sin(this.time * 5) * 2, [px, py] = this.markAt(a);
    x.save(); x.translate(px, py); x.rotate(a.point === "left" ? Math.PI / 2 : a.point === "right" ? -Math.PI / 2 : 0); x.translate(0, b); x.scale(1.35, 1.35);
    x.fillStyle = "#f4c542"; x.strokeStyle = "#221836"; x.lineWidth = 2; x.beginPath(); x.moveTo(-9, -9); x.lineTo(9, -9); x.lineTo(0, 4); x.closePath(); x.fill(); x.stroke(); x.restore();
  }
  // Small "i": something to know about this place.
  badge(a) { const x = this.x, [px, py] = a.mark; if (px < this.cam + 8 || px > this.cam + this.vw - 8) return; const y = Math.max(this.camY + 74, py);
    if (a.known && a.known()) { const n = a.name(); x.font = "700 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const w = x.measureText(n).width + 20, cx = Math.max(this.cam + w / 2 + 6, Math.min(this.cam + this.vw - w / 2 - 6, px)); x.fillStyle = "rgba(20,16,42,.88)"; x.strokeStyle = "#8fd8ff"; x.lineWidth = 1.5; x.beginPath(); x.roundRect(cx - w / 2, y - 12, w, 24, 8); x.fill(); x.stroke(); x.fillStyle = "#dff3ff"; x.fillText(n, cx, y + .5); return; }
    x.fillStyle = "rgba(20,16,42,.85)"; x.strokeStyle = "#8fd8ff"; x.lineWidth = 2; x.beginPath(); x.arc(px, y, 10, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#8fd8ff"; x.font = "italic 700 14px Georgia, serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("i", px, y + .5); }
  balloon(a, text) {
    const x = this.x, max = Math.min(this.vw - 24, 210); x.font = "600 14px system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; const lines = [""]; for (const word of text.split(" ")) { const l = lines[lines.length - 1], n = l ? l + " " + word : word; if (l && x.measureText(n).width > max) lines.push(word); else lines[lines.length - 1] = n; }
    const w = Math.max(...lines.map(l => x.measureText(l).width)) + 18, h = 8 + lines.length * 17, y = Math.max(this.camY + 60 + h / 2, this.top(a) - 18 - h / 2), cx = Math.max(this.cam + w / 2 + 4, Math.min(this.cam + this.vw - w / 2 - 4, a.x)), tip = Math.max(cx - w / 2 + 10, Math.min(cx + w / 2 - 10, a.x));
    x.fillStyle = "rgba(255,250,235,.95)"; x.beginPath(); x.roundRect(cx - w / 2, y - h / 2, w, h, 8); x.fill(); x.beginPath(); x.moveTo(tip - 5, y + h / 2 - 1); x.lineTo(tip + 5, y + h / 2 - 1); x.lineTo(tip, y + h / 2 + 7); x.fill(); x.fillStyle = "#221836"; lines.forEach((l, i) => x.fillText(l, cx, y - h / 2 + 13 + i * 17));
  }
}
