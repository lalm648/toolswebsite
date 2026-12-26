import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { sentenceLines } from "../src/lib/tools/brahui-sentences.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

/* Brahui as people write it: endings apart from the word, and vowels spelled as in Urdu. */
const app = new URL("../public/brahui/", import.meta.url);
const read = (name) => readFileSync(new URL(name, app), "utf8");
const translate = createTranslator(buildTranslatorData(read("index.html"), JSON.parse(read(readdirSync(app).find((name) => /^lexdetail\./.test(name)))), parseUrduMeanings(),
  readCheckedUrdu(JSON.parse(readFileSync(new URL("../brahui-studio/data/decisions.json", import.meta.url), "utf8")))));
const first = (text, at = 0) => translate(text, "brh").words[at]?.matches[0];
const line = (text) => { const result = translate(text, "brh"); const [one] = sentenceLines(result, result.words.map((word) => word.matches[0]), false); return [one.script, one.latin]; };

test("an ending written apart belongs to the word before it", () => {
  for (const [text, latin, english] of [["ارا ٹی", "uráŧí", /^in (home|house)/], ["ارا غا", "uráģá", /^to /], ["ارا غان", "uráģán", /^from /], ["کتاب ئس", "kitábas", /^a book/], ["کتاب آک", "kitábák", /books/],
    ["ہلی ء", "hullíe", /^horse/], ["بادشاہ نا مسڑ", "bádşáná", /^king's/]]) {
    const words = translate(text, "brh").words;
    assert.equal(words[0].matches[0]?.latin, latin, text);
    assert.match(words[0].matches[0].english, english, text);
  }
  assert.equal(translate("ارا ٹی", "brh").words.length, 1);
  assert.deepEqual(line("نن ارا ٹی ان"), ["ہم گھر میں ہیں", "we are in the house"]);
  assert.deepEqual(line("کنا ایلم نا ارا"), ["میرے بھائی کا گھر", "my brother's house"]);
});

test("نا after a pronoun or alone is still your", () => {
  assert.equal(first("نا پن انت ے").latin, "ná");
  assert.deepEqual(line("نا پن انت ے"), ["تمہارا نام کیا ہے", "what is your name"]);
});

test("ئے is is, and و is and", () => {
  assert.deepEqual(line("او کنا ایلم ئے"), ["وہ میرا بھائی ہے", "he is my brother"]);
  assert.equal(first("ایلم و لمہ", 1).english, "and");
});

test("the spellings people use for a word the texts write otherwise", () => {
  for (const [text, latin] of [["داسہ", "dásá"], ["اسہ", "asi"], ["بادشاہ", "bádşá"], ["بھاز", "báz"], ["انتئے", "antae"], ["ایرا", "irá"], ["خواجہ", "xuája"], ["ایلوم", "ílum"], ["اللہ", "alláh"], ["خواننگ", "xuánińg"], ["کائک", "káik"]]) assert.equal(first(text)?.latin, latin, text);
  // What is spelled as the texts spell it is not touched.
  for (const [text, latin] of [["ارا", "urá"], ["بھلا", "bʰallá"], ["دے", "de"]]) assert.equal(first(text).latin, latin, text);
});

test("an Urdu word in a Brahui sentence says that it is one, and Urdu is not taken for Brahui", () => {
  const word = first("تعلیم");
  assert.equal(word.english, "education"); assert.match(word.note, /Urdu/);
  for (const text of ["تعلیم ضروری ہے", "وہ بازار سے آیا", "تا کہ"]) assert.equal(translate(text, "ur").read, undefined, text);
});

test("letters that could be several words are read as the texts mean them most", () => {
  for (const [text, at, latin] of [["بادشاہ خوش اس", 2, "as"], ["دا انت مس", 2, "mas"], ["تو نی انت کیسہ", 0, "to"], ["دا جوان ئے", 1, "juán"], ["ارا مسڑ بسر", 0, "irá"], ["کنا ارا بھلو ئے", 1, "urá"], ["او ارا ہنا", 1, "urá"]]) assert.equal(first(text, at)?.latin, latin, text);
  assert.deepEqual(line("دا جوان ئے"), ["یہ اچھا ہے", "this is good"]);
});

test("words of real writing the dictionary does not have", async () => {
  const { realWords } = await import("../src/lib/data/brahui-real-words.ts");
  assert.equal(new Set(realWords.map((word) => word.script)).size, realWords.length, "none is listed twice");
  for (const { script, english, urdu } of realWords) {
    const match = translate(script, "brh").words[0].matches.find((one) => one.english === english);
    assert.ok(match, script); assert.equal(match.urdu, urdu); assert.match(match.note, /real Brahui writing/);
  }
  assert.deepEqual(line("نا ارا غا جلہو"), ["تمہارے گھر کی طرف حملہ", "your to the house attack"]);
  // For reading only: an Urdu or English word is never answered with one.
  for (const [text, direction] of [["گرفتار", "ur"], ["arrested", "en"], ["وفاقی", "ur"]]) assert.ok(!translate(text, direction).words.some((word) => word.matches.some((match) => /real Brahui writing/.test(match.note))), text);
  for (const text of ["وتی", "شمے", "بکن"]) assert.ok(!realWords.some((word) => word.script === text), `${text} is Balochi`);
});

test("انگا written apart belongs to the describing word", () => {
  const words = translate("پیر انگا بندغ", "brh").words;
  assert.equal(words.length, 2); assert.match(words[0].matches[0].english, /old|aged/);
});

test("an ending after a name still says in or from, and shared words are known", () => {
  assert.equal(first("ٹویٹر ٹی", 1)?.english, "in");
  for (const [text, english] of [["وزیراعظم", "prime minister"], ["یعنی", "that is"], ["بھی", "too"]]) { assert.equal(first(text)?.english, english, text); assert.match(first(text).note, /Urdu/); }
});
