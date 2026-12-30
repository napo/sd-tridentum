// The ring of the Disfida: when it is there, and when the square is free. Run with: node --test tests/
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import vm from "node:vm"; import path from "node:path";
const root = path.join(import.meta.dirname, "..", "docs"), read = f => fs.readFileSync(path.join(root, "js", f), "utf8");
const ring = state => { const c = vm.createContext({ G: { river: false, ch2: "", ...state }, scene: {}, Math }); vm.runInContext(read("ring.js") + ";globalThis.R = Ring;", c); return c.R; };
const after = { "at the river": { river: true }, "chapter 2": { river: true, ch2: "pools" }, "chapter 3": { river: true, ch2: "firmato" } };

test("the ring is there during the Disfida, with everything it blocks and hides", () => {
  const r = ring({}); assert.equal(r.on(), true); assert.ok(r.layers().length >= 4); assert.ok(r.layers().every(l => !l.hidden())); assert.ok(r.solids().every(s => !s.hidden()));
});
for (const [when, state] of Object.entries(after)) test("no ring, no obstacles, no pot: " + when, () => {
  const r = ring(state); assert.equal(r.on(), false); assert.ok(r.layers().every(l => l.hidden())); assert.ok(r.solids().every(s => s.hidden()));
});
test("the engine skips hidden layers and hidden obstacles", () => {
  const s = read("scene.js"); assert.match(s, /this\.def\.layers\) if \(!l\.hidden \|\| !l\.hidden\(\)\)/); assert.match(s, /this\.def\.solids\) \{ if \(o\.hidden && o\.hidden\(\)\) continue;/);
});
test("chapters 2 and 3 never use the ring, and the old pictures with the ring painted in are gone", () => {
  for (const f of fs.readdirSync(path.join(root, "js"))) { const s = read(f); assert.doesNotMatch(s, /piazza-fiera-(ring|chain)/, f); if (["water.js", "chapter-2.js", "chapter-3.js", "boxes.js", "books.js"].includes(f)) assert.doesNotMatch(s, /\bRing\.|fiera-ring|pot-boiling/, f); }
  for (const f of ring({}).files()) assert.ok(fs.existsSync(path.join(root, f)), f);
});
test("the way into the circle is free: from the square to the Strozzera", () => {
  const inside = (x, y) => ring({}).solids().some(o => Math.hypot((x - o.x) / o.rx, (y - o.y) / o.ry) < 1); for (let y = 500; y >= 362; y -= 6) assert.equal(inside(478, y), false, "blocked at y " + y);
});
