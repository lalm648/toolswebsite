import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData, moreSentences } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { buildWordPages, wordSlug } from "../src/lib/data/brahui-word-pages.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const decisions = JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8"));
const html = readFileSync(path.join(app, "index.html"), "utf8");
const data = buildTranslatorData(html, detail, parseUrduMeanings(), readCheckedUrdu(decisions));
const pages = buildWordPages(data, detail, decisions, html);
const page = (latin) => pages.find((item) => item.latin === latin);

test("only words the owner marked as Brahui get a page", () => {
  assert.ok(pages.length >= 190, `${pages.length} pages`);
  for (const item of pages) assert.equal(decisions[item.id]?.v, "brahui", item.latin);
  const none = buildWordPages(data, detail, { "w-badsha": { v: "not" }, "w-xan-ing": { v: "unsure" }, "u:w-badsha": { v: "correct" } }, html);
  assert.deepEqual(none, []);
});

test("every page has its own plain address, with the meaning in it", () => {
  for (const item of pages) assert.match(item.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, item.latin);
  assert.equal(new Set(pages.map((item) => item.slug)).size, pages.length);
  assert.equal(page("bádşá").slug, "badsha-king");
  // vaŕ and vár, ģam and gám are the same in plain letters, and yax is listed twice.
  assert.equal(page("kucak").typed, "kuchak");
  assert.notEqual(page("vaŕ").slug, page("vár").slug);
  assert.deepEqual(pages.filter((item) => item.latin === "yax").map((item) => item.slug).sort(), ["yakh-cold", "yakh-coldness"]);
  // Kas is there twice with one meaning, and marking both must not stop the build.
  const both = buildWordPages(data, detail, { "w-kas": { v: "brahui" }, "w-kas-2": { v: "brahui" } }, html).map((item) => item.slug);
  assert.equal(new Set(both).size, 2);
  assert.ok(both.includes("kas-anyone"));
  assert.equal(wordSlug("xuánińg", "to read; study"), "khuaning-to-read");
});

test("a page has the meaning, script, Urdu, sentences and sound", () => {
  const king = page("bádşá");
  assert.equal(king.script, "بَادشَا");
  assert.deepEqual(king.senses, ["king", "bridegroom", "owner"]);
  assert.ok(king.urdu.includes("بادشاہ"));
  for (const item of pages) {
    assert.ok(item.examples.length <= 5, item.latin);
    for (const example of item.examples) {
      assert.ok(example.latin && example.script && example.english && example.page, item.latin);
      assert.doesNotMatch(example.latin, /[-=]/, "the book's analysis marks are not spelling");
    }
    if (item.audio) assert.ok(existsSync(path.join(app, "audio", `${item.audio}.m4a`)), item.latin);
  }
});

test("a word with no sentence of its own is left without one", () => {
  // Only these: their spelling is in the texts, but as another word or a name.
  assert.deepEqual(pages.filter((item) => !item.examples.length).map((item) => item.latin).sort(), ["kar", "nimik", "şakar"].sort());
});

test("a sentence is only shown for the word it is about", () => {
  // kar is "deaf" here; the texts are full of kar, "do".
  const texts = new Map([...Object.values(detail).flatMap((item) => item.ex ?? []), ...moreSentences].map((example) => [example[2].replace(/[“”]/g, ""), example]));
  for (const item of pages) for (const example of item.examples) assert.ok(texts.has(example.english.replace(/[“”]/g, "")), example.english);
  const glosses = (item) => item.examples.map((example) => texts.get(example.english.replace(/[“”]/g, ""))[1]).join(" ");
  assert.doesNotMatch(glosses(page("xalk")), /strike\.PST/, "xalk is also \"struck\"");
  assert.doesNotMatch(glosses(page("şakar")), /^PROP/, "Şakar is also a man's name");
  assert.ok(page("kar").examples.every((example) => /deaf/.test(texts.get(example.english.replace(/[“”]/g, ""))[1])));
});

test("a verb shows its forms, only the ones the texts have", () => {
  const read = page("xuánińg");
  assert.deepEqual(read.forms.find((row) => row.who === "I"), { who: "I", past: ["xuánáŧ", read.forms[0].past[1]], present: ["xuániva", read.forms[0].present[1]] });
  assert.equal(read.command[0], "xuán");
  assert.deepEqual(page("bádşá").forms, []);
  for (const item of pages) for (const row of item.forms) assert.ok(row.past || row.present || row.now, item.latin);
});

test("everyday phrases appear where the word and its meaning are both in them", () => {
  assert.ok(page("mehr").phrases.length === 0 || page("mehr").phrases.every((item) => /love/i.test(item.english)));
  for (const item of pages) for (const phrase of item.phrases) assert.ok(phrase.latin.split(" ").includes(item.latin), `${item.latin}: ${phrase.latin}`);
});

test("each page leads to others that exist", () => {
  const slugs = new Set(pages.map((item) => item.slug));
  for (const item of pages) {
    assert.ok(item.related.length >= 4, item.latin);
    for (const next of item.related) assert.ok(slugs.has(next.slug) && next.slug !== item.slug, item.latin);
  }
});

test("the site lists the pages in its sitemap and on the dictionary page", () => {
  assert.match(readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8"), /readWordPages/);
  assert.match(readFileSync(path.join(root, "src/app/tools/dictionary/brahui-dictionary/page.tsx"), "utf8"), /BrahuiWordLinks/);
  const route = readFileSync(path.join(root, "src/app/tools/dictionary/brahui-dictionary/[word]/page.tsx"), "utf8");
  assert.match(route, /generateStaticParams/);
  assert.match(route, /dynamicParams = false/);
});
