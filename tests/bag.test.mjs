// The backpack: every thing has a name, and every goal it is needed for exists.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../docs/js/", import.meta.url), all = readdirSync(dir).filter(f => f.endsWith(".js")).map(f => readFileSync(new URL(f, dir), "utf8")).join("\n"), bag = readFileSync(new URL("bag.js", dir), "utf8"), has = k => new RegExp("\\b" + k + ": \\[\"").test(all);
test("things, notes and goals of the backpack have a text", () => {
  const rows = bag.slice(bag.indexOf("const ALL"), bag.indexOf("return {")), keys = [...rows.matchAll(/"(i[A-Z]\w*|o[a-z]?[A-Z]\w*)"/g)].map(m => m[1]);
  assert.ok(keys.length > 40); assert.deepEqual(keys.filter(k => !has(k)), []);
});
