import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { sentenceScript } from "../src/lib/data/brahui-two-spellings.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";
import { findWrong, fixExamples } from "../scripts/fix-brahui-examples.mjs";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const files = readdirSync(app).filter((name) => /^lexdetail\..*\.json$/.test(name));
const raw = readFileSync(path.join(app, files[0]), "utf8");
const detail = JSON.parse(raw);
const html = readFileSync(path.join(app, "index.html"), "utf8");
const more = JSON.parse(readFileSync(path.join(root, "src/lib/data/brahui-more-sentences.json"), "utf8"));

test("no word in the app is shown with a sentence about another word", () => {
  assert.deepEqual(findWrong(html, detail).map((row) => row.latin), []);
  assert.ok((detail.xalk.ex ?? []).length > 0);
  for (const [, gloss] of detail.xalk.ex) assert.match(gloss, /family|village/);
  // Nothing in the texts is about these, so nothing is shown.
  for (const slug of ["kar", "shakar", "nimik"]) assert.equal(detail[slug].ex, undefined, slug);
});

test("a fault is found and mended, and its sentence is kept", () => {
  const page = '<article class="lexrow" id="w-xalk" data-b="xalk" data-e="family; village" data-p="n." data-x="1">';
  const struck = ["rámán şaríf-e sum-as xalk.", "PROP PROP-D/A bullet-IDF strike.PST.3SG", "Rámán shot Sharíf.", "2.1", 1];
  const village = ["xalk-á hin-á.", "village-ALL go-PST.3SG", "He went to the village.", "2.2", 2];
  const fixed = fixExamples(page, { xalk: { ex: [struck] }, hin: { ex: [village] } }, []);
  assert.deepEqual(fixed.detail.xalk.ex, [village]);
  assert.deepEqual(fixed.more, [struck]);
  assert.match(fixed.html, /data-e="family; village"/);
});

test("the sentence file is named by its contents, in the app and its service worker", () => {
  assert.equal(files.length, 1);
  assert.equal(files[0], `lexdetail.${createHash("sha256").update(raw).digest("hex").slice(0, 12)}.json`);
  assert.ok(html.includes(`data-src="${files[0]}"`));
  assert.ok(readFileSync(path.join(app, "sw.js"), "utf8").includes(`./${files[0]}`));
});

test("the number on each row is the number of sentences it has", () => {
  for (const [tag] of html.matchAll(/<article class="lexrow"[^>]*>/g)) {
    const slug = tag.match(/ id="w-([^"]*)"/)[1];
    assert.equal(Number(tag.match(/ data-x="(\d+)"/)?.[1] ?? 0), detail[slug]?.ex?.length ?? 0, slug);
  }
  assert.ok(more.length > 571);
});

const translate = createTranslator(buildTranslatorData(html, detail, parseUrduMeanings()));

test("xalk with qaf is the home and village, and with kaf is struck", () => {
  assert.match(html, /id="w-xalk"[^>]*data-s="خَلق"><span class="lex-ur ur" dir="rtl">خَلق</);
  assert.match(html, /id="w-xalk-2"[^>]*><span class="lex-ur ur" dir="rtl">خَلک</);
  assert.match(detail.xalk.sp, /خلق/);
  assert.match(detail["xalk-2"].sp, /خلک/);
  const written = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.script).join(" ");
  assert.ok(translate("village", "en").words[0].matches.some((match) => match.script === "خَلق"));
  assert.match(written("he struck me"), /خَلک$/);
  assert.match(translate("خلق", "brh").words[0].matches[0].english, /village/);
  assert.match(translate("خلک", "brh").words[0].matches[0].english, /struck/);
  // The easy spelling writes length too: naa is ná, your, and na is neither.
  assert.equal(translate("naa pin ant e", "brh").words[0].matches[0].latin, "ná");
  assert.match(translate("naa uraa araarek e", "brh").words[0].matches[0].english, /^your/);
  assert.equal(translate("na", "brh").words[0].matches[0].latin, "na");
});

test("in a sentence each xalk is written by what it means there", () => {
  assert.equal(sentenceScript("xalk xalk.", "village strike.PST.3SG", "خَلک خَلک۔"), "خَلق خَلک۔");
  assert.equal(sentenceScript("ne xalk.o.dar ke-va.", "2SG family.and.house do-PRS.1SG", "نے خَلک او دَر کیوہ۔"), "نے خَلق او دَر کیوہ۔");
});

test("a link straight to a word waits for the sentence file", () => {
  assert.match(html, /readyState==='loading'\)\r?\n\s*return DETAIL_PENDING=new Promise/);
});

test("the owner's words for giant and fever", () => {
  const first = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin).join(" ");
  assert.equal(first("giant"), "deb");
  assert.ok(translate("giant", "en").words[0].matches.some((match) => match.latin === "dev"), "dev stays in the list");
  assert.equal(first("fever"), "iļ");
  assert.equal(first("دیو", "ur"), "deb");
  assert.equal(first("بخار", "ur"), "iļ");
  assert.equal(translate("I have a fever", "en").words[0].matches[0].latin, "kane iļ e");
  assert.equal(translate("مجھے بخار ہے", "ur").words[0].matches[0].script, "کَنے اِڷ اے");
});

test("nok is the crescent, and hilál is halal", () => {
  const first = (text, direction = "en") => translate(text, direction).words[0].matches[0].latin;
  assert.equal(first("crescent"), "nok");
  assert.equal(first("new moon"), "nok");
  assert.equal(first("ہلال", "ur"), "nok");
  assert.equal(first("halal"), "hilál");
  assert.equal(first("حلال", "ur"), "hilál");
  const said = (text, direction = "en") => translate(text, direction).words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
  assert.equal(said("he slaughtered the goat"), "o heŧe hilál kare");
  assert.equal(said("slaughter the sheep").split(" ").slice(1).join(" "), "hilál ka");
});
