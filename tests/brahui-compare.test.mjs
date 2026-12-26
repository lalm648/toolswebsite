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

test("more than: the other one takes -án, then báz", () => {
  all({
    "he is taller than me": "o kaneán báz buŕz e", "this horse is better than that horse": "dá hullí o hullíán báz juán e",
    "my brother is older than you": "kaná ílum neán báz bʰallun e", "his house is bigger than mine": "oná urá kaná uráģán báz bʰallun e", "he is not better than you": "o neán báz juán af",
    "she is more beautiful than her sister": "o tená íŕán báz zebal e", "bigger": "báz bʰallun",
    "today is colder than yesterday": "aeno daroán báz yax e", "my books are better than yours": "kaná kitábák ná kitábátián báz juán o",
  });
});

test("the most: kullán, as the texts write it", () => {
  all({ "he is the best": "o kullán juán e", "she is the most beautiful": "o kullán zebal e", "who is the best": "kullán juán der e" });
  // Before the thing itself the describing word has its -á: kull-án bʰallá ... sáhdár.
  all({ "the biggest house": "kullán bʰallá urá", "the best horse": "kullán juánińgá hullí", "the tallest girl came": "kullán buŕzá masiŕ bas" });
});

test("the same from Urdu", () => {
  all({ "وہ سب سے اچھا ہے": "o kullán juán e", "یہ اس سے بہتر ہے": "dá oŕán báz juán e", "بہترین": "kullán juán", "سب سے خوبصورت لڑکی": "kullán zebalá masiŕ", "وہ مجھ سے بڑا ہے": "o kaneán bʰallun e", "وہ مجھ سے زیادہ بڑا ہے": "o kaneán báz bʰallun e" }, "ur");
});

test("words that only look like it stay what they are", () => {
  all({ "water": "dír", "more water": "battir dír", "he came from the city": "o şárán bas" });
  assert.equal(said("brother"), "ílum");
  assert.equal(translate("runner", "en").words[0].matches[0].latin, "dudeńgok");
  for (const word of translate("he is taller than me", "en").words) assert.doesNotMatch(word.source, /#/);
});
