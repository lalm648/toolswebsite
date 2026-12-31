import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { byLetter, dictionaryRows, letterOf, rowAddress } from "../src/lib/data/brahui-browse.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { buildWordPages } from "../src/lib/data/brahui-word-pages.ts";
import { createLookup } from "../src/lib/tools/brahui-lookup.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const decisions = JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings(), readCheckedUrdu(decisions));
const pages = buildWordPages(data, detail, decisions, html);
const rows = dictionaryRows(data, pages);
const look = createLookup(rows);
const first = (typed, many = 3) => look(typed).slice(0, many).map(([latin]) => latin);

test("one box finds a word by its English, its Urdu, its Brahui, or its script", () => {
  assert.ok(first("water").includes("dír"));
  assert.equal(first("king")[0], "bádşá");
  assert.ok(first("پانی").includes("dír"));
  assert.ok(first("بادشاہ").includes("bádşá"));
  assert.equal(first("dír")[0], "dír");
  assert.ok(first("dir").includes("dír"), "without the marks");
  assert.ok(first("badsha").includes("bádşá"));
  assert.ok(first("دیر").includes("dír"), "script without its vowel marks");
  assert.ok(first("to eat").includes(first("eat")[0]));
});

test("a word whose meaning it is comes before words that only mention it", () => {
  const found = look("house");
  assert.equal(found[0][0], "urá");
  assert.deepEqual(look("   "), []);
  assert.deepEqual(look("qqqqzz"), []);
  assert.ok(look("a").length <= 40);
});

test("the dictionary has the whole word list, with no grammar codes in it", () => {
  assert.ok(rows.length > 6500, String(rows.length));
  for (const [latin, script, , meaning, , , , at] of rows) {
    assert.ok(latin && script && meaning && at, latin);
    assert.doesNotMatch(meaning, /COP|PRS|\b[123]SG|PROPR/, latin);
  }
  const places = rows.map(rowAddress);
  assert.equal(new Set(places).size, places.length, "every word has an address of its own");
});

test("every word is under its letter, and every word page is among them", () => {
  const groups = byLetter(rows);
  // x is shown as Kh, so it comes after K.
  assert.deepEqual(groups.map(({ letter }) => letter), [..."abcdefghijkxlmnopqrstuvwyz"].filter((letter) => groups.some((group) => group.letter === letter)));
  assert.equal(groups.reduce((sum, group) => sum + group.rows.length, 0), rows.length);
  assert.equal(letterOf("ŧik"), "t");
  assert.equal(letterOf("áhvál"), "a");
  assert.equal(letterOf("şár"), "s");
  const listed = new Set(rows.map((row) => row[7]));
  for (const { slug } of pages) assert.ok(listed.has(slug), slug);
});
