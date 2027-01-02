/*
  ź (ژ), as in baź and haźda: the "s" of "measure". The AI voice says a plain z for it, so it is given
  sh, and the sh is then voiced here: the hum of the throat goes on under a softer breath.
*/
import { pitchOf } from "./brahui-steady.ts";

const bend = (part: number) => Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, part))) ** 2;
const level = (sound: Float32Array) => Math.sqrt(sound.reduce((sum, value) => sum + value * value, 0) / Math.max(1, sound.length));

/** Voices each breath of `places`, which are in samples. `breath`: how much of it is kept. `hum`: how loud the throat is beside the speech around it. */
export function voiced(sound: Float32Array, rate: number, places: Array<{ from: number; to: number }>, breath = 0.4, hum = 0.55): Float32Array {
  const out = sound.slice();
  const ms = (time: number) => Math.round((time * rate) / 1000);
  const pitch = places.length ? pitchOf(sound, rate) : new Float32Array();
  const step = sound.length / Math.max(1, pitch.length);
  for (const { from, to } of places) {
    const end = Math.min(to, sound.length);
    const size = end - from;
    if (size < ms(25)) continue;
    // The pitch and the loudness of the voice beside it, before and after.
    const near = (at: number, way: -1 | 1) => {
      for (let i = 0; i < ms(90) / step; i++) { const found = pitch[Math.round(at / step) + way * i]; if (found > 60) return found; }
      return 0;
    };
    const [before, after] = [near(from, -1), near(end, 1)];
    const first = before || after || 180;
    const last = after || before * 0.94 || 170;
    const loud = Math.max(level(sound.subarray(Math.max(0, from - ms(60)), from)), level(sound.subarray(end, end + ms(60))));
    let turn = 0;
    for (let i = 0; i < size; i++) {
      turn += (2 * Math.PI * (first + ((last - first) * i) / size)) / rate;
      const under = bend(i / ms(12)) * bend((size - i) / ms(before && !after ? 45 : 28));
      const throat = (Math.sin(turn) + 0.55 * Math.sin(2 * turn + 0.6) + 0.22 * Math.sin(3 * turn + 1.1) + 0.08 * Math.sin(4 * turn)) * loud * hum * 1.2;
      // The breath beats with the throat.
      out[from + i] = sound[from + i] * (1 + (breath * (1 + 0.45 * Math.sin(turn)) - 1) * under) + throat * under;
    }
  }
  return out;
}
