import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator, someOf } from "../src/lib/tools/brahui-translate.ts";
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

test("a something ends in -as, as the owner says it", () => {
  all({ "I am a shepherd": "í şohánas uŧ", "he bought a horse": "o hullías halk", "I saw a man": "í bandaģas xanáŧ", "he is a king": "o bádşás e", "a horse": "hullías" });
});

test("the something keeps no ending, and bare words stay bare", () => {
  all({ "I see the horse": "í hullíe xaniva", "I drink water": "í dír kaş keva", "I see my horse": "í tená hullíe xaniva" });
});

test("in a, from a, with a: the other ending comes after it", () => {
  all({ "he is in a house": "o uráseŧí e", "he came from a city": "o şáraseán bas", "he came with a friend": `o ${said("a friend")}eton bas`, "he went to a city": "o şáraseá hiná" });
});

test("a describing word takes -o beside it, where the texts have that form", () => {
  all({ "I saw a big man": "í bʰallo bandaģas xanáŧ", "the big man came": "bʰallá bandaģ bas" });
});

test("a king's daughter", () => all({ "a king's daughter came": "bádşásená masiŕ bas" }));

test("Urdu ایک", () => all({ "میں نے ایک گھوڑا دیکھا": "í asi hullías xanáŧ", "وہ ایک گھر میں ہے": "o asi uráseŧí e", "ایک بڑا آدمی آیا": "asi bʰallo bandaģas bas", "میں نے گھوڑا دیکھا": "í hullí xanáŧ" }, "ur"));

test("where is: aráŕek, by the owner's correction", () => {
  all({ "where is your house": "ná urá aráŕek e", "where is the king": "bádşá aráŕek e", "where do you go": "ní aráŕe kása" });
  assert.equal(said("تمہارا گھر کہاں ہے", "ur"), "ná urá aráŕek e");
});

test("the script is written as the app's own engine writes it", () => {
  const engine = loadBrahuiEngine(html);
  for (const entry of data.entries.filter((item) => item[2].startsWith("n"))) for (const kind of [undefined, "in", "to", "from", "with", "for", "give", "whose"]) {
    const [latin, script] = someOf(entry[0], entry[1], kind, data.doubles.includes(entry[0]));
    assert.equal(script, spelled(entry, engine.line(latin, { sukun: false })), latin);
  }
});
