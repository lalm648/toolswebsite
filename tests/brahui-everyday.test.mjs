/*
  Everyday English, put into words the translator can take apart. Every Brahui form here is
  from the texts, the owner or Bray's grammar (1909); English synonyms are only English.
*/
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { similarVerbs, similarWords } from "../src/lib/data/brahui-similar.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };
const same = (pairs) => { for (const [one, other] of pairs) { assert.equal(said(one), said(other), one); assert.ok(!said(one).includes("?"), one); } };

test("a synonym leads to a word the dictionary has, and never stands over the dictionary's own", () => {
  const known = new Set(data.entries.flatMap((entry) => entry[3].split(/[;,]/).map((sense) => sense.trim().toLowerCase().replace(/^to /, ""))).concat(Object.keys(data.little)));
  for (const [word, sense] of Object.entries({ ...similarWords, ...similarVerbs })) assert.ok(known.has(sense.toLowerCase()), `${word}: ${sense}`);
  same([["tale", "story"], ["huge", "big"], ["he responded", "he answered"], ["a huge house", "a big house"], ["he purchased a horse", "he bought a horse"]]);
});

test("what is not the same thing stays a gap", () => {
  for (const word of ["zebra", "computer"]) assert.equal(translate(word, "en").words[0].matches.length, 0, word);
});

test("come out, take off, look for: two English words, one verb", () => {
  same([["he came out", "he emerged"], ["he fell down", "he fell"], ["he went back", "he returned"], ["I am looking for my brother", "I am searching my brother"]]);
  assert.ok(!said("he took off his shoes").includes("?"));
  assert.equal(said("he took his shoes off"), said("he took off his shoes"));
});

test("get and become with a describing word", () => { same([["he got tired", "he became tired"], ["I am getting old", "I am becoming old"]]); });

test("afraid of is a verb, and it is from someone", () => {
  all({ "I am afraid": "í xuliva", "he is afraid of the king": "o bádşáán xulik", "he was afraid": "o xulís" });
});

test("may and might: navá, and the form for what is not certain", () => {
  all({ "he may come": "navá o bare", "he might go": "navá o káe" });
});

test("let us go", () => { all({ "let's eat bread": "iraģ kunen", "let us eat bread": "iraģ kunen" }); });

test("nobody and nothing go with a verb that says not", () => {
  all({ "nobody came": "kas batav", "no one came": "kas batav" });
  assert.match(said("he ate nothing"), /^o hic\S* kuntav$/);
});

test("even, any, a few", () => {
  all({ "even the king came": "bádşá ham bas", "a few people came": said("some people came") });
  assert.equal(said("I do not have any bread"), said("I have no bread"));
});

test("out of, upon, among, towards, because of, beside", () => {
  all({
    "he came out of the house": "o uráģán peş tammá", "he sat upon the horse": "o hullíá tús", "among the houses": "urátá niyámaŧí", "towards the city": "şáraná páraģá", "beside the river": "daryáná baģalá",
    "because of the king": "bádşáná savabbán",
  });
});

test("able to and going to", () => { same([["he is able to read", "he can read"], ["I am going to eat bread", "I will eat bread"], ["I need to go", "I have to go"]]); });

test("a name at the start of a sentence is a name", () => {
  all({ "Ali came": "Ali bas" });
  assert.ok(said("Ahmed is my brother").startsWith("Ahmed"));
  assert.equal(translate("Eagle came", "en").words[0].matches.length, 0, "an English word is not a name");
  all({ "Bhárán came": "Bhárán bas" });
});

test("the days, nights and years around today, from Bray §393", () => {
  all({ tonight: "begái", "last night": "isto", "this year": "enaxo", "last year": "xado", "next year": "losál", "day before yesterday": "mulxudo", "day after tomorrow": "palme", everywhere: "hastín", still: "anná" });
  all({ "he came last year": "o xado bas", "either tea or water": "yá cá yá dír" });
  all({ "اس سال": "enaxo", "پچھلے سال": "xado", "اگلے سال": "losál" }, "ur");
});

test("a sentence the texts have is given as they have it, and ours stands beside it", () => {
  const [english, latin] = data.phrases.find(([text]) => /^[A-Z][a-z ,]+\.$/.test(text) && text.split(" ").length === 4);
  const { words } = translate(english, "en");
  assert.equal(words[0].matches[0].latin, latin.replace(/[.?!]+$/, ""));
  assert.ok(words[0].other === undefined || words[0].other.note === "Word by word");
  assert.match(words[0].matches[0].note, /text/);
});

test("I need: kane … bakár e, as the texts have it", () => {
  all({ "I need money": "kane zar bakár e", "he needs bread": "ode iraģ bakár e", "the king needs a horse": "bádşáe hullías bakár e", "I do not need water": "kane dír bakár af", "we needed water": "nane dír bakár as" });
});

test("there is no, there was no", () => {
  all({ "there is no water in the well": "dúnaŧí dír af", "there was no water": "dír allav" });
  assert.ok(!said("there is water in the well").includes("af"));
});

test("who and which after a thing: hamo … ki, Bray §§425–429", () => {
  all({
    "the girl who came is my sister": "hamo masiŕ ki bas kaná íŕ e", "the horse that I bought died": "hamo hullí ki í halkuŧ kask", "I know the man who came": "í hamo bandaģe cáva ki bas",
    "the people who came went back": "hamo ulus ki bassur haŕseńgár",
  });
  assert.equal(said("he said that he is sick"), "o páre ki o nájoŕ e");
});

test("a pain is in the hand", () => { all({ "my hand hurts": "kaná dúŧí xaļ e", "my head hurts": "kaná káŧumaŧí xaļ e" }); });

test("it is cold: nobody is cold there, so no dá", () => {
  all({ "it is raining today": "aeno pʰir karsá e", "it is cold tonight": "begái yax e", "it rained": "pʰir kare", "the wind is blowing": "taho cʰikkisá e" });
  assert.ok(said("it is my book").startsWith("dá"));
});

test("a town takes its endings, and is written in the script where its name is known", () => {
  all({ "I live in Quetta": "í Quettaŧí raheńgiva", "he came from Kabul": "o Kabulán bas" });
  assert.match(translate("I live in Quetta", "en").words[1].matches[0].script, /^کوئٹ/);
});

test("his own horse is tená, somebody else's is not (Bray §120)", () => {
  all({ "he sold his horse": "o tená hullíe bahá kare", "I love my mother": "í tená lummaton mehr keva", "the king sold his horse": "bádşá tená hullíe bahá kare", "he sold my horse": "o kaná hullíe bahá kare", "his brother came": "oná ílum bas" });
});

test("what somebody said is a sentence of its own", () => {
  all({ 'He said, "Come here!"': "o páre dáŕe bar", "in the morning": "sobaná", "I will come in the evening": "í şáme bareva", "he came at night": "o nanikán bas" });
});

test("which road, how much is it: the question word stays with its thing", () => {
  all({ "which road goes to the village": "ará kasar álumá káik", "how much is this shirt": "dá kús axxas e", "how many people came": "aŧ ulus bassur" });
});

test("I know where he lives: the question is inside", () => {
  all({ "I know where he lives": "í cáva o aráŕe raheńgik", "tell me who came": "kane binif der bas" });
});

test("the man I saw, with no word for that", () => { all({ "this is the man I saw": "dá hamo bandaģ e ki í xanáŧ", "the goat he bought died": "hamo heŧ ki o halk kask" }); });

test("must not, have been waiting, and your own hands", () => {
  all({ "you must not go": "ní himpes", "wash your hands": "tená dúte sil", "go to your mother": "tená lummaģá hin", "it is too late": "báz leŧ e", "I read the letter but he did not come": "í ciŧŧíe xuánáŧ vale o batav" });
  assert.equal(said("I have been reading"), said("I am reading"));
});

test("an English verb with only a noun in the dictionary is a gap, not that noun", () => {
  const doubt = translate("I doubt him", "en").words.find((word) => word.source === "doubt").matches;
  assert.ok(doubt.every((match) => match.english.startsWith("to ")), "never the noun");
});

test("the verb the texts use most for it comes first", () => { all({ "he thought": "o socá", "he arrived": "o sar mas", "he cut the bread": "o iraģe taŕe" }); });

test("the same from Urdu", () => {
  all({
    "میرے پاس پیسے نہیں ہیں": "kanto zar af", "مجھے پیسے چاہیے": "kane zar bakár e", "میرے دو بھائی ہیں": "kane irá ílum are", "کوئی نہیں آیا": "kas batav", "وہ لڑکی جو آئی میری بہن ہے": "hamo masiŕ ki bas kaná íŕ e",
    "شام کے بعد": "şámán pad", "بچے کھیل رہے ہیں": "zehzád guází karsá o", "میرا نام علی ہے": "kaná pin Ali e", "میں کوئٹہ میں رہتا ہوں": "í Quettaŧí raheńgiva", "کنویں میں پانی نہیں ہے": "dúnaŧí dír af",
    "میں براہوی سیکھنا چاہتا ہوں": "í bráhuí yát kannińg xuáva", "میں ماں سے پیار کرتا ہوں": "í lummaton mehr keva",
  }, "ur");
});

test("flour and Urdu, as the owner gave them on 30 December", () => {
  all({ "flour": "nut", "dough": "nut", "Urdu": "urdú", "in Urdu": "urdúŧí" });
  all({ "آٹا": "nut", "اردو": "urdú", "اردو سے": "urdúán" }, "ur");
});
