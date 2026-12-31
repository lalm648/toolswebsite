/*
  Steadies the AI voice. Left alone its pitch trembles, and it climbs at the end of a word as if
  every word were a question, more so in the long vowels, which sounds like a cartoon.

  The sound is taken apart into single beats of the voice and laid down again (pitch-synchronous
  overlap-add) on a smooth melody that settles at the end. Nothing else in it changes.
*/
const STEP = 0.005;
const LOW = 130;
/** A tired voice drops to half its pitch, so beats are looked for down to here. */
const DEEP = 78;
const HIGH = 420;
/** How much more a beat is like the one after the next than like the next, where the voice is tired. */
const TIRED = 0.04;

export type Melody = { /** How much of the rise and fall is kept, 0 to 1. */ keep: number; /** Semitones the end settles by. */ settle: number; /** Semitones the whole voice moves. */ move: number };

/** A plain low pass: two running means, which leave the beats where they are. */
function softened(sound: Float32Array, reach: number): Float32Array {
  let out = sound;
  for (let pass = 0; pass < 2; pass++) {
    const next = new Float32Array(out.length);
    let sum = 0;
    for (let at = -reach; at < out.length; at++) {
      if (at + reach < out.length) sum += out[at + reach];
      if (at - reach - 1 >= 0) sum -= out[at - reach - 1];
      if (at >= 0) next[at] = sum / (2 * reach + 1);
    }
    out = next;
  }
  return out;
}

/** What a turn of so many octaves costs. A fall to half and back is no melody but a tired voice. */
const turn = (octaves: number) => Math.min(2 * octaves, 0.3 + 2 * Math.abs(octaves - 1));

/** The pitch every 5 ms, 0 where there is none: the best path through each moment's likely pitches. */
export function pitchOf(sound: Float32Array, rate: number): Float32Array {
  const soft = softened(sound, Math.round(rate / 4000));
  const hop = Math.round(rate * STEP);
  const half = Math.round(rate * 0.016);
  const [short, long] = [Math.floor(rate / HIGH), Math.ceil(rate / DEEP)];
  const count = Math.floor(sound.length / hop);
  const loudest = soft.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
  const moments: Array<Array<{ pitch: number; cost: number; back: number }>> = [];
  for (let m = 0; m < count; m++) {
    const options = [{ pitch: 0, cost: 0.45, back: 0 }];
    const middle = m * hop;
    const first = middle - half - (long >> 1);
    if (first >= 0 && middle + half + long < soft.length) {
      const match = new Float32Array(long + 2);
      let energy = 0;
      for (let i = 0; i < 2 * half; i++) energy += soft[first + i] ** 2;
      if (Math.sqrt(energy / (2 * half)) > loudest * 0.02) {
        for (let lag = short - 1; lag <= long + 1; lag++) {
          let [both, other] = [0, 0];
          for (let i = 0; i < 2 * half; i++) { both += soft[first + i] * soft[first + i + lag]; other += soft[first + i + lag] ** 2; }
          match[lag] = both / Math.sqrt(energy * other + 1e-12);
        }
        for (let lag = short; lag <= long; lag++) {
          if (match[lag] < (lag > rate / LOW ? 0.7 : 0.5) || match[lag] < match[lag - 1] || match[lag] < match[lag + 1]) continue;
          const bend = match[lag - 1] - 2 * match[lag] + match[lag + 1];
          const exact = lag + (bend ? (0.5 * (match[lag - 1] - match[lag + 1])) / bend : 0);
          // A shorter beat wins a tie: twice the beat fits just as well.
          options.push({ pitch: rate / exact, cost: 1 - match[lag] + 0.12 * Math.log2(Math.min(lag, rate / LOW) / short) + (lag > rate / LOW ? 0.03 : 0), back: 0 });
        }
      }
    }
    if (m) {
      for (const option of options) {
        let best = Infinity;
        moments[m - 1].forEach((before, index) => {
          const jump = !option.pitch !== !before.pitch ? 0.25 : option.pitch ? turn(Math.abs(Math.log2(option.pitch / before.pitch))) : 0;
          if (before.cost + jump < best) { best = before.cost + jump; option.back = index; }
        });
        option.cost += best;
      }
    }
    moments.push(options);
  }
  const pitch = new Float32Array(count);
  let at = moments.length ? moments[count - 1].reduce((least, option, index, all) => (option.cost < all[least].cost ? index : least), 0) : 0;
  for (let m = count - 1; m >= 0; m--) { pitch[m] = moments[m][at].pitch; at = moments[m][at].back; }
  // Half the pitch is a tired voice: it is taken as whole, and evenBeats() mends it.
  return pitch.map((value) => (value && value < LOW ? value * 2 : value));
}

/** The sound between two samples: a windowed sinc over eight of them. */
function between(sound: Float32Array, at: number): number {
  const whole = Math.floor(at);
  const part = at - whole;
  if (part < 1e-4) return sound[whole] ?? 0;
  let sum = 0;
  for (let k = -3; k <= 4; k++) {
    const x = Math.PI * (part - k);
    sum += (sound[whole + k] ?? 0) * (Math.sin(x) / x) * (0.5 + 0.5 * Math.cos(x / 4.5));
  }
  return sum;
}

/**
 * At the end of a phrase the voice often tires: every second beat goes weak, so it drops to half its
 * pitch and rattles. There each weak beat is said as the strong one beside it. Returns, for every beat, the one to say.
 */
export function evenBeats(sound: Float32Array, beats: number[]): number[] {
  const said = beats.map((_, at) => at);
  const like = (one: number, two: number) => {
    const reach = Math.round((beats[one + 1] - beats[one]) / 2);
    const [a, b] = [Math.round(beats[one]), Math.round(beats[two])];
    let [both, mine, other] = [0, 1e-9, 1e-9];
    for (let i = -reach; i <= reach; i++) { const [x, y] = [sound[a + i] ?? 0, sound[b + i] ?? 0]; both += x * y; mine += x * x; other += y * y; }
    // Alike in shape and in loudness.
    return (2 * both) / (mine + other);
  };
  const tired = beats.map((_, at) => (at + 2 < beats.length ? like(at, at + 2) - like(at, at + 1) : 0));
  const even = tired.map((_, at) => { const near = tired.slice(Math.max(0, at - 2), at + 3); return near.reduce((sum, value) => sum + value, 0) / near.length; });
  const strength = (at: number) => { let sum = 0; const from = Math.round(beats[at]); for (let i = -30; i <= 30; i++) sum += (sound[from + i] ?? 0) ** 2; return sum; };
  for (let at = 0; at < beats.length; at++) {
    if (even[at] < TIRED) continue;
    const from = at;
    while (at + 1 < beats.length && even[at + 1] >= TIRED) at++;
    const to = Math.min(beats.length - 1, at + 2);
    if (to - from < 4) continue;
    const sums = [0, 0];
    for (let i = from; i <= to; i++) sums[(i - from) % 2] += strength(i);
    const strong = sums[1] > sums[0] ? 1 : 0;
    for (let i = from; i <= to; i++) if ((i - from) % 2 !== strong) said[i] = i > from ? i - 1 : i + 1;
  }
  return said;
}

export function steady(sound: Float32Array, rate: number, { keep, settle, move }: Melody): Float32Array {
  const pitch = pitchOf(sound, rate);
  const runs: Array<[from: number, to: number]> = [];
  for (let m = 0; m < pitch.length; m++) {
    if (!pitch[m]) continue;
    const from = m;
    while (m + 1 < pitch.length && pitch[m + 1]) m++;
    if (m - from >= 8) runs.push([from, m]);
  }
  if (!runs.length) return sound;
  const tones = runs.flatMap(([from, to]) => [...pitch.subarray(from, to + 1)].map(Math.log2)).sort((a, b) => a - b);
  const home = tones[tones.length >> 1];
  const end = runs[runs.length - 1][1];
  const settling = Math.min(70, (end - runs[0][0]) * 0.6);

  /* The new melody: smooth over about a tenth of a second, nearer to the middle, and settling at the end. */
  const melody = new Float32Array(pitch.length);
  for (const [from, to] of runs) {
    for (let m = from; m <= to; m++) {
      let [sum, weight] = [0, 0];
      for (let near = Math.max(from, m - 20); near <= Math.min(to, m + 20); near++) {
        const w = Math.exp(-0.5 * ((near - m) / 8) ** 2);
        sum += w * Math.log2(pitch[near]);
        weight += w;
      }
      const late = settle ? Math.min(1, Math.max(0, (m - (end - settling)) / settling)) : 0;
      const away = sum / weight - home;
      // What climbs above the middle at the end is brought down to it.
      melody[m] = 2 ** (home + move / 12 + (away > 0 ? away * keep * (1 - late) : away * keep) - (settle / 12) * late * late);
    }
  }

  /* The beats of the voice as it is, and steps of 5 ms where there is no pitch. */
  const soft = softened(sound, Math.round(rate / 1600));
  const hop = Math.round(rate * STEP);
  const beats: number[] = [];
  const voiced = new Set<number>();
  const out = new Float32Array(sound.length);
  const total = new Float32Array(sound.length);
  const laid: Array<[to: number, beat: number]> = [];
  let last = 0;
  const plain = (until: number) => {
    for (; last < until; last += hop) { laid.push([last, beats.length]); beats.push(last); }
  };
  for (const [from, to] of runs) {
    const [start, stop] = [from * hop, Math.min(sound.length - 1, to * hop)];
    const beatAt = (at: number) => rate / pitch[Math.min(to, Math.max(from, Math.round(at / hop)))];
    const peak = (low: number, high: number) => {
      let best = Math.max(0, Math.round(low));
      for (let i = best; i <= Math.min(sound.length - 1, high); i++) if (soft[i] > soft[best]) best = i;
      return best;
    };
    const mine: number[] = [];
    let now = peak(start, start + beatAt(start));
    plain(now - hop / 2);
    /* The next beat is where the sound is most like this one, to a fraction of a sample: a whole
       sample is more than one per cent of a beat, and that alone is heard as roughness. */
    while (now <= stop) {
      mine.push(now);
      const beat = beatAt(now);
      const reach = Math.round(beat / 2);
      const [here, far] = [Math.round(now), Math.ceil(beat * 0.15)];
      const like = (shift: number) => {
        let [both, other] = [0, 1e-9];
        for (let i = -reach; i <= reach; i++) { const b = soft[here + shift + i] ?? 0; both += (soft[here + i] ?? 0) * b; other += b * b; }
        return both / Math.sqrt(other);
      };
      let best = Math.round(beat);
      let most = -Infinity;
      for (let shift = Math.round(beat) - far; shift <= Math.round(beat) + far; shift++) { const match = like(shift); if (match > most) { most = match; best = shift; } }
      const [left, right] = [like(best - 1), like(best + 1)];
      const bend = left - 2 * most + right;
      now += best + (bend < 0 ? Math.max(-0.5, Math.min(0.5, (0.5 * (left - right)) / bend)) : 0);
    }
    const base = beats.length;
    beats.push(...mine);
    mine.forEach((_, at) => voiced.add(base + at));
    const say = evenBeats(sound, mine);
    let near = 0;
    let put = mine[0];
    while (put <= mine[mine.length - 1]) {
      while (near + 1 < mine.length && Math.abs(mine[near + 1] - put) <= Math.abs(mine[near] - put)) near++;
      laid.push([put, base + say[near]]);
      put += rate / melody[Math.min(to, Math.max(from, Math.round(put / hop)))];
    }
    last = mine[mine.length - 1] + hop;
  }
  plain(sound.length);

  /* A beat much louder or softer than its neighbours is heard as shaking too. */
  const power = beats.map((at) => {
    let sum = 0;
    for (let i = Math.max(0, Math.round(at) - hop); i < Math.min(sound.length, at + hop); i++) sum += sound[i] ** 2;
    return Math.log(Math.sqrt(sum / (2 * hop)) + 1e-5);
  });
  const level = power.map((mine, at) => {
    const near = power.slice(Math.max(0, at - 3), at + 4);
    const even = near.reduce((sum, value) => sum + value, 0) / near.length;
    return voiced.has(at) && near.length === 7 ? Math.exp(Math.max(-0.25, Math.min(0.25, even - mine))) : 1;
  });

  for (const [to, index] of laid) {
    const from = beats[index];
    const before = Math.max(1, from - (beats[index - 1] ?? from - hop));
    const after = Math.max(1, (beats[index + 1] ?? from + hop) - from);
    for (let n = Math.max(0, Math.ceil(to - before)); n <= Math.min(sound.length - 1, to + after); n++) {
      const i = n - to;
      const w = 0.5 + 0.5 * Math.cos((Math.PI * i) / (i < 0 ? before : after));
      out[n] += w * level[index] * between(sound, from + i);
      total[n] += w;
    }
  }
  return out.map((value, at) => value / Math.max(total[at], 0.35));
}
