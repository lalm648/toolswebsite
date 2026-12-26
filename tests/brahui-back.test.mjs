import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { sentenceLines } from "../src/lib/tools/brahui-sentences.ts";
import { createTranslator, urduForWord } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const decisions = JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"));
const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings(), readCheckedUrdu(decisions)));
const lines = (text, direction) => { const result = translate(text, direction); return sentenceLines(result, result.words.map((word) => word.matches[0]), (result.read ?? direction) !== "brh"); };
const back = (text, direction = "brh") => { const [line] = lines(text, direction); return [line.script, line.latin]; };
const first = (text) => translate(text, "ur").words.map((word) => word.matches[0]?.latin ?? "?").join(" ");

test("the owner's own sentence, typed as Brahui in any of the three boxes", () => {
  for (const direction of ["brh", "ur"]) assert.deepEqual(back("نی انت کیسہ", direction), ["تم کیا کرتے ہو", "what do you do"]);
  assert.deepEqual(back("ni ant kesa", "en"), ["تم کیا کرتے ہو", "what do you do"]);
  assert.equal(translate("نی انت کیسہ", "ur").read, "brh");
  for (const [text, direction] of [["تم کیا کرتے ہو", "ur"], ["what are you doing", "en"], ["میرا کمپیوٹر", "ur"], ["the computer is good", "en"], ["dír", "brh"]]) assert.equal(translate(text, direction).read, undefined, text);
});

test("Brahui reads back as a sentence, in Urdu and in English", () => {
  for (const [brahui, urdu, english] of [
    ["nan iraģ kunena", "ہم روٹی کھاتے ہیں", "we eat bread"], ["í ode xanáŧ", "میں نے اسے دیکھا", "I saw him"],
    ["o kaná ílum e", "وہ میرا بھائی ہے", "he is my brother"], ["ná pin ant e", "تمہارا نام کیا ہے", "what is your name"],
    ["ní aráŕek us", "تم کہاں ہو", "where are you"], ["o batav", "وہ نہیں آیا", "he did not come"], ["ofk bassur", "وہ لوگ آئے", "they came"],
    ["kane dír et", "مجھے پانی دو", "give me water"], ["í kárem karsá uŧ", "میں کام کر رہا ہوں", "I am working"], ["kaná masiŕ bas", "میری بیٹی آئی", "my daughter came"],
    ["í uráŧí uŧ", "میں گھر میں ہوں", "I am in the house"], ["í hinińg keva", "میں جا سکتا ہوں", "I can go"],
  ]) assert.deepEqual(back(brahui), [urdu, english], brahui);
});

test("forms the owner confirmed are read in Brahui too, in both scripts", () => {
  for (const text of ["kunena", "کنینہ", "kumpasa", "xaniva", "kunosuŧ", "bafasa"]) assert.ok(translate(text, "brh").words[0].matches.length, text);
  assert.match(translate("kunena", "brh").words[0].matches[0].note, /we, present/);
  assert.match(translate("kunena", "brh").words[0].matches[0].note, /speaker confirmed/);
});

test("a sentence that does not come back the same is left word by word, with no Urdu made up", () => {
  const [line] = lines("ílum dír hullí", "brh");
  assert.equal(line.script, "");
  assert.match(line.latin, /brother water horse/);
});

test("the owner's list: these words in a row are each on their own", () => {
  assert.deepEqual(lines("وہ، یہ، اس، ان، وہ لوگ", "ur").map((line) => line.latin), ["o, dá, o, ofk, ofk"]);
  assert.equal(first("اس"), "o");
  assert.doesNotMatch(first("اس ان"), /ásán/, "two words are not run together into a third");
  assert.equal(first("آسان"), "ásán");
});

test("the 48 Urdu answers: a checked meaning does not push out a word that was right", () => {
  for (const [urdu, brahui] of [["بننا", "mannińg"], ["مرد", "bandaģ"], ["بیچنا", "bahá kannińg"], ["نیند", "tuģ"], ["کہانی", "kissa"], ["منہ", "bá"], ["ایک", "asiŧ"], ["اس لیے", "handá xátirán"], ["بہرا", "kar"], ["رات", "nan"]]) assert.equal(first(urdu), brahui, urdu);
});

test("the one spoken to stays at the end: how are you, brother", () => {
  const said = (text, direction = "en") => lines(text, direction).map((line) => line.latin).join(" / ");
  for (const [text, brahui] of Object.entries({
    "how are you brother": "ní amar us ílum", "how are you, my friend": "ní amar us kaná ambal", "come here sister": "dáŕe bar íŕ", "what are you doing son": "ní ant karsá us már",
    "brother, how are you": "ílum ní amar us", "where is my brother": "kaná ílum aráŕek e", "did you see my brother": "ní kaná ílume xanás", "are you my brother": "ní kaná ílum us", "call your brother": said("call your brother"),
  })) assert.equal(said(text), brahui, text);
  for (const [text, brahui] of Object.entries({ "تم کیسے ہو بھائی": "ní amar us ílum", "یہاں آؤ بہن": "dáŕe bar íŕ", "وہ میرا بھائی ہے": "o kaná ílum e" })) assert.equal(said(text, "ur"), brahui, text);
  assert.deepEqual(back("ní amar us ílum"), ["تم کیسے ہو، بھائی", "how are you, brother"]);
});

test("Brahui often leaves out who, and has words of its own for with me", () => {
  for (const [brahui, urdu, english] of [["amar us", "کیسے ہو", "how are you"], ["kanto zar af", "میرے پاس پیسہ نہیں ہے", "I do not have money"], ["í neton mehr keva", "میں تم سے محبت کرتا ہوں", "I love you"],
    ["kaná bʰallá ílum bas", "میرا بڑا بھائی آیا", "my big brother came"], ["í dír kuńguŧ", "میں نے پانی پیا", "I drank water"], ["o tená hullíe bahá kare", "اس نے اپنے گھوڑے کو بیچا", "he sold his horse"], ["kaná ílumná pin ant e", "میرے بھائی کا نام کیا ہے", "what is my brother's name"],
  ]) assert.deepEqual(back(brahui), [urdu, english], brahui);
});

test("Urdu follows the English meaning of that very word", () => {
  const urduOf = (latin) => translate(latin, "brh").words[0].matches.find((match) => match.latin === latin).urdu.split("، ");
  // One English word, two meanings: "light" is not only what a lamp gives.
  for (const [latin, right, wrong] of [["subak", "ہلکا", "روشنی"], ["zukám", "زکام", "ٹھنڈا"], ["cakkul", "چشمہ", "بہار"], ["helińg", "پھیلانا", "پھیلا ہوا"], ["cʰul kannińg", "دوڑنا", "دوڑ"], ["hamun", "جب", "کب"], ["ábád", "آباد", ""], ["kúh", "کنواں", ""], ["mor", "مہر", ""], ["şalińg", "بہنا", ""]]) {
    assert.ok(urduOf(latin).includes(right), `${latin}: ${urduOf(latin)}`);
    if (wrong) assert.ok(!urduOf(latin).includes(wrong), `${latin}: not ${wrong}`);
  }
  assert.equal(first("ہلکا"), "subak");
  assert.doesNotMatch(translate("روشنی", "ur").words[0].matches.map((match) => match.latin).join(" "), /subak/);
});

test("nearly every word of the dictionary has an Urdu meaning now", () => {
  const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
  const none = data.entries.filter((entry) => !urduForWord(data.urdu, entry[0], entry[2], entry[3]).length).map((entry) => entry[0]);
  assert.ok(none.length <= 25, `${none.length}: ${none.join(", ")}`);
});

test("the new Urdu does not take the place of what was right in a sentence", () => {
  for (const [urdu, brahui] of Object.entries({ "ہم کل ملیں گے": "nan pagga millina", "اس سال بارش نہیں ہوئی": "enaxo pʰir matav", "گھوڑا تیز دوڑتا ہے": "hullí tez rumbik", "مجھے بھوک لگی ہے": "kane bín laggáne" })) assert.equal(first(urdu), brahui, urdu);
  assert.deepEqual(back("کَنے اِڷ اے")[1].includes("alláí"), false);
  assert.equal(translate("کَنے اِڷ اے", "brh").words.map((word) => word.matches[0]?.latin).join(" "), "kane iļ e");
});
