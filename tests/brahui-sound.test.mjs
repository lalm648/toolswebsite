import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { asSaid, soundKey } from "../src/lib/tools/brahui-sound.ts";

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
  const source = html.slice(html.indexOf("function clipKey(s){"), html.indexOf("function playClip("));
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
