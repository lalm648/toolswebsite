import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { textVerbs } from "../src/lib/data/brahui-text-verbs.ts";
import { buildTranslatorData, moreSentences } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
const said = (text) => translate(text, "en").words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text), expected, text); };

test("each of these verbs is in the texts at least twice, or says where it is from", () => {
  const texts = new Map([...Object.values(detail).flatMap((item) => item.ex ?? []), ...moreSentences].map((example) => [example[0], example]));
  const helper = { kann: /^(do|make)\b/, tin: /^give\b/, mann: /^(become|be)\b/, hall: /^(take|buy)\b/, xall: /^strike\b/, "kaşş": /^(pull|take)\b/ };
  for (const [latin, , elsewhere] of textVerbs) {
    if (elsewhere) continue;
    const [noun, verb] = latin.split(" ");
    const uses = [...texts.values()].filter(([brahui, gloss]) => {
      const [words, glosses] = [brahui.split(/\s+/), gloss.split(/\s+/)];
      return words.length === glosses.length && words.some((word, at) => word.replace(/[“”.,!?]/g, "").toLowerCase() === noun && helper[verb.split("-")[0]].test(glosses[at + 1] ?? ""));
    });
    assert.ok(uses.length >= 2, `${latin}: ${uses.length}`);
  }
});

test("everyday verbs that had no answer", () => {
  all({
    "the bird flies": "cuk bál kek", "she danced": "o nác kare", "they fought": "ofk jańg karer", "he answered": "o valdí tis", "I am waiting": "í intizár karsá uŧ",
    "he walks": "o carreńgik", "he found the horse": "o hullíe xaná", "the children are playing": "zehzád guází karsá o", "don't push": "dikka tifa",
  });
});

test("he hopes is not he hops, and a herd is still an animal's", () => {
  assert.ok(!said("he hopes").includes("siŧŧ"));
  assert.notEqual(translate("herd", "en").words[0].matches[0].latin, "jallińg");
});
