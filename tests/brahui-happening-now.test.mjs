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

test("what is happening now is -sá with is", () => {
  all({ "he is coming": "o barsá e", "I am working": "í kárem karsá uŧ", "they are coming": "ofk barsá o", "the king is coming": "bádşá barsá e", "are you going": "ní hinissa us", "he is giving me water": "o kane dír tirsá e", "I am eating bread": "í iraģ kunisa uŧ", "I am going to the city": "í şárá hinissa uŧ" });
});

test("what one does in general is as it was, and is offered beside it", () => {
  all({ "he comes": "o barek", "I work": "í kárem keva" });
  assert.deepEqual(translate("he is coming", "en").words[1].matches.slice(0, 2).map((match) => match.latin), ["barsá e", "barek"]);
});

test("Urdu رہا is the same", () => {
  all({ "وہ آ رہا ہے": "o barsá e", "میں کام کر رہا ہوں": "í kárem karsá uŧ", "میں شہر جا رہا ہوں": "í şárá hinissa uŧ", "وہ آتا ہے": "o barek" }, "ur");
});

test("not, was and phrases stay as they were", () => {
  all({ "he is sleeping": "o xácisá e", "he is not coming": "o bafak", "he was going": "o hinissa as", "where are you going": "ní aráŕe kása" });
});
