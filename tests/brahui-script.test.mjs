import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { syncScript } from "../scripts/sync-brahui-script.mjs";
import { parseBrahuiEntries } from "../src/lib/data/brahui-lexicon.ts";
import { loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";

const html = readFileSync(path.resolve(import.meta.dirname, "../public/brahui/index.html"), "utf8");
const { line } = loadBrahuiEngine(html);
const spell = (word) => line(word, { sukun: false });

test("the stored word list is spelled by the app's own rule", () => {
  const { rows, changed } = syncScript(html);
  assert.equal(rows, 3473);
  assert.deepEqual(changed, [], "run: node scripts/sync-brahui-script.mjs");
});

test("ں and ے never sit inside a word, where they would break the join", () => {
  const broken = parseBrahuiEntries(html).filter((entry) => /[ںے](?=[\u0620-\u065f\u0670-\u06d3])/.test(entry.script));
  assert.deepEqual(broken.map((entry) => entry.latin), []);
});

test("e joins at the start of a word and keeps ے at the end", () => {
  assert.equal(spell("elo"), "ایلو");
  assert.equal(spell("ek"), "ایک");
  assert.equal(spell("e"), "اے");
  assert.match(spell("ede"), /^ای.*ے$/);
  for (const word of ["ae", "antae", "hame", "kane"]) assert.match(spell(word), /ے$/, word);
  const lost = parseBrahuiEntries(html).filter((entry) => /e$/.test(entry.latin) && !/ے$/.test(entry.script));
  assert.deepEqual(lost.map((entry) => entry.latin), [], "every word ending in e ends in ے");
});

test("a rewrite touches nothing but the script, and a second run changes nothing", () => {
  const stale = html.replace(/(id="w-elo"[^>]*><span class="lex-ur ur" dir="rtl">)[^<]*/, "$1اےلو");
  const { html: fixed, changed } = syncScript(stale);
  assert.equal(changed.length, 1);
  assert.equal(fixed, html);
});
