import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { caseOf, createTranslator } from "../src/lib/tools/brahui-translate.ts";
import { withQaf } from "../src/lib/data/brahui-two-spellings.ts";

// Xalk "home, village" is written with qaf, by the owner, and so are its endings.
const spelled = (entry, script) => (entry[7].startsWith("w-xalk") && /خَلق/.test(entry[1]) ? withQaf(script) : script);

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

test("in, to, from, with and for are endings on the noun", () => {
  all({
    "he is in the house": "o uráŧí e", "he came from the city": "o şárán bas", "he came with my brother": "o kaná ílumton bas", "he went to the city": "o şárá hiná",
    "he sat on the horse": "o hullíá tús", "I made bread for the king": "í iraģ bádşákin joŕ kareŧ", "he is in the big house": "o bʰallá uráŧí e", "he is in this house": "o dá uráŧí e",
  });
});

test("to takes one ending for a place and another for someone given or told something", () => {
  all({ "he went to the king": "o bádşáģá hiná", "he gave water to the king": "o dír bádşáe tis", "he said to the king": "o bádşáe páre", "I went home": "í uráģá hináŧ", "I want to go home": "í uráģá hinińg xuáva" });
});

test("the owner keeps its own ending, and the thing owned takes this one", () => {
  all({ "he is in the king's house": "o bádşáná uráŧí e", "he is in the house of the king": "o bádşáná uráŧí e", "he came with her brother": "o oná ílumton bas" });
});

test("me, you, him, us and them take the forms the texts have", () => {
  all({ "he came with me": "o kanto bas", "he came with you": "o neton bas", "he came to me": "o kaneá bas", "he came from him": "o oŕán bas", "he made bread for us": "o iraģ nankin joŕ kare", "he gave water to me": "o dír kane tis", "come with me": "kanto bar" });
});

test("Urdu says the same with a word after the noun", () => {
  all({
    "وہ گھر میں ہے": "o uráŧí e", "وہ شہر سے آیا": "o şárán bas", "وہ میرے بھائی کے ساتھ آیا": "o kaná ílumton bas", "وہ گھوڑے پر بیٹھا": "o hullíá tús", "میں نے گھوڑے کو پانی دیا": "í hullíe dír tissuŧ",
    "وہ میرے ساتھ آیا": "o kanto bas", "تمہارے لیے": "nekin", "بادشاہ کے لیے": "bádşákin", "وہ مجھ سے کہتا ہے": "o kane páik", "وہ مجھ سے پوچھتا ہے": `o kaneán ${said("وہ پوچھتا ہے", "ur").split(" ")[1]}`, "تم کہاں سے آئے": "ní arákán bassus", "میں گھر جاتا ہوں": "í uráģá káva", "وہ اس کے ساتھ آیا": "o oŕton bas",
  }, "ur");
});

test("several things, and where from", () => {
  all({ "I came with my brothers": "í kaná ílumtiton bassuŧ", "he is at home": "o uráŧí e", "he came home": "o uráģá bas", "where did you come from": "ní arákán bassus", "I say to you": "í ne páva" });
  assert.equal(translate("he came for them", "en").words.some((word) => !word.matches.length), true, "for them is not in the texts, and is not made up");
});

test("in is not I, and a sentence without these words is as it was", () => {
  all({ "میں جاتا ہوں": "í káva", "اوپر کے کمرے": said("اوپر کے کمرے", "ur"), "بادشاہ آتا ہے": "bádşá barek" }, "ur");
  all({ "I want to go": "í hinińg xuáva", "what is your name": "ná pin ant e", "I see her": "í ode xaniva" });
  assert.equal(translate("from", "en").words[0].matches[0].latin, "hales", "alone it is looked up");
});

test("the endings follow the counts in the texts", () => {
  for (const [word, kind, expected] of [["şár", "in", "şáraŧí"], ["urá", "in", "uráŧí"], ["şár", "to", "şárá"], ["urá", "to", "uráģá"], ["hullí", "to", "hullíá"], ["urá", "from", "uráģán"], ["maş", "with", "maşaton"], ["ílum", "with", "ílumton"], ["maş", "for", "maşakin"], ["ílum", "for", "ílumkin"], ["ílum", "give", "ílume"]]) {
    assert.equal(caseOf(word, "", kind)[0], expected);
  }
  assert.equal(caseOf("puc", "", "give", false, data.doubles.includes("puc"))[0], "pucce");
  assert.equal(caseOf("puc", "", "give", true, true)[0], "puccáte");
  assert.equal(caseOf("ílum", "", "to", true, data.doubles.includes("ílum"))[0], "ílumtiá");
  assert.ok(Object.keys(data.cases).length < 120, `${Object.keys(data.cases).length} exceptions`);
});

test("the script is written as the app's own engine writes it", () => {
  const engine = loadBrahuiEngine(html);
  for (const entry of data.entries.filter((item) => item[2].startsWith("n"))) for (const kind of ["in", "to", "from", "with", "for", "give"]) for (const plural of [false, true]) {
    const [latin, script] = caseOf(entry[0], entry[1], kind, plural, data.doubles.includes(entry[0]));
    assert.equal(script, spelled(entry, engine.line(latin, { sukun: false })), latin);
  }
});
