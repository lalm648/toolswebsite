/*
  Brahui in Urdu letters, as people write it. Compared on 26 December 2026 with 9,982 lines of real
  writing: endings mostly stand apart (ارا ٹی for uráŧí), and short vowels are often written out, or
  written as Urdu does (داسہ for dásá, بھاز for báz). Used for reading only; what we write stays
  as the dictionary has it.
*/
import type { Case } from "./brahui-translate";

export type Ending = { kind?: Case | "whose"; many?: boolean; some?: boolean };
const list = (words: string, ending: Ending) => words.split(" ").map((word) => [word, ending] as [string, Ending]);
/** What stands apart, and what it says of the word before it. */
export const ENDINGS = new Map<string, Ending>([
  ...list("ٹی ئٹی اٹی", { kind: "in" }), ...list("غا", { kind: "to" }), ...list("آ", { kind: "to" }), ...list("غان آن", { kind: "from" }), ...list("ئٹ اٹ", { kind: "by" }),
  ...list("تون ئتون", { kind: "with" }), ...list("ء", { kind: "give" }), ...list("ئنا انا", { kind: "whose" }), ...list("نا", { kind: "whose" }),
  ...list("ئس", { some: true }), ...list("ئسے", { some: true, kind: "give" }), ...list("ئسنا", { some: true, kind: "whose" }),
  ...list("آک غاک", { many: true }), ...list("آتا غاتا", { many: true, kind: "whose" }), ...list("آتے غاتے", { many: true, kind: "give" }), ...list("آتیٹی غاتیٹی", { many: true, kind: "in" }),
  ...list("آتیا غاتیا", { many: true, kind: "to" }), ...list("آتیان غاتیان", { many: true, kind: "from" }), ...list("آتیٹ غاتیٹ", { many: true, kind: "by" }), ...list("آتیتون غاتیتون", { many: true, kind: "with" }), ...list("آتیکن آتیکہ", { many: true, kind: "for" }),
]);
/** Small words with a spelling of their own. */
export const SPELLED: Record<string, string> = { و: "او", ئے: "اے", ے: "اے", ئ: "اے", اسہ: "اسی", اللہ: "الاہ", ئسر: "اسر", ئس: "اس", ئٹ: "اٹ", ہاؤ: "ہو", انتئے: "انتے" };

const SOUNDS: Record<string, string> = {
  ب: "b", پ: "p", ت: "t", ط: "t", ٹ: "ŧ", ث: "s", س: "s", ص: "s", ج: "j", چ: "c", ح: "h", ہ: "h", خ: "x", د: "d", ڈ: "đ", ذ: "z", ز: "z", ض: "z", ظ: "z", ر: "r", ڑ: "ŕ", ژ: "ź", ش: "ş", غ: "ģ", ف: "f", ق: "k", ک: "k", گ: "g", ل: "[lļ]", ڷ: "ļ", م: "m", ن: "[nń]", ں: "[nń]",
  ھ: "ʰ?", ع: "", ء: "", ا: "[aá]", آ: "á", و: "(?:ao|v|u|ú|o)", ؤ: "(?:ao|v|u|ú|o)", ی: "(?:ae|y|i|í|e)", ئ: "", ے: "(?:ae|e)",
};
/** Whether these letters can be how someone writes this word: پولیس is not pules by accident of a missing vowel mark, and
    شریف is not şaraf, for its ی is written. Only a short vowel may go unwritten. */
export function soundsLike(word: string, latin: string): boolean {
  const letters = [...word];
  const pattern = letters.map((letter, at) => {
    const sound = SOUNDS[letter];
    if (sound === undefined) return "!";
    if (at === 0 && letter === "ا") return /[ویئ]/.test(letters[1] ?? "") ? "[aá]?" : "[aáiu]";
    if (letter === "ہ" && at === letters.length - 1) return "(?:h|a|á|áh)?";
    if (letter === "ا" && letters[at - 1] === "و" && letters[at - 2] === "خ") return "á";
    return /^[a-zŧđŕźşģ[]/.test(sound) && !/^\[aá/.test(sound) ? `(${sound})\\${letters.slice(0, at + 1).filter((other, index) => counted(other, index, letters.length)).length}?` : sound;
  }).join("[aiu]?");
  return new RegExp(`^${pattern}[aiu]?$`).test(latin.replace(/ /g, ""));
}
const counted = (letter: string, at: number, length: number) => /^[a-zŧđŕźşģ[]/.test(SOUNDS[letter] ?? "") && !/^\[aá/.test(SOUNDS[letter]) && !(letter === "ہ" && at === length - 1);

/** Other spellings of the same word, the closest first. */
export function otherSpellings(word: string): string[] {
  const out = new Set<string>();
  const softer = (text: string) => [text.replace(/ھ/g, ""), text.replace(/خو(?=[اےیئ])/g, "خ"), text.replace(/ہ$/, "ا"), text.replace(/اہ$/, "ا"), text.replace(/ئ(?=[یے])/g, ""), text.replace(/ا[ئی](?=.)/g, "ا")];
  let round = [word];
  for (let step = 0; step < 2; step++) {
    round = round.flatMap(softer).filter((text) => text !== word && text.length > 1);
    for (const text of round) out.add(text);
  }
  /* ایرا for irá, ایلوم for ílum: a short vowel written out. */
  for (const text of [word, ...out]) if (text.length > 3) for (let at = 1; at < text.length - 1; at++) if (/[ویہ]/.test(text[at])) out.add(text.slice(0, at) + text.slice(at + 1));
  out.delete(word);
  return [...out];
}

const ODD: Record<string, string> = { man: "men", woman: "women", child: "children", person: "people", foot: "feet", tooth: "teeth", mouse: "mice", wife: "wives", knife: "knives", life: "lives", leaf: "leaves", sheep: "sheep", people: "people" };
export const manyEnglish = (word: string) => ODD[word] ?? (/(s|sh|ch|x|z)$/.test(word) ? `${word}es` : /[^aeiou]y$/.test(word) ? `${word.slice(0, -1)}ies` : `${word}s`);
