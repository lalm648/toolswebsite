import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator, urduForWord } from "../src/lib/tools/brahui-translate.ts";

/* What the source texts settle, read against them on 26 December 2026. */
const app = new URL("../public/brahui/", import.meta.url);
const read = (name) => readFileSync(new URL(name, app), "utf8");
const data = buildTranslatorData(read("index.html"), JSON.parse(read(readdirSync(app).find((name) => /^lexdetail\./.test(name)))), parseUrduMeanings(),
  readCheckedUrdu(JSON.parse(readFileSync(new URL("../brahui-studio/data/decisions.json", import.meta.url), "utf8"))));
const translate = createTranslator(data);
const say = (text, from) => translate(text, from).words.map((word) => word.matches[0]?.latin ?? "?").join(" ").trim();
const urduOf = (latin, english) => {
  const entry = data.entries.find((item) => item[0] === latin && item[3].includes(english));
  assert.ok(entry, `${latin} is in the dictionary`);
  return urduForWord(data.urdu, entry[0], entry[2], entry[3]).flat();
};

test("a word's Urdu is the sense the texts use it in, not another sense of the English", () => {
  // dobí istirí-ton: the washer has a clothes iron. mafád is "his own interest". Ádil hunts, he plays no game.
  for (const [latin, english, urdu, never] of [["istirí", "iron", "استری", "لوہا"], ["mafád", "interest", "مفاد", "دلچسپی"], ["şikár", "game", "شکار", "کھیل"],
    ["raeşá", "kind", "مہربان", "قسم"], ["pír", "temple", "مزار", "کنپٹی"], ["nilláí", "plain", "سادہ", "میدان"], ["áfáx", "sense", "ہوش", "سمجھ"],
    ["jan", "procession", "بارات", "جلوس"], ["hírvan", "cocaine", "ہیروئن", "کوکین"], ["tanxá", "wages", "تنخواہ", "مزدوری"], ["duá", "prayer", "دعا", "نماز"], ["numáz", "prayer", "نماز", "دعا"]]) {
    const found = urduOf(latin, english);
    assert.equal(found[0], urdu, latin);
    assert.ok(!found.includes(never), `${latin} is not ${never}`);
  }
});

test("a verb that does it to something is not the one where it happens by itself", () => {
  for (const [latin, english, urdu, never] of [["huşińg", "burn", "جلانا", "جلنا"], ["huşińging", "burnt", "جلنا", "جلانا"], ["ŧúhińg", "wake", "جگانا", "جاگنا"], ["şurú mannińg", "start", "شروع ہونا", "شروع کرنا"],
    ["pinnińg", "break", "ٹوٹنا", "توڑنا"], ["pirģińg", "break", "توڑنا", "ٹوٹنا"], ["salińg", "stop", "رکنا", "روکنا"], ["ŧańging", "hang", "لٹکانا", "لٹکنا"]]) {
    const found = urduOf(latin, english);
    assert.ok(found.includes(urdu), `${latin} is ${urdu}`);
    assert.ok(!found.includes(never), `${latin} is not ${never}`);
  }
});

test("Urdu sentences take the verb that fits", () => {
  assert.equal(say("کام شروع ہوا", "ur"), "kárem şurú mas");
  assert.equal(say("وہ جاگ گیا", "ur"), "o samá kare");
  assert.equal(say("گاڑی رک گئی", "ur"), "gáđí salís");
  assert.equal(say("نماز پڑھو", "ur"), "numáz ka");
  assert.equal(say("وہ نماز پڑھ رہا ہے", "ur"), "o numáz karsá e");
  assert.equal(say("یہ آدمی برا ہے", "ur"), "dá bandaģ xaráb e");
});

test("English sentences take the word the texts take", () => {
  assert.equal(say("Sir, who are you?", "en"), "xuája ní der us");
  assert.equal(say("This man is bad", "en"), "dá bandaģ xaráb e"); // har niyáŕí xaráb as
  assert.equal(say("My hair turned white", "en"), "kaná puŧ píhun haŕseńgá"); // píhun haŕseńg-ár
  assert.equal(say("I congratulated him", "en"), "í ode mubárakbádí tissuŧ"); // draxt od-e mubárakbádí tis
  assert.equal(say("Follow me", "en"), "kaná randaŧ bar"); // kaná randaŧ bar-isa kareka
  assert.equal(say("He is praying", "en"), "o numáz karsá e"); // musallae şáģá numáz kare
});

test("the car stopped is not somebody stopped the car", () => {
  // hiná galíá salís, he stopped at the gate; handáxas sala, wait this long; kʰáják şurú massur, the feast began.
  for (const [english, brahui] of [["The car stopped", "kár salís"], ["He stopped here", "o dáŕe salís"], ["The work started", "kárem şurú mas"], ["He started the work", "o káreme şurú kare"]]) assert.equal(say(english, "en"), brahui);
  assert.match(say("He stopped the car", "en"), /^o káre (?!salís)/);
  assert.equal(say("Pray for me", "en"), "kankin duá ka"); // ofk nek-duá karera, they prayed for him
  for (const [urdu, brahui] of [["رک جاؤ", "sala"], ["یہاں رکو", "dáŕe sal"]]) assert.equal(say(urdu, "ur"), brahui);
});

test("what opens, breaks and burns by itself has its own verb", () => {
  // kasar malińgá, a path opened; dák huşińgár, those were burnt; dol niyámán harrińgá, the drum split.
  for (const [english, brahui] of [["The door opened", "darváza malińgá"], ["He opened the door", "o darvázae malá"], ["The glass broke", "şíşa pinná"], ["He broke the glass", "o şíşae pirģá"],
    ["The house burned", "urá huşińgá"], ["He burned the paper", "o káģade huşá"], ["The clothes tore", "puc harrińgá"], ["I woke up", "í samá kareŧ"], ["I woke him up", "í ode ŧúháŧ"]]) assert.equal(say(english, "en"), brahui);
  assert.equal(say("دروازہ کھل گیا", "ur"), "darváza malińgá");
});

test("اس نے is one person, however many things were given", () => {
  assert.equal(say("اس نے پیسے دیے", "ur"), "o zar tis");
  assert.equal(say("انہوں نے پیسے دیے", "ur"), "ofk zar tissur");
});

test("the owner: dígar is عصر, not evening", () => {
  assert.deepEqual(urduOf("dígar", "evening prayer"), ["عصر", "عصر کی نماز"]);
  assert.deepEqual(urduOf("kazádígar", "qaza-evening prayer"), ["قضا عصر"]);
  assert.equal(say("عصر", "ur"), "dígar");
  assert.notEqual(say("شام", "ur"), "dígar");
});
