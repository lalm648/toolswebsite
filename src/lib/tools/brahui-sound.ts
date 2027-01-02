/*
  The name of a sentence's sound file. A sentence is filed under the way it is shown: without
  the book's joining marks and without the stop at its end, so the dictionary app, the word
  pages and the translator find the same file. public/brahui/index.html has the same rule.
*/
export const asSaid = (text: string) =>
  text.replace(/[-=]/g, "").replace(/\.(?=[^\s.”’)])/g, " ").replace(/\s+/g, " ").trim().replace(/[.?!]+$/, "");

const VOICE_LETTERS: Record<string, string> = {
  x: "kh", c: "ch", ş: "sh", ń: "n", ŧ: "ṭ", đ: "ḍ", ŕ: "ṛ", ģ: "gh", á: "ā", í: "ī", ú: "ū", v: "w", ź: "zh", ļ: "ḷ", "ʰ": "h", "ʼ": "'", "ₐ": "a", "،": ",", "…": ",", ";": ",", ":": ",",
};
/*
  How the owner says a word, where its spelling misleads the voice (tick list, 29 December 2026). For the sound
  only: the dictionary keeps its spelling. true: with endings too.
*/
const SAID_AS: Array<[word: string, said: string, endings: boolean]> = [
  ["savabbán", "savabán", true], ["gʰanŧ", "gʰánŧ", false], ["jʰaŧ", "jʰaŧŧ", false],
  ["bʰolú", "bʰollú", true], ["pʰur", "pʰurr", false], ["kʰoŧav", "kʰoŧáv", true], ["cuńk", "cunakk", false], ["kʰuriyá", "kʰurriyá", true], ["laŧ", "laŧŧ", false], ["đas", "đass", false], ["kar", "karr", false], ["macci", "maccí", false],
  ["urá", "orá", true], ["eŕe", "eŕhe", false], ["hure", "hurey", false], ["haerán", "hayrán", true], ["áhválakárí", "áhvál kárí", true], ["agŕí", "ágŕí", false], ["bagjat", "baggjat", false], ["áhvála kárí", "áhvál kárí", true],
];
const saidByOwner = (text: string) =>
  SAID_AS.reduce((now, [word, said, endings]) => now.replace(new RegExp(`(?<!\\S)${word}${endings ? "" : "(?![^\\s.,?!])"}`, "g"), said), text);
/** The most the voice says at one time. */
export const VOICE_LIMIT = 300;
/**
 * Brahui in our letters, written the way the AI voice reads it. Empty when it holds something the voice has no
 * sound for, such as a digit or Urdu script: a sentence is spoken whole or not at all.
 */
export function voiceLetters(text: string): string {
  // kʰ, gʰ and pʰ are k, g and p: "kh" is x to the voice, "gh" is ģ and "ph" is not a clean p. The owner wants the kaaf clear. xuá and xua are one sound (خوا، خوَ): spelled out, xuá slid to "qwá" and *xuaş* lost its waao.
  const read = [...saidByOwner(asSaid(text.normalize("NFC").toLowerCase()).replace(/[“”‘’"()\u0303]/g, ""))].map((letter, at, all) => (letter === "ʰ" && /[kgp]/.test(all[at - 1]) ? "" : VOICE_LETTERS[letter] ?? letter)).join("").trim().replace(/khu(?=[aā])/g, "khw");
  return /[a-zāīū]/.test(read) && /^[a-zāīūḍḷṉṛṭ' ,.?!]+$/.test(read) ? read : "";
}
/** Changed when clips are remade, so nobody keeps hearing the earlier ones. AUDIOREV in public/brahui/index.html is the same. */
export const CLIP_REV = "20270102-sentences";
export const clipAddress = (key: string) => `/brahui/audio/${key}.m4a?v=${CLIP_REV}`;
/** Where a sentence with no sound file is spoken. */
export const voiceAddress = (text: string) => `/api/brahui-voice?v=13&text=${encodeURIComponent(asSaid(text.normalize("NFC").toLowerCase()) + (/\?\s*$/.test(text) ? "?" : ""))}`;

const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "").replace(/[^\p{L}]/gu, "");
/**
 * Brahui that was typed, in our letters: a word typed in Brahui script or without its marks is said as the
 * dictionary writes it. Empty when a word in script is not known in that same form.
 */
export function typedInLetters(words: Array<{ source: string; stop?: string; comma?: boolean }>, picks: Array<{ latin: string; script: string } | undefined>): string {
  const said = words.map(({ source, stop, comma }, index) => {
    const pick = picks[index];
    const word = pick && (plain(pick.latin) === plain(source) || plain(pick.script) === plain(source)) ? pick.latin : source;
    return voiceLetters(word) && word + (comma ? "," : "") + (stop ?? "");
  });
  return said.every(Boolean) ? said.join(" ") : "";
}

/** FNV-1a, as audioKey() in the app has it. */
export function soundKey(text: string): string {
  let hash = 0x811c9dc5;
  for (let at = 0; at < text.length; at++) {
    hash = Math.imul(hash ^ text.charCodeAt(at), 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}
