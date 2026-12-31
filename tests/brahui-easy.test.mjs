import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { easyLetters, easyNote, sayLetters } from "../src/lib/tools/brahui-easy.ts";
import { latinKey } from "../src/lib/tools/brahui-translate.ts";

const read = (file) => readFileSync(path.resolve(import.meta.dirname, "..", file), "utf8");
const words = JSON.parse(read("src/lib/data/brahui-voice.json")).words;

test("Brahui is spelled as an English, Hindi or Urdu reader says it", () => {
  for (const [stored, easy] of Object.entries({
    xácis: "khaachis", tuģ: "tugh", kaná: "kanaa", báva: "baawa", bádşá: "baadshaa", ílum: "eelum", "kane xuaş e": "kane khwash e",
    "ní bráhuí pása": "nee braahuee paasa", paźmurda: "pazhmurda", iļ: "illh", "kʰaŧŧár": "khattaar", juán: "juwaan", beímán: "be-eemaan",
    agŕí: "aagree", macci: "macchee", "dír-án": "deeraan",
  })) assert.equal(easyLetters(stored), easy);
});

test("a word is also shown in parts, as it is said", () => {
  assert.equal(sayLetters("xácis"), "khaa-chis");
  assert.equal(sayLetters("guđđíko"), "gud-dee-koh");
  assert.equal(sayLetters("kʰaŧŧár"), "k'hat-taar");
});

test("no letter of the source books is left, and no vowel is written three times", () => {
  assert.ok(words.length > 6000);
  for (const word of words) assert.doesNotMatch(easyLetters(word), /[^a-z\s.,?!'’()/-]|([aeiou])\1\1/, word);
});

test("a word typed as it is shown is found", () => {
  assert.deepEqual(words.filter((word) => latinKey(easyLetters(word)) !== latinKey(word) && !/^(agŕí|macci)$/.test(word)), []);
});

test("the app spells every word as the site does", () => {
  const html = read("public/brahui/index.html");
  const code = html.slice(html.indexOf("/* ---------- the easy spelling"), html.indexOf("/* ---------- rows ----------"));
  const app = new Function(`${code}; return { easyLetters, sayLetters };`)();
  for (const word of words) {
    assert.equal(app.easyLetters(word), easyLetters(word));
    assert.equal(app.sayLetters(word), sayLetters(word));
  }
});

test("a note keeps its English and spells its Brahui words", () => {
  assert.equal(easyNote("you, should, from xácińg"), "you, should, from khaaching");
});
