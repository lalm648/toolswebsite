import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { brahuiPages, phraseGroups } from "../src/lib/data/brahui-topics.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { addSaved, readShared, sharedLink } from "../src/lib/tools/brahui-kept.ts";
import { createTranslator, sayingKey } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(html, detail, parseUrduMeanings());

test("every phrase on the pages is what the translator gives for it", () => {
  const translate = createTranslator(data);
  for (const row of phraseGroups(data, (text) => sayingKey(text, "en")).flatMap((group) => group.rows)) {
    assert.equal(translate(row.typed, "en").words.map((word) => word.matches[0]?.latin).join(" "), row.brahui[0][0], row.typed);
    assert.ok(row.urdu && row.brahui.every(([latin, script]) => latin && script), row.typed);
  }
  assert.throws(() => phraseGroups({ sayings: [] }, (text) => text));
});

test("a shared link carries the text where no server sees it, and odd links are ignored", () => {
  for (const kept of [{ from: "en", text: "where is your house? 50% #1" }, { from: "ur", text: "آپ کا نام کیا ہے" }]) {
    const link = new URL(sharedLink("https://www.webutilia.com/tools/dictionary/brahui-translator#en=old", kept));
    assert.equal(link.search, "");
    assert.deepEqual(readShared(link.hash), kept);
  }
  for (const hash of ["", "#", "#questions", "#fr=salut", "#en=%E0%A4%A"]) assert.equal(readShared(hash), null, hash);
  assert.equal(readShared(`#en=${"a".repeat(900)}`).text.length, 400);
});

test("a star stays through a second look, and only the last twenty others are kept", () => {
  const item = (text) => ({ text, from: "en", latin: text, script: text, star: false });
  let list = addSaved([], item("water"), true);
  for (let at = 0; at < 30; at++) list = addSaved(list, item(`word ${at}`));
  assert.equal(list.length, 21);
  assert.equal(list.filter(({ star }) => star).length, 1);
  assert.equal(addSaved(list, item("water"))[0].star, true);
  assert.equal(addSaved(list, item("water"), true)[0].star, false);
});

test("the Brahui pages exist, are in the sitemap, and describe themselves truthfully", () => {
  for (const { href } of brahuiPages) assert.ok(readFileSync(path.join(root, "src/app", href, "page.tsx"), "utf8"), href);
  assert.match(readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8"), /brahuiPages/);
  const frame = readFileSync(path.join(root, "src/components/tool/BrahuiPage.tsx"), "utf8");
  for (const kind of ["WebPage", "BreadcrumbList", "FAQPage"]) assert.ok(frame.includes(`"@type": "${kind}"`), kind);
  for (const file of ["brahui-translator", "urdu-to-brahui", "brahui-phrases"]) assert.doesNotMatch(readFileSync(path.join(root, `src/app/tools/dictionary/${file}/page.tsx`), "utf8"), /aggregateRating|ratingValue|"Review"/);
});
