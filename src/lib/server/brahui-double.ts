/*
  A doubled stop closes one part of the word and opens the next: kʰaŧ-ŧár, one closing and one
  opening with silence between. The voice sometimes lets go of the first letter as well, which is
  heard as a third: mi-ŧ-ŧ-ŧú (the owner, 30 December 2026). That extra tap is taken out here.
*/
const STEP = 0.004;
/** The shortest silence that counts as the mouth being closed, in steps. */
const CLOSED = 5;

/** `places`: where each doubled letter starts and ends, in samples. `last`: it ends its word, and is let go once at the end (laŧŧ). */
export function heldOnce(sound: Float32Array, rate: number, places: Array<{ from: number; to: number; last: boolean }>): Float32Array {
  const step = Math.round(rate * STEP);
  const loud = Array.from({ length: Math.floor(sound.length / step) }, (_, at) => {
    let sum = 0;
    for (let i = at * step; i < (at + 1) * step; i++) sum += sound[i] * sound[i];
    return Math.sqrt(sum / step);
  });
  const quiet = 0.045 * ([...loud].sort((a, b) => a - b)[Math.floor(loud.length * 0.95)] ?? 0);
  const out = sound.slice();
  for (const { from, to, last: ending } of places) {
    const gaps: Array<[start: number, end: number]> = [];
    let start = -1;
    const [first, last] = [Math.max(0, Math.floor(from / step)), Math.min(loud.length, Math.ceil(to / step))];
    for (let at = first; at <= last; at++) {
      if (at < last && loud[at] <= quiet) { if (start < 0) start = at; }
      else if (start >= 0) {
        if (at - start >= CLOSED && !(ending && at === last)) gaps.push([start, at]);
        start = -1;
      }
    }
    if (gaps.length > 1) out.fill(0, gaps[0][1] * step - step, gaps[gaps.length - 1][0] * step + step);
  }
  return out;
}
