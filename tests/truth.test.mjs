// The notebook says what is real, what is told and what is fiction: every note must say it, for every sentence, in both languages. Run with: node --test tests/
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
const js = path.join(import.meta.dirname, "..", "docs", "js"), read = f => fs.readFileSync(path.join(js, f), "utf8"), c = vm.createContext({ TEXT: {}, t: k => k });
vm.runInContext(read("truth.js") + ";globalThis.TRUTH = TRUTH; globalThis.Truth = Truth;", c); const notes = {};
for (const f of fs.readdirSync(js)) for (const m of read(f).matchAll(/\b(n[A-Z]\w*): (\["(?:[^"\\]|\\.)*", "(?:[^"\\]|\\.)*"\])/g)) notes[m[1]] = JSON.parse(m[2]);
test("every note has its letters", () => { for (const k in notes) assert.ok(/^[FLGM]+$/.test(c.TRUTH[k] || ""), k); });
test("every letter has its note", () => { for (const k in c.TRUTH) assert.ok(notes[k], k); });
test("one letter for each sentence, in both languages", () => { for (const k in notes) if (c.TRUTH[k].length > 1) for (const l of [0, 1]) assert.equal(c.Truth.units(notes[k][l]).length, c.TRUTH[k].length, k + " " + l); });
