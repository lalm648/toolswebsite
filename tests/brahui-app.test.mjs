import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

const read = (file) => readFileSync(path.resolve(import.meta.dirname, "..", file), "utf8");
const html = read("public/brahui/index.html");

test("no two parts of the app have the same name", () => {
  // The word laŧ is #w-lat. The word sheet had that name too, and showed no word.
  const ids = [...html.replace(/<script[\s\S]*?<\/script>/g, "").matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids.filter((id, at) => ids.indexOf(id) !== at), []);
});

test("the voice is heard at its own speed, and the speed can be changed for it", () => {
  assert.match(html, /id="rate"[^>]*value="1"/);
  assert.doesNotMatch(html, /id="wordgapwrap"[^>]*>\s*<label for="rate">/);
});

test("the app has the menu of the site's Brahui pages", () => {
  const bar = read("src/components/tool/BrahuiBar.tsx");
  for (const page of ["translator", "dictionary", "phrases", "tamil-words"]) {
    assert.ok(html.includes(`href="/tools/dictionary/brahui-${page}"`), page);
    assert.ok(bar.includes(`brahui-${page}`), page);
  }
});

test("the Urdu and the phrases the app fetches are kept for use offline", () => {
  const address = "/tools/dictionary/brahui-dictionary/app.json";
  assert.ok(html.includes(`fetch('${address}')`));
  assert.ok(read("public/brahui/sw.js").includes(`"${address}"`));
});
