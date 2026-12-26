import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { ahmadzaiWords } from "../src/lib/data/brahui-ahmadzai.ts";
import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { pluralOf } from "../src/lib/tools/brahui-plural.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const html = readFileSync(path.join(app, "index.html"), "utf8");
const data = buildTranslatorData(html, detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

test("each word is spelled as the grammar prints it", () => {
  const { line } = loadBrahuiEngine(html);
  const letters = (text) => text.normalize("NFC").replace(/[\u064b-\u0655\u0670]/g, "").replace(/\s/g, "");
  for (const [latin, , , , printed] of ahmadzaiWords) {
    // He writes şaer with ئی and xuá with خوا, as Urdu does; the app writes the sound.
    if (/şaer|xuá/.test(latin)) continue;
    assert.equal(letters(line(latin, { sukun: false })), printed.replace(/\s/g, ""), latin);
  }
});

test("more than one, by his rules", () => {
  const his = { urá: "urák", "hullí": "hullík", dú: "dúk", xan: "xank", "maş": "maşk", draxt: "draxták", huc: "hucák", lumma: "lummaģák", "záífa": "záífaģák", "masiŕ": "masink", "íŕ": "ínk", nat: "nakk", pan: "pannák", "şár": "şárk" };
  for (const [one, many] of Object.entries(his)) assert.equal(pluralOf(one), many, one);
});

test("the texts have the plurals the rules make", () => {
  assert.ok(Object.keys(data.plurals).length > 100);
  const same = Object.entries(data.plurals).filter(([one, [many]]) => pluralOf(one, data.doubles.includes(one)) === many).length;
  assert.ok(same / Object.keys(data.plurals).length > 0.75, `${same} of ${Object.keys(data.plurals).length}`);
});

test("horses came, but two horses came", () => {
  all({ "the horses came": "hullík bassur", "my brothers came": "kaná ílumk bassur", "two horses came": "irá hullí bassur", "two goats came": "irá heŧ bassur", "books": "kitábák", "in the houses": "uráteŧí", "the horse came": "hullí bas" });
});

test("started, let, keeps, and was seen", () => {
  all({
    "he started reading": "o xuánińgaŧí laggá", "she started to cry": "o hoģińgaŧí laggá", "he keeps reading": "o xuánisá káik",
    "let me go": "kane hinińgkin ille", "let him come": "ode bannińgkin ille", "he let me read": "o kane xuánińgkin illá",
    "the dog was seen": "kucak xanińgá", "the door was opened": "darváza malińgá", "he let the horse go": "o hullíe hinińgkin illá",
  });
});

test("reading now: the owner's way first, and the grammars' way beside it", () => {
  const now = translate("he is reading", "en").words[1].matches.map((match) => match.latin);
  assert.equal(now[0], "xuánisá e");
  assert.ok(now.includes("xuánińgaŧí e"));
  assert.ok(translate("he was reading", "en").words[1].matches.some((match) => match.latin === "xuánińgaŧí as"));
});

test("new words, from English and from Urdu", () => {
  all({ "he likes tea": "o cá pasand kek", "she sings": "o şaer xalek", "apple": "sof" });
  all({ "سیب": "sof", "مکڑی": "moko" }, "ur");
});

test("the -ińgaŧí form says when it is used", () => {
  const act = translate("he is eating", "en").words[1].matches.find((match) => match.latin === "kunińgaŧí e");
  assert.match(act.note, /answer to “what is he doing\?”/);
});
