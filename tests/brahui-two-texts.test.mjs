import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { numberOf, ordinalOf } from "../src/lib/data/brahui-two-texts.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const translate = createTranslator(buildTranslatorData(html, detail, parseUrduMeanings()));
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

// Barjasteh Delforooz 2020, Tables 3 to 6 and the glossary.
test("was not, are not and had been, for every person", () => {
  all({ "I was not ill": "í nájoŕ allavaŧ", "we are not ill": "nan nájoŕ affan", "I had been ill": "í nájoŕ assusuŧ", "he had not been ill": "o nájoŕ allavesas" });
  all({ "میں بیمار نہیں تھا": "í nájoŕ allavaŧ" }, "ur");
});

test("endings on who and on the pronouns", () => {
  all({ "who did you come with": "ní derton bassus", "to whom did you give the bread": "ní dere iraģe tissus", "he came for them": "o oftekin bas" });
  all({ "تم کس کے ساتھ آئے": "ní derton bassus", "ان کے لیے": "oftekin" }, "ur");
});

test("numbers, in words and in figures", () => {
  all({ "thirty-nine horses": "sí o noh hullí", "39 horses": "sí o noh hullí", "the fortieth day": "cillimíko de", "the twenty-first day": "bíst yakkimíko de" });
  all({ "two came": "iraŧ bas", "one of them came": "oftián asiŧ bas", "two horses": "irá hullí" });
});

test("an ordinal made by the rule is marked as one", () => {
  assert.deepEqual([ordinalOf(40), ordinalOf(30), ordinalOf(101), numberOf(39)], [["cillimíko", true], ["símíko", false], undefined, "sí o noh"]);
  const note = translate("the thirtieth day", "en").words[0].matches[0].note;
  assert.ok(note, "says it is made by rule");
  assert.notEqual(note, translate("the fortieth day", "en").words[0].matches[0].note);
});

test("Brahui with these forms is read", () => {
  assert.equal(translate("í nájoŕ allavaŧ", "brh").words.at(-1).matches[0].latin, "allavaŧ");
  assert.equal(translate("ní derton bassus", "brh").words[1].matches[0].english, "with whom");
});
