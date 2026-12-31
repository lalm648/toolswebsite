/* One player for the whole app. A new sound stops the one before. */
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { useSyncExternalStore } from "react";
import { asSaid, clipAddress, soundKey, voiceAddress, voiceLetters, CLIP_REV } from "@site/tools/brahui-sound.ts";
import { fetchSound, soundAt } from "./files";
import { SITE, spoken, words } from "./words";
import clips from "../../data/clips.js";

/** The sounds that came with the app. */
const inside = clips as Record<string, number | undefined>;

/** A sound file of the site ("clip"), or a sentence its voice says when asked ("voice"). */
export type Sound = { clip: string } | { voice: string };
type Now = { id: string; state: "" | "making" | "playing" | "failed" };

const QUIET: Now = { id: "", state: "" };
let now = QUIET;
const listeners = new Set<() => void>();
const tell = (next: Now) => { now = next; listeners.forEach((hear) => hear()); };
const listen = (hear: () => void) => { listeners.add(hear); return () => { listeners.delete(hear); }; };
/** What the button with this id shows. */
export const useSoundState = (id: string) => useSyncExternalStore(listen, () => (now.id === id ? now.state : ""), () => "");
/** The id being played, for a list that marks its row. */
export const usePlaying = () => useSyncExternalStore(listen, () => now.id, () => "");

/** Where Brahui is heard, or nothing when the voice cannot say it. */
export function soundOf(latin: string): Sound | null {
  const said = asSaid(latin);
  return spoken().has(said) ? { clip: soundKey(said) } : voiceLetters(latin) ? { voice: latin } : null;
}
const nameOf = (sound: Sound) => ("clip" in sound ? `${sound.clip}-${words().sounds}.m4a` : `v${soundKey(voiceAddress(sound.voice))}.mp3`);
const addressOf = (sound: Sound) => SITE + ("clip" in sound ? clipAddress(sound.clip).replace(/v=.*$/, `v=${words().sounds}`) : voiceAddress(sound.voice));

async function sourceOf(sound: Sound): Promise<number | { uri: string }> {
  const clip = "clip" in sound ? inside[sound.clip] : undefined;
  if (clip && words().sounds === CLIP_REV) return clip;
  try { return { uri: await fetchSound(nameOf(sound), addressOf(sound)) }; }
  // Without internet, the sound the app came with is better than none.
  catch (error) { if (clip) return clip; throw error; }
}

let player: AudioPlayer | undefined;
let turn = 0;
let finished: ((whole: boolean) => void) | undefined;
function thePlayer() {
  if (player) return player;
  setAudioModeAsync({ playsInSilentMode: true, interruptionMode: "duckOthers" }).catch(() => {});
  player = createAudioPlayer(null, { updateInterval: 100 });
  player.addListener("playbackStatusUpdate", (status) => { if (status.didJustFinish) finished?.(true); });
  return player;
}

const say = (source: number | { uri: string }, rate: number) => new Promise<boolean>((done, fail) => {
  const speaker = thePlayer();
  const late = setTimeout(() => end(() => fail(new Error("not played"))), 30_000);
  const end = (next: () => void) => { clearTimeout(late); finished = undefined; next(); };
  finished = (whole) => end(() => done(whole));
  try {
    speaker.replace(source);
    speaker.setPlaybackRate(rate);
    speaker.play();
  } catch (error) { end(() => fail(error)); }
});

export function stop() {
  turn++;
  finished?.(false);
  try { player?.pause(); } catch { /* It had not begun. */ }
  tell(QUIET);
}

/** Plays sounds one after another. Each has the id of the button or row that shows it. */
export async function play(list: Array<{ id: string; sound: Sound }>, rate = 1): Promise<void> {
  stop();
  const mine = turn;
  let at = list[0];
  try {
    for (let place = 0; place < list.length; place++) {
      at = list[place];
      tell({ id: at.id, state: "making" });
      const next = list[place + 1];
      const source = sourceOf(at.sound);
      if (next) source.then(() => sourceOf(next.sound)).catch(() => {});
      const ready = await source;
      if (mine !== turn) return;
      tell({ id: at.id, state: "playing" });
      if (!(await say(ready, rate)) || mine !== turn) return;
    }
    tell(QUIET);
  } catch {
    if (mine === turn) tell({ id: at.id, state: "failed" });
  }
}

/** Fetches sounds before they are asked for. */
export function fetchAhead(clips: string[]) {
  for (const clip of clips) if (clip && !inside[clip]) sourceOf({ clip }).catch(() => {});
}
/** Every sound in the list onto the phone, a few at a time. Tells how many are there. */
export async function keepSounds(clips: string[], progress: (done: number) => void, goOn: () => boolean): Promise<number> {
  let next = 0, done = 0, failed = 0;
  const work = async () => {
    while (next < clips.length && goOn() && failed < 12) {
      const sound = { clip: clips[next++] };
      try { if (!inside[sound.clip]) await fetchSound(nameOf(sound), addressOf(sound)); done++; } catch { failed++; }
      if (done % 10 === 0) progress(done);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
  progress(done);
  return done;
}
export const isKept = (clip: string) => Boolean(inside[clip]) || soundAt(nameOf({ clip })) !== null;
