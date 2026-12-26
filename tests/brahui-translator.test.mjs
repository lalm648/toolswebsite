import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { parseBrahuiEntries } from "../src/lib/data/brahui-lexicon.ts";
import { buildTranslatorData, loadBrahuiEngine, readGloss } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { sentenceLines } from "../src/lib/tools/brahui-sentences.ts";
import { createTranslator, latinKey, possessiveOf, scriptKey } from "../src/lib/tools/brahui-translate.ts";
import { withQaf } from "../src/lib/data/brahui-two-spellings.ts";

// Xalk "home, village" is written with qaf, by the owner, and so are its endings.
const spelled = (entry, script) => (entry[7].startsWith("w-xalk") && /خَلق/.test(entry[1]) ? withQaf(script) : script);

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings());
const translate = createTranslator(data);
const first = (text, direction) => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? null);

test("every Urdu line reaches a real dictionary word", () => {
  const senses = new Set(data.entries.flatMap((entry) => entry[3].split(/[;,]/).map((sense) => sense.replace(/\(.*?\)|[.!?]/g, "").trim().toLowerCase())));
  // "to run" is for a verb whose gloss says only "run".
  for (const entry of data.entries) if (entry[2].startsWith("v")) for (const sense of entry[3].split(/[;,]/)) senses.add(`to ${sense.replace(/\(.*?\)|[.!?]/g, "").trim().toLowerCase()}`);
  const dead = data.urdu.filter(([sense, , headword]) => !senses.has(sense.toLowerCase()) || (headword && !data.entries.some((entry) => entry[0] === headword)));
  assert.deepEqual(dead.map(([sense]) => sense), []);
  assert.equal(new Set(data.urdu.map(([sense, , headword]) => `${sense}|${headword}`)).size, data.urdu.length, "no meaning is listed twice");
});

test("words a speaker confirmed come back in both directions", () => {
  for (const [english, urdu, brahui] of [["mother", "ماں", "lumma"], ["father", "باپ", "báva"], ["brother", "بھائی", "ílum"], ["water", "پانی", "dír"], ["head", "سر", "káŧum"], ["blood", "خون", "ditar"], ["fish", "مچھلی", "mací"], ["cat", "بلی", "pişşí"], ["knee", "گھٹنا", "gođ"]]) {
    assert.deepEqual(first(english, "en"), [brahui], english);
    assert.deepEqual(first(urdu, "ur"), [brahui], urdu);
    assert.match(translate(brahui, "brh").words[0].matches[0].english, new RegExp(english), brahui);
  }
});

test("Brahui's own word is offered before a borrowed one", () => {
  const { matches } = translate("fish", "en").words[0];
  assert.deepEqual(matches.map((match) => [match.latin, Boolean(match.borrowedFrom)]), [["mací", false], ["máhí", true]]);
  for (const word of ["head", "stone", "red", "horse", "road"]) {
    const flags = translate(word, "en").words[0].matches.map((match) => Boolean(match.borrowedFrom));
    assert.deepEqual(flags, [...flags].sort(), word);
  }
});

test("a sentence is read word by word and says what it could not find", () => {
  const mixed = translate("the water spaceship", "en");
  assert.deepEqual(mixed.missing, ["spaceship"]);
  assert.deepEqual(mixed.words.map((word) => word.source), ["water", "spaceship"]);
});

test("English and Urdu word forms find the dictionary form", () => {
  for (const [form, base] of [["children", "child"], ["mountains", "mountain"], ["went", "go"], ["laughing", "laugh"], ["cries", "cry"]]) {
    assert.ok(first(form, "en")[0], form);
    assert.ok(first(base, "en")[0], base);
  }
  assert.equal(first("کھاتا", "ur")[0], first("کھانا", "ur")[0]);
});

const said = (text, direction) => first(text, direction).join(" ");

test("possession: ná is your, ní is only ever you", () => {
  const cases = {
    en: {
      "what is your name": "ná pin ant e", "What's your name?": "ná pin ant e", "my name": "kaná pin", "his house": "oná urá", "her mother": "oná lumma",
      "our house": "naná urá", "their house": "oftá urá", "whose house is this": "dá dinná urá e", "this is mine": "dá kaná e", "my own house": "tená urá",
      "my brother's house": "kaná ílumná urá", "the king's daughter": "bádşáná masiŕ", "the name of my brother": "kaná ílumná pin",
      "the children's mother": "zehzádátá lumma", "your father's name": "ná bávaná pin",
    },
    ur: {
      "آپ کا نام کیا ہے": "ná pin ant e", "آپکا نام": "ná pin", "تمہارا نام کیا ہے؟": "ná pin ant e", "تیرا نام": "ná pin", "میرا نام": "kaná pin",
      "اس کا نام": "oná pin", "اس کی ماں": "oná lumma", "ان کا گھر": "oftá urá", "ہمارا گھر": "naná urá", "اپنا گھر": "tená urá",
      "تم لوگوں کا گھر": "numá urá", "یہ کس کا گھر ہے": "dá dinná urá e", "میرے بھائی کا گھر": "kaná ílumná urá", "بادشاہ کی بیٹی": "bádşáná masiŕ",
    },
  };
  for (const [direction, list] of Object.entries(cases)) for (const [text, expected] of Object.entries(list)) assert.equal(said(text, direction), expected, text);
  for (const owner of ["آپ کا", "آپ کی", "آپ کے", "تمہارا", "تمہاری", "تیرے"]) {
    const [word] = translate(`${owner} گھر`, "ur").words;
    assert.deepEqual([word.matches[0].latin, word.source], ["ná", owner]);
  }
});

test("you, her and of are not turned into owners when nobody owns anything", () => {
  assert.equal(first("آپ", "ur")[0], "ní");
  assert.equal(first("you", "en")[0], "ní");
  assert.equal(first("آپ کے لیے", "ur")[0], "nekin", "for you, not your");
  assert.equal(said("I see her", "en"), "í ode xaniva");
  assert.equal(said("some of the water", "en"), "mana dír");
  assert.doesNotMatch(said("گھر کے اوپر کے کمرے", "ur"), /zí(a)?ná/);
});

test("possession reads back into English", () => {
  const back = (text) => translate(text, "brh").words.map((word) => word.matches[0].english.split(/[;,]/)[0]).join(" ");
  assert.equal(back("ná pin ant e"), "your name what is");
  assert.equal(back("oná lumma"), "his or her mother");
  assert.equal(back("bádşáná masiŕ"), "king's daughter");
  assert.equal(back("dinná urá"), "whose home");
});

test("the owner's ending is written as the app's own engine writes it", () => {
  const engine = loadBrahuiEngine(html);
  for (const entry of data.entries.filter((item) => item[2].startsWith("n"))) {
    for (const plural of [false, true]) {
      const [latin, script] = possessiveOf(entry[0], entry[1], plural);
      assert.equal(script, spelled(entry, engine.line(latin, { sukun: false })), latin);
    }
  }
});

test("the rule for -ná and -aná agrees with the published texts", () => {
  const nouns = new Set(Object.keys(data.possessives).filter((key) => key.endsWith("|sg")));
  assert.ok(nouns.size < 60, `${nouns.size} exceptions carried`);
  for (const [word, expected] of [["maş", "maşaná"], ["ílum", "ílumná"], ["urá", "uráná"], ["draxt", "draxtná"], ["huc", "huccaná"]]) {
    assert.equal(data.possessives[`${word}|sg`]?.[0] ?? possessiveOf(word, "")[0], expected);
  }
});

test("is comes last and agrees with who it is about", () => {
  assert.equal(said("where is your house", "en"), "ná urá aráŕek e");
  assert.equal(said("I am a shepherd", "en"), "í şohánas uŧ");
  assert.equal(said("you are my brother", "en"), "ní kaná ílum us");
  assert.equal(said("we are happy", "en"), "nan cúr un");
  assert.equal(said("who are you", "en"), "ní der us");
});

test("text is read a sentence at a time, and gaps are reported, never filled with Urdu", () => {
  const { words, missing } = translate("What is your name? My name is Ahmed.", "en");
  assert.deepEqual(words.filter((word) => word.stop).map((word) => word.stop), ["?", "."]);
  assert.deepEqual(missing, []);
  const urdu = translate("اوپر کے خانے میں اردو لفظ یا جملہ لکھیں اور براہوی لفظ لاطینی اور اردو رسم الخط میں دیکھیں۔ براہوی سے اردو ترجمہ بھی ممکن ہے۔", "ur");
  assert.ok(urdu.missing.includes("جملہ"));
  assert.ok(urdu.words.every((word) => word.matches.every((match) => !/[\u0600-\u06ff]/.test(match.latin))));
  const gap = translate("My name is Ahmed. The computer is good.", "en");
  const lines = sentenceLines(gap, gap.words.map((word) => word.matches[0]), true);
  assert.equal(lines.length, 2);
  assert.ok(lines[0].latin && lines[0].script);
  assert.deepEqual([lines[1].latin, lines[1].script], ["", ""], "a sentence with a gap is not shown as a translation");
});

test("Urdu verbs are found from the forms people type", () => {
  for (const [form, infinitive] of [["لکھیں", "لکھنا"], ["دیکھا", "دیکھنا"], ["کھاتے", "کھانا"], ["پڑھو", "پڑھنا"], ["گئے", "جانا"], ["بیٹھیے", "بیٹھنا"]]) {
    assert.equal(first(form, "ur")[0], first(infinitive, "ur")[0], form);
    assert.ok(first(form, "ur")[0], form);
  }
});

test("a season is not mistaken for a water spring", () => {
  assert.deepEqual(translate("بہار", "ur").words[0].matches.map((match) => match.latin), ["hatam"]);
});

test("Brahui is found from plain letters, from script, and in inflected forms", () => {
  assert.equal(first("khal", "brh")[0], "xal");
  assert.equal(first("mash", "brh")[0], "maş");
  assert.equal(first("خلق", "brh")[0], "xalk");
  assert.match(translate("xanoŧ", "brh").words[0].matches[0].note, /I, future/);
  assert.equal(translate("kaná ílum", "brh").words.map((word) => word.matches[0].english.split(";")[0]).join(" "), "my brother");
  assert.equal(translate("kána", "brh").words[0].matches[0].english, "go");
  assert.equal(translate("kana", "brh").words[0].matches[0].english, "my; mine", "without accents, the commoner word");
  assert.equal(latinKey("tuus"), latinKey("tús"));
  assert.equal(scriptKey("خَلک"), scriptKey("خلق"));
});

test("grammar labels never reach a reader as meanings", () => {
  const shown = [...data.entries.map((entry) => entry[3]), ...data.forms.map((form) => form[2])];
  assert.deepEqual(shown.filter((text) => /\b[A-Z]{2,}\b|[=\d]|; Q$/.test(text)), []);
  assert.equal(readGloss("COP.PRS.3SG"), null);
  assert.deepEqual(readGloss("see-PRS.1SG"), ["see", "I, present"]);
});

test("every Play button has a file behind it", () => {
  const files = new Set(readdirSync(path.join(app, "audio")));
  const broken = data.entries.filter((entry) => entry[6] && !files.has(`${entry[6]}.m4a`));
  assert.deepEqual(broken.map((entry) => entry[0]), []);
  assert.ok(data.entries.filter((entry) => entry[6]).length > 3000);
});

test("the translator spells words exactly as the dictionary does", () => {
  const own = new Map(data.entries.map((entry) => [entry[7], entry[1]]));
  const different = parseBrahuiEntries(html).filter((entry) => own.has(entry.id) && own.get(entry.id) !== entry.script);
  assert.deepEqual(different.map((entry) => entry.latin), []);
});

test("empty, odd and very long input is harmless", () => {
  for (const direction of ["en", "ur", "brh"]) {
    for (const text of ["", "   ", "?!", "constructor", "__proto__", "<b>", "a ".repeat(400)]) assert.doesNotThrow(() => translate(text, direction));
  }
});

test("the page keeps its words out of the script bundle and names both languages", () => {
  const page = readFileSync(path.join(root, "src/app/tools/dictionary/brahui-translator/page.tsx"), "utf8");
  const tool = readFileSync(path.join(root, "src/components/tool/BrahuiTranslatorTool.tsx"), "utf8");
  const metadata = readFileSync(path.join(root, "src/lib/seo/metadata.ts"), "utf8");
  assert.doesNotMatch(page, /"use client"/);
  assert.doesNotMatch(tool, /brahui-translator-data|brahui-urdu|brahui-source/);
  assert.match(metadata, /Brahui Translator: English & Urdu to Brahui \| Webutilia/);
});
