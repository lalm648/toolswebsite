/* The app's side of brahui-app-data.ts: it takes the search keys that came with the words. Apart, because that file only runs at build. */
import { unpackKeys } from "../tools/brahui-known.ts";
import { sensesOf, urduWordsOf } from "../tools/brahui-lookup.ts";
import type { TranslatorData } from "../tools/brahui-translate.ts";
import type { DictionaryRow } from "./brahui-address.ts";
import type { AppMore, AppWords } from "./brahui-app-data.ts";

/* The words that have keys, in the order both sides go through them. */
const once = (words: string[]) => [...new Set(words)];
export const wordsWithKeys = (rows: DictionaryRow[]) => ({ latin: once(rows.map((row) => row[0])), plain: once(rows.flatMap((row) => [row[1], ...urduWordsOf(row)])), sense: once(rows.flatMap(sensesOf)) });
export const moreWithKeys = ({ entries, forms, urdu }: TranslatorData) => ({ latin: once([...entries, ...forms].map((row) => row[0])), script: once([...entries, ...forms].map((row) => row[1])), urdu: once(urdu.flatMap((line) => line[1])) });
export function takeWordKeys({ rows, keys }: AppWords) {
  const lists = wordsWithKeys(rows);
  for (const kind of ["latin", "plain", "sense"] as const) unpackKeys(kind, lists[kind], keys[kind]);
}
export function takeMoreKeys({ translator, keys }: AppMore) {
  const lists = moreWithKeys(translator);
  for (const kind of ["latin", "script", "urdu"] as const) unpackKeys(kind, lists[kind], keys[kind]);
}
