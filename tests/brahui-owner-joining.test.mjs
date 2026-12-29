/* The owner's answers to the 96 grammar questions, 26 December 2026 (brahui-studio/grammar.mjs). */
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

test("the word the owner chose comes first", () => {
  all({
    or: "yá", but: "vale", if: "aga", because: "antae ki", then: "guŕá", "so that": "tá ki", otherwise: "na to", neither: "na", nor: "na", until: "tán ki", "as soon as": "amar ki",
    therefore: "handá xátirán", "for this reason": "handá xátirán", like: "bár", "as if": "bár", only: "bíra", maybe: "navá", perhaps: "navá", what: "ant", who: "der", whose: "dinná", how: "amar",
    on: "zíá", above: "zíá", under: "keraģán", below: "keraģán", "in front": "moná", behind: "padí", between: "niyámaŧí", near: "xuŕk", far: "mur", without: "bedis", "instead of": "jágaģá",
    now: "dásá", before: "must", after: "pad", "until now": "dáskán", never: "asul", sometimes: "vaxtvaxt", again: "valdá", quickly: "zú", suddenly: "nágumán", very: "báz", less: "kam", everyone: "harkas", "well done": "şábáş",
  });
  all({ جیسے: "bár", اوپر: "zíá", نیچے: "keraģán", سامنے: "moná", پیچھے: "padí", بغیر: "bedis", اچانک: "nágumán", کم: "kam", شاباش: "şábáş", شاید: "navá", ورنہ: "na to" }, "ur");
});

test("where the owner said all are right, the others are still offered", () => {
  const offered = (word) => translate(word, "en").words[0].matches.map((match) => match.latin);
  for (const [word, others] of Object.entries({ but: ["maga"], until: ["tán kin"], which: ["ará", "harád", "arád"], always: ["caŕa", "yakká", "sánda"], other: ["pen", "elo"], hey: ["aŕe", "ae"], wow: ["oho"], ouch: ["uff", "abboe"], nobody: ["kas"] })) {
    for (const other of others) assert.ok(offered(word).includes(other), `${word}: ${other} in ${offered(word)}`);
  }
});

test("under, above, in front, behind, between, near and instead stand after the thing, which takes -ná", () => {
  all({
    "under the tree": "draxtná keraģán", "the cat is under the tree": "pişşí draxtná keraģán e", "he sat under the tree": "o draxtná keraģán tús", "in front of the house": "uráná moná", "he is in front of the house": "o uráná moná e",
    "behind the house": "uráná padí", "near the house": "uráná xuŕká", "between the houses": "urátá niyámaŧí", "instead of me": "kaná jágaģá", "about you": "ná báravaŧ", "under the king's house": "bádşáná uráná keraģán", "inside the house": "uráná tahŧí",
  });
});

test("before, after, like, without and far from stand after it too, and it takes -án", () => {
  all({
    "after evening": "şámán pad", "before evening": "şámán must", "after the wedding": "barámán pad", "without water": "dírán bedis", "tea without milk": "cá páļán bedis", "far from the city": "şárán mur",
    "he is outside the house": "o uráģán peşan e", "like a flower": "pʰullaseán bár", "he eats like a dog": "o kucakkaseán bár kunek", "after me": "kaneán pad", "he came after evening": "o şámán pad bas",
  });
});

test("before a whole sentence nothing moves, and I like is still the verb", () => {
  assert.ok(said("before the king came").startsWith("must"));
  assert.ok(said("after he came").startsWith("pad"));
  assert.ok(!said("I like bread").includes("bár"));
  all({ "he is in the house": "o uráŧí e", "he sat on the horse": "o hullíá tús" });
});

test("I was coming, at that moment, is not I used to come", () => {
  all({ "I was coming": "í barsá assuŧ", "I used to come": "í bassuŧa" });
  assert.equal(said("میں آ رہا تھا", "ur"), "í barsá assuŧ");
  assert.equal(said("میں آتا تھا", "ur"), "í bassuŧa");
  assert.ok(translate("I was coming", "en").words[1].matches.some((match) => match.latin === "bassuŧa"), "the texts' way stays beside it");
});

test("on alone is zíá, but put on and go on are not; as if before a sentence is dun ki", () => {
  assert.ok(!said("many years will go on").includes("zíá"));
  assert.ok(said("as if both were trembling").startsWith("dun ki"));
  assert.ok(!said("both the black and white horses").startsWith("xísun o"));
});

test("until evening is an ending, until he comes is tán ki", () => {
  all({ "until evening": "şámiskán", "until midnight": "nannemaiskán" });
  assert.equal(translate("until evening", "en").words[0].matches[0].script, "شَامِسکَان");
  assert.ok(said("wait until he comes").includes("tán ki"));
});

test("never goes with a verb that says not", () => {
  all({ "he never comes": "o asul bafak", "I never came": "í asul batavaŧ" });
});

test("a command goes on after otherwise, so and until", () => {
  all({ "go otherwise he will come": "hin na to o barek", "come so that he hears": "bar tá ki o binek" });
});

test("I came to eat: what one comes or goes for takes -kin", () => {
  all({ "I came to eat": "í kunińgkin bassuŧ", "he went to sleep": "o xácińgkin hiná", "I want to eat": "í kunińg xuáva", "I can eat": "í kunińg keva" });
});

test("sentences the owner wrote", () => {
  all({
    "if he comes, I will go": "o bas guŕá í káva", "even if I die": "kahev ham", "although he is sick, he came": "o bímár e ham bas", "both you and I": "í o ní haŕtomák", "I will have come": "í sar maroŧ",
    "having eaten, he went": "o kuńgak hiná", "the one who eats": "kunoká", "the one who reads": "xuánoká", "neither you nor I": "na ní na í",
  });
  all({ "چاہے میں مر جاؤں": "kahev ham", "حالانکہ وہ بیمار ہے، وہ آیا": "o bímár e ham bas", "کھانے والا": "kunoká", "وہ کھا کر گیا": "o kuńgak hiná" }, "ur");
});

test("although goes after its own part, as ham", () => {
  all({ "although he is thirsty he went": `o ${said("thirsty")} e ham hiná` });
});
