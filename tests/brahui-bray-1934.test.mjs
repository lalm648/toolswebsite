/*
  The words of Denys Bray's dictionary of 1934: that they are what the book has, that they
  say where they are from, and that they never stand before a word we already had.
*/
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { addBrayWords } from "../scripts/add-bray-words.mjs";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const app = path.join(root, "public/brahui");
const html = read("public/brahui/index.html");
const { words } = JSON.parse(read("src/lib/data/brahui-bray-1934.json"));
const waiting = JSON.parse(read("data/brahui-bray-1934-waiting.json")).words;
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings());
const translate = createTranslator(data);
const found = (text, direction = "en") => translate(text, direction).words.flatMap((word) => word.matches);

test("the app has exactly the words of the list, and putting them in again changes nothing", () => {
  assert.equal(addBrayWords(html, words), html);
  assert.equal(html.split('data-q="BRAY"').length - 1, words.length);
});

test("they are only in the word list, not in the app's own code", () => {
  const end = html.indexOf("<!--LEXROWS:END-->");
  assert.ok(end > 0);
  assert.ok(html.lastIndexOf('data-q="BRAY"') < end);
});

test("the list stays A to Z", () => {
  const listed = [...html.matchAll(/<article class="lexrow"[^>]*\sdata-b="([^"]*)"/g)].map((row) => row[1].replace(/&#39;/g, "'"));
  const back = listed.filter((word, at) => at && listed[at - 1].localeCompare(word, "en") > 0);
  assert.ok(back.length <= 4, back.join(", "));
});

test("each has a spelling of ours, a meaning and its page in the book", () => {
  for (const { latin, gloss, page, bray } of words) {
    assert.match(latin, /^[a-zñáíúŧđŕńļşźģʰ' -]+$/, latin);
    assert.match(gloss, /^[\x20-\x7e]+$/, latin);
    assert.ok(bray && page >= 49 && page <= 320, `${latin}: ${page}`);
  }
  assert.equal(new Set(words.map((word) => `${word.latin}|${word.gloss}`)).size, words.length);
});

test("nothing is called Urdu, and a word Bray marks as borrowed says so", () => {
  for (const { latin, from = "" } of words) assert.doesNotMatch(from, /Urdu|Hindi/, latin);
  // The owner, 27 December 2026: add the borrowed words too, labelled.
  assert.ok(words.filter((word) => /Farsi|Arabic|English/.test(word.from ?? "")).length > 1000);
  assert.ok(waiting.every((word) => word.why && !/^borrowed/.test(word.why)));
  const added = new Set(words.map((word) => `${word.latin}|${word.gloss}`));
  assert.deepEqual(waiting.filter((word) => added.has(`${word.latin}|${word.gloss}`)).map((word) => word.latin), []);
});

test("a word nobody else has is found, with where it is from", () => {
  const [wool] = found("wool");
  assert.equal(wool.latin, "kás");
  assert.match(wool.note, /1934/);
  assert.ok(found("elbow").some((match) => match.borrowedFrom === "Balochi"));
  assert.match(found("kás", "brh").map((match) => match.english).join(), /wool/);
});

test("a word we already had comes first", () => {
  for (const [text, latin] of [["house", "urá"], ["dog", "kucak"], ["hare", "murú"]]) {
    const all = found(text);
    if (all.length > 1) assert.ok(!/1934/.test(all[0].note) || all.every((match) => /1934/.test(match.note)), `${text}: ${all.map((match) => match.latin)}`);
    assert.ok(all.length, `${text}: ${latin}`);
  }
});

test("in a sentence they leave a gap, as Bray does not say what is a noun", () => {
  assert.equal(translate("he gave me wool", "en").words.find((word) => word.source === "wool").matches.length, 0);
});

test("each has the Urdu of its own meaning, not of the word beside it", () => {
  for (const [latin, urdu] of [["nurunđińg", "خراٹے لینا"], ["kás", "اون"], ["tola", "گیدڑ"], ["sarkuk", "کچھوا"]]) {
    const match = found(latin, "brh").find((one) => /1934/.test(one.note));
    assert.ok(match.urdu.includes(urdu), `${latin}: ${match.urdu}`);
  }
});

/* The owner, 27 December 2026: one word cannot be both possible and impossible, and
   ذہن and بغیر are not Brahui. */
test("majál is possible; Brahui's own words come first for mind and without", () => {
  assert.match(found("majál", "brh")[0].english, /^possible \(/);
  for (const [text, direction] of [["possible", "en"], ["it is possible", "en"], ["ممکن", "ur"], ["ہو سکتا ہے", "ur"]]) assert.equal(found(text, direction)[0].latin, "mannińg kek", text);
  for (const [text, direction] of [["impossible", "en"], ["it cannot be", "en"], ["ناممکن", "ur"], ["نہیں ہو سکتا", "ur"]]) assert.deepEqual(found(text, direction).map((match) => match.latin), ["mannińg kappak"], text);
  assert.equal(found("ذہن", "ur")[0].latin, "ust");
  assert.equal(found("mind")[0].latin, "ust");
  const without = found("بغیر", "ur");
  assert.equal(without[0].latin, "bedis");
  for (const latin of ["be", "biná", "baģair"]) assert.ok(without.find((match) => match.latin === latin).borrowedFrom, latin);
});
