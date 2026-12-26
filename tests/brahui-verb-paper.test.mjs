import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { paperForms, paperVerbs } from "../src/lib/data/brahui-verb-paper.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const html = readFileSync(path.join(app, "index.html"), "utf8");
const translate = createTranslator(buildTranslatorData(html, detail, parseUrduMeanings()));
const said = (text) => translate(text, "en").words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text), expected, text); };

test("our spelling of each form is the word the paper prints", () => {
  const { line } = loadBrahuiEngine(html);
  const letters = (text) => text.normalize("NFC").replace(/[\u064b-\u0655\u0670]/g, "").replace(/\s/g, "");
  for (const [headword, printed] of paperVerbs.map(([latin, , text]) => [latin, text])) assert.equal(letters(line(headword, { sukun: false })), printed, headword);
  for (const [, , , form, printed] of paperForms) assert.equal(letters(line(form, { sukun: false })), printed, form);
});

test("don't and will-not, from the paper's tables", () => {
  all({ "don't come": "bafa", "don't look": "huppa", "don't hold it": "ode topa", "he will hold it": "o ode toro", "he will not say": "o páparo", "he will not take it": "o ode dapparo", "he will not hold it": "o ode toparo" });
  // "Will" is the general form first, as the owner said, and this beside it.
  assert.deepEqual(translate("he will look", "en").words[1].matches.slice(0, 2).map((match) => match.latin), ["hurik", "huro"]);
});

test("fearing, standing and laughing", () => {
  all({ "he stands": "o salik", "you stand": "ní salisa" });
  assert.ok(translate("laugh here", "en").words.some((word) => word.matches[0]?.latin === "max"));
  assert.ok(translate("he fears", "en").words[1].matches.some((match) => match.latin === "xulik"));
});

test("running has a verb of its own, beside the one that was there", () => {
  for (const [text, form] of Object.entries({ "he runs": "dudeńgik", "he ran": "dudeńgá", "he has run": "dudeńgáne", "he had run": "dudeńgásus", "he will run": "dudeńgo", "he does not run": "dudeńgpak" }))
    assert.ok(translate(text, "en").words.some((word) => word.matches.some((match) => match.latin === form)), `${text}: ${form}`);
});

test("bringing, in the past", () => {
  all({ "I brought water": "í dír hesuŧ", "I was bringing water": "í dír hesuŧa", "I had brought water": "í dír hesusuŧ" });
});

test("making someone do it is one verb in Brahui", () => {
  all({ "I made him laugh": "í ode maxfeŧ", "he scared me": "o kane xulífe" });
  // These have the verb on record but not yet this form of it: the verb still comes last and whole.
  assert.equal(said("he made me read"), "o kane xuánife");
  // "Make" stays itself where nobody is made to do anything.
  all({ "he made a house": "o urás joŕ kare" });
});

test("the paper's own sentences come out as it writes them", () => {
  all({ "he ate bread": "o iraģ kuńg", "he drank water": "o dír tińgá", "he wrote a letter": "o ciŧŧías likká", "he read a book": "o kitábas xuáná" });
});
