import assert from "node:assert/strict";
import { test } from "node:test";
import { sideways } from "../src/lib/server/brahui-side-l.ts";

const RATE = 16000;
// Half a second of a plain voiced tone; the l is the last 200 ms before a pause.
const tone = Float32Array.from({ length: 12800 }, (_, i) => (i < 8000 ? 0.2 * Math.sin((2 * Math.PI * 220 * i) / RATE) : i < 9600 ? 0.1 * Math.sin((2 * Math.PI * 220 * i) / RATE) : 0));
const loud = (sound, from, to) => Math.sqrt(sound.subarray(from, to).reduce((sum, value) => sum + value * value, 0) / (to - from));
const hiss = (sound) => sound.map((value, i) => (i ? value - sound[i - 1] : 0));

test("ļ begins mildly, spreads louder and joins the voice without a gap", () => {
  const said = sideways(tone, RATE, [{ from: 4800, to: 8000, quiet: Infinity }], 0.26);
  assert.deepEqual(said.subarray(0, 4800), tone.subarray(0, 4800));
  const breath = hiss(Float32Array.from(said, (value) => value));
  assert.ok(loud(breath, 4800, 5400) < loud(breath, 6400, 7000), "the breath grows");
  for (let at = 4800; at < 6800; at += 200) assert.ok(loud(said, at, at + 200) > 0.02, `no gap at ${at}`);
  assert.ok(said.every(Number.isFinite));
  assert.equal(loud(said, 8000, 12800), 0, "the model's small voiced ending is gone");
});

test("inside a word the voice comes back after ļ, and the next word is untouched", () => {
  const inside = sideways(tone, RATE, [{ from: 2000, to: 4000 }], 0.26);
  assert.deepEqual(inside.subarray(4000), tone.subarray(4000));
  const before = sideways(tone, RATE, [{ from: 2000, to: 4000, quiet: 5000 }], 0.26);
  assert.deepEqual(before.subarray(5000), tone.subarray(5000));
});
