import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { breaths, speakBrahui } from "../src/lib/server/brahui-voice.ts";
import { asSaid, soundKey, typedInLetters, voiceAddress, voiceLetters } from "../src/lib/tools/brahui-sound.ts";

const app = path.join(path.resolve(import.meta.dirname, ".."), "public/brahui");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const engine = loadBrahuiEngine(html);
const data = buildTranslatorData(html, detail, parseUrduMeanings());

test("a sentence has one name, however the book marks it", () => {
  assert.equal(asSaid("asi.eloŕ-á xan kaşş-ár."), "asi eloŕá xan kaşşár");
  assert.equal(asSaid("ant pá-v =ne?"), "ant páv ne");
  for (const text of ["dír", "asi eloŕá xan kaşşár"]) assert.equal(soundKey(text), engine.audioKey(text));
});

test("the dictionary app looks a sentence up under the same name", () => {
  const source = html.slice(html.indexOf("function saidAs(s){"), html.indexOf("function playClip("));
  const box = vm.createContext({ audioKey: engine.audioKey, canon: engine.canon, AUDIOSET: new Set(engine.AUDIOKEYS) });
  vm.runInContext(source, box);
  const listed = new Set(engine.AUDIOKEYS);
  for (const [text] of Object.values(detail).flatMap((item) => item.ex ?? []).slice(0, 400)) {
    const key = soundKey(asSaid(text));
    if (listed.has(key)) assert.equal(box.clipKey(text), key, text);
  }
});

test("phrases and whole sentences have their sound, but for the few listed as silent", () => {
  const silent = new Set(data.silent);
  const texts = [...data.phrases.map(([, latin]) => latin), ...data.sayings.flatMap(([, , , brahui]) => brahui.map(([latin]) => latin))];
  const missing = texts.filter((text) => !silent.has(soundKey(asSaid(text))) && !existsSync(path.join(app, "audio", `${soundKey(asSaid(text))}.m4a`)));
  assert.deepEqual(missing, []);
  assert.ok(silent.size < texts.length / 10, `${silent.size} of ${texts.length} are silent`);
});

test("our letters are written as the voice reads them, or not at all", () => {
  assert.equal(voiceLetters("í piŕíá daro hináŧ."), "ī piṛīā daro hināṭ");
  assert.equal(voiceLetters("Ant xan-ás?"), "ant khanās");
  for (const text of ["", "5 meļ", "نن مشا", "...", "a<b"]) assert.equal(voiceLetters(text), "", text);
  const cannot = [...data.phrases.map(([, latin]) => latin), ...data.entries.map(([latin]) => latin)].filter((text) => !voiceLetters(text));
  assert.deepEqual(cannot, []);
});

test("a question stays a question in the address", () => {
  assert.equal(voiceAddress("Ní antae bataves?"), `/api/brahui-voice?v=1&text=${encodeURIComponent("ní antae bataves?")}`);
  assert.equal(voiceAddress("dá kasar."), "/api/brahui-voice?v=1&text=d%C3%A1%20kasar");
});

test("Brahui typed without marks or in script is said as the dictionary writes it", () => {
  const picks = [{ latin: "ní", script: "نِی" }, { latin: "dír", script: "دِیر" }];
  assert.equal(typedInLetters([{ source: "ni" }, { source: "دیر", stop: "?" }], picks), "ní dír?");
  assert.equal(typedInLetters([{ source: "دیرے" }], [picks[1]]), "");
});

test("the voice speaks a new sentence", async () => {
  assert.deepEqual(breaths("ī bassuṭ. nī antae bataves?"), ["ī bassuṭ.", "nī antae bataves?"]);
  assert.ok(breaths("dā kasar ".repeat(40)).every((part) => part.length <= 140));
  const sound = await speakBrahui(voiceLetters("í piŕíá daro hináŧ"));
  assert.equal(sound[0], 0xff, "an MP3 frame");
  // 48 kbit/s: between one and four seconds.
  assert.ok(sound.length > 6000 && sound.length < 24000, String(sound.length));
});
