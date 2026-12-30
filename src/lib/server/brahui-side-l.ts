/*
  ļ (ڷ), Brahui's own l: páļ, meļ, seļ. The tongue stands as for l, but there is no voice, only breath
  that spreads past its side. The AI voice never learned it and says a plain l, so it is given an l,
  and the l is then turned into breath here.
*/

/** Noise that is the same every time, so a sentence always sounds alike. */
function noise(size: number): Float32Array {
  let state = 20261229;
  return Float32Array.from({ length: size }, () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2147483648 - 1;
  });
}

function even(sound: Float32Array): Float32Array {
  const level = Math.sqrt(sound.reduce((sum, value) => sum + value * value, 0) / sound.length) || 1;
  return sound.map((value) => value / level);
}

/** Only what lies above (or below) `edge` Hz: a second-order filter, run twice. */
function past(sound: Float32Array, rate: number, edge: number, above: boolean): Float32Array {
  const turn = (2 * Math.PI * edge) / rate;
  const cos = Math.cos(turn);
  const slope = Math.sin(turn) / Math.SQRT2;
  const middle = above ? -(1 + cos) : 1 - cos;
  let now = sound;
  for (let pass = 0; pass < 2; pass++) {
    const out = new Float32Array(now.length);
    for (let i = 0; i < now.length; i++) {
      out[i] = ((Math.abs(middle) / 2) * (now[i] + (now[i - 2] ?? 0)) + middle * (now[i - 1] ?? 0) + 2 * cos * (out[i - 1] ?? 0) - (1 - slope) * (out[i - 2] ?? 0)) / (1 + slope);
    }
    now = out;
  }
  return now;
}

/** `breath` in the shape the mouth has in `sound` (linear prediction). */
function mouthed(breath: Float32Array, sound: Float32Array): Float32Array {
  const order = 14;
  const windowed = sound.map((value, i) => value * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / sound.length)));
  const like = Array.from({ length: order + 1 }, (_, lag) => windowed.reduce((sum, value, i) => sum + value * (windowed[i + lag] ?? 0), 0));
  if (!like[0]) return breath;
  let left = like[0] * 1.001;
  let shape: number[] = [];
  for (let n = 0; n < order; n++) {
    const step = (like[n + 1] - shape.reduce((sum, value, i) => sum + value * like[n - i], 0)) / left;
    shape = [...shape.map((value, i) => value - step * shape[n - 1 - i]), step];
    left *= 1 - step * step;
  }
  const out = new Float32Array(breath.length);
  for (let i = 0; i < out.length; i++) out[i] = breath[i] + shape.reduce((sum, value, k) => sum + value * (out[i - 1 - k] ?? 0), 0);
  return out;
}

export type Side = { /** Where the l starts and ends, in samples. */ from: number; to: number; /** Where the next word starts, if the l ends its word. */ quiet?: number };

/** Turns each l of `places` into ļ. `strength`: how loud the breath is beside the voice. */
export function sideways(sound: Float32Array, rate: number, places: Side[], strength: number): Float32Array {
  const out = sound.slice();
  const spoken = sound.filter((value) => Math.abs(value) > 0.01);
  if (!spoken.length) return out;
  const loud = Math.sqrt(spoken.reduce((sum, value) => sum + value * value, 0) / spoken.length);
  const ms = (time: number) => Math.round((time * rate) / 1000);
  for (const { from, to, quiet } of places) {
    const last = quiet !== undefined;
    // One sound, not two joined: the breath begins mildly under the voice of the l and spreads
    // louder while the voice fades away beneath it (the owner, 29 December 2026). It is soft, near to
    // "lh" and without the edge of an s: "softer and gentler", a step towards the strong one (30 December).
    const start = from;
    const size = Math.min(to, sound.length) - start;
    if (size < ms(40)) continue;
    const raw = noise(size);
    const spread = even(past(past(raw, rate, 1700, true), rate, 4200, false));
    const mouth = even(mouthed(raw, sound.subarray(from, to)));
    const swell = size * (last ? 0.6 : 0.5);
    const fall = last ? size * 0.4 : ms(25);
    const bend = (part: number) => Math.sin((Math.PI / 2) * Math.max(0, Math.min(1, part))) ** 2;
    for (let i = 0; i < size; i++) {
      const breath = bend(i / swell) * bend((size - i) / fall);
      const fades = 1 - bend((i / size - 0.1) / (last ? 0.65 : 0.45));
      const voice = last ? fades : Math.max(fades, 1 - bend((size - i) / fall));
      out[start + i] = sound[start + i] * voice + (0.65 * spread[i] + 0.75 * mouth[i]) * loud * strength * breath;
    }
    // The model lets go of an l with a small voiced sound, which ļ does not have.
    if (last) {
      for (let i = start + size; i < Math.min(quiet, out.length); i++) out[i] = sound[i] * bend(1 - (quiet - i) / ms(15));
    }
  }
  return out;
}
