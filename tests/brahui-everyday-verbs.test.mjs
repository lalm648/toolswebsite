import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

/* How the source texts say it, beside each. Compared on 26 December 2026. */
const app = new URL("../public/brahui/", import.meta.url);
const read = (name) => readFileSync(new URL(name, app), "utf8");
const translate = createTranslator(buildTranslatorData(read("index.html"), JSON.parse(read(readdirSync(app).find((name) => /^lexdetail\./.test(name)))), parseUrduMeanings(),
  readCheckedUrdu(JSON.parse(readFileSync(new URL("../brahui-studio/data/decisions.json", import.meta.url), "utf8")))));
const say = (text, from = "en") => translate(text, from).words.map((word) => word.matches[0]?.latin ?? "?").join(" ").trim();
const all = (pairs, from) => { for (const [text, brahui] of Object.entries(pairs)) assert.equal(say(text, from), brahui, text); };

test("what was done every day is what one used to do", () => {
  // haŕdeaná páŧ kareka; caŕa bámusná díte safá kareka; oŕá haŕde xáxok bassura.
  all({ "He came here every day": "o dáŕe haŕde bassaka", "I went to school every day": "í iskúlá haŕde hináŧa", "They always worked": "ofk caŕa kárem karera", "He came here": "o dáŕe bas" });
});

test("two commands joined by and", () => {
  all({ "Go and bring water": "hin o dír hata", "Come and sit with me": "bar o kanto túļ", "He said, go and bring water": "o páre hin o dír hata" });
});

test("doing one thing while doing another", () => {
  // đáksarná moná hoģisá páre, she said crying; pʰarissá hináka, she went shivering.
  all({ "She sat crying": "o hoģisá tús", "She came crying": "o hoģisá bas" });
  all({ "وہ روتے ہوئے آیا": "o hoģisá bas" }, "ur");
});

test("hit, shout, leave and come near", () => {
  // bádşá xalk; bandaģák hakkal karer; bádşáná jind bas dúná.
  all({ "I hit him": "í ode xalkuŧ", "She hit her": "o ode xalk", "He shouted": "o hakkal kare", "He stood up and left": "o jik mas o hiná", "The king approached the well": "bádşá dúnaná xuŕká bas" });
  all({ "وہ چلایا": "o hakkal kare" }, "ur");
  assert.doesNotMatch(say("اس نے گاڑی چلائی", "ur"), /hakkal/);
  assert.match(say("I gave her a book"), /^í ode /);
  assert.doesNotMatch(say("I have many friends"), /ílum/);
  assert.equal(say("She came near her mother"), "o tená lummaná xuŕká bas");
  assert.match(say("اس نے گاڑی چلائی", "ur"), /calle/);
});

test("both, and her when she is the one it is done to", () => {
  assert.match(say("Both were laughing"), /^haŕtomá maxxis[aá] assur$/);
  all({ "He threw her under the bed": "o ode kaŧŧaná keraģán biŧe", "I missed you": "í ne sikkáŧ", "He misses me": "o kane sikkik" });
});

test("congratulating, from Urdu", () => {
  all({ "میں نے اسے مبارکباد دی": "í ode mubárakbádí tissuŧ" }, "ur"); // draxt ode mubárakbádí tis
});

test("two brothers: the owner's are first, and the texts' way beside it", () => {
  // The owner, 26 December 2026: both are right. The texts: kaná irá már o; dá bádşáná irá záífa assur.
  const both = (text, from) => { const words = translate(text, from).words; return [words.map((word) => word.matches[0].latin).join(" "), words[0].other?.latin]; };
  assert.deepEqual(both("I have two brothers", "en"), ["kane irá ílum are", "kaná irá ílum o"]);
  assert.deepEqual(both("The king had three sons", "en"), ["bádşáe musi már assaka", "bádşáná musi már assur"]);
  assert.deepEqual(both("میرے دو بھائی ہیں", "ur"), ["kane irá ílum are", "kaná irá ílum o"]);
  assert.deepEqual(both("میرے دو بھائی تھے", "ur"), ["kane irá ílum assaka", "kaná irá ílum assur"]);
  // One person, a thing, and none at all have only the first.
  for (const text of ["I have one brother", "I have a brother", "I have two books", "I have no brother"]) assert.equal(translate(text, "en").words[0].other, undefined, text);
  for (const text of ["kaná irá ílum o", "kane irá ílum are"]) assert.deepEqual(translate(text, "brh").words[0].back, { urdu: "میرے دو بھائی ہیں", english: "I have two brothers" }, text);
});
