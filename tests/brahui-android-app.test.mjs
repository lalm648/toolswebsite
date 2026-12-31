import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { APP_DATA_SHAPE, buildAppData } from "../src/lib/data/brahui-app-data.ts";
import { CLIP_REV } from "../src/lib/tools/brahui-sound.ts";
import { takeMoreKeys, takeWordKeys } from "../src/lib/data/brahui-app-keys.ts";
import { known } from "../src/lib/tools/brahui-known.ts";
import { createLookup } from "../src/lib/tools/brahui-lookup.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const site = path.join(root, "public/brahui");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const make = () => buildAppData(
  read("public/brahui/index.html"),
  JSON.parse(readFileSync(path.join(site, readdirSync(site).find((name) => /^lexdetail\./.test(name))), "utf8")),
  JSON.parse(read("brahui-studio/data/decisions.json")),
);
const data = make();
const { words, more } = data;
const hasClip = (key) => existsSync(path.join(site, "audio", `${key}.m4a`));

test("the app and the site mean the same shape of data", () => {
  assert.match(read("brahui-app/src/lib/words.ts"), new RegExp(`const SHAPE = ${APP_DATA_SHAPE};`));
  assert.equal(words.sounds, CLIP_REV);
  // What the app asks before it takes newer words.
  assert.ok(words.rows.length > 5000 && more.translator.entries.length > 5000);
});

test("made twice, it is the same to the letter, so the app does not fetch what it has", () => {
  // Compared as true or false: a report of the difference between two texts this long takes minutes.
  assert.ok(JSON.stringify(make()) === JSON.stringify(data));
});

test("every phrase, number and first word plays without internet, less the few that have no sound", () => {
  const rows = [...words.topics, ...words.first].flatMap((group) => group.rows);
  assert.ok(rows.length > 140);
  const silent = rows.filter((row) => !row[4]);
  assert.ok(silent.length <= 3, silent.map((row) => row[0]).join(", "));
  for (const [latin, , , , audio] of rows) if (audio) assert.ok(hasClip(audio), latin);
});

test("a word's sentences are there, belong to a word of the dictionary, and have their sound", () => {
  const places = new Set(words.rows.map((row) => row[7]));
  let found = 0;
  for (const [at, page] of Object.entries(more.pages)) {
    if (places.has(at)) found++;
    for (const index of page.sentences ?? []) assert.ok(more.sentences[index], at);
  }
  assert.ok(found > 3000, `${found} words with more to show`);
  for (const [latin, , , , audio] of more.sentences) if (audio) assert.ok(hasClip(audio), latin);
  assert.ok(more.pages["badsha-king"].sentences.length >= 3);
});

test("the translator works after the trip through JSON", () => {
  const translate = createTranslator(JSON.parse(JSON.stringify(more.translator)));
  assert.equal(translate("where is your house", "en").words.map((word) => word.matches[0].latin).join(" "), "ná urá aráŕek e");
});

test("with the keys it brings, the app finds the same as the site", () => {
  const asked = [["where is your house", "en"], ["I want to go to the market tomorrow", "en"], ["میں گھر جا رہا ہوں", "ur"], ["kanaa eelum", "brh"], ["نا ارا اراڑیک اے", "brh"], ["khwash", "brh"], ["thing", "en"]];
  const looked = ["happy", "badsha", "گھر", "khaachis", "بادشاہ", "to go", "xuaş"];
  const answers = () => { const [translate, look] = [createTranslator(more.translator), createLookup(words.rows)]; return JSON.stringify([asked.map(([text, from]) => translate(text, from)), looked.map((text) => look(text))]); };
  const before = answers();
  takeWordKeys(words);
  takeMoreKeys(more);
  assert.ok(known.latin.size > 5000 && known.script.size > 5000 && known.urdu.size > 5000 && known.plain.size > 5000 && known.sense.size > 5000);
  assert.ok(answers() === before);
});
