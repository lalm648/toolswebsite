import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { meaningKey, otherLanguages } from "../src/lib/tools/brahui-languages.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const data = buildTranslatorData(
  readFileSync(path.join(app, "index.html"), "utf8"),
  JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8")),
  parseUrduMeanings(),
);
const languages = JSON.parse(readFileSync(path.join(root, "src/lib/data/brahui-other-languages.json"), "utf8"));
const translate = createTranslator(data);
const look = (text, direction = "en") => otherLanguages(languages, translate(text, direction).words[0].matches);
const forms = (result, name) => result.rows.find((row) => row.name === name)?.forms.map(([form]) => form) ?? [];
const word = (latin, sense = "") => {
  const entry = data.entries.find((item) => item[0] === latin);
  return [{ latin, english: entry[3], pos: entry[2], sense }];
};

test("a word shows the same meaning in other languages", () => {
  const water = look("water");
  assert.equal(water.meaning, "water");
  assert.ok(forms(water, "Hindi").includes("पानी"));
  assert.deepEqual(forms(water, "Western Farsi"), ["آب"]);
  assert.deepEqual(forms(water, "Tamil"), ["நீர்"]);
  assert.ok(forms(water, "Kurukh").length, "DravLex adds Kurukh");
});

test("the word class decides between water and to water", () => {
  assert.ok(!forms(look("water"), "Hindi").includes("सींचना"));
  assert.ok(forms(look("come"), "Hindi").includes("आना"));
  assert.equal(meaningKey(languages, "water", "vt.", "x"), null, "to water is not in the Brahui list");
});

test("Urdu and Brahui searches reach the list through the Brahui word", () => {
  assert.equal(look("پانی", "ur").meaning, "water");
  assert.equal(look("dír", "brh").meaning, "water");
});

test("the meaning that was typed is the one shown", () => {
  assert.equal(look("village").meaning, "village");
  assert.equal(look("family").meaning, "family");
  assert.equal(otherLanguages(languages, word("bádşá", "king")).meaning, "king");
  assert.equal(otherLanguages(languages, word("bádşá", "owner")), null, "not another meaning of the same word");
});

test("a meaning the source splits in two is left out rather than guessed", () => {
  for (const [meaning, pos] of [["nail", "n."], ["to burn", "vt."], ["to leave", "vt."], ["to boil", "vt."]]) {
    assert.equal(meaningKey(languages, meaning, pos, "x"), null, meaning);
  }
});

test("English words that mean something else in the source are left out", () => {
  for (const [latin, meaning] of [["kumak", "support"], ["şikár", "game"], ["hál", "state"], ["gicen", "fine"], ["talá", "land"], ["bevas", "dear"]]) {
    assert.equal(otherLanguages(languages, word(latin, meaning)), null, `${latin} ${meaning}`);
  }
  assert.equal(otherLanguages(languages, word("halka")), null, "light in weight is not daylight");
});

test("a word Urdu keeps to one headword is kept to it here too", () => {
  assert.equal(otherLanguages(languages, word("hatam")).meaning, "spring");
  assert.equal(otherLanguages(languages, word("cakkul")), null, "a water spring is not the season");
});

test("ní is one person", () => {
  assert.ok(forms(look("you"), "Hindi").includes("तू"));
  assert.ok(!forms(look("you"), "Western Farsi").includes("شما"));
});

test("inflected forms and owners do not borrow a meaning's list by accident", () => {
  assert.equal(look("ílumná", "brh"), null);
});

test("only languages the two sources really have are listed", () => {
  const names = languages.languages.map((language) => language.name);
  assert.equal(names.length, 12);
  for (const absent of ["Urdu", "Balochi", "Sindhi", "Punjabi"]) assert.ok(!names.some((name) => name.includes(absent)), absent);
});

test("every meaning carried reaches a Brahui word, and every form has text", () => {
  const used = new Set(data.entries.flatMap((entry) => entry[3].split(/[;,]/).map((sense) => meaningKey(languages, sense, entry[2], entry[0]))));
  assert.deepEqual(Object.keys(languages.meanings).filter((key) => !used.has(key)), []);
  for (const [key, rows] of Object.entries(languages.meanings)) {
    assert.equal(rows.length, languages.languages.length, key);
    assert.ok(rows.every((row) => row.length <= 3 && row.every(([form]) => form.trim())), key);
  }
});

test("the page says the list is unchecked, credits both sources, and loads it only when needed", () => {
  const list = readFileSync(path.join(root, "src/components/tool/BrahuiOtherLanguages.tsx"), "utf8");
  assert.match(list, /have not checked/);
  assert.match(list, /NorthEuraLex/);
  assert.match(list, /DravLex/);
  assert.match(list, /CC BY 4\.0/);
  assert.doesNotMatch(list, /brahui-other-languages\.json/, "the data stays out of the script bundle");
});
