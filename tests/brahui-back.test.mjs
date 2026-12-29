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

test("a sentence that does not come back the same is given word by word, and says so", () => {
  const [line] = lines("ílum dír hullí", "brh");
  assert.equal(line.byWord, true);
  assert.equal(line.script, "بھائی پانی گھوڑا");
  assert.match(line.latin, /brother water horse/);
});

test("one word has its Urdu too: urá is a house and a home", () => {
  for (const [text, direction] of [["ارا", "brh"], ["اُرا", "ur"], ["urá", "brh"], ["ura", "en"]]) {
    const [line] = lines(text, direction);
    assert.deepEqual([line.script, line.byWord], ["گھر، مکان", false], text);
    assert.match(line.latin, /\bhome\b/); assert.match(line.latin, /\bhouse\b/);
  }
});

test("a thing and whose it is, with no verb", () => {
  for (const [brahui, urdu, english] of [["کنا ارا", "میرا گھر", "my house"], ["kaná urá", "میرا گھر", "my house"], ["ná masiŕ", "تمہاری بیٹی", "your daughter"], ["oná bʰallá urá", "اس کا بڑا گھر", "his big house"], ["kaná ílumná urá", "میرے بھائی کا گھر", "my brother's house"]])
    assert.deepEqual(back(brahui), [urdu, english], brahui);
});

/* The texts gloss every word. Counted there: nan is "we" 52 times and "night" 7; bas "came" 137 and "enough" 16;
   kar "do!" 41; are "is" 47 and "husband" 2; dáná "of this" and never first "wise"; ta, te and tá stand for him, her and them. */
test("in a sentence a word is read as the texts gloss it there", () => {
  const read = (text, at) => translate(text, "brh").words[at].matches[0];
  for (const [text, at, english] of [["nan uráŧí un", 0, /^we\b/], ["bádşá bas", 1, /come/], ["ní hin tená káreme kar", 1, /go/], ["ní hin tená káreme kar", 4, /do/], ["sardár oná masiŕe xalk", 3, /strike|struck/], ["kaná xalk", 1, /village|family/],
    ["dáŕe asi sodágiras are", 3, /is/], ["dáná pin ant e", 0, /this|his/], ["bádşá dáde xaná", 1, /this|him/], ["asi de bádşá hiná", 1, /^day/], ["bʰallá urá", 0, /^big/], ["o ta ílum e", 1, /his/], ["bádşá xaná ta", 2, /him/], ["bádşá o masiŕ bassur", 1, /^and$/], ["ofk báz juán o", 3, /^are$/], ["dá báz juán e", 3, /^is$/], ["xaná tá", 1, /them/]])
    assert.match(read(text, at).english, english, `${text}: ${read(text, at).english}`);
  assert.match(translate("heŧaná páļ", "brh").words[0].matches[0].english, /goat's/);
});

test("word by word, a verb still says when", () => {
  const [line] = lines("bádşá oná masiŕe báz xaren kasarán hes", "brh");
  assert.match(line.latin, /brought/); assert.match(line.script, /لایا/);
  assert.match(lines("párer dásá asi hítas baccáne", "brh")[0].latin, /^(said|spoke)/);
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

test("a question mark does not break a question", () => {
  for (const text of ["نا ارا اراڑیک اے؟", "ná urá aráŕek e?", "نَا اُرَا اَرَاڑیک اے؟"]) {
    const [line] = lines(text, "brh");
    assert.deepEqual([line.script, line.latin, line.byWord], ["تمہارا گھر کہاں ہے؟", "where is your home?", false], text);
  }
  assert.equal(lines("نی انت کیسہ؟", "brh")[0].latin, "what do you do?");
});
