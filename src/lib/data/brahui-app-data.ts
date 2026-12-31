/*
  What the Android app (brahui-app/) carries inside it, and fetches from the site when it has changed.

  Two parts. `words` is all the app needs to open: the dictionary's rows and the phrases. `more` is the translator and
  the sentences of each word, read a moment later. The app and the site make them with this one function.
*/
import { packKeys } from "../tools/brahui-known.ts";
import { scriptKey as plainKey, senseKey } from "../tools/brahui-lookup.ts";
import { CLIP_REV, soundKey, asSaid } from "../tools/brahui-sound.ts";
import { latinKey, sayingKey, scriptKey, urduKey, type TranslatorData } from "../tools/brahui-translate.ts";
import { moreWithKeys, wordsWithKeys } from "./brahui-app-keys.ts";
import { dictionaryRows, type DictionaryRow } from "./brahui-browse.ts";
import { resolveEverydayWords } from "./brahui-first-words.ts";
import { phraseGroups } from "./brahui-topics.ts";
import { buildTranslatorData, type LexiconDetail } from "./brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "./brahui-urdu.ts";
import { buildWordPages, type VerbRow, type Written } from "./brahui-word-pages.ts";

/** Raised when the shape below changes. An app that knows another shape keeps the words it has. */
export const APP_DATA_SHAPE = 1;

/** A phrase, a number or a first word: how it is written, what it means, and its sound if there is one. */
export type AppPhrase = [latin: string, script: string, english: string, urdu: string, audio: string];
export type AppSentence = [latin: string, script: string, english: string, page: number, audio: string];
export type AppWords = {
  shape: number; sounds: string; rows: DictionaryRow[];
  topics: Array<{ id: string; title: string; rows: AppPhrase[] }>;
  first: Array<{ title: string; rows: AppPhrase[] }>;
  /** brahui-known.ts */
  keys: { latin: string; plain: string; sense: string };
};
export type AppPage = { sentences?: number[]; forms?: VerbRow[]; command?: Written; phrases?: AppPhrase[] };
export type AppMore = { shape: number; translator: TranslatorData; sentences: AppSentence[]; pages: Record<string, AppPage>; keys: { latin: string; script: string; urdu: string } };

const COUNTED = [...Array.from({ length: 20 }, (_, at) => at + 1), 30, 40, 50, 60, 70, 80, 90, 100];

export function buildAppData(html: string, detail: LexiconDetail, decisions: Record<string, { v?: string }>, urduMeanings = parseUrduMeanings()): { words: AppWords; more: AppMore } {
  const translator = buildTranslatorData(html, detail, urduMeanings, readCheckedUrdu(decisions as Parameters<typeof readCheckedUrdu>[0]));
  const own = buildWordPages(translator, detail, decisions, html);
  const rows = dictionaryRows(translator, own);
  const silent = new Set(translator.silent);
  const soundOf = (latin: string) => { const key = soundKey(asSaid(latin)); return silent.has(key) ? "" : key; };

  /* The site gives a page only to words the owner has marked. The app shows sentences and forms for every word, found the same way. */
  const every = buildWordPages(translator, detail, Object.fromEntries(translator.entries.filter((entry) => entry[7]).map((entry) => [entry[7], { v: "brahui" }])), html, false);
  const slugs = new Map(own.map((page) => [page.id, page.slug]));
  const sentences: AppSentence[] = [];
  const placeOf = new Map<string, number>();
  const pages: Record<string, AppPage> = {};
  for (const word of every) {
    const page: AppPage = {};
    if (word.examples.length) page.sentences = word.examples.map((example) => {
      const key = `${example.latin}|${example.script}|${example.english}`;
      if (!placeOf.has(key)) placeOf.set(key, sentences.push([example.latin, example.script, example.english, example.page, example.audio]) - 1);
      return placeOf.get(key)!;
    });
    if (word.forms.length) page.forms = word.forms;
    if (word.command) page.command = word.command;
    if (word.phrases.length) page.phrases = word.phrases.map((phrase) => [phrase.latin, phrase.script, phrase.english, phrase.urdu, phrase.audio]);
    if (Object.keys(page).length) pages[slugs.get(word.id) ?? `#${word.id}`] ??= page;
  }

  const clips = new Map(rows.map((row) => [`${row[0]}|${row[1]}`, row[6]]));
  const topics: AppWords["topics"] = phraseGroups(translator, (text) => sayingKey(text, "en")).map(({ id, title, rows: said }) => ({
    id, title, rows: said.map((row) => [row.brahui[0][0], row.brahui[0][1], row.english, row.urdu, row.audio]),
  }));
  topics.push({
    id: "numbers", title: "Numbers",
    rows: COUNTED.map((value) => {
      const found = translator.numbers[value];
      if (!found) throw new Error(`No Brahui number for ${value}`);
      return [found[0], found[1], String(value), "", clips.get(`${found[0]}|${found[1]}`) || soundOf(found[0])];
    }),
  });
  const first = resolveEverydayWords(translator).map(({ heading, rows: list }) => ({
    title: heading, rows: list.map((row): AppPhrase => [row.latin, row.script, row.english, row.urdu, clips.get(`${row.latin}|${row.script}`) ?? ""]),
  }));

  const [ofWords, ofMore] = [wordsWithKeys(rows), moreWithKeys(translator)];
  const wordKeys = { latin: packKeys(ofWords.latin, latinKey), plain: packKeys(ofWords.plain, plainKey), sense: packKeys(ofWords.sense, senseKey) };
  const moreKeys = { latin: packKeys(ofMore.latin, latinKey), script: packKeys(ofMore.script, scriptKey), urdu: packKeys(ofMore.urdu, urduKey) };
  return { words: { shape: APP_DATA_SHAPE, sounds: CLIP_REV, rows, topics, first, keys: wordKeys }, more: { shape: APP_DATA_SHAPE, translator, sentences, pages, keys: moreKeys } };
}
