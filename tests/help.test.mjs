// Every goal has its help: whoever taps the goal must find a text, never an empty box.
import test from "node:test"; import assert from "node:assert/strict"; import { readFileSync, readdirSync } from "node:fs";
const dir = new URL("../docs/js/", import.meta.url), all = readdirSync(dir).filter(f => f.endsWith(".js")).map(f => readFileSync(new URL(f, dir), "utf8")).join("\n");
test("every goal has a help text", () => {
  const goals = [...new Set([...all.matchAll(/[\s{,](o[a-z]?[A-Z]\w*): \["/g)].map(m => m[1]))], has = k => new RegExp("\\b" + k + ": \\[\"").test(all), used = k => new RegExp("[\"']" + k + "[\"']").test(all);
  assert.ok(goals.length > 80); assert.deepEqual(goals.filter(k => used(k) && !has("h_" + k.slice(1)) && !has("h_" + k)), []);
});
