/*
  Speaks Brahui in the AI voice of brahui-voice/, for sentences that have no sound file.

  One sentence takes about a third of its own length on one processor. The clips in
  public/brahui/audio were made with the same model and finished the same way: trimmed, made
  equally loud, faded at both ends.
*/
import path from "node:path";
import { Mp3Encoder } from "@breezystack/lamejs";
import { InferenceSession, Tensor } from "onnxruntime-node";
import { sideways } from "./brahui-side-l.ts";
import { steady } from "./brahui-steady.ts";
import { voiced } from "./brahui-voiced.ts";
import letters from "../../../brahui-voice/letters.json" with { type: "json" };

const RATE = 16000;
/** Samples in one beat of the model. */
const BEAT = 256;
/** How strong the breath of ļ is beside the voice. */
const SIDE_BREATH = 0.38;
const ids = letters as Record<string, number>;

let sessions: Promise<[reads: InferenceSession, speaks: InferenceSession]> | undefined;
const voice = () => {
  const load = (name: string) => InferenceSession.create(path.join(process.cwd(), "brahui-voice", name), { intraOpNumThreads: 1, logSeverityLevel: 3 });
  sessions ??= Promise.all([load("reads.onnx"), load("speaks.onnx")]);
  // A failed load is not kept, so the next request tries again.
  sessions.catch(() => { sessions = undefined; });
  return sessions;
};

/*
  How Brahui is said, as the owner, a Brahui speaker, corrected it. Left alone, the model gets all of
  this wrong; the amounts are from measuring its vowels (docs/brahui-checklist.md).
  - o is "know", never near ú; e is "say", never near í; u keeps its pesh, never a zabar. Each is moved
    away from the vowel it slips into. e needs most where a word ends in it, or is only that.
  - The long vowels are held: á, e, o most, then í and ú. The rest is said a little shorter, so that
    speech is no slower for it: "relaxed vowels, not sound speed slower".
  - A doubled consonant inside a word closes one part of it and opens the next: mas-sur, guđ-đíko. At
    the end of a word it is one sound, a little longer: purr, pull (oneSound(), HELD).
  - ae glides from a to e, and is long.
  - kʰ and gʰ are a clear k and g. The model's own "kh" is x and its "gh" is ģ (voiceLetters()).
*/
const SPACE = " .?!,";
const AWAY: Array<[letter: string, from: string, by: (said: string[], at: number) => number]> = [
  ["o", "ū", (said, at) => {
    // "sob not sawb": further away and it opens.
    if (said[at - 1] === "s") return 0.5;
    if (said[at - 1] === "m") return said[at + 1] === "n" ? 0.5 : 0.6;
    return /[dn]/.test(said[at - 1]) || /[dm]/.test(said[at + 1]) ? 1 : 0.75;
  }],
  ["e", "ī", (said, at) => {
    const ends = SPACE.includes(said[at + 1]);
    if (said[at - 1] === "a") return ends && said[at - 2] === " " ? 0.9 : 0.25;
    return !ends ? 0.25 : /[ ']/.test(said[at - 1]) ? 0.9 : 0.8;
  }],
  ["u", "a", () => 0.4],
  // Less than nothing: a goes a little towards á. A true zabar, not a short e (nan, parí).
  ["a", "ā", (said, at) => (said[at + 1] === "e" ? 0 : -0.3)],
];
/** How much longer, and the fewest beats (16 ms) for the letter and for the place after it: in one or two words, and in a sentence. */
const LONGER: Record<string, [stretch: number, few: number, many: number]> = { ā: [1.5, 6, 5], e: [1.45, 5, 4], o: [1.45, 5, 4], ī: [1.2, 4, 3], ū: [1.2, 4, 3] };
const OTHERS = 0.8;

type Reading = { means: Tensor; spreads: Tensor; hidden: Tensor };

/** Mixes places of one reading's means into another's. */
function mix(into: Reading, from: Reading, places: number[], share = 1) {
  const [there, here] = [into.means.data as Float32Array, from.means.data as Float32Array];
  const wide = into.means.dims[2];
  for (const place of places) for (let i = place * wide; i < (place + 1) * wide; i++) there[i] += share * (here[i] - there[i]);
}

async function read(line: string[]): Promise<Reading> {
  const [reads] = await voice();
  const size = line.length * 2 + 1;
  // The model has an empty place before, between and after the letters: letter n is at 2n + 1.
  const { means, spreads, hidden } = await reads.run({
    input_ids: new Tensor("int64", BigInt64Array.from([0, ...line.flatMap((letter) => [ids[letter], 0])], BigInt), [1, size]),
    attention_mask: new Tensor("int64", new BigInt64Array(size).fill(BigInt(1)), [1, size]),
  });
  return { means, spreads, hidden } as Reading;
}

/** Short enough to be said in one breath: a long sentence is split at its commas, or between words. */
export function breaths(text: string, most = 140): string[] {
  const parts: string[] = [];
  for (const sentence of text.match(/[^.?!]+[.?!]*/g) ?? []) {
    let now = "";
    for (const piece of sentence.trim().split(/(?<=,)\s+/).flatMap((part) => (part.length > most ? part.split(/\s+/) : [part]))) {
      if (now && now.length + piece.length + 1 > most) { parts.push(now); now = ""; }
      now = now ? `${now} ${piece}` : piece;
    }
    if (/[^\s.,?!']/.test(now)) parts.push(now);
  }
  return parts;
}

/** The letters as the model reads them. */
export const spelled = (part: string) => [...(/[?!]$/.test(part) ? ` ${part}` : ` ${part.replace(/[\s.,]+$/, "")} .`)
  // ae after a pause has its hamza, or it starts with a "th": "aey not thay".
  .replace(/^ ae(?=[ .?!,])/, " 'ae")
  // "de e": the second e starts afresh, or the two run together.
  .replace(/(?<=[aeiouāīū]) e(?=[ .?!,])/g, " 'e")
  // agŕí, jagŕa, bagjat: straight before another consonant the g is lost ("aŕí", the owner, 30 December 2026). It opens for a moment first.
  .replace(/(?<=[aeiouāīū])g(?=[bdḍjtṭkmnlrṛvwszc])/g, "gă")];

/*
  Two stops written side by side are let go twice, and that is heard as a third: "goded-diko" for
  guđđíko (the owner, 30 December 2026). So the voice is given one, and the mouth stays closed for longer before
  it opens. So is any double at the end of a word. Not gg: that is let go once, and one long g turns
  into a soft one.
*/
const DOUBLE = /(?!gg)(?:(ch|sh|kh|gh|zh|[^\Waeiou])\1(?![a-zāīūḍḷṉṛṭ])|(ch|[ptkbdjṭḍ])\2)/gu;
const STOP = /[ptkbdgjṭḍc]/;
/** Beats for the place before a stop, where the mouth is closed: inside a word, after a long vowel, and at the end of a word. */
const CLOSED = { inside: 8, afterLong: 10, end: 6 };
/** Beats for any other double at the end of a word, and for the place after it. */
const HELD = [5, 3];
/** How long the moment is that a g opens for before another consonant, against a vowel of its own. */
const BRIEF = 0.45;

/** Each of those doubles as one letter, and where they are. */
export function oneSound(letters: string[]): { letters: string[]; held: number[] } {
  const held: number[] = [];
  let gone = 0;
  const line = letters.join("").replace(DOUBLE, (two: string, _end, _inside, at: number) => {
    held.push(at - gone);
    gone += two.length / 2;
    return two.slice(two.length / 2);
  });
  return { letters: [...line], held };
}

/** With an even rhythm the voice hurries a little. This gives it back the pace the owner liked. */
const PACE = 1.07;

/** The fewest beats of each place, and how much longer than the model would each is held. */
export function lengths(said: string[], held: number[] = []): { stretch: Float32Array; least: Float32Array } {
  const size = said.length * 2 + 1;
  const stretch = new Float32Array(size).fill(OTHERS);
  const least = new Float32Array(size);
  const few = said.join("").trim().split(/\s+/).length <= 3;
  const hold = (at: number, letter: number, after: number) => {
    least[at * 2 + 1] = Math.max(least[at * 2 + 1], letter);
    least[at * 2 + 2] = Math.max(least[at * 2 + 2], after);
  };
  said.forEach((letter, at) => {
    const long = LONGER[letter];
    if (long || /[aiu]/.test(letter)) stretch.fill(long?.[0] ?? 1, at * 2 + 1, at * 2 + 3);
    if (long) hold(at, few ? long[1] : long[2], few ? long[1] : long[2]);
    else if (!/[aiu .,?!']/.test(letter) && said[at + 1] === letter) hold(at, 4, few ? 3 : 2);
    if (said.slice(at - 2, at + 1).join("") === " hu") hold(at, 3, 3);
    // rum was heard as "ŧum": a first r is too short to be clear.
    if (few && letter === "r" && said[at - 1] === " ") hold(at, 3, 2);
    if (letter === "a" && said[at + 1] === "e") hold(at, 4, 3);
    else if (letter === "a" && /[āīū]/.test(said[at - 1])) hold(at, 3, 3);
  });
  for (const at of held) {
    // sh, kh and gh are two letters of one sound.
    const after = said[at + 1] === "h" ? at + 2 : at + 1;
    const ends = SPACE.includes(said[after] ?? " ");
    if (STOP.test(said[at]) && !/[kg]h/.test(said.slice(at, after).join(""))) least[at * 2] = Math.max(least[at * 2], ends ? CLOSED.end : /[āīūeo]/.test(said[at - 1]) ? CLOSED.afterLong : CLOSED.inside);
    else hold(after - 1, HELD[0], HELD[1]);
    // The vowel before it stays short, or kadd is heard as "kád".
    if (ends && /[aiu]/.test(said[at - 1])) stretch.fill(0.5, at * 2 - 1, at * 2 + 1);
  }
  return { stretch: stretch.map((times) => times * PACE), least };
}

/** The fewest beats of a word said by itself, by how many vowels it has. */
const ALONE = [0, 28, 31, 42, 54, 64];
/**
 * A short word by itself was over too soon: đas and laŧ took a third of a second ("also shorter", the owner,
 * 30 December 2026), huf a tenth. Mostly its consonants are slowed: a short vowel
 * made longer is heard as another one ("kád" for kadd). The fewest beats for each place, or nothing when the word is long enough.
 */
export function unhurried(said: string[], beats: ArrayLike<number>): Float32Array | undefined {
  const word = said.join("").trim().replace(/[\s.,]+$/, "");
  if (/\s/.test(word)) return undefined;
  const first = said.findIndex((letter) => /[^ .,?!']/.test(letter));
  const last = said.findLastIndex((letter) => /[^ .,?!']/.test(letter));
  let now = 0;
  for (let place = first * 2 + 1; place <= last * 2 + 2; place++) now += beats[place];
  const slower = Math.min(1.8, (ALONE[word.match(/[aeiouāīū]+/g)?.length ?? 0] ?? 0) / now);
  if (!(slower > 1.05)) return undefined;
  return Float32Array.from(beats, (count, place) => (place > first * 2 && place <= last * 2 + 2 ? Math.round(count * (/[aiu]/.test(said[(place - 1) >> 1]) ? 1 + (slower - 1) * 0.3 : slower)) : 0));
}

/*
  The voice lets go of a last consonant with a small vowel of its own: "dassa" for đas, "baga" for bag
  ("dass not dassa", the owner, 30 December 2026). It says it in the pause after the word, so the sound
  stops where the letter does. A stop keeps the puff that opens it.
*/
export function cleanEnd(sound: Float32Array, said: string[], ends: number[]): Float32Array {
  const last = said.findLastIndex((letter) => /[^ .,?!']/.test(letter));
  if (last < 0 || /[aeiouāīū]/.test(said[last])) return sound;
  const word = said.slice(0, last + 1).join("");
  const puff = /[csz]h$|[kg]h$/.test(word) ? (word.endsWith("ch") ? 0.02 : 0) : /[ptkṭq]$/.test(word) ? 0.02 : /[bdgjḍ]$/.test(word) ? 0.008 : 0;
  const stop = ends[last * 2 + 2] + puff * RATE;
  const fade = (/[mnlrṛwy]$/.test(word) ? 0.03 : 0.012) * RATE;
  return sound.map((value, at) => (at <= stop ? value : value * Math.max(0, 1 - (at - stop) / fade)));
}

async function say(part: string): Promise<Float32Array> {
  const { letters, held } = oneSound(spelled(part));
  // ź comes as z and h. The voice says it as sh, and brahui-voiced.ts adds the throat.
  letters.forEach((letter, at) => { if (letter === "z" && letters[at + 1] === "h") letters[at] = "ž"; });
  const said = letters.map((letter) => (({ ḷ: "l", ă: "a", ž: "s" })[letter] ?? letter));
  const size = said.length * 2 + 1;
  const [, speaks] = await voice();
  const line = await read(said);
  const plain = (line.means.data as Float32Array).slice();
  const wide = line.means.dims[2];
  const others = new Map<string, Float32Array>();
  for (const [letter, from] of AWAY) {
    if (said.includes(letter)) others.set(letter, (await read(said.map((one) => (one === letter ? from : one)))).means.data as Float32Array);
  }

  const gliding = said.flatMap((letter, at) => (letter === "a" && said[at + 1] === "e" ? [at] : []));
  if (gliding.length) {
    const open = await read(said.map((letter, at) => (gliding.includes(at - 1) ? " " : letter)));
    mix(line, open, gliding.flatMap((at) => [at * 2, at * 2 + 1]));
    mix(line, open, gliding.map((at) => at * 2 + 2), 0.5);
  }
  const vowel = (at: number) => [at * 2, at * 2 + 1, at * 2 + 2];
  // An e of its own after a vowel is read as after a consonant, or it turns into í.
  const apart = said.flatMap((letter, at) => (letter === "e" && said[at - 1] === "'" && SPACE.includes(said[at + 1]) ? [at] : []));
  if (apart.length) mix(line, await read(said.map((letter, at) => (apart.includes(at + 2) ? "r" : apart.includes(at + 1) ? " " : letter))), apart.flatMap(vowel));
  // It has a little of a in it, and so has ae as a word.
  for (const at of [...apart, ...gliding.filter((one) => said[one - 1] === " " && said[one + 2] === " ").map((one) => one + 1)]) {
    mix(line, await read(said.map((letter, one) => (one === at ? "a" : letter))), vowel(at), 0.42);
  }

  // hur, hullí: after an h that starts a word, u needs more of its pesh.
  const pesh = said.flatMap((letter, at) => (letter === "u" && said[at - 1] === "h" && said[at - 2] === " " ? [at] : []));
  if (pesh.length) mix(line, await read(said.map((letter) => (letter === "u" ? "ū" : letter))), pesh.flatMap(vowel), 0.5);

  const moved = line.means.data as Float32Array;
  for (const [letter, , by] of AWAY) {
    const other = others.get(letter);
    if (!other) continue;
    said.forEach((one, at) => {
      if (one !== letter) return;
      const amount = by(said, at);
      for (let i = Math.max(0, at * 2 - 1) * wide; i < Math.min(size, at * 2 + 4) * wide; i++) moved[i] += amount * (plain[i] - other[i]);
    });
  }
  const { stretch, least } = lengths(said, held);
  letters.forEach((letter, at) => {
    if (letter !== "ă") return;
    stretch.fill(BRIEF, at * 2, at * 2 + 3);
    least.fill(0, at * 2 + 1, at * 2 + 3);
  });
  // ļ is held, so that its breath is heard.
  const sides = letters.flatMap((letter, at) => (letter === "ḷ" ? [{ at, last: SPACE.includes(letters[at + 1]) }] : []));
  for (const { at, last } of sides) {
    least[at * 2 + 1] = Math.max(least[at * 2 + 1], last ? 7 : 4);
    least[at * 2 + 2] = Math.max(least[at * 2 + 2], last ? 7 : 4);
  }
  const speak = () => speaks.run({
    ...line,
    attention_mask: new Tensor("int64", new BigInt64Array(size).fill(BigInt(1)), [1, size]),
    stretch: new Tensor("float32", stretch, [1, 1, size]),
    least: new Tensor("float32", least, [1, 1, size]),
  }, ["waveform", "lengths"]);
  let { waveform, lengths: beats } = await speak();
  const slower = unhurried(said, beats.data as Float32Array);
  if (slower) {
    least.set(slower);
    ({ waveform, lengths: beats } = await speak());
  }
  // A question keeps its climb at the end.
  const calm = steady(waveform.data as Float32Array, RATE, { keep: 0.65, settle: /\?$/.test(part) ? 0 : 1.5, move: 0 });
  let end = 0;
  const ends = Array.from(beats.data as Float32Array, (count) => (end += Number(count) * BEAT));
  const hums = letters.flatMap((letter, at) => (letter === "ž" ? [{ from: ends[at * 2], to: ends[at * 2 + 4] }] : []));
  return finish(sideways(letters[said.findLastIndex((letter) => /[^ .,?!']/.test(letter))] === "ḷ" ? calm : voiced(cleanEnd(calm, said, ends), RATE, hums, 0.55, 0.42), RATE, sides.map(({ at, last }) => ({ from: ends[at * 2], to: ends[at * 2 + 2], quiet: !last ? undefined : /[a-zāīūḍḷṉṛṭ]/.test(letters.slice(at + 1).join("")) ? ends[at * 2 + 3] : Infinity })), SIDE_BREATH));
}

function finish(sound: Float32Array): Float32Array {
  const near = (at: number) => {
    let sum = 0;
    for (let i = Math.max(0, at - 80); i < Math.min(sound.length, at + 80); i++) sum += Math.abs(sound[i]);
    return sum / 160;
  };
  let first = 0;
  let last = sound.length - 1;
  while (first < last && near(first) < 0.012) first += 40;
  while (last > first && near(last) < 0.012) last -= 40;
  const cut = sound.slice(Math.max(0, first - 480), Math.min(sound.length, last + 960));
  if (!cut.length) return cut;

  // As loud as the louder half of it, so pauses do not count.
  const loud = cut.map((value) => value * value).sort().subarray(cut.length >> 1);
  const level = Math.sqrt(loud.reduce((sum, value) => sum + value, 0) / loud.length);
  const peak = cut.reduce((most, value) => Math.max(most, Math.abs(value)), 0);
  const gain = level && peak ? Math.min(0.14 / level, 0.9 / peak) : 0;
  return cut.map((value, at) => value * gain * Math.min(1, at / 80, (cut.length - 1 - at) / 320));
}

let queue: Promise<unknown> = Promise.resolve();

/** `text` as voiceLetters() writes it. The sound is an MP3. */
export function speakBrahui(text: string): Promise<Uint8Array<ArrayBuffer>> {
  // One at a time: two at once take twice as long each, and twice the memory.
  const spoken = queue.then(async () => {
    const encoder = new Mp3Encoder(1, RATE, 48);
    const file: Uint8Array[] = [];
    const add = (sound: Float32Array) => {
      const whole = Int16Array.from(sound, (value) => Math.round(Math.max(-1, Math.min(1, value)) * 32767));
      for (let at = 0; at < whole.length; at += 1152) file.push(new Uint8Array(encoder.encodeBuffer(whole.subarray(at, at + 1152))));
    };
    add(new Float32Array(RATE * 0.06));
    for (const part of breaths(text)) {
      add(await say(part));
      add(new Float32Array(RATE * (/[.?!]$/.test(part) ? 0.35 : 0.12)));
    }
    file.push(new Uint8Array(encoder.flush()));
    return new Uint8Array(await new Blob(file as BlobPart[]).arrayBuffer());
  });
  queue = spoken.catch(() => {});
  return spoken;
}
