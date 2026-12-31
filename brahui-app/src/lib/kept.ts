/* What a person keeps: words, translations and settings. All of it stays on the phone. */
import { useSyncExternalStore } from "react";
import { addSaved, type Kept } from "@site/tools/brahui-kept.ts";
import { readText, writeText } from "./files";

export type Settings = { look: "auto" | "light" | "dark" };
type Mine = { words: string[]; translations: Kept[]; settings: Settings; best: number };
const EMPTY: Mine = { words: [], translations: [], settings: { look: "auto" }, best: 0 };

function load(): Mine {
  try {
    const found = JSON.parse(readText("mine.json") ?? "{}");
    return {
      words: Array.isArray(found.words) ? found.words : [],
      translations: Array.isArray(found.translations) ? found.translations : [],
      settings: { ...EMPTY.settings, ...found.settings },
      best: Number(found.best) || 0,
    };
  } catch { return EMPTY; }
}

let mine: Mine | undefined;
const get = () => (mine ??= load());
const listeners = new Set<() => void>();
let writing: Promise<void> = Promise.resolve();
let waiting = false;
function change(next: Partial<Mine>) {
  mine = { ...get(), ...next };
  listeners.forEach((hear) => hear());
  if (waiting) return;
  waiting = true;
  // One write at a time, always of the latest.
  writing = writing.then(() => { waiting = false; return writeText("mine.json", JSON.stringify(mine)); }).catch(() => {});
}
const listen = (hear: () => void) => { listeners.add(hear); return () => { listeners.delete(hear); }; };
export const useMine = () => useSyncExternalStore(listen, get, get);

export const toggleWord = (at: string) => { const { words } = get(); change({ words: words.includes(at) ? words.filter((other) => other !== at) : [at, ...words] }); };
export const keepTranslation = (item: Kept, toggle = false) => change({ translations: addSaved(get().translations, item, toggle) });
export const clearRecent = () => change({ translations: get().translations.filter((item) => item.star) });
export const setLook = (look: Settings["look"]) => change({ settings: { ...get().settings, look } });
export const setBest = (best: number) => { if (best > get().best) change({ best }); };
export type { Kept };
