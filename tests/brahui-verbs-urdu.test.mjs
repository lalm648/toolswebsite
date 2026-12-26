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
const words = (text) => translate(text, "ur").words;
const said = (text) => words(text).map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text), expected, text); };

test("now: who does it is read from the Urdu", () => {
  all({
    "میں جاتا ہوں": "í káva", "میں جاتی ہوں": "í káva", "تم جاتے ہو": "ní kása", "آپ جاتے ہیں": "ní kása", "وہ جاتا ہے": "o káik", "ہم جاتے ہیں": "nan kána", "وہ جاتے ہیں": "ofk kára",
    "میں جا رہا ہوں": "í hinissa uŧ", "جاتا ہوں": "káva", "بادشاہ آتا ہے": "bádşá barek",
  });
});

test("before: went, has gone, used to go", () => {
  all({
    "میں گیا": "í hináŧ", "وہ آیا": "o bas", "وہ آئی": "o bas", "وہ آئے": "ofk bassur", "وہ آیا ہے": "o bassune", "وہ جاتا تھا": "o hináka", "وہ جا رہا تھا": "o hinissa as",
    "بادشاہ آیا": "bádşá bas", "بادشاہ مر گیا": "bádşá kask",
  });
});

test("نے marks who did it, and is not said in Brahui", () => {
  all({ "میں نے روٹی کھائی": "í iraģ kuńguŧ", "اس نے کہا": "o páre", "انہوں نے کہا": "ofk párer", "بادشاہ نے مجھے دیکھا": "bádşá kane xaná", "تم نے کیا کہا": "ní ant páres" });
});

test("later: the present form first, as in English", () => {
  assert.equal(said("میں جاؤں گا"), "í káva");
  assert.deepEqual(words("میں جاؤں گا")[1].matches.slice(0, 2).map((match) => match.latin), ["káva", "hinoŧ"]);
  all({ "وہ آئے گا": "o barek", "وہ آئیں گے": "ofk barera", "میں جاؤنگا": "í káva" });
});

test("not is part of the Brahui verb", () => {
  all({ "وہ نہیں آتا": "o bafak", "وہ نہیں آیا": "o batav", "میں نہیں جانتا": "í tippara", "میں نہیں جانتا ہوں": "í tippara", "وہ نہیں آئے گا": "o bafak", "مت جاؤ": "himpá" });
});

test("commands, wishes and joined sentences", () => {
  all({
    "مجھے پانی دو": "kane dír et", "میں جانا چاہتا ہوں": "í hinińg xuáva", "میں جانتا ہوں کہ وہ آیا": "í cáva ki o bas", "وہ آیا اور میں گیا": "o bas o í hináŧ",
    "کیا تم جاتے ہو": "ní kása", "تم کیا چاہتے ہو": "ní ant xuása",
  });
});

test("the one something is done to", () => {
  all({ "میں تمہیں دیکھتا ہوں": "í ne xaniva", "میں آپ کو دیکھتا ہوں": "í ne xaniva", "میں اس کو دیکھتا ہوں": "í ode xaniva", "میں اسے دیکھتا ہوں": "í ode xaniva", "میں انہیں دیکھتا ہوں": "í ofte xaniva" });
});

test("English and Urdu give the same Brahui", () => {
  for (const [urdu, english] of [["میں پانی پیتا ہوں", "I drink water"], ["وہ لکھتا ہے", "he writes"], ["میں نے سنا", "I heard"], ["وہ روٹی چاہتے ہیں", "they want bread"], ["وہ جانتا ہے", "he knows"]]) {
    assert.equal(said(urdu), translate(english, "en").words.map((word) => word.matches[0].latin).join(" "), urdu);
  }
});

test("a made form says so, and words that only look like verbs are left alone", () => {
  const cry = words("میں روتا ہوں").at(-1).matches[0];
  assert.equal(cry.verb, "rule");
  assert.match(cry.note, /made with the regular endings/);
  assert.ok(!words("یہ میری بولی ہے").some((word) => word.matches[0]?.verb), "بولی is a language here");
  assert.ok(!words("دو گھوڑے").some((word) => word.matches[0]?.verb), "دو is two");
  assert.equal(said("میرا بھائی"), "kaná ílum");
  assert.equal(said("آپ کا نام کیا ہے"), "ná pin ant e");
  assert.equal(words("جاؤ")[0].matches[0].latin, "hinińg", "a single word is looked up");
});

test("small words are read by what stands around them", () => {
  assert.equal(words("میں کل آیا تھا")[1].matches[0].latin, "daro", "yesterday, with a past verb");
  assert.equal(words("میں کل جاؤں گا")[1].matches[0].latin, "pagga", "tomorrow, with a coming one");
  all({
    "اگر تم آؤ گے تو میں جاؤں گا": "ní bassus guŕá í káva", "کس نے کہا": "der páre", "وہ لوگ آئے": "ofk bassur", "وہ چلا گیا": "o hiná", "میں کھانا کھاتا ہوں": "í iraģ kuneva",
  });
  assert.equal(words("تم لوگ آتے ہو")[0].matches[0].latin, "num", "several people");
});

test("sentences set side by side each keep their verb and their doer", () => {
  all({ "وہ آیا اور بیٹھ گیا": "o bas o tús", "جب وہ آیا میں سو رہا تھا": "harátam o bas í xácisá assuŧ" });
  assert.ok(!words("مجھے جانا ہے").some((word) => word.matches[0]?.latin === "cáińg"), "جانا is to go here, not knew");
});
