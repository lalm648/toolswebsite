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

test("before a thing a describing word takes -á (the owner, and the texts)", () => {
  all({
    "the big house": "bʰallá urá", "this big house": "dá bʰallá urá", "my small child": "kaná cuńká cuná", "I saw the big house": "í bʰallá uráe xanáŧ",
    "in the big house": "bʰallá uráŧí", "the big dogs": "bʰallá kucakkák", "the weak man": "nizorá bandaģ",
  });
  all({ "بڑا گھر": "bʰallá urá", "یہ بڑا گھر": "dá bʰallá urá", "چھوٹا بچہ": "cuńká cuná", "سرخ قمیض": "xísunińgá kús" }, "ur");
});

test("a colour is one certain kind, and takes -ińgá", () => {
  all({ "the red shirt": "xísunińgá kús", "the white horse": "píhunińgá hullí", "the black dog came": "monińgá kucak bas" });
  // "Which one?" "The red one."
  all({ "the red one": "xísunińgá", "the black one": "monińgá" });
});

test("the texts' own form stands where they have only that one", () => {
  all({ "the good horse": "juánińgá hullí", "the cold water": "yaxińgá dír" });
});

test("nothing changes after is, beside a, or on words that count", () => {
  all({ "the house is big": "urá bʰallun e", "the shirt is red": "kús xísun e", "a big house": "bʰallo urás", "I saw a big man": "í bʰallo bandaģas xanáŧ", "more water": "battir dír", "two horses": "irá hullí", "big": "bʰallun", "red": "xísun" });
  assert.ok(!/á /.test(said("all houses").replace(/urá.*/, "")));
});
