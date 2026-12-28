import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { relatedRows, tamilFor, tamilInLatin, tamilRows } from "../src/lib/data/brahui-tamil.ts";
import { plainLatin } from "../src/lib/tools/brahui-plain.ts";
import { buildTranslatorData } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
const tamil = JSON.parse(readFileSync(path.join(root, "src/lib/data/brahui-tamil.json"), "utf8"));
const rows = tamilRows(data, tamil);

test("the Tamil list is large, all Tamil letters, and every sound file exists", () => {
  assert.ok(rows.length > 2500, String(rows.length));
  for (const row of [...rows, ...relatedRows(data, tamil)]) {
    assert.match(row.tamil, /^[\u0b80-\u0bff ]+$/, row.latin);
    assert.ok(row.script && row.english && row.sound, row.latin);
    if (row.audio) assert.ok(existsSync(path.join(app, "audio", `${row.audio}.m4a`)), row.latin);
  }
});

test("Tamil is written in Latin letter for letter", () => {
  for (const [word, latin] of [["நீர்", "nīr"], ["கண்", "kaṇ"], ["மலை", "malai"], ["தமிழ்", "tamiḻ"], ["ஒன்று", "oṉṟu"], ["கொடு", "koṭu"], ["ஃ", "ḵ"]]) assert.equal(tamilInLatin(word), latin);
  assert.throws(() => tamilInLatin("water"));
});

test("a word takes the Tamil of its own sense, or none", () => {
  const of = (latin) => rows.filter((row) => row.latin === latin).map((row) => row.tamil);
  assert.deepEqual(of("horhadd"), ["நகம்"]); // the nail of a finger
  assert.deepEqual(of("mex"), ["ஆணி"]); // the nail of a carpenter
  assert.deepEqual(of("ber"), []);
  assert.equal(tamilFor(tamil, "x", "n.", "milk"), "பால்");
  assert.equal(tamilFor(tamil, "x", "vt.", "to milk"), "பால் கற");
  assert.equal(tamilFor(tamil, "x", "n.", "to milk"), null);
  assert.equal(tamilFor(tamil, "x", "n.", "no such thing"), null);
});

test("a search without marks finds the marked word, and leaves Tamil whole", () => {
  assert.equal(plainLatin("Xísun ŧuđ pʰeŕińg"), "xisun tud phering");
  assert.equal(plainLatin("நீர்"), "நீர்");
});
