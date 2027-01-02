import assert from "node:assert/strict";
import { test } from "node:test";
import { voiced } from "../src/lib/server/brahui-voiced.ts";

const RATE = 16000;
// A vowel, 100 ms of breath, and a vowel again.
const sound = Float32Array.from({ length: 9600 }, (_, i) => (i >= 4000 && i < 5600 ? 0.1 * Math.sin(i * i) : 0.2 * Math.sin((2 * Math.PI * 200 * i) / RATE)));
const low = (part) => { let [a, b] = [0, 0]; part.forEach((value, i) => { a += value * Math.cos((2 * Math.PI * 200 * i) / RATE); b += value * Math.sin((2 * Math.PI * 200 * i) / RATE); }); return Math.hypot(a, b) / part.length; };

test("ź hums under its breath, and the sounds beside it are untouched", () => {
  const said = voiced(sound, RATE, [{ from: 4000, to: 5600 }], 0.55, 0.42);
  assert.ok(low(said.subarray(4400, 5200)) > 5 * low(sound.subarray(4400, 5200)), "the throat is heard");
  assert.deepEqual(said.subarray(0, 4000), sound.subarray(0, 4000));
  assert.deepEqual(said.subarray(5600), sound.subarray(5600));
  assert.ok(said.every(Number.isFinite));
  assert.deepEqual(voiced(sound, RATE, []), sound);
});
