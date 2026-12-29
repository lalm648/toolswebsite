/*
  Speaks Brahui in the AI voice of brahui-voice/, for sentences that have no sound file.

  One sentence takes about a third of its own length on one processor. The clips in
  public/brahui/audio were made with the same model and finished the same way: trimmed, made
  equally loud, faded at both ends.
*/
import path from "node:path";
import { Mp3Encoder } from "@breezystack/lamejs";
import { InferenceSession, Tensor } from "onnxruntime-node";
import { steady } from "./brahui-steady.ts";
import letters from "../../../brahui-voice/letters.json" with { type: "json" };

const RATE = 16000;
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
  Brahui e, o and á are always long and never change on the way: they, know, father. Left alone, the
  model says o almost as ú (kuno like "zoo"), e near í, and all three short. So each o is moved away
  from ú, each e away from í, and the three are held longer. The owner, a Brahui speaker, heard the
  fault; the amounts are from measuring the vowels (docs/brahui-checklist.md).
*/
const AWAY: Array<[letter: string, from: string, by: (before: string) => number]> = [
  ["o", "ū", (before) => (/[mn]/.test(before) ? 0.9 : 0.8)],
  ["e", "ī", () => 0.25],
];
const LONGER: Record<string, number> = { o: 1.6, e: 1.6, ā: 1.5 };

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

async function say(part: string): Promise<Float32Array> {
  const text = /[?!]$/.test(part) ? ` ${part}` : ` ${part.replace(/[\s.,]+$/, "")} .`;
  const said = [...text];
  const size = said.length * 2 + 1;
  const attention_mask = new Tensor("int64", new BigInt64Array(size).fill(BigInt(1)), [1, size]);
  const [reads, speaks] = await voice();
  // The model has an empty place before, between and after the letters.
  const read = (line: string[]) =>
    reads.run({ input_ids: new Tensor("int64", BigInt64Array.from([0, ...line.flatMap((letter) => [ids[letter], 0])], BigInt), [1, size]), attention_mask });

  const { means, spreads, hidden } = await read(said);
  const plain = means.data as Float32Array;
  const wide = plain.length / size;
  const moved = plain.slice();
  for (const [letter, from, by] of AWAY) {
    if (!said.includes(letter)) continue;
    const other = (await read(said.map((one) => (one === letter ? from : one)))).means.data as Float32Array;
    said.forEach((one, at) => {
      if (one !== letter) return;
      const amount = by(said[at - 1] ?? "");
      for (let i = Math.max(0, at * 2 - 1) * wide; i < Math.min(size, at * 2 + 4) * wide; i++) moved[i] += amount * (plain[i] - other[i]);
    });
  }
  const stretch = new Float32Array(size).fill(1);
  const least = new Float32Array(size);
  const few = said.join("").trim().split(/\s+/).length <= 2;
  said.forEach((letter, at) => {
    if (!LONGER[letter]) return;
    stretch.fill(LONGER[letter], at * 2 + 1, at * 2 + 3);
    least.fill(few ? 5 : 4, at * 2 + 1, at * 2 + 3);
  });
  const { waveform } = await speaks.run({
    attention_mask, spreads, hidden,
    means: new Tensor("float32", moved, means.dims),
    stretch: new Tensor("float32", stretch, [1, 1, size]),
    least: new Tensor("float32", least, [1, 1, size]),
  }, ["waveform"]);
  // A question keeps its climb at the end.
  const calm = steady(waveform.data as Float32Array, RATE, { keep: 0.65, settle: /\?$/.test(part) ? 0 : 1.5, move: 0 });
  return finish(calm);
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
