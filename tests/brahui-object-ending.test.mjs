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

test("the thing something is done to takes -e when it is a certain one", () => {
  all({
    "I see the king": "í bádşáe xaniva", "he took my horse": "o kaná hullíe halk", "he sold the horse": "o hullíe bahá kare", "I see this mountain": "í dá maşe xaniva",
    "he brought the king's daughter": "o bádşáná masiŕe hes", "I want to see the king": "í bádşáe xanińg xuáva", "do you see the king": "ní bádşáe xanissa",
  });
});

test("something not pointed out stays plain", () => {
  all({ "I drink water": "í dír kaş keva", "I ate bread": "í iraģ kuńguŧ", "I bought a horse": "í hullías halkuŧ", "he gave me water": "o kane dír tis" });
});

test("only what something is done to: not the doer, not a place, not what someone is or becomes", () => {
  all({ "the king came": "bádşá bas", "he became the king": "o bádşá mas", "he is the king": "o bádşá e", "he went to the city": "o şárá hiná", "the king sees me": "bádşá kane xanik", "he fell from the horse": "o hullíán tammá" });
});

test("with a second thing, and with someone it is given to", () => {
  all({ "he gave me the bread": "o kane iraģe tis", "he gave the king water": "o bádşáe dír tis", "I see the king and his brother": "í bádşá o oná ílume xaniva", "I drink the water": "í díre kaş keva" });
});

test("Urdu: my, this and کو make it a certain one", () => {
  all({
    "میں بادشاہ کو دیکھتا ہوں": "í bádşáe xaniva", "اس نے میرا گھوڑا لیا": "o kaná hullíe halk", "میں پانی پیتا ہوں": "í dír kaş keva", "میرا بھائی آیا": "kaná ílum bas", "میرا بھائی مجھے دیکھتا ہے": "kaná ílum kane xanik",
  }, "ur");
});

test("the doer of the next sentence is not an object", () => {
  all({ "he said that the king saw the horse": "o páre ki bádşá hullíe xaná", "I know the king came": "í cáva bádşá bas" });
});

test("this, that and it have their own form when something is done to them", () => {
  all({ "take this": "dáde haļ", "I saw it": "í ode xanáŧ", "he put it on the stone": "o ode xalá tixá" });
});

test("commands with a plain or pointed-out thing", () => {
  assert.equal(said("bring water"), "dír hata");
  assert.equal(said("یہ گھوڑا لو", "ur"), "dá hullíe haļ");
});
