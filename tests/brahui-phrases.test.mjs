import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { phrases } from "../src/lib/data/brahui-phrases.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

test("every phrase comes back whole, from English and from Urdu", () => {
  for (const { en, ur, brahui } of phrases) {
    const plain = brahui.map((text) => text.replace(/-/g, ""));
    for (const [texts, direction] of [[en, "en"], [ur, "ur"]]) for (const text of texts) {
      assert.deepEqual(translate(text, direction).words[0].matches.slice(0, plain.length).map((match) => match.latin), plain, text);
      assert.ok(translate(text, direction).words[0].matches[0].script, text);
    }
  }
});

test("capitals, marks and please do not matter, and phrases stand beside other sentences", () => {
  assert.equal(said("Thank you!"), "minnatvár");
  assert.equal(said("please open the door"), "darvázae mal");
  assert.equal(said("How are you? I am fine."), "ní amar us í juán uŧ");
});

test("what the owner typed is what they typed", () => {
  const answers = Object.values(JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"))).map((answer) => answer.a?.trim());
  for (const { typed } of phrases) if (typed) assert.ok(answers.includes(typed), typed);
});

test("the verb goes last in commands", () => {
  all({ "come here": "dáŕe bar", "bring water": "dír hata", "give me water": "kane dír et", "come with me": "kanto bar", "come to our house": "naná uráģá bar", "take the horse": "hullíe haļ", "take the horse and go": "hullíe haļ o hin" });
});

test("and in questions, with the one it is about first", () => {
  all({
    "where are you going": "ní aráŕe kása", "when will you come": "ní harátam baresa", "do you want tea": "ní cá xuása", "what do you want": "ní ant xuása", "what did the king see": "bádşá ant xaná",
    "do you see her": "ní ode xanissa", "who saw you": "der ne xaná", "where is your house": "ná urá aráŕek e", "what is your name": "ná pin ant e",
  });
});

test("words the owner put right", () => {
  all({ "the food is good": "iraģ juán e", "I see the door": "í darvázae xaniva", "I love my mother": "í kaná lummaton mehr keva" });
});
