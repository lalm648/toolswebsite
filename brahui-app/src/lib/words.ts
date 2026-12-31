/*
  The words. They are inside the app, so it opens and searches without internet. Once a day it asks the site
  whether they have changed, and if so fetches them for the next time the app is opened.
*/
import type { AppMore, AppWords } from "@site/data/brahui-app-data.ts";
import { takeMoreKeys, takeWordKeys } from "@site/data/brahui-app-keys.ts";
import type { DictionaryRow } from "@site/data/brahui-address.ts";
import { createLookup } from "@site/tools/brahui-lookup.ts";
import { asSaid, soundKey } from "@site/tools/brahui-sound.ts";
import { createTranslator } from "@site/tools/brahui-translate.ts";
import { readText, removeText, writeText } from "./files";

export const SITE = "https://www.webutilia.com";
const SHAPE = 1;
const DAY = 86_400_000;
const inside: string = require("../../data/made.js");

type State = { inside: string; made: string; asked: number };
const readState = (): State | null => { try { return JSON.parse(readText("words-state.json") ?? "null"); } catch { return null; } };
const forget = () => { for (const name of ["words-state.json", "words.json", "more.json"]) removeText(name); };

/** Newer words count only for the app they were fetched by: an update from the store brings its own. */
const state = readState();
const newer = Boolean(state && state.inside === inside && state.made !== inside);
const good = (words: AppWords | null): words is AppWords => words?.shape === SHAPE && words.rows.length > 5000 && words.topics.length > 0 && Boolean(words.keys);
const goodMore = (more: AppMore | null): more is AppMore => more?.shape === SHAPE && (more.translator?.entries?.length ?? 0) > 5000 && Boolean(more.keys);

function read<T>(name: "words" | "more", check: (value: T | null) => value is T): T {
  if (newer) {
    try {
      const value = JSON.parse(readText(`${name}.json`) ?? "null") as T | null;
      if (check(value)) return value;
    } catch { /* The words inside the app are used instead. */ }
    forget();
  }
  return JSON.parse(name === "words" ? require("../../data/words.js") : require("../../data/more.js")) as T;
}

/** Made when first asked for. The test build (EXPO_PUBLIC_TIMES) writes down how long each takes. */
const once = <T,>(make: () => T, name = "") => {
  let made: T | undefined;
  return () => {
    if (made !== undefined) return made;
    const start = performance.now();
    made = make();
    if (process.env.EXPO_PUBLIC_TIMES && name) console.log(`TIME ${name} ${Math.round(performance.now() - start)} ms`);
    return made;
  };
};

export const words = once(() => read<AppWords>("words", good), "words");
export const more = once(() => read<AppMore>("more", goodMore), "more");
export const lookup = once(() => { takeWordKeys(words()); return createLookup(words().rows); }, "search");
export const translate = once(() => {
  takeMoreKeys(more());
  const ready = createTranslator(more().translator);
  // The first sentence makes a few lists of its own. Better now than while somebody types.
  ready("where is your house", "en");
  return ready;
}, "translator");

export const rowAt = (at: string): DictionaryRow | undefined => placeOf().get(at);
const placeOf = once(() => new Map(words().rows.map((row) => [row[7], row])));
/** The dictionary entry of a word the translator gives. */
export const rowOf = (latin: string, script: string): DictionaryRow | undefined => byWriting().get(`${latin}|${script}`);
const byWriting = once(() => { const map = new Map<string, DictionaryRow>(); for (const row of words().rows) if (!map.has(`${row[0]}|${row[1]}`)) map.set(`${row[0]}|${row[1]}`, row); return map; });

/** The sentences and phrases that have a sound file of their own. */
export const spoken = once(() => {
  const { silent, phrases, sayings } = more().translator;
  const none = new Set(silent);
  return new Set([...phrases.map(([, latin]) => latin), ...sayings.flatMap(([, , , brahui]) => brahui.map(([latin]) => latin))].map(asSaid).filter((said) => !none.has(soundKey(said))));
});

/** Asks the site for newer words, at most once a day. Quiet when there is no internet. */
export async function askForNewer(now = Date.now()): Promise<"same" | "fetched" | "later"> {
  const before = readState();
  const current = before?.inside === inside ? before.made : inside;
  if (before?.inside === inside && now - before.asked < DAY) return "later";
  const answer = await fetch(`${SITE}/brahui-app/made.json`);
  if (!answer.ok) return "later";
  const { made, shape } = (await answer.json()) as { made: string; shape: number };
  if (shape !== SHAPE || !/^[0-9a-f]{12}$/.test(made)) return "later";
  if (made !== current) {
    const [nextWords, nextMore] = await Promise.all(["words", "more"].map(async (name) => {
      const file = await fetch(`${SITE}/brahui-app/${name}.json?v=${made}`);
      if (!file.ok) throw new Error(`${file.status} ${name}`);
      return file.text();
    }));
    if (!good(JSON.parse(nextWords)) || !goodMore(JSON.parse(nextMore))) return "later";
    // The state goes away first: words of one day are never read with sentences of another.
    removeText("words-state.json");
    await writeText("words.json", nextWords);
    await writeText("more.json", nextMore);
  }
  await writeText("words-state.json", JSON.stringify({ inside, made, asked: now } satisfies State));
  return made === current ? "same" : "fetched";
}
