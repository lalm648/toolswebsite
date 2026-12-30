import assert from "node:assert/strict";
import { test } from "node:test";
import { heldOnce } from "../src/lib/server/brahui-double.ts";

const RATE = 16000;
const ms = (time) => (time * RATE) / 1000;
/** Sound and silence in turn, in ms, starting with sound. */
const said = (...parts) => Float32Array.from(parts.flatMap((time, at) => Array.from({ length: ms(time) }, (_, i) => (at % 2 ? 0 : 0.2 * Math.sin((2 * Math.PI * 220 * i) / RATE)))));
const sounds = (sound) => {
  const on = Array.from({ length: Math.floor(sound.length / 64) }, (_, at) => sound.subarray(at * 64, at * 64 + 64).some((value) => Math.abs(value) > 0.05));
  return on.filter((now, at) => now && !on[at - 1]).length;
};

test("a doubled letter closes once and opens once: mi-ŧŧú, not mi-ŧ-ŧ-ŧú", () => {
  const three = said(190, 80, 60, 60, 210);
  assert.equal(sounds(three), 3);
  const two = heldOnce(three, RATE, [{ from: ms(180), to: ms(400), last: false }]);
  assert.equal(sounds(two), 2);
  assert.deepEqual(two.subarray(0, ms(180)), three.subarray(0, ms(180)));
  assert.deepEqual(two.subarray(ms(400)), three.subarray(ms(400)));
});

test("a good one is left alone, and laŧŧ keeps the opening at its end", () => {
  const good = said(190, 140, 210);
  assert.deepEqual(heldOnce(good, RATE, [{ from: ms(180), to: ms(340), last: false }]), good);
  const end = said(210, 90, 50, 100);
  assert.deepEqual(heldOnce(end, RATE, [{ from: ms(200), to: ms(420), last: true }]), end);
});
