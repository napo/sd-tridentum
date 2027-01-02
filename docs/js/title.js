// The first screen: the waterfall of Ponte Alto, the three of them, and the name of the game as big as the screen allows.
const Title = {
  PLATE: "assets/plates/ponte-alto-behind-water.webp", WHO: ["jamie", "alice", "salvanel"],
  open(b) {
    const c = document.createElement("canvas"); c.setAttribute("aria-hidden", "true"); b.appendChild(c); const h = document.createElement("h1"); h.className = "logo"; h.append("SD", document.createElement("br"), "TRIDENTUM"); const p = document.createElement("p"); p.className = "sub"; p.textContent = t("title"); b.append(h, p);
    const load = s => { const i = new Image(); i.src = s; return i; }; this.art = this.art || { bg: load(this.PLATE), ...Object.fromEntries(this.WHO.map(n => [n, load("assets/sprites/chapter-1/" + n + "-talk.webp")])) };
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches, t0 = performance.now(), step = () => { if (!c.isConnected || open !== "start") return; this.draw(c, still ? 1.5 : (performance.now() - t0) / 1000); if (still) setTimeout(step, 500); else requestAnimationFrame(step); }; requestAnimationFrame(step);
  },
  draw(c, T) {
    const d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (!W || !H) return; if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); } const x = c.getContext("2d"), A = this.art, tall = H > W, ok = i => i.complete && i.naturalWidth; x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = "#14102a"; x.fillRect(0, 0, W, H);
    // the place, with the falling water in view: on a phone it is in the middle, on a wide screen on the right
    if (ok(A.bg)) {
      const z = Math.max(W / 1600, H / 900) * (1.04 + Math.sin(T * .12) * .02), a = Math.max(W - 1600 * z, Math.min(0, W * (tall ? .5 : .68) - 1060 * z)), b = (H - 900 * z) * (tall ? .3 : .5); x.imageSmoothingEnabled = true; x.drawImage(A.bg, a, b, 1600 * z, 900 * z);
      x.save(); x.translate(a, b); x.scale(z, z); x.beginPath(); [[640, 420], [760, 330], [900, 180], [1080, 70], [1200, 0], [1480, 0], [1420, 180], [1350, 620], [640, 590]].forEach(([p, q], n) => n ? x.lineTo(p, q) : x.moveTo(p, q)); x.clip();
      for (let n = 0; n < 90; n++) { const px = 645 + (n * 97) % 790, v = 300 + (n * 53) % 260, len = 50 + (n * 31) % 90, py = (T * v + n * 211) % 760 - 110; x.globalAlpha = .1 + (n % 5) * .05; x.fillStyle = n % 3 ? "#eaf4ff" : "#9fc4ff"; x.fillRect(px, py, 3 + n % 3, len); } x.globalAlpha = 1; x.restore();
      for (let n = 0; n < 26; n++) { const u = (T * (.05 + n % 4 * .012) + n * .137) % 1; x.globalAlpha = Math.sin(u * Math.PI) * .5; x.fillStyle = "#dff0ff"; const s = 2 + n % 3; x.fillRect(a + (640 + (n * 173) % 760 + Math.sin(T + n) * 20) * z, b + (640 - u * 260) * z, s, s); } x.globalAlpha = 1;
    }
    { const g = tall ? x.createLinearGradient(0, 0, 0, H) : x.createLinearGradient(0, 0, W, 0); for (const [p, v] of tall ? [[0, .72], [.3, .1], [.6, 0], [.78, .75], [1, .95]] : [[0, .9], [.38, .62], [.62, .05], [1, .1]]) g.addColorStop(p, "rgba(13,11,26," + v + ")"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    // the three of them, breathing; now and then they blink, and they smile
    const at = s => c.parentNode.querySelector(s), key = tall && at(".big, .bar"), sub = tall && at(".sub"), foot = tall ? (key ? key.offsetTop : H * .68) + 4 : H * 1.02, size = tall ? Math.min(W * .84, (foot - (sub ? sub.offsetTop + sub.offsetHeight : H * .2)) * .96) : Math.min(H * .78, W * .4), mid = tall ? W * .5 : W * .745, one = (n, dx, dy, k, turn, ph) => { const i = A[n]; if (!ok(i)) return; const w = 290, h = 525, blink = (T + ph) % 4.3 < .14, hh = size * k, ww = hh * w / h, y = foot + dy * size + Math.sin(T * 1.7 + ph) * size * .007, come = Math.min(1, T / .7 - ph * .12), e = 1 - Math.pow(1 - Math.max(0, come), 3); x.save(); x.globalAlpha = e; x.translate(mid + dx * size, y + (1 - e) * size * .12); if (turn) x.scale(-1, 1); x.drawImage(i, blink ? w * 3 : 0, blink ? 0 : h, w, h, -ww / 2, -hh, ww, hh); x.restore(); };
    x.imageSmoothingEnabled = true; one("alice", .3, 0, 1, false, 1.3); one("jamie", -.24, .02, 1, false, 0); one("salvanel", .05, .07, .62, false, 2.4);
    if (tall) { const g = x.createLinearGradient(0, foot - 30, 0, foot + 4); g.addColorStop(0, "rgba(13,11,26,0)"); g.addColorStop(1, "rgba(13,11,26,.97)"); x.fillStyle = g; x.fillRect(0, foot - 30, W, H); }
  }
};
