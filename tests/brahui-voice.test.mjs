import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { asSaid, CLIP_REV, soundKey } from "../src/lib/tools/brahui-sound.ts";

const root = path.resolve(import.meta.dirname, "..");
const engine = loadBrahuiEngine(readFileSync(path.join(root, "public/brahui/index.html"), "utf8"));
const { words, sentences } = JSON.parse(readFileSync(path.join(root, "src/lib/data/brahui-voice.json"), "utf8"));
const clip = (key) => path.join(root, "public/brahui/audio", `${key}.m4a`);

test("every listed sound has a file, and every word and sentence in the Brahui voice is listed", () => {
  const listed = new Set(engine.AUDIOKEYS);
  assert.deepEqual([...engine.AUDIOKEYS].filter((key) => !existsSync(clip(key))), []);
  assert.deepEqual(words.filter((word) => !listed.has(engine.audioKey(engine.canon(word)))), []);
  // No clip is left that is not the Brahui voice: the earlier Hindi computer voice must not play.
  const ours = new Set([...words.map((word) => engine.audioKey(engine.canon(word))), ...sentences.map((text) => soundKey(asSaid(text)))]);
  assert.deepEqual([...listed].filter((key) => !ours.has(key)), []);
  assert.ok(readFileSync(path.join(root, "public/brahui/index.html"), "utf8").includes(`const AUDIOREV='${CLIP_REV}'`));
  assert.ok(sentences.length > 3000);
  assert.deepEqual(sentences.filter((text) => !listed.has(soundKey(asSaid(text)))), []);
});

test("the voice is credited and called an AI voice wherever its sounds are offered", () => {
  const credit = readFileSync(path.join(root, "src/components/tool/BrahuiVoiceCredit.tsx"), "utf8");
  assert.match(credit, /AI voice, not a recording of a person/);
  assert.match(credit, /CC BY-NC 4\.0/);
  for (const page of ["brahui-translator", "brahui-tamil-words", "brahui-phrases", "brahui-dictionary/[word]"]) assert.match(readFileSync(path.join(root, "src/app/tools/dictionary", page, "page.tsx"), "utf8"), /<BrahuiVoiceCredit \/>/, page);
  assert.match(readFileSync(clip("x").replace("x.m4a", "CREDITS.txt"), "utf8"), /qkhawaja/);
});
