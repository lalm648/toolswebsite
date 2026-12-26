import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

test("can is the verb and then kannińg", () => {
  all({
    "I can go": "í hinińg keva", "you cannot go": "ní hinińg kappesa", "he can't come": "o bannińg kappak", "he could not see me": "o kane xanińg kattav",
    "I can see the king": "í bádşáe xanińg keva", "can you go": "ní hinińg kesa",
  });
});

test("must: the one who must takes -e, and the verb is in -oí", () => {
  all({ "I must go": "kane hinoí e", "he has to go": "ode hinoí e", "we must work": "nane kárem karoí e", "he had to go": "ode hinoí as", "the king must go": "bádşáe hinoí e", "I don't have to go": "kane hinoí af" });
  const sleep = translate("I must sleep", "en").words.at(-1).matches[0];
  assert.match(sleep.note, /speaker confirmed/, "the texts have no such form for sleep; the owner called it right");
  assert.equal(translate("I must fall", "en").words.at(-1).matches[0].verb, "rule", "and none for fall, so it says that it is made");
});

test("should has a form of its own", () => {
  all({ "he should go": "o káe", "I should go": "í káv", "you should say": "ní pás", "we should go": "nan kán" });
});

test("have is are, by the owner: with me for a thing, to me for a person or for work", () => {
  all({
    "I have a house": "kanto urás are", "he has a book": "oŕton kitábas are", "do you have a book": "neton kitábas are", "I have a horse": "kanto hullías are",
    "I have a brother": "kane ílumas are", "the king has a son": "bádşáe máras are", "I have two sons": "kane irá már are", "I have work": "kane kárem are",
    "I don't have a book": "kanto kitábas af", "I have no brother": "kane ílum af",
  });
});

test("had is assaka, and had not is allavaka", () => {
  all({ "he had a horse": "oŕton hullías assaka", "I didn't have a book": "kanto kitábas allavaka" });
  assert.equal(said("میرے پاس کتاب تھی", "ur"), "kanto kitáb assaka");
});

test("has gone and have to are not have", () => {
  all({ "he has gone": "o hináne", "I have seen the king": "í bádşáe xanánuŧ" });
});

test("was and were agree with who it is about", () => {
  all({ "I was happy": "í cúr assuŧ", "they were happy": "ofk cúr assur", "he was happy": "o cúr as", "he was not happy": "o cúr allav" });
});

test("Urdu: سکنا، چاہیے، جانا ہے، میرے پاس", () => {
  all({
    "میں جا سکتا ہوں": "í hinińg keva", "وہ نہیں آ سکتا": "o bannińg kappak", "میں نہیں جا سکا": "í hinińg kattavaŧ", "مجھے جانا چاہیے": "í káv", "اسے جانا چاہیے": "o káe", "مجھے جانا ہے": "kane hinoí e", "مجھے جانا پڑے گا": "kane hinoí e",
    "میرے پاس ایک گھر ہے": "kanto asi urás are", "میرا ایک بھائی ہے": "kane asi ílumas are", "میرے پاس پانی نہیں ہے": "kanto dír af",
  }, "ur");
});

test("have in questions, in the past, and with two things", () => {
  all({ "did you have a horse": "neton hullías assaka", "what do you have": "neton ant are", "my father has a horse and a camel": "kaná bávaton hullías o huccas are" });
  assert.equal(said("میرے پاس دو گھوڑے ہیں", "ur"), "kanto irá hullí are");
});

test("is not, for someone the texts never say it of, is left open", () => {
  for (const text of ["I was not happy", "we are not happy"]) assert.ok(translate(text, "en").words.some((word) => !word.matches.length), text);
});

test("the other persons, which the owner read and called right, say so", () => {
  for (const [text, latin] of Object.entries({ "we eat": "kunena", "they did not sleep": "xáctavas" })) {
    const last = translate(text, "en").words.at(-1).matches[0];
    assert.equal(last.latin, latin);
    assert.match(last.note, /speaker confirmed/, text);
  }
});
