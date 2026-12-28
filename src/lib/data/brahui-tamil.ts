/*
  Tamil beside the Brahui words, joined through the first English meaning of each.
  A Tamil word here is a translation. Only the "related" list, from the DravLex cognate
  sets, says that a Brahui and a Tamil word share an origin.
*/
import { wordClass } from "../tools/brahui-languages.ts";
import { plainLatin } from "../tools/brahui-plain.ts";
import { urduForWord, type TranslatorData } from "../tools/brahui-translate.ts";

export type TamilData = {
  meanings: Record<string, string>;
  own: Record<string, string | null>;
  related: string[][];
};
export type TamilRow = { latin: string; script: string; english: string; urdu: string; tamil: string; sound: string; audio: string };

const VOWELS: Record<string, string> = { அ: "a", ஆ: "ā", இ: "i", ஈ: "ī", உ: "u", ஊ: "ū", எ: "e", ஏ: "ē", ஐ: "ai", ஒ: "o", ஓ: "ō", ஔ: "au" };
const SIGNS: Record<string, string> = { "ா": "ā", "ி": "i", "ீ": "ī", "ு": "u", "ூ": "ū", "ெ": "e", "ே": "ē", "ை": "ai", "ொ": "o", "ோ": "ō", "ௌ": "au", "்": "" };
const CONSONANTS: Record<string, string> = {
  க: "k", ங: "ṅ", ச: "c", ஞ: "ñ", ட: "ṭ", ண: "ṇ", த: "t", ந: "n", ப: "p", ம: "m", ய: "y", ர: "r", ல: "l", வ: "v", ழ: "ḻ", ள: "ḷ", ற: "ṟ", ன: "ṉ",
  ஜ: "j", ஷ: "ṣ", ஸ: "s", ஹ: "h",
};

/** Tamil in Latin letters, letter for letter (ISO 15919). It shows the spelling, not every sound. */
export function tamilInLatin(text: string): string {
  const letters = [...text.normalize("NFC")];
  return letters.map((letter, at) => {
    if (letter in CONSONANTS) return CONSONANTS[letter] + (letters[at + 1] in SIGNS ? "" : "a");
    const plain = SIGNS[letter] ?? VOWELS[letter] ?? (letter === " " ? " " : letter === "ஃ" ? "ḵ" : undefined);
    if (plain === undefined) throw new Error(`No Latin letter for ${letter} in ${text}`);
    return plain;
  }).join("");
}

/** A real speaker where there is one, else the computer voice: the path under /brahui/. */
const clipOf = (data: Pick<TranslatorData, "voices">, latin: string, audio: string) => (data.voices?.[latin] ? `voice/${data.voices[latin]}` : audio && `audio/${audio}`);

export function tamilFor(tamil: TamilData, latin: string, pos: string, gloss: string): string | null {
  if (Object.hasOwn(tamil.own, latin)) return tamil.own[latin];
  const meaning = gloss.split(/[;,]/)[0].replace(/[.!?]/g, "").trim().toLowerCase();
  const kind = wordClass(pos);
  const keys = kind === "v" && !meaning.startsWith("to ") ? [`to ${meaning}`] : [`${meaning}@${kind}`, meaning];
  const key = keys.find((name) => Object.hasOwn(tamil.meanings, name));
  // A verb's meaning under a word that is labelled as something else is a slip in one of them.
  return key && (!pos || key.startsWith("to ") === (kind === "v")) ? tamil.meanings[key] : null;
}

export function tamilRows(data: Pick<TranslatorData, "entries" | "urdu" | "voices">, tamil: TamilData): TamilRow[] {
  const rows = new Map<string, TamilRow>();
  for (const [latin, script, pos, gloss, , , audio] of data.entries) {
    const word = tamilFor(tamil, latin, pos, gloss);
    if (!word) continue;
    const english = gloss.split(/[;,]/)[0].trim();
    const key = `${latin}|${english}`;
    if (!rows.has(key)) rows.set(key, { latin, script, english, urdu: urduForWord(data.urdu, latin, pos, gloss)[0]?.[0] ?? "", tamil: word, sound: tamilInLatin(word), audio: clipOf(data, latin, audio) });
  }
  return [...rows.values()].sort((a, b) => plainLatin(a.latin).localeCompare(plainLatin(b.latin), "en") || a.latin.localeCompare(b.latin, "en"));
}

/** The words DravLex counts as one origin. A headword that is no longer in the dictionary stops the build. */
export function relatedRows(data: Pick<TranslatorData, "entries" | "urdu" | "voices">, tamil: TamilData): TamilRow[] {
  return tamil.related.map(([latin, word, english]) => {
    const entry = data.entries.find((item) => item[0] === latin && item[3].split(/[;,]/).some((sense) => sense.trim() === english));
    if (!entry) throw new Error(`Not in the dictionary: ${latin}, ${english}`);
    return { latin, script: entry[1], english, urdu: urduForWord(data.urdu, latin, entry[2], english)[0]?.[0] ?? "", tamil: word, sound: tamilInLatin(word), audio: clipOf(data, latin, entry[6]) };
  });
}
