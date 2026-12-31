/*
  The dictionary's search: English, Urdu, or Brahui in either script, in one box. What the word means comes
  before what merely has the word in it, and a word in use before a rare one.
*/
import type { DictionaryRow } from "../data/brahui-address.ts";
import { known } from "./brahui-known.ts";
import { latinKey } from "./brahui-translate.ts";

/** Script as people type it: no vowel marks, and one form of each letter that has two. */
export const scriptKey = (value: string) => known.plain.get(value) ?? value.normalize("NFC").replace(/[\u064b-\u065f\u0670\u0640]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[أإٱآ]/g, "ا").replace(/ۂ|ة/g, "ہ").replace(/[۔،؟]/g, " ").replace(/\s+/g, " ").trim();
const english = (value: string) => value.toLowerCase().replace(/[^a-z0-9' -]+/g, " ").replace(/\s+/g, " ").trim();
const withoutTo = (sense: string) => sense.replace(/^(to|a|an|the) (?=.)/, "");
export const senseKey = (sense: string) => known.sense.get(sense) ?? withoutTo(english(sense));
/** The parts of a row that are searched, each on its own. */
export const sensesOf = (row: DictionaryRow) => row[3].split(", ");
export const urduWordsOf = (row: DictionaryRow) => row[4].split("،");

type Ready = { row: DictionaryRow; latin: string; script: string; senses: string[]; urdu: string[]; more: number };

export function createLookup(rows: DictionaryRow[]) {
  const ready: Ready[] = rows.map((row) => ({
    row, latin: latinKey(row[0]), script: scriptKey(row[1]), senses: sensesOf(row).map(senseKey),
    urdu: urduWordsOf(row).map(scriptKey).filter(Boolean), more: Math.min(9, Math.log2(row[5] + 1)) + (row[7].startsWith("#") ? 0 : 3),
  }));

  const compare = (whole: string[], asked: string, exact: number) => {
    let best = 0;
    whole.forEach((text, at) => {
      // A meaning listed first is the main one.
      const first = Math.max(0, 4 - at);
      if (text === asked) best = Math.max(best, exact + first);
      else if (text.startsWith(`${asked} `)) best = Math.max(best, exact - 35 + first);
      else if (` ${text} `.includes(` ${asked} `)) best = Math.max(best, exact - 45 + first);
      else if (asked.length > 1 && ` ${text}`.includes(` ${asked}`)) best = Math.max(best, exact - 60 + first);
    });
    return best;
  };

  return (typed: string, most = 40): DictionaryRow[] => {
    const text = typed.trim();
    const arabic = /[\u0600-\u06ff]/.test(text);
    const asked = arabic ? scriptKey(text) : withoutTo(english(text));
    const brahui = arabic ? "" : latinKey(text);
    if (!asked && !brahui) return [];
    const exactly = text.normalize("NFC").toLowerCase();
    const found: Array<{ row: DictionaryRow; score: number }> = [];
    for (const { row, latin, script, senses, urdu, more } of ready) {
      let score = 0;
      if (arabic) score = Math.max(script === asked ? 100 : script.startsWith(asked) ? 55 : 0, compare(urdu, asked, 98));
      else {
        if (row[0].toLowerCase() === exactly) score = 99;
        else if (latin === brahui) score = 92;
        else if (brahui.length > 1 && latin.startsWith(brahui)) score = 58 - Math.min(20, latin.length - brahui.length);
        if (asked) score = Math.max(score, compare(senses, asked, 100));
      }
      if (score) found.push({ row, score: score + more });
    }
    return found.sort((a, b) => b.score - a.score || a.row[0].length - b.row[0].length).slice(0, most).map(({ row }) => row);
  };
}
