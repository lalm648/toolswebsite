/*
  The owner, 26 December 2026: show both ways of saying "if", the one without aga first.
  Without it the condition is in the past, and guŕá follows: o bas guŕá í káva. The texts
  and Ali & Kobayashi, "Asyndetic Conditional Clauses in Brahui", have the same; there "is"
  becomes mas: bádşás mas "if he is a king".
*/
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
const both = (text, direction = "en") => { const { words } = translate(text, direction); return [words.map((word) => word.matches[0]?.latin ?? "?").join(" "), words[0].other?.latin]; };

test("without aga first, and with aga beside it", () => {
  for (const [text, expected] of Object.entries({
    "if he comes, I will go": ["o bas guŕá í káva", "aga o barek í káva"],
    "if he comes they will go": ["o bas guŕá ofk kára", "aga o barek ofk kára"],
    "if you eat bread I will go": ["ní iraģ kuńgus guŕá í káva", "aga ní iraģ kunesa í káva"],
    "if he does not come I will go": ["o batav guŕá í káva", "aga o bafak í káva"],
    "if he is sick I will go": ["o nájoŕ mas guŕá í káva", "aga o nájoŕ e í káva"],
    "I will go if he comes": ["o bas guŕá í káva", "í káva aga o barek"],
    "if I had come he would have gone": ["í barosuŧ guŕá o hinosus", "aga í barosuŧ o hinosus"],
  })) assert.deepEqual(both(text), expected, text);
});

test("the same from Urdu", () => {
  for (const [text, expected] of Object.entries({
    "اگر وہ آئے گا تو ہم جائیں گے": ["o bas guŕá nan kána", "aga o barek to nan kána"],
    "اگر وہ نہیں آیا تو میں جاؤں گا": ["o batav guŕá í káva", "aga o batav to í káva"],
    "اگر وہ بیمار ہے تو میں جاؤں گا": ["o nájoŕ mas guŕá í káva", "aga o nájoŕ e to í káva"],
  })) assert.deepEqual(both(text, "ur"), expected, text);
  assert.equal(both("اگر وہ آئے تو میں جاؤں گا", "ur")[0], "o bas guŕá í káva");
});

test("both are written in the script too, and the past form says why it is there", () => {
  const { words } = translate("if he comes they will go", "en");
  assert.match(words[0].other.script, /^اَگہ /);
  assert.match(words.find((word) => word.matches[0].latin === "bas").matches[0].note, /if/);
});

test("one way only where the other is not known, or nothing follows", () => {
  for (const text of ["if", "if he comes", "he comes and I go", "as if both were trembling", "if I have bread I will go", "if he dies how will I live"]) assert.equal(both(text)[1], undefined, text);
  assert.ok(both("if I have bread I will go")[0].startsWith("aga"));
});
