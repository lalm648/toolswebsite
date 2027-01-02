import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { rowMarkup } from "../src/lib/tools/brahui-row.ts";
import { parseBrahuiEntries } from "../src/lib/data/brahui-lexicon.ts";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Attribute order deliberately varies between rows, and one row carries data-t.
// A parser that assumes a fixed order silently drops entries — that exact bug
// already caused a wrong answer once, so it is pinned here.
const FIXTURE = `
<article class="lexrow" id="w-balla" data-b="balla" data-e="grandmother; old woman" data-p="n." data-c="noun" data-f="12" data-x="2"><span class="lex-ur ur" dir="rtl">بَلّہ</span><b lang="brh">balla</b><i>n.</i><span class="lex-en">grandmother; old woman</span></article>
<article class="lexrow" data-f="10" data-p="a." id="w-abad" data-t="Farsi" data-e="populated" data-b="ábád" data-c="qual"><span class="lex-ur ur" dir="rtl">آبَاد</span><b lang="brh">ábád</b></article>
<article class="lexrow" id="w-pira" data-b="píra" data-e="grandfather" data-p="n." data-c="noun" data-f="7"><span class="lex-ur ur" dir="rtl">پِیرہ</span></article>
<article class="lexrow" id="w-kon" data-b="-kon" data-e="like" data-p="a." data-c="gram" data-f="3"><span class="lex-ur ur" dir="rtl">کون</span></article>
<article class="lexrow" id="w-broken" data-p="n." data-c="noun"><span class="lex-ur ur" dir="rtl">؟</span></article>
`;

// Denys Bray's dictionary of 1934, beside the 3,473 words of Brahui Texts.
const bray = JSON.parse(readFileSync(path.resolve(import.meta.dirname, "../src/lib/data/brahui-bray-1934.json"), "utf8")).words;

test("parseBrahuiEntries reads attributes regardless of their order", () => {
  const entries = parseBrahuiEntries(FIXTURE);
  const abad = entries.find((e) => e.id === "w-abad");

  assert.ok(abad, "an entry with attributes in a different order must still parse");
  assert.equal(abad.latin, "ábád");
  assert.equal(abad.gloss, "populated");
  assert.equal(abad.pos, "a.");
  assert.equal(abad.script, "آبَاد");
});

test("parseBrahuiEntries extracts every field including the script form", () => {
  const balla = parseBrahuiEntries(FIXTURE).find((e) => e.id === "w-balla");

  assert.deepEqual(balla, {
    id: "w-balla",
    latin: "balla",
    script: "بَلّہ",
    pos: "n.",
    gloss: "grandmother; old woman",
    frequency: 12,
  });
});

test("parseBrahuiEntries skips rows with no headword or no gloss", () => {
  const entries = parseBrahuiEntries(FIXTURE);

  assert.equal(entries.length, 4, "the row missing data-b and data-e must be dropped");
  assert.ok(!entries.some((e) => e.id === "w-broken"));
});

test("parseBrahuiEntries defaults a missing frequency to zero rather than NaN", () => {
  const entries = parseBrahuiEntries(
    `<article class="lexrow" id="w-x" data-b="x" data-e="y" data-p="n." data-c="noun"></article>`,
  );

  assert.equal(entries[0].frequency, 0);
});

test("the real lexicon file parses to the full corpus", () => {
  const html = readFileSync(path.join(projectRoot, "public/brahui/index.html"), "utf8");
  const entries = parseBrahuiEntries(html);

  assert.equal(entries.length, 3473 + bray.length);
  assert.ok(entries.every((e) => e.latin.length > 0 && e.gloss.length > 0));

  // Spot-check words a Brahui speaker confirmed, so a future regeneration that
  // loses them fails here instead of silently shipping.
  const byLatin = new Map(entries.map((e) => [e.latin, e]));
  assert.equal(byLatin.get("balla").gloss, "grandmother; old woman");
  assert.equal(byLatin.get("píra").gloss, "grandfather");
  assert.equal(byLatin.get("sálum").gloss, "son-in-law");
});

test("the number of words the pages give is the number there is", () => {
  const total = (3473 + bray.length).toLocaleString("en-US");
  for (const file of ["src/app/tools/dictionary/brahui-dictionary/page.tsx", "src/lib/data/tools.ts", "src/lib/data/tool-experience.ts", "public/brahui/manifest.webmanifest"]) assert.ok(source(file).includes(total), `${file}: ${total}`);
  assert.ok(source("src/lib/seo/content.ts").includes(bray.length.toLocaleString("en-US")));
  assert.match(source("public/brahui/index.html"), new RegExp(`<title>Brahui Dictionary — ${3473 + bray.length} Brahui words`));
});

test("the removed Urdu kinship loanwords have not come back", () => {
  const html = readFileSync(path.join(projectRoot, "public/brahui/index.html"), "utf8");

  for (const loan of ["dádí", "dádá", "náná", "nání", "phuphí", "xálá", "damád"]) {
    assert.ok(
      !html.includes(`{br:'${loan}'`),
      `${loan} is Urdu, not Brahui, and was removed on a speaker's correction`,
    );
  }
});

function source(relativePath) {
  return readFileSync(path.join(projectRoot, relativePath), "utf8");
}

test("the rows are sent once, as text, and ship no JavaScript of their own", () => {
  const component = source("src/components/tool/BrahuiRows.tsx");

  // Rows as elements are mirrored in the RSC payload, and 6,599 of them once made this a 3.4 MB page.
  assert.match(component, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(component, /"use client"|useState|useEffect|onClick/);
  assert.doesNotMatch(source("src/lib/tools/brahui-row.ts"), /class=/, "a row's look is in globals.css, not repeated in every row");
  assert.match(source("src/components/tool/brahui.css"), /\.brahui-rows > li \{[^}]*content-visibility: auto/, "a row off the screen is not laid out");
});

test("only the word and its script are declared Brahui, never the English meaning", () => {
  const row = rowMarkup(["bádşá", "بَادشَا", "noun", "king", "بادشاہ", 9, "abc", "badsha-king"]);

  assert.match(row, /<b lang="brh">baadshaa<\/b>/, "in the easy spelling");
  assert.match(row, /<span lang="brh-Arab">بَادشَا<\/span>/);
  assert.match(row, /<small lang="ur">بادشاہ<\/small>/);
  assert.match(row, /<span>king<\/span>/);
  assert.match(row, /dir="rtl"/, "the script reads from the right without upsetting the Latin beside it");
  assert.match(row, /href="\/tools\/dictionary\/brahui-dictionary\/badsha-king"/);
});

test("a row cannot break out of its markup", () => {
  assert.doesNotMatch(rowMarkup(["<b>", "\"", "", "a<script>", "", 0, "", "#w-x"]), /<script|lang="brh"><b>/);
});

test("ToolShell exposes a slot after the workbench without breaking callers", () => {
  const shell = source("src/components/tool/ToolShell.tsx");

  assert.match(shell, /afterWorkbench\?: ReactNode/, "the slot must be optional");
  assert.match(shell, /\{afterWorkbench\}/);
});

test("every word is in the HTML of its letter, and the dictionary page stays light", () => {
  const page = source("src/app/tools/dictionary/brahui-dictionary/page.tsx");
  const letter = source("src/app/tools/dictionary/brahui-dictionary/letter/[letter]/page.tsx");

  assert.match(letter, /byLetter\(readDictionaryRows\(\)\)/);
  assert.match(letter, /<BrahuiRows rows=\{rows\}/);
  assert.match(letter, /generateStaticParams/, "the words are read at build time");
  assert.match(page, /slice\(0, 40\)/, "the dictionary page shows the common words only");
  assert.doesNotMatch(page, /<iframe|<BrahuiRows rows=\{rows\}/);
  for (const file of [page, letter]) assert.doesNotMatch(file, /"use client"/);
  assert.match(source("src/app/sitemap.ts"), /letter\//);
});
