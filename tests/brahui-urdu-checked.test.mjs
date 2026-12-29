import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator, urduForMeaning } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const build = (decisions) => buildTranslatorData(html, detail, parseUrduMeanings(), readCheckedUrdu(decisions));
const guessed = build({});
const entryOf = (latin) => guessed.entries.find((entry) => entry[0] === latin);
const answer = (latin, u, v = "change") => ({ [`u:${entryOf(latin)[7]}`]: { v, b: latin, u, t: 1 } });
const urduShown = (translate, latin) => translate(latin, "brh").words[0].matches.find((match) => match.latin === latin).urdu;
const found = (translate, urdu) => translate(urdu, "ur").words[0].matches.map((match) => match.latin);

test("only the owner's Urdu answers are read, not skips or word verdicts", () => {
  assert.deepEqual(readCheckedUrdu({
    "w-a": { v: "brahui", b: "a", t: 1 },
    "u:w-b": { v: "correct", b: "b", u: "پانی", t: 1 },
    "u:w-c": { v: "change", b: "c", u: " گھر ، مکان,  گھر ", t: 1 },
    "u:w-d": { v: "skip", b: "d", u: "", t: 1 },
    "u:w-e": { v: "", b: "e", u: "کتاب", t: 1 },
    "u:w-f": { v: "change", b: "f", u: "pani", t: 1 },
  }), [
    { id: "w-b", headword: "b", urdu: ["پانی"] },
    { id: "w-c", headword: "c", urdu: ["گھر", "مکان"] },
  ]);
});

test("a checked Urdu word replaces the guess beside the Brahui word", () => {
  assert.equal(urduShown(createTranslator(guessed), "xalk"), "خاندان، گاؤں");
  assert.equal(urduShown(createTranslator(build(answer("xalk", "بستی، قوم"))), "xalk"), "بستی، قوم");
});

test("a checked Urdu word finds its Brahui word, and the replaced guess no longer does", () => {
  assert.ok(found(createTranslator(guessed), "خاندان").includes("xalk"));
  const translate = createTranslator(build(answer("xalk", "بستی")));
  assert.equal(found(translate, "بستی")[0], "xalk");
  assert.ok(!found(translate, "خاندان").includes("xalk"));
});

test("a checked word is offered ahead of a guess with the same Urdu", () => {
  const before = found(createTranslator(guessed), "پانی");
  assert.equal(before[0], "dír");
  const native = guessed.entries.find((entry) => entry[0] === "xal" && !entry[5]);
  assert.ok(native, "xal is one of Brahui's own words");
  assert.deepEqual(found(createTranslator(build(answer("xal", "پانی"))), "پانی").slice(0, 2), ["xal", "dír"]);
});

test("a checked verb is found from the forms people type", () => {
  const verb = guessed.entries.find((entry) => entry[7] === "w-xan-ing");
  const translate = createTranslator(build({ "u:w-xan-ing": { v: "change", b: verb[0], u: "تکنا", t: 1 } }));
  assert.equal(found(translate, "تکتے")[0], verb[0]);
});

test("one answer changes one word, even when others share its English meaning", () => {
  const data = build(answer("xalk", "بستی"));
  const translate = createTranslator(data);
  const other = guessed.entries.find((entry) => entry[0] !== "xalk" && /(^|[;,] ?)family/.test(entry[3]));
  if (other) assert.equal(urduShown(translate, other[0]), urduShown(createTranslator(guessed), other[0]));
  assert.equal(urduShown(translate, "dír"), "پانی");
});

test("everyday words added by hand, which have no id on the site, are matched by headword", () => {
  const seed = guessed.entries.find((entry) => !entry[7]);
  const data = build({ "u:seed-4": { v: "change", b: seed[0], u: "آزمائش", t: 1 } });
  assert.ok(found(createTranslator(data), "آزمائش").includes(seed[0]));
});

test("an answer about a headword that has since changed is not put on a different word", () => {
  const data = build({ "u:w-xalk": { v: "change", b: "something-else", u: "آزمائش", t: 1 } });
  assert.deepEqual(data.checked, []);
});

test("the everyday table keeps the Urdu for its own meaning when the owner accepted it", () => {
  assert.equal(urduForMeaning("دن", ["سورج", "دن"]), "دن", "de is both sun and day");
  assert.equal(urduForMeaning("خاندان", ["بستی", "قوم"]), "بستی");
  assert.equal(urduForMeaning("پانی", undefined), "پانی");
});

test("every Urdu answer the owner has given reaches a word on the site", () => {
  const decisions = JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"));
  assert.equal(build(decisions).checked.length, readCheckedUrdu(decisions).length);
});
