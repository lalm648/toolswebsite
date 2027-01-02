import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { grammarRow, grammarSections, partsOfSpeech } from "../src/lib/data/brahui-grammar.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const answers = readCheckedUrdu(JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8")));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings(), answers);
const translate = createTranslator(data);
const { keys } = JSON.parse(readFileSync(path.join(root, "src/lib/data/brahui-grammar-voice.json"), "utf8"));
const sections = grammarSections(data, translate, keys);
const rows = sections.flatMap(({ tables }) => tables).flatMap((table) => table.rows);
const given = (english) => rows.find((row) => row.english === english);

test("the tenses and persons are the forms on record", () => {
  const expected = {
    "I eat bread": "í iraģ kuneva", "I am eating bread": "í iraģ kunisa uŧ", "I have eaten bread": "í iraģ kuńgunuŧ", "I ate bread": "í iraģ kuńguŧ", "I was eating bread": "í iraģ kunisa assuŧ",
    "I had eaten bread": "í iraģ kuńgusuŧ", "I used to eat bread": "í iraģ kuńguŧa", "I do not eat bread": "í iraģ kumpara", "I did not eat bread": "í iraģ kuntavaŧ", "I will have come": "í sar maroŧ",
    "he / she eats": "o kunek", "you (several people) eat": "num kunere", "they ate": "ofk kuńgur", "my brother's house": "kaná ílumná urá", "come!": "bar", no: "áxá",
  };
  for (const [english, latin] of Object.entries(expected)) assert.equal(given(english).brahui[0][0], latin, english);
  assert.deepEqual(given("I will eat").brahui.map(([latin]) => latin), ["í kuneva", "í kunoŧ"]);
  assert.equal(given("if he comes, I will go").brahui.length, 2);
});

test("what no speaker has read is marked, and what nobody knows is a gap", () => {
  for (const english of ["I was not ill", "I have been eating bread", "I have not eaten bread"]) assert.equal(given(english).check, true, english);
  for (const english of ["I eat", "I have a house", "there is water", "they did not eat"]) assert.equal(given(english).check, false, english);
  assert.deepEqual(rows.filter(({ brahui }) => !brahui.length).map(({ english }) => english), ["I will be eating bread", "I will have eaten bread", "I will have been eating bread"]);
  assert.throws(() => grammarRow("zzz", data, translate), /Nothing on record/);
});

test("every row has script and a sound with a file, and no table says a row twice", () => {
  for (const row of rows.filter(({ brahui }) => brahui.length)) {
    assert.ok(row.brahui.every(([latin, script]) => latin && script), row.english);
    assert.ok(row.audio && existsSync(path.join(app, "audio", `${row.audio}.m4a`)), `${row.english}: run scripts/say-brahui-grammar.mjs`);
  }
  for (const { tables } of sections) for (const { title, rows: list } of tables) assert.equal(new Set(list.map(({ english }) => english)).size, list.length, title);
  for (const [, , , id] of partsOfSpeech) assert.ok(sections.some((section) => section.id === id), id);
});
