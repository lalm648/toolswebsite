/*
  Search keys worked out beforehand. Making a key takes Unicode work that a phone does slowly, and the translator and
  the dictionary's search need one for every word before they can answer: about a second each on Android. The app
  (brahui-app/) brings them along. On the site these maps are empty and every key is made when it is needed.
*/
export const known = { latin: new Map<string, string>(), script: new Map<string, string>(), urdu: new Map<string, string>(), plain: new Map<string, string>(), sense: new Map<string, string>() };
export type KeyKind = keyof typeof known;

const NONE = "\u0001";
/** The keys of a list, in its order, as one text. Most are the word itself, and those are left empty. */
export const packKeys = (words: string[], make: (word: string) => string) =>
  words.map((word) => { const key = make(word); return key === word ? "" : key || NONE; }).join("\n");
export function unpackKeys(kind: KeyKind, words: string[], packed: string) {
  const keys = packed.split("\n");
  // Another list than the one that was packed: better no keys than wrong ones.
  if (keys.length !== words.length) return;
  words.forEach((word, at) => known[kind].set(word, keys[at] === "" ? word : keys[at] === NONE ? "" : keys[at]));
}
