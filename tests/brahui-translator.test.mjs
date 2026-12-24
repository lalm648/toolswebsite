import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { parseBrahuiEntries } from "../src/lib/data/brahui-lexicon.ts";
import { buildTranslatorData, loadBrahuiEngine, readGloss } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator, latinKey, scriptKey } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings());
const translate = createTranslator(data);
const first = (text, direction) => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? null);

test("every Urdu line reaches a real dictionary word", () => {
  const senses = new Set(data.entries.flatMap((entry) => entry[3].split(/[;,]/).map((sense) => sense.replace(/\(.*?\)|[.!?]/g, "").trim().toLowerCase())));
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
  assert.deepEqual(first("Where is your house?", "en"), ["aráŕe", "e", "ná", "urá"]);
  assert.deepEqual(first("آپ کا نام کیا ہے", "ur"), ["ní", "pin", "ant", "e"]);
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

test("a season is not mistaken for a water spring", () => {
  assert.deepEqual(translate("بہار", "ur").words[0].matches.map((match) => match.latin), ["hatam"]);
});

test("Brahui is found from plain letters, from script, and in inflected forms", () => {
  assert.equal(first("khal", "brh")[0], "xal");
  assert.equal(first("mash", "brh")[0], "maş");
  assert.equal(first("خلق", "brh")[0], "xalk");
  assert.match(translate("xanoŧ", "brh").words[0].matches[0].note, /I, future/);
  assert.equal(translate("kaná ílum", "brh").words.map((word) => word.matches[0].english).join(" "), "my brother");
  assert.equal(translate("kána", "brh").words[0].matches[0].english, "go");
  assert.equal(translate("kana", "brh").words[0].matches[0].english, "my", "without accents, the commoner word");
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

/* The rows stored in the app still carry medial ں and ے, which the engine has since
   learned to write joined (e8929fb, 30abb32). scriptKey folds exactly that
   difference, so anything else that drifts apart still fails. */
test("the translator spells words as the dictionary does, in the corrected script", () => {
  const engine = loadBrahuiEngine(html);
  assert.equal(typeof engine.line, "function");
  const own = new Map(data.entries.map((entry) => [entry[7], entry[1]]));
  const different = parseBrahuiEntries(html).filter((entry) => own.has(entry.id) && scriptKey(own.get(entry.id)) !== scriptKey(entry.script));
  // A speaker respelled these from hađ to hadd; the stored script still shows ڈ.
  assert.deepEqual(different.map((entry) => entry.latin), ["hadd", "hor-hadd"]);
  assert.deepEqual(data.entries.filter((entry) => /ں(?=[\u0620-\u06ff])|ے(?=[\u0620-\u06ff])/.test(entry[1])).map((entry) => entry[0]), []);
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
