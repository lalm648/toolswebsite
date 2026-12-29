import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { conjugate } from "../src/lib/tools/brahui-conjugate.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
const said = (text) => translate(text, "en").words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text), expected, text); };
const offered = (text, form) => assert.ok(translate(text, "en").words.some((word) => word.matches.some((match) => match.latin === form)), `${text}: ${form}`);

test("the endings, as Bray and the texts have them", () => {
  const place = conjugate({ future: "tix", not: "tixp", imperative: "tix" });
  assert.equal(["1SG", "2SG", "3SG", "1PL", "2PL", "3PL"].map((who) => place[`PCOND.${who}`]).join(" "), "tixosuŧ tixosus tixosus tixosun tixosure tixosur");
  assert.equal(place["NEG.PCOND.1SG"], "tixparosuŧ");
  assert.equal(place["IMP.PL"], "tixbo");
  assert.equal(place["NEG.IMP.PL"], "tixpabo");
  assert.equal(conjugate({ imperative: "hin" })["IMP.PL"], "himbo", "n before b is m");
  assert.equal(conjugate({ imperative: "cikka" })["IMP.PL"], "cikkabo", "the texts, not Bray's cikkibo");
  assert.equal(conjugate({ imperative: "haļ" })["IMP.PL"], "halbo");
});

test("would have, and if I had", () => {
  all({ "I would have done the work": "í káreme karosuŧ", "he would have come": "o barosus" });
  assert.equal(translate("if he had come I would have gone", "en").words.map((word) => word.matches[0]?.latin).join(" "), "o barosus guŕá í hinosuŧ");
  assert.equal(translate("if you had worked you would have won", "en").words.at(-2).matches[0].latin, "ní");
  assert.equal(translate("وہ آیا ہوتا", "ur").words.map((word) => word.matches[0]?.latin).join(" "), "o barosus");
  // "Would go" is the form for what used to be, as in Ahmadzai's í ode xalkuŧa.
  all({ "I would go": "í hináŧa" });
});

test("telling several people", () => {
  all({ "come here all of you": "dáŕe babo", "don't go all of you": "himpabo", "give water all of you": "dír etbo", "sit down all of you": "túlbo", "sit down": "túļ" });
  // Said to one, with the other beside it.
  assert.equal(translate("give me water", "en").words.at(-1).matches[0].latin, "et");
  offered("give me water", "etbo");
});

test("the one who does it", () => {
  all({ "reader": "xuánok" });
  offered("sleeper", "xácok");
  assert.notEqual(said("water"), "?");
  assert.ok(!translate("water", "en").words[0].matches.some((match) => /ok$/.test(match.latin) && /who does it/.test(match.note)));
});

test("should have", () => {
  all({ "he should have read": "o báyad xuánáka", "he should not have read": "o báyad xuánitavaka", "he should read": "o xuáne" });
});

test("making someone do it, for nearly every verb", () => {
  all({ "he made me eat": "o kane kunife", "I made him sleep": "í ode xácifeŧ", "she made me cry": "o kane hoģife", "he made his horse run": "o tená hullíe dudefe", "don't make him cry": "ode hoģifpa" });
  // What the books have already is not replaced, and clean is still an adjective here.
  all({ "I made him laugh": "í ode maxfeŧ", "he made me clean": "o kane safá joŕ kare" });
});

test("Jhalawan's own will not", () => {
  offered("I will not do it", "karofaŧ");
  assert.notEqual(translate("I will not do it", "en").words.at(-1).matches[0].latin, "karofaŧ");
});
