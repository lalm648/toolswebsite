import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { ownerForms, preferredWords } from "../src/lib/data/brahui-owner-grammar.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const first = (text, direction = "en") => translate(text, direction).words[0].matches.map((match) => match.latin);

test("the forms the owner gave are used", () => {
  for (const [text, expected] of Object.entries({
    "I see her": "í ode xaniva", "I eat bread": "í iraģ kuneva", "I ate bread": "í iraģ kuńguŧ", "I drink water": "í dír kaş keva", "I drank water": "í dír kaş kareŧ",
    "he knows": "o cáik", "they know": "ofk cára", "I knew": "í cáisuŧ", "they want bread": "ofk iraģ xuáhera", "I hear you": "í ne bineva", "he hears me": "o kane binek",
    "he drinks water": "o dír kunek", "they drink water": "ofk dír kunera", "he sits": "o túlik", "I wanted bread": "í iraģ xuáissuŧ", "I heard you": "í ne bińguŧ", "I sleep": "í xáciva", "they sleep": "ofk xácira", "I slept": "í xácáŧ", "I sit": "í túliva", "I read the book": "í kitábe xuániva", "he reads": "o xuánik", "she writes": "o likkik", "they write": "ofk likkira",
  })) assert.equal(said(text), expected, text);
});

test("and, he, she and they start with the word the owner chose, and keep the others", () => {
  assert.equal(first("and")[0], "o");
  assert.ok(first("and").includes("e"));
  assert.equal(first("he")[0], "o");
  assert.ok(first("he").includes("dá"));
  assert.equal(first("she")[0], "o");
  assert.equal(first("they")[0], "ofk");
  assert.ok(first("they").includes("ae"));
  assert.equal(first("اور", "ur")[0], "o");
  assert.equal(first("وہ", "ur")[0], "o", "one person, not ofk");
  assert.equal(first("it")[0], "dá", "it was not asked about");
});

test("drinking has a second verb, and the first one stays", () => {
  assert.deepEqual(first("drink").filter((latin) => ["tińging", "kaş kannińg"].includes(latin)), ["tińging", "kaş kannińg"]);
  assert.equal(said("he drank water"), "o dír tińgá");
});

test("where the owner's verb and the texts differ, both are offered", () => {
  const drinks = translate("he drinks", "en").words.at(-1).matches.map((match) => match.latin);
  assert.ok(drinks.indexOf("kunek") === 0 && drinks.includes("kaş kek"), drinks.join(" "));
  const verb = (text) => translate(text, "en").words.at(-1).matches.map((match) => match.latin).slice(0, 2);
  assert.deepEqual(verb("I drink"), ["kaş keva", "kuneva"], "the owner keeps kaş first here");
  assert.deepEqual(verb("I drank"), ["kaş kareŧ", "kuńguŧ"]);
});

test("every form is one the owner typed or picked, on a verb the dictionary has", () => {
  const answers = Object.values(JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"))).map((answer) => answer.a?.trim());
  for (const [headword, , , , typed] of ownerForms) {
    assert.ok(answers.includes(typed), typed);
    assert.ok(data.entries.some((entry) => entry[0] === headword), headword);
  }
  for (const word of ["and", "he", "she", "they"]) assert.ok(answers.includes(preferredWords[word].replace("-", "")), word);
  for (const note of ["irag khana , not xorak", "darwaza or darga e mall", "ni brahui pasa or ni brahui heet kesa"]) assert.ok(answers.includes(note), note);
});

test("work is kárem, and kár is not Brahui", () => {
  assert.equal(first("work")[0], "kárem");
  for (const [text, expected] of Object.entries({ "my work": "kaná kárem", "the work is good": "kárem juán e", "I have work": "kane kárem are", "I work": "í kárem keva", "I am working": "í kárem karsá uŧ", "we must work": "nane kárem karoí e" })) assert.equal(said(text), expected, text);
  for (const [text, expected] of Object.entries({ "میرا کام": "kaná kárem", "مجھے کام کرنا ہے": "kane kárem karoí e", "وہ کام کرتا ہے": "o kárem kek", "میں کام کر رہا ہوں": "í kárem karsá uŧ" })) assert.equal(said(text, "ur"), expected, text);
});

test("a form made by rule that the owner then called right is no longer marked as only made by rule", () => {
  for (const [text, expected] of Object.entries({ "I had eaten": "kuńgusuŧ", "I did not sleep": "xáctavaŧ", "I do not laugh": "maxxipara", "I would have heard": "binosuŧ", "I used to climb": "laggáŧa" })) {
    const verb = translate(text, "en").words.at(-1).matches.find((match) => match.latin === expected);
    assert.equal(verb?.verb, "attested", text);
  }
  assert.match(translate("I do not see her", "en").words.at(-1).matches[0].latin, /^xam/, "it does not push another verb out of first place");
  assert.equal(translate("we had eaten", "en").words.at(-1).matches[0].verb, "attested", "the owner read the other persons as well");
  assert.equal(translate("we had fallen", "en").words.at(-1).matches[0].verb, "rule", "but only of the eleven verbs, and fall is not one");
});
