import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";
import { applyVerdicts, dropUrdu } from "../scripts/apply-brahui-verdicts.mjs";

const root = path.resolve(import.meta.dirname, "..");
const row = (id, latin, donor) =>
  `<article class="lexrow" id="${id}" data-b="${latin}" data-e="x" data-p="n."${donor ? ` data-t="${donor}"` : ""}><b lang="brh">${latin}</b></article>`;
const html = [row("w-a", "bádşá", "Farsi"), row("w-b", "bíbí", "Urdu"), row("w-c", "bál", ""), row("w-d", "sál", "Farsi")].join("\n");

test("a word the owner calls Brahui loses its borrowed label, and nothing else changes", () => {
  const result = applyVerdicts(html, { "w-a": { v: "brahui", b: "bádşá" } });
  assert.equal(result.html, html.replace(' data-t="Farsi"', ' data-o="Farsi"'));
  assert.deepEqual(result.cleared, [{ id: "w-a", latin: "bádşá", donor: "Farsi" }]);
});

test("not Brahui, not sure, cleared, Urdu and words-to-add answers are left alone", () => {
  const decisions = {
    "w-b": { v: "not", b: "bíbí", r: "x" }, "w-d": { v: "unsure", b: "sál" }, "w-a": { v: "", b: "bádşá" },
    "u:w-a": { v: "correct", b: "bádşá", u: "بادشاہ" }, "+خوش": { v: "add", b: "xoş", e: "happy" },
  };
  assert.equal(applyVerdicts(html, decisions).html, html);
});

test("a word that had no label is fine, and applying twice changes nothing more", () => {
  const decisions = { "w-a": { v: "brahui", b: "bádşá" }, "w-c": { v: "brahui", b: "bál" } };
  const once = applyVerdicts(html, decisions);
  assert.deepEqual(once.lost, []);
  assert.equal(applyVerdicts(once.html, decisions).html, once.html);
});

test("an answer about a headword that has since changed is reported, not applied", () => {
  const result = applyVerdicts(html, { "w-a": { v: "brahui", b: "other" }, "w-gone": { v: "brahui", b: "gone" } });
  assert.equal(result.html, html);
  assert.deepEqual(result.lost, ["w-a", "w-gone"]);
});

test("every answer the owner has given still belongs to a word in the dictionary", () => {
  const page = readFileSync(path.join(root, "public/brahui/index.html"), "utf8");
  const decisions = JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"));
  assert.deepEqual(applyVerdicts(page, decisions).lost, []);
});

test("an accepted word is no longer called borrowed, and does not push another word out of first place", () => {
  const app = path.join(root, "public/brahui");
  const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
  const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
  for (const [english, first, accepted] of [["happy", "cúr", "xuaş"], ["sweet", "hanen", "şakar"], ["all", "muc", "kul"], ["time", "daor", "vaxt"]]) {
    const { matches } = translate(english, "en").words[0];
    assert.equal(matches[0].latin, first, english);
    assert.equal(matches.find((match) => match.latin === accepted)?.borrowedFrom, "", accepted);
  }
});

test("a replacement is linked only when it is exactly one word in the dictionary", () => {
  const linked = applyVerdicts(html, { "w-b": { v: "not", b: "bíbí", r: "sál" } });
  assert.equal(linked.html, html.replace('data-b="bíbí"', 'data-b="bíbí" data-r="w-d"'), "the old word and its label stay");
  assert.deepEqual(linked.replaced, [{ id: "w-b", latin: "bíbí", by: "sál" }]);
  assert.equal(applyVerdicts(linked.html, { "w-b": { v: "not", b: "bíbí", r: "sál" } }).html, linked.html, "twice is the same as once");
  const free = applyVerdicts(html, { "w-b": { v: "not", b: "bíbí", r: "deb with a long vowel" } });
  assert.equal(free.html, html);
  assert.deepEqual(free.unspelled, ["bíbí"]);
  const taken = applyVerdicts(linked.html, { "w-b": { v: "brahui", b: "bíbí" } });
  assert.doesNotMatch(taken.html, /data-r=/, "a change of mind undoes the link");
});

test("lady gives niyáŕí first, and bíbí stays", () => {
  const app = path.join(root, "public/brahui");
  const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
  const translate = createTranslator(buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings()));
  const { matches } = translate("lady", "en").words[0];
  assert.equal(matches[0].latin, "niyáŕí");
  assert.equal(matches.filter((match) => match.latin === "niyáŕí").length, 1);
  assert.equal(matches.find((match) => match.latin === "bíbí").borrowedFrom, "", "it was Urdu, and nothing is labelled so");
  assert.equal(translate("bíbí", "brh").words[0].matches[0].latin, "bíbí", "someone reading bíbí still finds it");
});

test("a replacement typed by ear finds its word, and one that is another word is left", () => {
  const app = readFileSync(path.join(root, "public/brahui/index.html"), "utf8");
  const page = (name) => app.match(new RegExp(`<article class="lexrow" id="${name}"[^>]*>`))[0];
  assert.match(page("w-vali"), / data-r="w-vale"/);
  assert.match(page("w-varnai"), / data-r="w-varna"/);
  // Hilál here is "halal"; nok is the crescent.
  assert.doesNotMatch(page("w-hilal"), / data-r=/);
});

test("nothing is labelled as coming from Urdu, and other origins stay", () => {
  const app = readFileSync(path.join(root, "public/brahui/index.html"), "utf8");
  const origins = [...app.matchAll(/<article class="lexrow"[^>]* data-t="([^"]*)"/g)].map((row) => row[1]);
  assert.ok(!origins.some((origin) => /Urdu/.test(origin)));
  for (const origin of ["Arabic", "Farsi", "Balochi", "Sanskrit", "Turkic"]) assert.ok(origins.includes(origin), origin);
  const mixed = dropUrdu('<article class="lexrow" id="w-x" data-b="x" data-t="Urdu, Sanskrit">');
  assert.match(mixed.html, / data-t="Sanskrit"/);
  assert.equal(dropUrdu(app).html, app, "twice is the same as once");
});
