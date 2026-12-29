import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { brayVerbs } from "../src/lib/data/brahui-bray.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { conjugate, partsOf } from "../src/lib/tools/brahui-conjugate.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases, direction) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text, direction), expected, text); };

test("Bray's printed tables come out of the rules (§224 and §247)", () => {
  const place = conjugate({ present: "tixi", future: "tix", past: "tixá", not: "tixp", never: "tixt" });
  const row = (tense) => ["1SG", "2SG", "3SG", "1PL", "2PL", "3PL"].map((who) => place[`${tense}.${who}`]).join(" ");
  assert.equal(row("PRS"), "tixiva tixisa tixik tixina tixire tixira");
  assert.equal(row("SBJV"), "tixiv tixis tixe tixin tixire tixir");
  assert.equal(row("PST"), "tixáŧ tixás tixá tixán tixáre tixár");
  assert.equal(row("IPF"), "tixáŧa tixása tixáka tixána tixáre tixára");
  assert.equal(row("PRF"), "tixánuŧ tixánus tixáne tixánun tixánure tixáno");
  assert.equal(row("NEG.PRS"), "tixpara tixpesa tixpak tixpana tixpere tixpasa");
  assert.equal(row("NEG.SBJV"), "tixpar tixpes tixp tixpan tixpere tixpas");
  assert.equal(row("NEG.PRF"), "tixtanuŧ tixtanus tixtane tixtanun tixtanure tixtano");
  const eat = conjugate({ past: "kuńg" });
  assert.equal(["1SG", "2SG", "3SG", "1PL", "2PL", "3PL"].map((who) => eat[`PST.${who}`]).join(" "), "kuńguŧ kuńgus kuńg kuńgun kuńgure kuńgur");
});

test("the rules give back the forms the texts and the owner have", () => {
  // Each form is hidden, worked out from the others of its verb, and compared. What is left
  // over is mostly a choice between two that are both said: likkiva and likkeva.
  const same = (form) => form.replace(/ao(?=[^aeiou]|$)/g, "av").replace(/ss/g, "s").replace(/np/g, "mp");
  let right = 0, wrong = 0;
  for (const [key, found] of Object.entries(data.verbs)) {
    if (/\s/.test(data.entries[+key.split("|")[0]][0])) continue;
    const forms = Object.fromEntries(Object.entries(found).map(([tag, form]) => [tag, form[0]]));
    for (const tag of Object.keys(forms)) {
      if (tag === "CVB" || tag === "IMP") continue;
      const rest = { ...forms };
      delete rest[tag];
      const made = conjugate(partsOf(rest))[tag];
      if (!made) continue;
      if (same(made) === same(forms[tag])) right++;
      else wrong++;
    }
  }
  assert.ok(right > 800, `${right} right`);
  assert.ok(right / (right + wrong) > 0.89, `${right} of ${right + wrong}`);
});

test("a known form always stands before a made one", () => {
  for (const [text, form] of [["he sits", "túlik"], ["I hear", "bineva"], ["he will become", "maroe"], ["I want", "xuáva"]]) {
    const best = translate(text, "en").words.at(-1).matches;
    assert.ok(best.some((match) => match.latin === form), `${text}: ${form}`);
    const firstMade = best.findIndex((match) => match.verb === "rule");
    const lastKnown = best.map((match) => !match.borrowedFrom && match.verb === "attested").lastIndexOf(true);
    assert.ok(firstMade === -1 || firstMade > lastKnown || best[firstMade].borrowedFrom, text);
  }
});

test("everyday sentences that had a gap", () => {
  all({
    "we slept": "nan xácán", "he is sleeping": "o xácisá e", "I did not sleep": "í xáctavaŧ", "we laughed": "nan maxxán", "don't laugh": "maxxipa",
    "make him laugh": "ode maxf", "don't write": "likkipa", "we worked": "nan kárem karen", "you all came": "num bassure", "we broke the stone": "nan xale pirģán",
  });
  all({ "میں سو رہا ہوں": "í xácisá uŧ", "وہ رویا": "o hoģá", "ہم نے کام کیا": "nan kárem karen" }, "ur");
});

test("a verb only Bray has says so, and comes after the others", () => {
  const smear = translate("smear", "en").words[0].matches.find((match) => match.latin === "lojińg");
  assert.match(smear.note, /1909/);
  assert.notEqual(translate("bark", "en").words[0].matches[0].latin, "ģakkińg");
  assert.equal(new Set(brayVerbs.map((verb) => `${verb.latin}|${verb.gloss}`)).size, brayVerbs.length);
});
