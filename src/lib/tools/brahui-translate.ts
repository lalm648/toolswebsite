/*
  Brahui translation by lookup, not by guesswork.

  There is no reliable machine translator for Brahui, so this does the two things
  that can be done truthfully: give the dictionary's word for each word, and show
  real published sentences that use the same words. Two things are more than lookup,
  because getting them wrong changes who owns what: possession (kaná, ná, ílumná)
  and the place of "is", which ends a Brahui sentence. Everything else in a sentence
  comes back word by word, and the interface says so.

  Pure and dependency-free: it runs in the browser and in the tests.
*/
import { CALLED, readBack } from "./brahui-back.ts";
import { NOT_A_NAME, NAMES, plainEnglish, plainOrder } from "./brahui-everyday.ts";
import { easyLetters } from "./brahui-easy.ts";
import { known } from "./brahui-known.ts";
import { readNumbers } from "./brahui-numbers.ts";
import { written as readAs } from "../data/brahui-readings.ts";
import { realWords, sharedWords } from "../data/brahui-real-words.ts";
import { similarVerbs, similarWords, urduWords } from "../data/brahui-similar.ts";
import { readUrduVerbs, type UrduSentence } from "./brahui-verbs-urdu.ts";
import { pluralOf } from "./brahui-plural.ts";
import { ENDINGS, manyEnglish, otherSpellings, soundsLike, SPELLED, type Ending } from "./brahui-written.ts";
import { conjugate, type VerbParts } from "./brahui-conjugate.ts";
import { expandContractions, finiteVerb, irregularBase, readEnglishVerbs } from "./brahui-verbs.ts";

export type TranslatorEntry = [
  latin: string, script: string, pos: string, gloss: string, uses: number, borrowedFrom: string, audio: string, id: string,
];
export type TranslatorData = {
  entries: TranslatorEntry[];
  forms: Array<[latin: string, script: string, meaning: string, note: string]>;
  little: Record<string, [latin: string, script: string]>;
  /** Small words, for reading Brahui only: brahui-readings.ts. */
  readings: Array<[latin: string, script: string, english: string, urdu: string]>;
  phrases: Array<[english: string, latin: string, script: string]>;
  /** Genitives the texts write differently from the rule, keyed "word|sg" or "word|pl". */
  possessives: Record<string, [latin: string, script: string]>;
  /** The last is 1 for a meaning that never goes ahead of one without it. */
  urdu: Array<[sense: string, urdu: string[], headword: string, later?: number]>;
  /** Urdu the owner has checked for one entry, by its place in `entries`. It replaces the guess above. */
  checked: Array<[entry: number, urdu: string[]]>;
  /** Entries the owner accepts as Brahui although the source book calls them borrowed.
      Never labelled as borrowed, but they do not displace the word that was first. */
  accepted: number[];
  /** The owner's choice of a better word: the second entry is offered before the first. */
  instead: Array<[entry: number, by: number]>;
  /** "entry|to go" → "PRS.1SG" → the form, only where the source texts have it. */
  verbs: Record<string, Record<string, [latin: string, script: string]>>;
  /** The regular rest of a verb: its parts, and the script of each form in the order
      conjugate() gives them. The number is how many forms are on record. */
  ruled: Array<[entry: number, parts: VerbParts, scripts: string, known: number]>;
  /** More than one, as the texts write it: "ílum" → ílumk. */
  plurals: Record<string, [latin: string, script: string]>;
  /** Entries only Bray's grammar of 1909 has. */
  older: number[];
  /** English word → the Brahui the owner wants offered first. */
  preferred: Record<string, [latin: string, script: string]>;
  /** Verb forms the owner wants before any other verb's. */
  firstForms: string[];
  /** Everyday phrases said as a whole: how they are asked for, their meaning, and the Brahui. */
  /** Forms made with the regular endings that the owner read and called right. */
  confirmed: string[];
  /** Phrases and sentences that have no sound file, by the name it would have: soundKey(). */
  silent?: string[];
  sayings: Array<[keys: string[], english: string, urdu: string, brahui: Array<[latin: string, script: string]>]>;
  /** Nouns whose ending the texts write differently from caseOf(): "word|in|sg". */
  cases: Record<string, [latin: string, script: string]>;
  /** Words that double their last letter before an ending: puc, pucce. */
  doubles: string[];
  /** Describing words as they stand beside "a something": bʰallun → bʰallo. */
  describing: Record<string, [latin: string, script: string]>;
  /** Describing words before a certain thing: bʰallun → bʰallá. */
  definite: Record<string, [latin: string, script: string]>;
  /** "me|with" → kanto. Only what the texts have. */
  pronounCases: Record<string, [latin: string, script: string]>;
  /** "39" and "39th". The last says whether the word itself is on record, or only its ending. */
  numbers: Record<string, [latin: string, script: string, onRecord: boolean]>;
  /** Endings that lean on a word: ríşta, "his beard". */
  leaning: Array<[latin: string, script: string, english: string, whom: string, urdu: string]>;
};
export type Direction = "en" | "ur" | "brh";
export type Match = {
  latin: string; script: string; english: string; urdu: string; note: string;
  borrowedFrom: string; audio: string; id: string; pos: string;
  /** The English meaning that was searched for, when it is known which one it was. */
  sense?: string;
  /** For a verb in a sentence: a form from the texts, or the dictionary form for want of one. */
  verb?: "attested" | "rule" | "dictionary";
  /** For a Brahui verb form that was typed: which form, and what the verb means. */
  form?: { tag: string; urdu: string[]; english: string[]; object: boolean };
  /** For a Brahui noun typed with an ending: which one, and the noun alone. */
  ending?: { kind: Case | "whose"; english: string };
};
/** `stop` is the mark that ends the sentence this word closes. */
/** `other`, on the first word of a sentence, is a second way to say all of it. */
export type WordResult = { source: string; matches: Match[]; stop?: string; other?: { latin: string; script: string; note: string }; back?: { urdu?: string; english?: string }; comma?: boolean };
/** `back`, on the first word of a Brahui sentence, is all of it in Urdu and English; `comma` ends a word of a list.
    `read` says that the text was Brahui although another language was chosen. */
export type Translation = { words: WordResult[]; missing: string[]; phrases: TranslatorData["phrases"]; read?: "brh" };

const glosses = (gloss: string) => gloss.split(/[;,]/).map((sense) => sense.replace(/\(.*?\)|[.!?]/g, "").trim().toLowerCase()).filter(Boolean);
const linesOf = new WeakMap<TranslatorData["urdu"], Map<string, Array<[urdu: string[], headword: string]>>>();
/** The Urdu for one Brahui word, a list for each of its English meanings. */
export function urduForWord(lines: TranslatorData["urdu"], latin: string, pos: string, gloss: string): string[][] {
  let bySense = linesOf.get(lines);
  if (!bySense) {
    bySense = new Map();
    for (const [sense, urdu, headword] of lines) bySense.set(sense.toLowerCase(), [...(bySense.get(sense.toLowerCase()) ?? []), [urdu, headword]]);
    linesOf.set(lines, bySense);
  }
  return glosses(gloss).flatMap((sense) => {
    for (const key of pos.startsWith("v") && !sense.startsWith("to ") ? [`to ${sense}`, sense] : [sense]) {
      const all = bySense!.get(key) ?? [];
      const own = all.filter(([, headword]) => headword === latin);
      const fit = own.length ? own : all.filter(([, headword]) => !headword);
      if (fit.length) return fit.map(([urdu]) => urdu);
    }
    return [];
  });
}

const ARABIC = /[\u0600-\u06ff]/;
export const isArabicScript = (text: string) => ARABIC.test(text);

/* Letters that sound alike in Brahui collapse, because spelling is not settled:
   خلق and خلک are the same word. */
const LETTERS: Record<string, string> = {
  ق: "ک", ك: "ک", ص: "س", ث: "س", ذ: "ز", ض: "ز", ظ: "ز", ط: "ت", ح: "ہ", ه: "ہ", ھ: "ہ", ۃ: "ہ", ة: "ہ",
  ڷ: "ل", ں: "ن", آ: "ا", أ: "ا", إ: "ا", ي: "ی", ى: "ی", ے: "ی", ئ: "ی", ؤ: "و", ع: "", ء: "",
};
export function scriptKey(value: string): string {
  const ready = known.script.get(value);
  if (ready !== undefined) return ready;
  return [...value.normalize("NFC")]
    .filter((letter) => /[\u0621-\u064a\u0671-\u06d3]/.test(letter))
    .map((letter) => LETTERS[letter] ?? letter)
    .join("");
}
/* Urdu is spelled consistently, so only code-point variants are folded. Folding
   sounds here would merge real Urdu words. */
export function urduKey(value: string): string {
  const ready = known.urdu.get(value);
  if (ready !== undefined) return ready;
  return value.normalize("NFC").replace(/[\u064b-\u065f\u0670\u0640\u200c-\u200f]/g, "")
    .replace(/ك/g, "ک").replace(/[يى]/g, "ی").replace(/ه/g, "ہ").trim();
}
/** A word as people type it: bádşá is badsha, kucak is kuchak. */
export const plainLetters = (value: string) =>
  value.normalize("NFC").toLowerCase().replace(/ʰ/g, "h")
    .replace(/ş/g, "sh").replace(/ź/g, "zh").replace(/ģ/g, "gh").replace(/x/g, "kh").replace(/ļ/g, "lh").replace(/c(?!h)/g, "ch")
    .replace(/ŧ/g, "t").replace(/đ/g, "d")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* Lets "khal", "xal", "maash" and "mash" find what the dictionary writes with
   letters nobody has on a keyboard. */
export function latinKey(value: string): string {
  const ready = known.latin.get(value);
  if (ready !== undefined) return ready;
  return plainLetters(value.replace(/e-ee/g, "ei").replace(/[-=.']/g, "")).replace(/w/g, "v")
    .replace(/ee/g, "i").replace(/oo/g, "u").replace(/([ckgszl])\1h/g, "$1h").replace(/([ckgszl]h)\1+/g, "$1").replace(/(.)\1+/g, "$1")
    // As brahui-easy.ts writes them: khwash is xuaş, juwaan is juán and khaltiyaa is xaltiá.
    .replace(/khv(?=a)/g, "khu").replace(/uv(?=[aeo])/g, "u").replace(/iy(?=[aeo])/g, "i").trim();
}

/** The last letter of a word changes shape once something follows it. */
const joinable = (last: string, script: string) => last === "a" ? script.replace(/ہ$/, "\u064e")
  : last === "e" ? script.replace(/ے$/, "ی")
    : last === "i" ? script.replace(/ی$/, "\u0650")
      : last === "u" ? script.replace(/و$/, "\u064f")
        : script.replace(/ں$/, "ن");

/*
  "Whose" in Brahui is an ending on the owner: ílum, ílumná urá, "brother's house".

  Counted over the glossed texts: a word ending in a vowel takes -ná (167 of 179), a
  longer word ending in a consonant takes -ná (175 of 179), and a one-syllable word
  ending in a consonant takes -aná (maşaná, máraná). Plurals take -tá, -átá, or -ģátá
  after a short a. Exceptions the texts attest are carried in the data.
*/
export function possessiveOf(latin: string, script: string, plural = false): [latin: string, script: string] {
  const last = latin.slice(-1);
  const vowel = /[aeiouáíú]/.test(last);
  const syllables = latin.split(" ").pop()!.match(/ae|ao|ai|au|[aeiouáíú]/g)?.length ?? 0;
  const ending = plural ? (last === "a" ? "ģátá" : vowel ? "tá" : "átá") : vowel || syllables > 1 ? "ná" : "aná";
  const stem = joinable(last, script);
  const tail: Record<string, string> = { ná: "ن\u064eا", aná: "\u064eن\u064eا", tá: "ت\u064eا", átá: "\u064eات\u064eا", ģátá: "غ\u064eات\u064eا" };
  const doubled = (ending === "ná" && last === "n") || (ending === "tá" && last === "t");
  return [latin + ending, stem + (doubled ? "\u0651\u064eا" : tail[ending])];
}

/** Brahui as books on the language print it, bādšā and xaɬas, in the letters used here. */
const SCHOLARS: Record<string, string> = { ā: "á", ē: "e", ī: "í", ō: "o", ū: "ú", ǰ: "j", ṭ: "ŧ", ḍ: "đ", ṛ: "ŕ", ɬ: "ļ", š: "ş", ž: "ź", č: "c", γ: "ģ", ŋ: "ń", w: "v" };
export const fromScholars = (text: string) => /[āēīōūǰṭḍṛɬšžčγŋ]/i.test(text.normalize("NFC"))
  ? text.normalize("NFC").toLowerCase().replace(/(^|\s)a=/g, "$1").replace(/[āēīōūǰṭḍṛɬšžčγŋw]|j\u030c/g, (letter) => SCHOLARS[letter] ?? "j").replace(/(?<=\p{L}{3})ái(?= |$)/gu, "á") : text;

/** One spelling for a phrase, however it was typed: "Don't cry!" and "do not cry". */
export function sayingKey(text: string, direction: "en" | "ur"): string {
  const plain = text.replace(/[.,!?;:"“”()،؛؟۔]/g, " ").replace(/\s+/g, " ").trim();
  return direction === "ur" ? urduKey(plain) : expandContractions(plain.toLowerCase().replace(/[’`]/g, "'")).replace(/^please | please$/g, "");
}

export type Case = "in" | "to" | "from" | "with" | "for" | "give" | "by";
/*
  In, to, from, with and for are endings in Brahui. Counted over the glossed texts:
  "in" is -aŧí after a consonant (257 of 278) and -ŧí after a vowel (120 of 124); "to" is
  -á, but -ģá after a or á (83 of 86); "from" is -án, and -ģán where "to" has -ģá; "with"
  and "for" are -ton and -kin, with an a before them when the word is one syllable ending
  in a consonant. "Give" marks the one something is given or told to: -e throughout.

  Some words double their last letter before a vowel: puc, pucce, puccaŧí. Which ones is
  a fact about the word, so it is carried in the data. Several things add -te
  after a vowel or a light consonant, -ģáte after a, and -áte otherwise.
*/
const CASE_TAILS: Record<string, string> = {
  aŧí: "\u064eٹ\u0650ی", ŧí: "ٹ\u0650ی", á: "\u064eا", ģá: "غ\u064eا", án: "\u064eان", ģán: "غ\u064eان",
  aŧ: "\u064eٹ", ģáŧ: "غ\u064eاٹ", ton: "تون", aton: "\u064eتون", kin: "ک\u0650ن", akin: "\u064eک\u0650ن", e: "ے",
};
export function caseOf(latin: string, script: string, kind: Case, plural = false, doubles = false): [latin: string, script: string] {
  const last = latin.slice(-1);
  const vowel = /[aeiouáíú]/.test(last);
  const open = last === "a" || last === "á";
  const short = !vowel && (latin.split(" ").pop()!.match(/ae|ao|ai|au|[aeiouáíú]/g)?.length ?? 0) < 2;
  const twice = doubles && !vowel;
  const base = twice ? latin + last : latin;
  const stem = joinable(last, script) + (twice ? "\u0651" : "");
  if (plural) {
    /* xolumte, tavárte, xante; but only in short words xalte, maşte, tuģte. */
    const light = vowel || /[mnr]/.test(last) || (short && /[lļŕşģfxs]/.test(last));
    const many = last === "a" ? ["ģát", "غ\u064eات"] : twice || !light ? ["át", "\u064eات"] : ["t", "ت"];
    const tail = { in: ["eŧí", "یٹ\u0650ی"], to: ["iá", "\u0650\u064eا"], from: ["ián", "\u0650\u064eان"], with: ["iton", "\u0650تون"], for: ["ekin", "یک\u0650ن"], give: ["e", "ے"], by: ["eaŧ", "ی\u064eٹ"] }[kind];
    const doubled = many[0] === "t" && last === "t";
    return [base + many[0] + tail[0], stem + (doubled ? "\u0651" : many[1]) + tail[1]];
  }
  const ending = kind === "in" ? (vowel ? "ŧí" : "aŧí") : kind === "to" ? (open ? "ģá" : "á") : kind === "from" ? (open ? "ģán" : "án")
    : kind === "with" ? (short ? "aton" : "ton") : kind === "for" ? (short ? "akin" : "kin") : kind === "by" ? (open ? "ģáŧ" : "aŧ") : "e";
  /* Two of the same letter meeting are written once, with the doubling mark. */
  const doubled = (ending === "ton" && last === "t") || (ending === "kin" && last === "k");
  return [(/^[aáe]/.test(ending) ? base : latin) + ending, (/^[aáe]/.test(ending) ? stem : joinable(last, script)) + (doubled ? `\u0651${CASE_TAILS[ending].slice(1)}` : CASE_TAILS[ending])];
}

/*
  "A something" ends in -as: şohánas. After á it is -s (48 of 51). Any other ending comes
  after it, on -ase-: uráseŧí "in a house", bádşásená "a king's". In the texts it stands
  about 620 times, 88 of them after asi "one".
*/
const SOME_TAILS: Record<Case | "whose", [string, string]> = {
  in: ["eŧí", "یٹ\u0650ی"], to: ["eá", "ی\u064eا"], from: ["eán", "ی\u064eان"], with: ["eton", "یتون"], for: ["ekin", "یک\u0650ن"], give: ["e", "ے"], by: ["eaŧ", "ی\u064eٹ"], whose: ["ená", "ین\u064eا"],
};
export function someOf(latin: string, script: string, kind?: Case | "whose", doubles = false): [latin: string, script: string] {
  const last = latin.slice(-1);
  const twice = doubles && !/[aeiouáíú]/.test(last);
  const [tail, tailScript] = kind ? SOME_TAILS[kind] : ["", ""];
  const stem = joinable(last, script) + (twice ? "\u0651" : "");
  if (last === "á") return [`${latin}s${tail}`, `${stem}س${tailScript}`];
  // a and a meet as one long letter.
  return [`${latin}${twice ? last : ""}as${tail}`, last === "a" ? `${stem}اس${tailScript}` : `${stem}\u064eس${tailScript}`];
}

/** The Urdu to show for one meaning of a word. A word such as de is both "sun" and
    "day", so an accepted guess keeps its own row; otherwise the owner's first word. */
export const urduForMeaning = (guess: string, checked?: string[]) =>
  !checked ? guess : checked.includes(guess) ? guess : checked[0];

const senses = (gloss: string) =>
  gloss.split(/[;,]/).map((sense) => sense.replace(/\(.*?\)/g, "").replace(/[.!?]/g, "").trim().toLowerCase()).filter(Boolean);
const withoutTo = (sense: string) => sense.replace(/^to /, "");

const IRREGULAR: Record<string, string> = { ...irregularBase, ...Object.fromEntries(
  ("went gone:go came:come ate eaten:eat drank drunk:drink saw seen:see said:say gave given:give took taken:take did done does:do made:make " +
    "sat:sit slept:sleep ran:run fell fallen:fall brought:bring knew known:know thought:think wrote written:write heard:hear stood:stand " +
    "left:leave killed:kill died dying:die told:tell bought:buy sold:sell broke broken:break wept:weep threw:throw children:child men:man " +
    "women:woman wives:wife feet:foot teeth:tooth mice:mouse lice:louse leaves:leaf knives:knife were:are an:a")
    .split(/ (?=\S+(?: \S+)*:)/).flatMap((group) => group.split(" "))
    .reduce<{ waiting: string[]; pairs: string[][] }>((state, item) => {
      const [form, lemma] = item.split(":");
      state.waiting.push(form);
      if (lemma) { state.pairs.push(...state.waiting.map((word) => [word, lemma])); state.waiting = []; }
      return state;
    }, { waiting: [], pairs: [] }).pairs,
) };
function englishForms(word: string): string[] {
  const out = [word];
  if (Object.hasOwn(IRREGULAR, word)) out.push(IRREGULAR[word]);
  if (/ies$/.test(word)) out.push(word.replace(/ies$/, "y"));
  if (/(s|x|z|ch|sh|o)es$/.test(word)) out.push(word.slice(0, -2));
  if (/[^s]s$/.test(word)) out.push(word.slice(0, -1));
  for (const end of ["ing", "ed"]) {
    if (!word.endsWith(end) || word.length < end.length + 3) continue;
    const stem = word.slice(0, -end.length);
    // "Hoping" is hope; hop makes "hopping".
    out.push(...(/(^|[^aeiou])[aeiou][^aeiouwxy]$/.test(stem) ? [`${stem}e`, stem] : [stem, `${stem}e`]), stem.replace(/(.)\1$/, "$1"), stem.replace(/i$/, "y"));
  }
  return out;
}
const ENGLISH_SKIP = new Set(["a", "an", "the", "to", "do", "does", "did", "please"]);
const IRREGULAR_PLURAL = new Set(["children", "men", "women", "wives", "feet", "teeth", "mice", "lice", "leaves", "knives"]);
/* "Some of the water" is not the water's anything. */
/* English words that are an ending in Brahui. "On" and "at" take the ending of "to". */
const PREPOSITION: Record<string, Case> = { in: "in", inside: "in", into: "in", to: "to", towards: "to", toward: "to", on: "to", onto: "to", at: "to", from: "from", with: "with", for: "for", by: "by", "#than": "from" };
/* The texts say these to someone with -e (87 times against 4 for "give"). */
const GIVING = new Set(["give", "say", "speak", "tell", "show", "دینا", "کہنا", "بولنا", "بتانا", "دکھانا"]);
/*
  Words that stand after their thing in Brahui, and the ending it takes: draxtná keraģán
  "under the tree", şámán pad "after evening". Counted in the texts: -ná before keraģán 12
  of 13, moná 33 of 38, xuŕká 12 of 13; -án before pad 28 of 32, must 8 of 8, bár 49 of 49.
*/
const STANDS_AFTER: Record<string, "whose" | "from"> = {
  under: "whose", below: "whose", beneath: "whose", underneath: "whose", above: "whose", "on top of": "whose", behind: "whose", between: "whose", "in the middle of": "whose", near: "whose", inside: "whose",
  among: "whose", "#beside": "whose", towards: "whose", "#because-of": "whose", "instead of": "whose", about: "whose", regarding: "whose", before: "from", after: "from", like: "from", "#like": "from", without: "from", outside: "from",
};
const GOING = new Set(["go", "come", "return", "arrive", "reach", "run", "جانا", "آنا", "پہنچنا", "لوٹنا", "واپس آنا", "بھاگنا"]);
/* Places people go to without a word for "to": "I go home", شہر جاتا ہوں. */
const PLACE = /^(home|house|city|town|village|market|jungle|forest|shop|school|field|mountain|palace|hospital)$/;
const WHOM: Record<string, string> = {
  me: "me", you: "you", him: "him", her: "him", it: "him", us: "us", them: "them", who: "who", whom: "who", this: "this", that: "him",
  مجھ: "me", تم: "you", آپ: "you", تجھ: "you", اس: "him", ان: "them", ہم: "us", کس: "who", تملوگ: "you (several people)", وہ: "him", خود: "own",
};
const URDU_POST: Record<string, Case> = Object.fromEntries(([["میں", "in"], ["پر", "to"], ["پہ", "to"], ["سے", "from"], ["کو", "give"], ["ساتھ_", "with"], ["پاس_", "with"], ["لیے_", "for"]] as Array<[string, Case]>).map(([word, kind]) => [urduKey(word), kind]));
/* کے ساتھ and کے لیے are one ending each, and میرے ساتھ is "with me". */
const URDU_WITH_FOR: Array<[RegExp, string]> = ([["(?:کے|کی) ساتھ", "ساتھ_"], ["(?:کے|کی) (?:لیے|لئے)", "لیے_"], ["میرے ساتھ", "مجھ ساتھ_"], ["میرے (?:لیے|لئے)", "مجھ لیے_"], ["(?:تمہارے|تیرے) ساتھ", "تم ساتھ_"], ["(?:تمہارے|تیرے) (?:لیے|لئے)", "تم لیے_"],
  ["اپنے ساتھ", "خود ساتھ_"], ["اپنے (?:لیے|لئے)", "خود لیے_"], ["(?:میرے|میری) ہاں", "#at|my"], ["(?:تمہارے|آپ کے) ہاں", "#at|your"], ["ہمارے ہاں", "#at|our"], ["اس کے ہاں", "#at|his"], ["ان کے ہاں", "#at|their"], ["ہمارے ساتھ", "ہم ساتھ_"], ["ہمارے (?:لیے|لئے)", "ہم لیے_"]] as Array<[string, string]>).map(([pattern, word]) => [new RegExp(`(?<=^| )${urduKey(pattern)}(?= |$)`, "g"), urduKey(word)]);
const URDU_HAVE: Array<[RegExp, string]> = ([["میرے پاس", "مجھ پاس_"], ["(?:تمہارے|تیرے) پاس", "تم پاس_"], ["ہمارے پاس", "ہم پاس_"], ["کے پاس", "پاس_"]] as Array<[string, string]>)
  .map(([pattern, word]) => [new RegExp(`(?<=^| )${urduKey(pattern)}(?= |$)`, "g"), urduKey(word)]);
/* Words that open a clause, and words that can only be the one who acts. */
const APART: Record<Case | "whose", [english: string, urdu: string]> = { in: ["in", "میں"], to: ["to", "کو"], from: ["from", "سے"], with: ["with", "کے ساتھ"], for: ["for", "کے لیے"], give: ["to", "کو"], by: ["by", "سے"], whose: ["of", "کا"] };
const realOf = new Map(realWords.map((word) => [word.script, word]));
const AS_GLOSSED = "As the texts gloss it";
/* Glossed as commands more often than as anything else: kar 41 times, hin 38, dar 16, tix, hur, bar 11 each. */
const COMMANDS = new Set(["kar", "ka", "hin", "bar", "dar", "hur", "tix", "harf", "xaļ", "kun", "pá", "et"]);
/* From the texts: kasar malińgá, a path opened; ján ta pinnáka, his body was breaking; dák huşińgár, they burnt;
   dol harrińgá, the drum split; kʰáják şurú massur, a feast began; galíá salís, he stopped at the gate. */
const BY_ITSELF: Record<string, string> = { open: "malińging", break: "pinnińg", burn: "huşińging", tear: "harrińging", start: "şurú mannińg", begin: "şurú mannińg", stop: "salińg", leave: "hinińg" };
/* azģare ŧúhá baş kare: he shook Azghar awake. */
const DONE_TO: Record<string, string> = { "wake up": "ŧúhińg", start: "şurú kannińg" };
const BY_ITSELF_THEN = new Set(["here", "there", "now", "today", "yesterday", "again", "suddenly", "quickly", "slowly", "at", "in", "on", "near", "after", "before", "by", "early", "late"]);
const LINK = new Set(["and", "or", "but", "because", "if", "when", "that", "so", "then", "so that", "otherwise", "or else", "until", "as soon as"]);
const SUBJECT = new Set(["I", "he", "she", "we", "they", "you"]);
const PART_OF = new Set(["some", "all", "both", "one", "two", "three", "many", "most", "each", "none", "any", "cup", "glass", "piece", "kind", "half"]);

/* Every way of saying who owns something, reduced to one key the texts have a word for. */
const ENGLISH_OWNER: Record<string, string> = {
  my: "my", mine: "my", your: "your", yours: "your", his: "his", her: "his", hers: "his", its: "his", our: "our", ours: "our",
  their: "their", theirs: "their", whose: "whose", own: "own",
};
/* The owner after "of", or before "'s": a pronoun becomes its possessive. */
const OWNER_OF: Record<string, string> = {
  I: "my", me: "my", you: "your", he: "his", she: "his", it: "his", him: "his", that: "his", we: "our", us: "our",
  they: "their", them: "their", those: "their", these: "of these", this: "of this", who: "whose", everyone: "",
};
/* A second word worth offering, with what sets it apart. */
const ALSO: Record<string, string> = { your: "your all", his: "of this", their: "of these" };
const OWNER_LABEL: Record<string, [english: string, note: string]> = {
  my: ["my, mine", ""], your: ["your, yours", "One person"], "your all": ["your, yours", "Several people"], his: ["his, her, its", ""],
  "of this": ["his, her, of this one", "Someone or something close by"], our: ["our, ours", ""], their: ["their, theirs", ""],
  "of these": ["their, of these", "Close by"], own: ["own", "The owner is the one doing the action"], whose: ["whose", ""],
  "to you": ["you, to you", "The one it is done to"], "that (joins two sentences)": ["that", "Joins two sentences"],
  "you (several people)": ["you all", "Several people"], "then (after if)": ["then", "After if"],
  "i was": ["was", "I"], "you were": ["were", "you"], "we were": ["were", "we"], "are you all": ["are", "you all"], "you are not": ["are not", "you"], "there is": ["is", "There is, has"], "there was": ["was", "There was, had"], "there was not": ["was not", "There was not, had not"],
  "#we are not": ["are not", "we"], "#you all are not": ["are not", "you all"], "#you all were": ["were", "you all"], "#i was not": ["was not", "I"], "#you were not": ["were not", "you"], "#we were not": ["were not", "we"], "#you all were not": ["were not", "you all"],
  ...Object.fromEntries([["i", "I"], ["you", "you"], ["he", "he, she or it"], ["we", "we"], ["you all", "you all"], ["they", "they"]].flatMap(([key, who]) => [
    [`#${key} had been`, ["had been", who]], [`#${key} had not been`, ["had not been", who]], [`#${key} exist${key === "he" ? "s" : ""}`, [key === "he" ? "exists" : "exist", who]],
  ])),
};
const WHO: Record<string, string> = { "1SG": "I", "2SG": "you", "3SG": "he, she or it", "1PL": "we", "2PL": "you all", "3PL": "they" };
const WHEN: Record<string, string> = { SBJV: "should", PRS: "present", PST: "past", FUT: "future", IPF: "was doing or used to do", PRF: "has done", PLPF: "had done", PCOND: "would have" };
/** `NEG.PRS.1SG` → "I, present, not". */
export function verbLabel(tag: string): string {
  const parts = tag.split(".");
  const not = parts[0] === "NEG" ? parts.shift() : "";
  if (parts[0] === "GRDV") return "must";
  if (parts[0] === "DOER") return "the one who does it";
  return [parts[0] === "IMP" ? `command to ${parts[1] ? "several people" : "one person"}` : `${WHO[parts[1]]}, ${WHEN[parts[0]]}`, not && "not"].filter(Boolean).join(", ");
}
/** "they, past" → PST.3PL. */
const TAG_OF_NOTE = new Map(["", "NEG."].flatMap((not) => ["IMP", ...Object.keys(WHEN).flatMap((when) => Object.keys(WHO).map((who) => `${when}.${who}`))].map((tag) => [verbLabel(not + tag), not + tag] as const)));
const tagOfNote = (note: string) => TAG_OF_NOTE.get(note);
/* Every form of "is" and "was" the texts have, by when, whether it is denied, and who. */
const COPULA_FORMS: Record<string, string> = {
  "PRS 1SG": "am", "PRS 2SG": "are you", "PRS 3SG": "is", "PRS 1PL": "are we", "PRS 2PL": "are you all", "PRS 3PL": "are",
  "PST 1SG": "i was", "PST 2SG": "you were", "PST 3SG": "was", "PST 1PL": "we were", "PST 3PL": "were",
  "PRS not 1SG": "am not", "PRS not 2SG": "you are not", "PRS not 3SG": "is not", "PRS not 3PL": "are not", "PST not 3SG": "was not", "PST not 3PL": "were not",
  "PST 2PL": "#you all were", "PRS not 1PL": "#we are not", "PRS not 2PL": "#you all are not", "PST not 1SG": "#i was not", "PST not 2SG": "#you were not", "PST not 1PL": "#we were not", "PST not 2PL": "#you all were not",
  ...Object.fromEntries(Object.entries({ "1SG": "i", "2SG": "you", "3SG": "he", "1PL": "we", "2PL": "you all", "3PL": "they" }).flatMap(([who, name]) => [
    [`PLPF ${who}`, `#${name} had been`], [`PLPF not ${who}`, `#${name} had not been`], [`EMPH ${who}`, `#${name} exist${who === "3SG" ? "s" : ""}`],
  ])),
};
/* "Had been" and "exists" are one word each, whoever it is said of; agree() finds the form. */
const COPULA = new Set([...Object.values(COPULA_FORMS), "#had-been", "#exist"]);
const SUBJECT_PERSON: Record<string, string> = { I: "1SG", you: "2SG", we: "1PL", they: "3PL", he: "3SG", she: "3SG", it: "3SG", میں: "1SG", تم: "2SG", آپ: "2SG", تو: "2SG", ہم: "1PL", تملوگ: "2PL", "you all": "2PL" };
/*
  "Have" is are. The texts have a thing with one (kanto uđurkaŧolías are, neton dír are),
  and a person or work to one (kane sańgat sátí are, kane kárem are). The owner says are is
  the normal word for having. Only the body stays "mine is".
*/
const TO_ONE = new Set(("brother sister son daughter child children wife husband mother father friend uncle aunt grandmother grandfather family relative servant enemy guest companion " +
  "work job hope sorrow right idea problem trouble fear pain need").split(" "));
const BODY = new Set("name head hand eye heart face ear nose mouth foot leg hair".split(" "));
const SUBJECT_COPULA = /^(?:(?:i|you|he|she|it|we|they) (?:am|are|is|was|were)|are (?:you|we))(?: not)?$/;
/* "What", and "with whom" with its ending. */
const isAsked = (key: string) => QUESTION.has(key) || /^(for|with|from|to|by|in) (who|whom|what)$/.test(key);
/* A sentence that opens with one of these is a question. */
const ASKS = new Set(["do", "does", "did", "will", "shall", "have", "has", "had", "am", "is", "are", "was", "were"]);
const QUESTION = new Set(["what", "who", "whom", "whose", "where", "when", "why", "how", "which"]);
/* Words that cannot be inside the thing owned, so "of" does not reach across them. */
const BREAK = new Set(["and", "or", "but", "if", "because", "in", "on", "at", "with", "from", "for", "by", "I", "you", "he", "she", "we", "they", "it", "not"]);

const URDU_LITTLE: Record<string, string> = {
  مجھے: "me", ہمیں: "us", اسے: "him", ہوں: "am", ہے: "is", ہیں: "are", ہو: "are you", تھا: "was", تھی: "was", تھے: "were", تھیں: "were", "نہیں ہے": "is not", بھی: "too",
};
/* Words with an English twin that already has the right Brahui. */
const URDU_AS_ENGLISH: Record<string, string> = { انہیں: "them", انہوں: "they", تمہیں: "to you", تجھے: "to you", کہ: "that (joins two sentences)", جب: "when", کہاں_سے: "from where", اس_لیے: "therefore", تملوگ: "you (several people)" };
/* اس کو and اسے are one word in Brahui, and so are the rest. */
const URDU_TO_WHOM: Array<[RegExp, string]> = ([["مجھ کو", "مجھے"], ["ہم کو", "ہمیں"], ["اس کو", "اسے"], ["ان کو", "انہیں"], ["(?:آپ|تم|تجھ) کو", "تمہیں"], ["اس نے", "وہ نے"], ["ان لوگوں نے", "انہوں نے"], ["اس (?:لیے|لئے)", "اس_لیے"], ["کس نے", "کون نے"],
  ["(?:تم|آپ) (?:لوگ|سب)", "تملوگ"], ["کہاں سے", "کہاں_سے"], ["وہ لوگ", "انہوں"], ["چل[ایے](?= گ)", ""]] as Array<[string, string]>)
  .map(([pattern, word]) => [new RegExp(`(?<=^| )${urduKey(pattern)}(?= |$)`, "g"), urduKey(word)]);
/* کا، کی، کے agree with the thing owned, not the owner, so all three mean the same here. */
const URDU_OWNER: Array<[RegExp, string]> = ([
  ["(?:آپ|تم) ?(?:لوگوں|سب) ?(?:کا|کی|کے)", "@your-all"], ["ہم ?(?:لوگوں|سب) ?(?:کا|کی|کے)", "@our"],
  ["آپ ?(?:کا|کی|کے)", "@your"], ["تمہار[ایے]|تمھار[ایے]|تیر[ایے]", "@your"], ["میر[ایے]", "@my"], ["ہمار[ایے]", "@our"],
  ["(?:ان|انہوں|ان لوگوں) ?(?:کا|کی|کے)", "@their"], ["اس ?(?:کا|کی|کے)", "@his"], ["(?:کس|کن) ?(?:کا|کی|کے)", "@whose"],
  ["(?:اپن[ایے]|خود (?:کا|کی|کے))", "@own"],
] as Array<[string, string]>).map(([pattern, key]) => [new RegExp(`(?<=^| )(?:${urduKey(pattern)})(?= |$)`, "g"), key]);
const URDU_OF = new Set(["کا", "کی", "کے"].map(urduKey));
/* اوپر کے، بعد کے: the word before کے is a place or time, not an owner. */
const URDU_PLACE = new Set(["اوپر", "نیچے", "اندر", "باہر", "آگے", "پیچھے", "سامنے", "بعد", "پہلے", "پاس", "قریب", "درمیان", "ساتھ"].map(urduKey));
/* "For", "with" and "about" use کے without anyone owning anything. */
const URDU_NOT_OWNED = new Set(["لیے", "لئے", "ساتھ", "بارے", "ذریعے", "مطابق", "بجائے", "علاوہ"].map(urduKey));
const URDU_SKIP = new Set(["کو", "نے", "سے", "پر", "میں", "رہا", "رہی", "رہے"].map(urduKey));
/* لکھیں، لکھو، لکھا، لکھتے: every form of a verb starts with the stem of its
   infinitive, so each is offered as stem + نا. The caller keeps only the ones that
   really are infinitives in the list, which is what stops nouns being mangled. */
const URDU_VERB_ENDINGS = ["ائیے", "ائیں", "ئیے", "ئیں", "یے", "یں", "ؤں", "وں", "تا", "تی", "تے", "نے", "نی", "ئی", "ئے", "یا", "ؤ", "و", "ا", "ی", "ے", ""].map(urduKey);
const URDU_IRREGULAR: Record<string, string> = {
  گیا: "جانا", گئی: "جانا", گئے: "جانا", دیا: "دینا", دی: "دینا", دیے: "دینا", دو: "دینا", دیں: "دینا", لیا: "لینا", لی: "لینا", لیے: "لینا", لو: "لینا", لیں: "لینا",
  کریں: "کرنا", کرو: "کرنا", کی: "کرنا", ہوا: "ہونا", ہوئی: "ہونا", ہوئے: "ہونا", آیا: "آنا", آئے: "آنا", آئی: "آنا",
};
function urduForms(word: string): string[] {
  const out = [word];
  if (word.length > 3) {
    if (/ے$|ی$/.test(word)) out.push(`${word.slice(0, -1)}ا`, `${word.slice(0, -1)}ہ`);
    if (/وں$/.test(word)) out.push(word.slice(0, -2), `${word.slice(0, -2)}ا`, `${word.slice(0, -2)}ہ`, `${word.slice(0, -2)}ی`);
    if (/یاں$/.test(word)) out.push(word.slice(0, -2));
    if (/یں$/.test(word)) out.push(word.slice(0, -2));
  }
  return out;
}
function urduInfinitives(word: string): string[] {
  const stems = URDU_VERB_ENDINGS.filter((ending) => word.endsWith(ending) && word.length - ending.length >= 2)
    .map((ending) => `${ending ? word.slice(0, -ending.length) : word}نا`);
  return Object.hasOwn(URDU_IRREGULAR, word) ? [URDU_IRREGULAR[word], ...stems] : stems;
}

const BUILT = "This form is not in a text we have; it is made with the regular endings (Bray’s grammar, 1909)";
export function createTranslator(data: TranslatorData) {
  type Hit = { entry: TranslatorEntry; place: number; sense?: string };
  const byEnglish = new Map<string, Hit[]>();
  const byLatin = new Map<string, TranslatorEntry[]>();
  const byScript = new Map<string, TranslatorEntry[]>();
  const push = <T,>(map: Map<string, T[]>, key: string, value: T) => {
    if (!key) return;
    const list = map.get(key);
    if (list) list.push(value); else map.set(key, [value]);
  };
  /* Bray's dictionary of 1934 does not say what is a noun and what describes, so all but its
     verbs stay out of sentences. They answer a word asked for by itself, after the others. */
  const alone = new Map<string, Hit[]>();
  const isAlone = (entry: TranslatorEntry) => entry[7].startsWith("w-b34-") && !entry[2].startsWith("v");
  for (const entry of data.entries) {
    senses(entry[3]).forEach((sense, place) => {
      if (isAlone(entry)) return push(alone, sense, { entry, place, sense });
      push(byEnglish, sense, { entry, place, sense });
      // "open" the adjective outranks "to open" when only "open" was typed.
      if (withoutTo(sense) !== sense) push(byEnglish, withoutTo(sense), { entry, place: place + 0.5, sense });
    });
    push(byLatin, latinKey(entry[0]), entry);
    push(byScript, scriptKey(entry[1]), entry);
  }
  const formsByLatin = new Map<string, TranslatorData["forms"]>();
  const formsByScript = new Map<string, TranslatorData["forms"]>();
  for (const form of data.forms) {
    push(formsByLatin, latinKey(form[0]), form);
    push(formsByScript, scriptKey(form[1]), form);
  }
  const byUrdu = new Map<string, Array<{ sense: string; headword: string; later: number }>>();
  const urduOf = new Map<string, Array<{ urdu: string; headword: string }>>();
  for (const [sense, words, headword, later = 0] of data.urdu) {
    for (const word of words) push(byUrdu, urduKey(word), { sense: sense.toLowerCase(), headword, later });
    push(urduOf, sense.toLowerCase(), { urdu: words[0], headword });
  }
  const accepted = new Set(data.accepted.map((at) => data.entries[at]));
  const shared = (entry: TranslatorEntry) => Boolean(entry[5]) || accepted.has(entry);
  const insteadOf = new Map(data.instead.map(([at, by]) => [data.entries[at], data.entries[by]]));
  const checkedOf = new Map(data.checked.map(([at, words]) => [data.entries[at], words]));
  const byChecked = new Map<string, Hit[]>();
  /* Half a place ahead, so a checked word comes before a guess of the same standing. */
  for (const [entry, words] of checkedOf) words.forEach((word, place) => push(byChecked, urduKey(word), { entry, place: place - 0.5 }));

  const urduFor = (entry: TranslatorEntry) => checkedOf.get(entry)?.slice(0, 3).join("، ")
    ?? [...new Set(urduForWord(data.urdu, entry[0], entry[2], entry[3]).map((words) => words[0]))].slice(0, 3).join("، ");
  /* A word with an Urdu line of its own for a meaning does not take the general one. */
  const ownLine = new Set(data.urdu.filter(([, , headword]) => headword).map(([sense, , headword]) => `${sense.toLowerCase()}|${headword}`));
  const older = new Set(data.older.map((at) => data.entries[at]));
  const toMatch = (entry: TranslatorEntry, note = "", sense = ""): Match => ({
    latin: entry[0], script: entry[1], english: entry[3], urdu: urduFor(entry),
    note: older.has(entry) ? [note, `From Bray’s ${entry[7].startsWith("w-b34-") ? "dictionary of 1934" : "grammar of 1909"}; it may be old, or said only in some places`].filter(Boolean).join(". ") : note,
    borrowedFrom: entry[5], audio: entry[6], id: entry[7], pos: entry[2], sense,
  });
  /* Brahui's own word first, then the entry whose main meaning this is, then the
     one the source texts use most. */
  const rank = (hits: Hit[]) => {
    const best = new Map<TranslatorEntry, Hit>();
    for (const hit of hits) if (hit.place < (best.get(hit.entry)?.place ?? 99)) best.set(hit.entry, hit);
    const sorted = [...best].sort(([a, x], [b, y]) => Number(older.has(a)) - Number(older.has(b)) || Number(x.place > 9) - Number(y.place > 9) || Number(shared(a)) - Number(shared(b)) || x.place - y.place || b[4] - a[4]);
    /* The owner's word goes first even when its own English gloss is another one. */
    for (const [entry, hit] of [...sorted]) {
      const better = insteadOf.get(entry);
      if (!better) continue;
      const at = sorted.findIndex(([other]) => other === better);
      sorted.unshift(at === -1 ? [better, hit] : sorted.splice(at, 1)[0]);
    }
    const matches = sorted.map(([entry, hit]) => toMatch(entry, "", hit.sense));
    const asked = new Set(hits.map((hit) => hit.sense ?? ""));
    // The noun last, so it ends up first: "work" is kárem before it is kárem kannińg.
    for (const sense of [...asked].sort((a, b) => Number(b.startsWith("to ")) - Number(a.startsWith("to ")))) {
      const choice = Object.hasOwn(data.preferred, sense) ? data.preferred[sense] : undefined;
      if (!choice) continue;
      const at = matches.findIndex((match) => match.latin === choice[0] && senses(match.english).includes(sense));
      if (at !== -1) matches.unshift(...matches.splice(at, 1));
      /* ofk is a form of o and has no entry of its own. وہ also means "he", so it is
         offered only where nothing but "they" was asked for. */
      else if (asked.size === 1 && byName.has(choice[0])) {
        const entry = byName.get(choice[0])!;
        matches.unshift(toMatch(entry, "", senses(entry[3])[0]));
      } else if (asked.size === 1) matches.unshift({ latin: choice[0], script: choice[1], english: sense, urdu: "", note: "", borrowedFrom: "", audio: "", id: "", pos: "pron.", sense });
    }
    return matches.slice(0, 6);
  };
  for (const [word, sense] of Object.entries(similarWords)) if (!byEnglish.has(word) && byEnglish.has(sense)) byEnglish.set(word, byEnglish.get(sense)!);
  const byName = new Map(data.entries.filter((entry) => !entry[7].startsWith("w-b34-")).map((entry) => [entry[0], entry]));
  const little = (word: string): Match[] => {
    const own = Object.hasOwn(data.little, word) ? data.little[word] : undefined;
    if (!own) return [];
    const [english, note] = OWNER_LABEL[word] ?? [word.replace(/^are (you|we)$/, "are"), ""];
    /* The recording belongs to the headword only if that headword is this very word:
       e is also "and", and as is also a name. */
    const entry = OWNER_LABEL[word] ? byName.get(own[0]) : undefined;
    return [
      { latin: own[0], script: own[1], english, urdu: "", note, borrowedFrom: "", audio: entry?.[6] ?? "", id: entry?.[7] ?? "", pos: "" },
      ...(ALSO[word] ? little(ALSO[word]).slice(0, 1) : []),
    ];
  };

  // Masiŕ is "daughter" first and "girl" second, and heŧ "she goat" before "goat".
  const isNoun = (word: string) => {
    const hits = byEnglish.get(word) ?? [];
    // A second meaning counts when the word is nothing but a thing: "baby", not "back".
    return hits.some(({ entry, place }) => (place < 1 || /^(girl|boy|goat)$/.test(word)) && entry[2].startsWith("n")) || (hits.length > 0 && word.length > 3 && hits.every(({ entry }) => entry[2].startsWith("n")));
  };

  const doubles = new Set(data.doubles);
  const sayingOf = new Map(data.sayings.flatMap(([keys, english, urdu, brahui]) => keys.map((key) => [key, brahui.map(([latin, script]): Match => ({
    latin, script, english, urdu, note: "An everyday phrase, said as a whole", borrowedFrom: "", audio: "", id: "", pos: "phr.",
  }))] as const)));

  type Item = WordResult & { key: string; than?: boolean; plural?: boolean; owner?: boolean; of?: boolean; finite?: boolean; infinitive?: boolean; prep?: Case; cased?: boolean; certain?: boolean; doer?: boolean; joins?: boolean; some?: boolean; must?: boolean; again?: { tags: string[]; form: (tags: string[]) => Match[] }; have?: { past: boolean; not: boolean } };
  /** The same word as an owner: brother → brother's, ílum → ílumná. */
  function owned(item: Item, mark: string): Item {
    if (item.owner) return item;
    const source = mark === "'s" ? `${item.source}${item.source.endsWith("s") && item.plural ? "'" : "'s"}` : `${item.source}${mark}`;
    const pronoun = OWNER_OF[item.key];
    if (pronoun) return { ...item, source, owner: true, matches: little(pronoun) };
    return {
      ...item, source, owner: true,
      matches: item.matches.filter((match) => !match.pos.startsWith("v")).map((match) => {
        const [latin, script] = item.some ? someOf(match.latin, match.script, "whose", doubles.has(match.latin)) : data.possessives[`${match.latin}|${item.plural ? "pl" : "sg"}`] ?? possessiveOf(match.latin, match.script, item.plural);
        const main = match.english.split(/[;,]/)[0];
        return { ...match, latin, script, english: `${main}'s`, note: `${match.latin} (${main}) with the ending for an owner`, audio: "" };
      }),
    };
  }

  const doing = data.entries.findIndex((entry) => entry[0] === "kannińg" && senses(entry[3])[0] === "to do");
  const able = data.verbs[`${doing}|to do`] ?? {};
  const placeOf = new Map(data.entries.map((entry, at) => [entry, at]));
  /* A form nobody has written down yet, but with endings every verb takes. "Cʰul kannińg"
     is cʰul and then kannińg. */
  const regular = new Map<string, Record<string, [string, string]>>();
  const ruledAt = new Map(data.ruled.map((item) => [item[0], item]));
  const ruledWord = new Map([...data.ruled].reverse().map((item) => [data.entries[item[0]][0], item]));
  function regularForms(at: number): Record<string, [string, string]> {
    const [latin, script] = data.entries[at];
    const done = regular.get(String(at));
    if (done) return done;
    const cut = latin.lastIndexOf(" ");
    const item = cut === -1 ? ruledAt.get(at) : ruledWord.get(latin.slice(cut + 1));
    const [before, beforeScript] = cut === -1 ? ["", ""] : [latin.slice(0, cut + 1), script.slice(0, script.lastIndexOf(" ") + 1)];
    const scripts = item?.[2].split("|") ?? [];
    const forms = Object.fromEntries(Object.entries(item ? conjugate(item[1]) : {}).map(([tag, form], place) => [tag, [before + form, beforeScript + scripts[place]] as [string, string]]));
    regular.set(String(at), forms);
    return forms;
  }
  /* Two verbs in one. "Started to read" is "climbed into reading", xuánińgaŧí laggá; "let
     me read" is "left me for reading", kane xuánińgkin illá; "keeps reading" is "goes
     reading", xuánisá káik. What is done to someone has -ińg and then its own endings:
     xanińgá "was seen". Ahmadzai, pp. 110–111 and 136–147; Bray, §§275, 299, 300. */
  const verbAt = (latin: string) => data.entries.findIndex((entry) => entry[0] === latin && entry[2].startsWith("v"));
  type Aspect = "start" | "let" | "keep" | "passive" | "cause" | "ought";
  /* "Make someone do it": -if- on the base, and then the endings every verb in -f has.
     Bray §§280–289: "from practically every verb in the language". Kunińg, kunifińg;
     kannińg, karifińg; dudeńging, dudefińg. */
  const LIKE = verbAt("tafińg");
  function causing(match: Match, tags: string[]): Match | undefined {
    const at = data.entries.findIndex((entry) => entry[0] === match.latin && entry[3] === match.english);
    const will = data.verbs[`${at}|to ${withoutTo(match.sense || senses(match.english)[0])}`]?.["FUT.1SG"] ?? regularForms(at)["FUT.1SG"];
    const form = tags.map((tag) => regularForms(LIKE)[tag]).find(Boolean);
    const [from, fromScript] = regularForms(LIKE).IMP ?? ["", ""];
    if (!will?.[0].endsWith("oŧ") || !form?.[0].startsWith(from) || !form[1].startsWith(fromScript)) return undefined;
    const base = /tinińg$/.test(match.latin) ? [match.latin.replace(/tinińg$/, "tir"), match.script.replace(/\S+$/, "ت\u0650ر")] : [will[0].slice(0, -2), will[1].replace(/وٹ$/, "")];
    const neuter = /eńg$/.test(base[0]);
    const stem = neuter ? [base[0].slice(0, -2), base[1].replace(/نگ$/, "")] : [`${base[0]}i`, `${base[1]}\u0650`];
    return { ...match, pos: "vt.", latin: `${stem[0]}f${form[0].slice(from.length)}`, script: `${stem[1]}ف${form[1].slice(fromScript.length)}`, audio: "", verb: "rule", note: `${verbLabel(tags[0])}, making someone do it: ${match.latin} with -f-, as Brahui does with nearly every verb (Bray’s grammar, 1909)` };
  }
  const HELPERS = { start: [verbAt("laggińg"), "to start"], let: [verbAt("illińg"), "to leave"], keep: [verbAt("hinińg"), "to go"] } as const;
  const PASSIVE = verbAt("raseńging");
  function joined(aspect: Exclude<Aspect, "ought">, match: Match, tags: string[], doing?: [string, string]): Match | undefined {
    if (aspect === "cause") return causing(match, tags);
    if (aspect === "passive") {
      const like = regularForms(PASSIVE);
      const form = tags.map((tag) => like[tag]).find(Boolean);
      const cut = data.entries[PASSIVE][1].lastIndexOf("گ", data.entries[PASSIVE][1].length - 2) + 1;
      if (!form || !/ńg$/.test(match.latin)) return undefined;
      return { ...match, latin: match.latin + form[0].slice("raseńg".length), script: match.script + form[1].slice(cut), audio: "", verb: "rule", note: `${verbLabel(tags[0])}, done to them: ${match.latin} with its own endings` };
    }
    const [helper, sense] = HELPERS[aspect];
    const forms = data.verbs[`${helper}|${sense}`] ?? {};
    const tag = tags.find((item) => forms[item] ?? regularForms(helper)[item]);
    const second = tag && (forms[tag] ?? regularForms(helper)[tag]);
    const first = aspect === "keep" ? doing : caseOf(match.latin, match.script, aspect === "start" ? "in" : "for");
    if (!second || !first) return undefined;
    const how = { start: "start to", let: "let", keep: "keep on" }[aspect];
    // Letting is done to someone, whatever they are let do.
    return { ...match, ...(aspect === "let" ? { pos: "vt." } : {}), latin: `${first[0]} ${second[0]}`, script: `${first[1]} ${second[1]}`, audio: "", verb: "attested", note: `${verbLabel(tag!)}, ${how}: ${match.latin} with a form of ${data.entries[helper][0]}` };
  }
  const ownVerbHits = (base: string) => (byEnglish.get(base) ?? []).filter(({ entry, sense }) => sense === `to ${base}` || (sense === base && entry[2].startsWith("v")));
  /** "Respond" is under "to answer". The dictionary's own word for it always comes before that. */
  const plainVerb = (base: string) => ownVerbHits(base).length || !Object.hasOwn(similarVerbs, base) ? base : similarVerbs[base];
  const verbHits = (base: string) => ownVerbHits(plainVerb(base));
  /** "The door opened" and "he opened the door" are two verbs in Brahui. What follows the verb tells which. */
  const fitting = (base: string, next: string | undefined): Hit[] => {
    const alone = !next || LINK.has(next) || BY_ITSELF_THEN.has(next);
    const headword = base === "pray" ? (next === "for" ? "" : "numáz kannińg") : (alone ? BY_ITSELF : DONE_TO)[base];
    const entry = headword ? data.entries.find((item) => item[0] === headword && item[2].startsWith("v")) : undefined;
    return entry ? [{ entry, place: 0 }] : verbHits(base);
  };
  /** The verb in the person and time asked for, or plainly in its dictionary form. */
  function conjugated(hits: Hit[], tags: string[], { can, must, now, was, aspect }: { can?: boolean; must?: string; now?: boolean; was?: boolean; aspect?: Aspect } = {}): Match[] {
    const extra: Match[] = [];
    /* hallińg is "to take; buy". Nothing else means "buy", so all its forms serve. But
       "see" has verbs of its own, and kannińg "to do; make; see" must not stand in. */
    const only = !hits.some(({ place }) => place < 1);
    const found = rank(hits).flatMap((match): Match[] => {
      const entry = data.entries.find((item) => item[7] === match.id && item[0] === match.latin && item[3] === match.english)!;
      const key = (sense: string) => `${placeOf.get(entry)}|to ${withoutTo(sense)}`;
      const forms = { ...(only ? data.verbs[key(senses(entry[3])[0])] : {}), ...data.verbs[key(match.sense || senses(entry[3])[0])] };
      // "To make someone read; teach" is one verb with one set of forms.
      if (match.sense?.startsWith("to make someone")) for (const sense of senses(entry[3])) for (const [tag, form] of Object.entries(data.verbs[key(sense)] ?? {})) forms[tag] ??= form;
      if (can) {
        const helper = tags.find((item) => able[item]);
        if (!helper) return [{ ...match, verb: "dictionary", note: `Dictionary form. “${verbLabel(tags[0])}, can” is not known yet` }];
        return [{ ...match, latin: `${match.latin} ${able[helper][0]}`, script: `${match.script} ${able[helper][1]}`, audio: "", verb: "attested", note: `${verbLabel(helper)}, can: ${match.latin} with a form of kannińg` }];
      }
      const doing = forms.CVB ?? regularForms(placeOf.get(entry)!).CVB;
      if (aspect === "cause") { const made = causing(match, tags); return made ? [made] : []; }
      const said = aspect && aspect !== "ought" && joined(aspect, match, tags, doing);
      if (said) return [said];
      if (aspect === "ought") {
        const before = data.little["should have"];
        const form = tags.map((tag) => forms[tag] ?? regularForms(placeOf.get(entry)!)[tag]).find(Boolean);
        return form ? [{ ...match, latin: `${before[0]} ${form[0]}`, script: `${before[1]} ${form[1]}`, audio: "", verb: "attested", note: `${WHO[tags[0].replace("NEG.", "").split(".")[1]]}, should ${tags[0].startsWith("NEG") ? "not " : ""}have: báyad with a form of ${match.latin}` }] : [];
      }
      const close = must ? data.little[must] : undefined;
      /* Only for what the verb mainly means, or is on record as meaning: kannińg is listed
         as "do; make; see", and nobody says keva for "I see". */
      const mine = data.verbs[key(match.sense || senses(entry[3])[0])];
      const rest = !match.sense || withoutTo(match.sense) === withoutTo(senses(entry[3])[0]) || match.sense.startsWith("to make someone") || ((mine || only) && entry[0] !== "kannińg") ? regularForms(placeOf.get(entry)!) : {};
      if (close && forms.GRDV) return [{ ...match, latin: `${forms.GRDV[0]} ${close[0]}`, script: `${forms.GRDV[1]} ${close[1]}`, audio: "", verb: "attested", note: `must, from ${match.latin}` }];
      if (close && rest.GRDV) return [{ ...match, latin: `${rest.GRDV[0]} ${close[0]}`, script: `${rest.GRDV[1]} ${close[1]}`, audio: "", verb: "rule", note: `must, from ${match.latin}. ${BUILT}` }];
      const known = tags.filter((item) => forms[item]);
      // A command has a form for several people, and Jhalawan says "will not" its own way.
      const several = /IMP$/.test(tags[0]) ? forms[`${tags[0]}.PL`] ?? rest[`${tags[0]}.PL`] : undefined;
      if (several) extra.push({ ...match, latin: several[0], script: several[1], audio: "", verb: "rule", note: `Said to several people. To one: ${(forms[tags[0]] ?? rest[tags[0]] ?? [match.latin])[0]}` });
      const never = tags.find((tag) => tag.startsWith("NEG.FUT."));
      const will = never && (forms["FUT.1SG"] ?? rest["FUT.1SG"]);
      if (will?.[0].endsWith("oŧ")) {
        const end = { "1SG": ["aŧ", "\u064eٹ"], "2SG": ["es", "یس"], "3SG": ["", ""], "1PL": ["an", "\u064eن"], "2PL": ["ere", "یرے"], "3PL": ["as", "\u064eس"] }[never!.slice(8)]!;
        extra.push({ ...match, latin: `${will[0].slice(0, -1)}f${end[0]}`, script: `${will[1].slice(0, -1)}ف${end[1]}`, audio: "", verb: "rule", note: `${verbLabel(never!)}, as Jhalawan says it (Bray’s grammar, 1909)` });
      }
      /* "In the act of": xuánińgaŧí e. Bray and Ahmadzai both give this for what is
         happening now. The owner: -sá is the present continuous, and this is the answer when
         somebody asks "what is he doing?". So it stands beside -sá, after it. */
      const act = (now || was) && data.little[COPULA_FORMS[tags[0].replace(/^IPF/, "PST").replace(".", " ")]];
      const inAct: Match[] = [];
      if (act) {
        const [latin, script] = caseOf(match.latin, match.script, "in");
        inAct.push({ ...match, latin: `${latin} ${act[0]}`, script: `${script} ${act[1]}`, audio: "", verb: "attested", note: `${WHO[tags[0].split(".")[1]]}, ${now ? "happening now" : "was happening"}, another way to say it, ${now ? "as the answer to “what is he doing?”" : "as the answer to “what was he doing?”"}` });
      }
      const doingNow = forms.CVB ?? rest.CVB;
      // The owner: í barsá assuŧ is "I was coming" at that moment, í bassuŧa "I used to come".
      const is = doingNow ? act : undefined;
      const happening: Match[] = is ? [{ ...match, latin: `${doingNow[0]} ${is[0]}`, script: `${doingNow[1]} ${is[1]}`, audio: "", verb: forms.CVB ? "attested" : "rule", note: `${WHO[tags[0].split(".")[1]]}, ${now ? "happening now" : "was happening at that moment"}, from ${match.latin}${forms.CVB ? "" : `. ${BUILT}`}` }] : [];
      const made = known.length ? undefined : tags.find((item) => rest[item]);
      if (made) return [...happening, ...inAct, { ...match, latin: rest[made][0], script: rest[made][1], audio: "", verb: "rule", note: `${verbLabel(made)}, from ${match.latin}. ${BUILT}` }];
      if (!known.length && !is) return [{ ...match, verb: "dictionary", note: `Dictionary form. “${verbLabel(tags[0])}” is not known yet for this verb` }];
      return [...happening, ...(now ? inAct : []), ...known.map((tag): Match => ({
        ...match, latin: forms[tag][0], script: forms[tag][1], audio: "", verb: "attested",
        note: `${verbLabel(tag)}${tags.length > 1 && /PRS/.test(tag) ? " (the texts use it for “will” too)" : ""}, from ${match.latin}`,
      })), ...(was ? inAct : [])];
    });
    /* A verb with the form goes before one without, but a borrowed verb never overtakes
       Brahui's own because of it. */
    const first = (match: Match) => Number(data.firstForms.includes(match.latin));
    // etińg and tinińg both give; only one has the form for giving right now.
    const current = (match: Match) => Number(Boolean(now) && match.note.includes("happening now"));
    const sure = (match: Match) => ({ attested: 2, rule: 1, dictionary: 0 })[match.verb ?? "dictionary"];
    found.push(...extra);
    const beside = (match: Match) => Number(extra.includes(match)) * 2 + Number(match.note.includes("another way to say it"));
    const owners = new Set(data.confirmed);
    const confirm = (match: Match): Match => match.verb === "rule" && (owners.has(match.latin) || owners.has(match.latin.replace(/ \S+$/, "")))
      ? { ...match, verb: "attested", note: `${match.note.replace(/\. This form is not in a text we have.*$/, "")}. A Brahui speaker confirmed this form` } : match;
    // The verb the owner or Bray gives for this comes first, whichever has more forms on record.
    const lead = new Set(hits.flatMap(({ entry, sense }) => Object.hasOwn(data.preferred, sense ?? "") && data.preferred[sense!][0] === entry[0] && entry[7] ? [entry[7]] : []));
    const led = (match: Match) => Number(lead.has(match.id) && match.verb !== "dictionary");
    return found.sort((a, b) => beside(a) - beside(b) || led(b) - led(a) || first(b) - first(a) || Number(!!a.borrowedFrom) - Number(!!b.borrowedFrom) || current(b) - current(a) || sure(b) - sure(a)).map(confirm);
  }

  /* "Better than me" is kaneán báz juán, "very good from me", and "the best" is kullán
     juán, "good from all". Ahmadzai, pp. 89–91; the texts have the second, and the first
     without its báz. In English and Urdu the two are often one word, so they are taken
     apart before anything is looked up. */
  const COMPARED: Record<string, [string, string]> = { better: ["#more", "good"], best: ["#most", "good"], worse: ["#more", "bad"], worst: ["#most", "bad"], older: ["#more", "#older"], oldest: ["#most", "#older"] };
  const MINE: Record<string, string> = { mine: "my", yours: "your", hers: "her", his: "his", ours: "our", theirs: "their" };
  const DOER_ENDS = /^(is|was|will|has|had|came|went|said)$/;
  /** "(The) one who eats" is one word. With something after the verb it is left alone. */
  function doerEnglish(tokens: string[]): string[] {
    const at = tokens.findIndex((word, index) => /^(one|person|man)$/.test(word) && tokens[index - 1] === "the" && tokens[index + 1] === "who");
    // "The man who came" is one man, once; "the one who eats" is anyone who does.
    const base = at === -1 || !/s$/.test(tokens[at + 2] ?? "") ? undefined : englishForms(tokens[at + 2] ?? "").find((form) => verbHits(form).length && form !== tokens[at + 2]);
    return !base || (tokens[at + 3] && !DOER_ENDS.test(tokens[at + 3])) ? tokens : [...tokens.slice(0, at - 1), `#doer|${base}`, ...tokens.slice(at + 3)];
  }
  const isAdjective = (hits: Hit[] = []) => hits.some(({ entry }) => entry[2] === "a.");
  function compareEnglish(tokens: string[], isName: (word: string) => boolean): string[] {
    const out: string[] = [];
    let done = false;
    tokens.forEach((word, at) => {
      if (done) return;
      const next = tokens[at + 1] ?? "";
      const end = word.match(/^(.{2,})(er|est)$/);
      const base = end && !byEnglish.has(word) && !isName(word)
        ? [end[1], `${end[1]}e`, end[1].replace(/(.)\1$/, "$1"), end[1].replace(/i$/, "y")].find((form) => isAdjective(byEnglish.get(form))) : undefined;
      if (Object.hasOwn(COMPARED, word)) out.push(...COMPARED[word]);
      else if (base) out.push(end![2] === "er" ? "#more" : "#most", base);
      else if ((word === "more" || word === "most") && isAdjective(byEnglish.get(next))) out.push(`#${word}`);
      else if (word === "than" && out.includes("#more")) {
        out.push("#than");
        /* "Bigger than mine": the thing is said again, kaná uráģán. */
        const is = tokens.findIndex((token) => token === "is" || token === "are");
        const thing = tokens[is - 1] ?? "";
        if (Object.hasOwn(MINE, next) && at + 2 === tokens.length && (isNoun(thing) || englishForms(thing).some(isNoun))) { out.push(MINE[next], thing); done = true; }
      }
      else out.push(word);
    });
    return out;
  }
  function compareUrdu(tokens: string[]): string[] {
    const [all, from, more, better, best, good] = ["سب", "سے", "زیادہ", "بہتر", "بہترین", "اچھا"].map(urduKey);
    const describes = (word?: string) => Boolean(word) && urdu(word!)[0]?.pos === "a.";
    const out: string[] = [];
    for (let at = 0; at < tokens.length; at++) {
      const word = tokens[at];
      if (word === all && tokens[at + 1] === from) {
        const skip = tokens[at + 2] === more ? 3 : 2;
        if (tokens[at + skip] === better) { out.push("#most", good); at += skip; continue; }
        if (describes(tokens[at + skip])) { out.push("#most"); at += skip - 1; continue; }
      }
      if (word === best) out.push("#most", good);
      else if (word === better) out.push("#more", good);
      else if (word === more && describes(tokens[at + 1])) out.push("#more");
      else out.push(word);
    }
    return out;
  }
  const afterIt = (match: Match, tail: string, english_: string): Match => ({ ...match, latin: `${match.latin}á`, script: match.script + tail, english: english_, urdu: "", audio: "", note: `${match.latin} “side”, with -á: it stands after its thing` });
  const sideOf = (name: string, meaning: string) => (byName.has(name) ? [afterIt(toMatch(byName.get(name)!), "\u064eا", meaning)] : []);
  const word = (latin: string, script: string, english_: string, note = "", pos = ""): Match => ({ latin, script, english: english_, urdu: "", note, borrowedFrom: "", audio: "", id: "", pos });
  /* Asi stands before a thing, and asiŧ for one by itself: "one of them", oftián asiŧ. */
  const BY_ITSELF_NUMBER: Record<string, string> = { asi: "asiŧ", irá: "iraŧ", musi: "musiŧ" };
  const counted = (match: Match): Match => {
    const entry = Object.hasOwn(BY_ITSELF_NUMBER, match.latin) ? byName.get(BY_ITSELF_NUMBER[match.latin]) : undefined;
    return entry ? toMatch(entry, `${match.latin} before a thing, ${entry[0]} by itself`) : match;
  };
  const compared = (chunk: string): Match[] | undefined => {
    if (chunk.startsWith("#num|") || chunk.startsWith("#ord|")) {
      const [value, nth] = [Number(chunk.slice(5)), chunk.startsWith("#ord")];
      const found = data.numbers[`${value}${nth ? "th" : ""}`];
      const own = found && byName.get(found[0]);
      const note = !nth ? (value > 20 && value % 10 ? "Tens, then o, “and”, then the rest: sí o noh is thirty-nine" : "") : found?.[2] ? "" : "Made with the ending for “-th”, -míko, as in cillimíko, “fortieth”";
      return found ? [own ? { ...toMatch(own, note), pos: "num." } : { ...word(found[0], found[1], `${value}${nth ? ([, "st", "nd", "rd"][value % 10 > 3 || (value > 10 && value < 14) ? 0 : value % 10] ?? "th") : ""}`, note, "num."), ...(found[2] ? {} : { verb: "rule" as const }) }] : [];
    }
    if (chunk === "#had-been") return little("#he had been");
    if (chunk === "#exist") return little("#he exists");
    if (chunk === "#o") return english("hey").filter((match) => match.latin === "ae").map((match) => ({ ...match, note: "Before the one who is called" }));
    if (chunk === "#among-us") return english("among themselves");
    if (chunk === "whom") return casedPronoun("whom", "give", "whom")?.matches.map((match) => ({ ...match, english: "whom" }));
    if (chunk.startsWith("#at|")) return casedPronoun({ my: "me", your: "you", his: "him", her: "him", our: "us", their: "them" }[chunk.slice(4)] ?? "", "at", chunk)?.matches;
    if (chunk.startsWith("#of|")) return chunk === "#of|every" ? data.entries.filter((entry) => entry[0] === "harasiŧ").slice(0, 1).map((entry) => ({ ...toMatch(entry), pos: "pron.", english: "every one" })) : english(chunk.slice(4)).map(counted);
    if (chunk === "#by-day") return english("by day");
    if (chunk === "#by-night") return english("by night");
    if (chunk === "#beside") return sideOf("baģal", "beside");
    if (chunk === "towards") return sideOf("páraģ", "towards");
    if (chunk === "among") return english("between");
    if (chunk === "#because-of") return english("because of").filter((match) => match.latin === "savabbán");
    if (chunk === "#like") return english("like").filter((match) => !match.pos.startsWith("v"));
    // "The one who eats": kunoká. The texts have 77 of these, -ok and then -á.
    if (chunk.startsWith("#doer|")) return conjugated(verbHits(chunk.slice(6)), ["DOER"]).filter((match) => match.verb !== "dictionary").map((match) => ({ ...match, latin: `${match.latin}á`, script: `${match.script}\u064eا`, pos: "n.", verb: undefined, note: `The one who does it: ${match.note}` }));
    if (chunk === "#most") return little("#most").map((match) => ({ ...match, english: "most of all", note: "“from all”: it goes before the word", pos: "a." }));
    // An older brother is bʰallun, "big". Mutkun is for things that are old.
    if (chunk === "#older") return [...english("elder").filter((match) => match.latin === "bʰallun").map((match) => ({ ...match, note: "older, of people; for things it is mutkun" })), ...english("old")];
    const entry = chunk === "#more" ? data.entries.find((item) => item[0] === "báz" && item[2] === "a.") : undefined;
    return entry && [toMatch(entry, "“more”: what it is compared with comes before it, with -án")];
  };
  /** What it is compared with goes before báz, and "the best horse" has its -á. */
  function placeThan(items: Item[]): Item[] {
    const out = items.filter((item) => !item.than);
    const more = out.findIndex((item) => item.key === "#more");
    if (more !== -1) out.splice(more, 0, ...items.filter((item) => item.than));
    return out;
  }
  /*
    A describing word before its thing: bʰallun, but bʰallá urá "the big house". The owner:
    in ordinary talk it takes -á; -ińgá picks one out, in answer to "which one?", and a
    colour does that by itself: xísunińgá kús. Where the texts have only one of the two
    (juánińgá, yaxińgá) theirs is used. Beside "a something" it is bʰallo, see finishSome.
  */
  const COLOUR = /^(red|white|black|green|yellow|blue|brown|grey|gray|pink|orange)$/;
  const COUNTING = /\b(all|every|each|much|many|more|most|some|any|no|other|another|enough|few|several|whole|total|same|such|only|thousand|hundred|lakh|half|both|like|equal)\b/;
  function beforeThing(match: Match): Match {
    if (match.pos !== "a." || !match.script || COUNTING.test(match.english)) return match;
    const known = data.definite[match.latin];
    const colour = COLOUR.test(match.sense || senses(match.english)[0]);
    const [latin, script] = colour ? (known?.[0].endsWith("ińgá") ? known : [`${match.latin}ińgá`, `${joinable(match.latin.slice(-1), match.script)}\u0650نگ\u064eا`])
      : known ?? caseOf(match.latin, match.script, "to", false, doubles.has(match.latin));
    return { ...match, latin, script, audio: "", note: colour ? `${match.latin} before a thing: -ińgá, because a colour picks one out` : `${match.latin} before a thing` };
  }
  function placeDescribing(items: Item[]): Item[] {
    const isOne = (item?: Item) => Boolean(item && ["one", urduKey("والا"), urduKey("والی"), urduKey("والے")].includes(item.key));
    const describes = (item?: Item) => Boolean(item && item.matches[0]?.pos === "a." && !item.some && !item.owner && !item.cased && !item.key.startsWith("#") && !COUNTING.test(item.key) && !/(m|v|l)íko$/.test(item.matches[0].latin));
    return items.filter((item, at) => !(isOne(item) && describes(items[at - 1]) && at === items.length - 1)).map((item, at, all) => {
      if (!describes(item)) return item;
      let next = at + 1;
      while (describes(all[next])) next++;
      const thing = all[next];
      const before = thing ? !thing.some && !thing.finite && !thing.owner && thing.matches[0]?.pos.startsWith("n.") : isOne(items[items.length - 1]) && at === all.length - 1;
      return before ? { ...item, matches: item.matches.map(beforeThing) } : item;
    });
  }
  function english(chunk: string): Match[] {
    if (Object.hasOwn(ENGLISH_OWNER, chunk)) return little(ENGLISH_OWNER[chunk]);
    if (chunk === "also") return little("too");
    if (/^(although|though|even though)$/.test(chunk)) return little("too").map((match) => ({ ...match, english: "although", note: "It goes at the end of its part: o bímár e ham bas" }));
    for (const form of chunk.includes(" ") ? [chunk] : englishForms(chunk)) {
      const found = little(form);
      if (found.length) return found;
      const hits = byEnglish.get(form);
      if (hits) return rank(hits);
    }
    // "Myself" and other small words that have no line of their own: only by way of a word that means the same.
    const same = englishForms(chunk).find((form) => Object.hasOwn(similarWords, form));
    if (same) return english(similarWords[same]);
    /* "Reader", "sleeper": -ok on the verb is the one who does it. Ahmadzai, pp. 46–47. */
    for (const base of /(er|or)$/.test(chunk) ? [chunk.slice(0, -2), chunk.slice(0, -1), chunk.slice(0, -2).replace(/(.)\1$/, "$1")] : []) {
      const doers = conjugated(verbHits(base), ["DOER"]).filter((match) => match.verb !== "dictionary");
      if (doers.length) return doers.map((match) => ({ ...match, pos: "n.", verb: undefined }));
    }
    return [];
  }
  /** The Brahui verbs an Urdu infinitive stands for. */
  const urduVerbHits = (infinitive: string): Hit[] => {
    const isVerb = ({ entry }: Hit) => entry[2].startsWith("v") || / kar$/.test(entry[0]);
    const found = (later: number) => (byUrdu.get(infinitive) ?? []).filter((line) => line.later === later).flatMap(({ sense, headword }) =>
      verbHits(withoutTo(sense)).filter((hit) => isVerb(hit) && !checkedOf.has(hit.entry) && (headword ? hit.entry[0] === headword : !ownLine.has(`${sense}|${hit.entry[0]}`))));
    const sure = [...(byChecked.get(infinitive) ?? []).filter(isVerb), ...found(0)];
    // A verb found only by a later line helps where there is no other.
    return sure.length ? sure : found(1);
  };
  for (const [word, meaning] of Object.entries(urduWords)) {
    const [sense, headword = ""] = meaning.split("=");
    if (!byUrdu.has(urduKey(word)) || word === "کتے") byUrdu.set(urduKey(word), [{ sense, headword, later: 0 }]);
  }
  const urduNames = new Map(Object.entries(NAMES).map(([latin, script]) => [urduKey(script), latin]));
  const isUrduNoun = (word: string) => urduNames.has(word) || (byUrdu.get(word) ?? []).some(({ sense }) => isNoun(sense));

  /** What only Bray's dictionary of 1934 has for this, when nothing else is in the sentence. */
  function byItself(text: string, direction: Direction): Match[] {
    const asked = direction === "en"
      ? englishForms(text.toLowerCase().replace(/^(a|an|the) /, "")).flatMap((form) => alone.get(form) ?? [])
      : urduForms(urduKey(text)).flatMap((form) => (byUrdu.get(form) ?? []).flatMap(({ sense, headword }) => (alone.get(sense) ?? []).filter(({ entry }) => !headword || entry[0] === headword)));
    return asked.length ? rank(asked) : [];
  }

  function urdu(chunk: string): Match[] {
    if (Object.hasOwn(URDU_AS_ENGLISH, chunk)) return english(URDU_AS_ENGLISH[chunk]);
    if (chunk.includes("@")) return chunk.includes(" ") ? [] : little(chunk.slice(1).split("|")[0].replace("-", " "));
    if (Object.hasOwn(URDU_LITTLE, chunk)) return little(URDU_LITTLE[chunk]);
    // Said on their own. The owner: وہ o, یہ dá, اس o, وہ لوگ ofk.
    if (chunk === "اس" || chunk === "ان") return urdu("وہ");
    if (chunk === "کس سے") return [...(casedPronoun("کس", "from", chunk)?.matches ?? []), ...(byUrdu.has(chunk) ? rank(byUrdu.get(chunk)!.flatMap(({ sense }) => byEnglish.get(sense) ?? [])) : [])];
    const forms = chunk.includes(" ") ? [chunk] : [...urduForms(chunk), ...urduInfinitives(chunk)];
    for (const form of forms) {
      const guesses = (byUrdu.get(form) ?? []).flatMap(({ sense, headword, later }) =>
        [...(byEnglish.get(sense) ?? []), ...(sense.startsWith("to ") ? (byEnglish.get(sense.slice(3)) ?? []).filter((hit) => hit.entry[2].startsWith("v") && hit.sense === sense.slice(3)) : [])]
          .filter(({ entry }) => (headword || !ownLine.has(`${sense}|${entry[0]}`)) && (!checkedOf.has(entry) || checkedOf.get(entry)!.some((word) => urduKey(word) === form)) && (!headword || entry[0] === headword)).map((hit) => (later ? { ...hit, place: hit.place + 10 } : hit)));
      const hits = [...(byChecked.get(form) ?? []), ...guesses];
      if (hits.length) return rank(hits);
    }
    if (urduNames.has(chunk)) {
      const latin = urduNames.get(chunk)!;
      return [{ latin: latin[0].toUpperCase() + latin.slice(1), script: NAMES[latin], english: latin[0].toUpperCase() + latin.slice(1), urdu: "", note: "A name, kept as written", borrowedFrom: "", audio: "", id: "", pos: "name" }];
    }
    /* No Urdu meaning on file, but Brahui may simply use the same word. Only
       entries the source marks as borrowed count; anything else is a lookalike. */
    const key = scriptKey(chunk);
    // Two words are not a third one: "اس ان" is not آسان.
    return key.length < 3 || chunk.includes(" ") ? [] : (byScript.get(key) ?? []).filter((entry) => shared(entry) && !isAlone(entry))
      .slice(0, 3).map((entry) => toMatch(entry, "Same word as in Urdu"));
  }
  /* Every form of every verb, and every noun with its endings, so that what is typed in
     Brahui is found whether a text has it or the regular endings make it. */
  let typed: { latin: Map<string, Match[]>; script: Map<string, Match[]> } | undefined;
  const urduOfVerb = (entry: TranslatorEntry) => [...new Set((checkedOf.get(entry) ?? urduForWord(data.urdu, entry[0], entry[2], entry[3]).flat()))].filter((word) => /نا$/.test(word));
  function typedForms() {
    if (typed) return typed;
    typed = { latin: new Map(), script: new Map() };
    const add = (match: Match) => { push(typed!.latin, latinKey(match.latin), match); push(typed!.script, scriptKey(match.script), match); };
    const inTexts = new Map<string, Record<string, [string, string]>>();
    for (const [key, forms] of Object.entries(data.verbs)) inTexts.set(key.slice(0, key.indexOf("|")), { ...inTexts.get(key.slice(0, key.indexOf("|"))), ...forms });
    const owners = new Set(data.confirmed);
    data.entries.forEach((entry, at) => {
      const [latin, script, pos] = entry;
      if (pos.startsWith("v") && !latin.includes(" ")) {
        const inText = inTexts.get(String(at)) ?? {};
        const form = { urdu: urduOfVerb(entry), english: senses(entry[3]).map(withoutTo), object: pos !== "vi." };
        for (const [tag, [made, madeScript]] of Object.entries({ ...regularForms(at), ...inText, INF: [latin, script] as [string, string] })) {
          const sure = Object.hasOwn(inText, tag) || tag === "INF" || owners.has(made);
          add({ latin: made, script: madeScript, english: senses(entry[3]).map(withoutTo).join("; "), urdu: form.urdu.slice(0, 3).join("، "), borrowedFrom: "", audio: "", id: entry[7], pos, verb: sure ? "attested" : "rule", form: { tag, ...form },
            note: tag === "INF" ? "" : `${tag === "CVB" ? "while doing it" : verbLabel(tag)}, from ${latin}${Object.hasOwn(inText, tag) ? "" : owners.has(made) ? ". A Brahui speaker confirmed this form" : `. ${BUILT}`}` });
        }
      } else if (pos === "a.") {
        // bʰallun is bʰallá before the thing it describes, and bʰallo before "a" thing.
        for (const list of [data.definite, data.describing]) if (Object.hasOwn(list, latin) && list[latin][0] !== latin) add({ latin: list[latin][0], script: list[latin][1], english: entry[3], urdu: urduFor(entry), note: `${latin}, before what it describes`, borrowedFrom: "", audio: "", id: entry[7], pos });
      } else if (pos.startsWith("n")) {
        const main = entry[3].split(/[;,]/)[0];
        for (const kind of ["whose", "in", "to", "from", "with", "for", "give", "by"] as const) {
          const [made, madeScript] = kind === "whose" ? data.possessives[`${latin}|sg`] ?? possessiveOf(latin, script) : data.cases[`${latin}|${kind}|sg`] ?? caseOf(latin, script, kind, false, doubles.has(latin));
          add({ latin: made, script: madeScript, english: kind === "whose" ? `${main}'s` : kind === "give" ? main : `${kind} ${main}`, urdu: urduFor(entry), note: `${latin} (${main}) with the ending for ${kind === "whose" ? "an owner" : kind === "give" ? "the one it is done to" : `“${kind}”`}`, borrowedFrom: "", audio: "", id: entry[7], pos, ending: { kind, english: main } });
        }
      }
    });
    for (const [key, [latin, script]] of Object.entries(data.pronounCases)) {
      const [who, kind] = key.split("|");
      const name = who === "who" ? "whom" : who.replace(/ \(.*/, " all");
      const english = kind === "at" ? `at ${who === "who" ? "whose" : OWNER_OF[who] ?? name} place` : `${kind === "until" ? "up to" : kind} ${name}`;
      if (kind === "give" || (who === "own" && kind === "by")) continue;
      add({ latin, script, english, urdu: "", note: "", borrowedFrom: "", audio: "", id: "", pos: "" });
      // -ki and -to are short for -kin and -ton: derki, oftekí.
      if (/(kin|ton)$/.test(latin)) add({ latin: latin.slice(0, -1), script: `${script.replace(/\u0650?ن$/, "")}${latin.endsWith("kin") ? "ی" : ""}`, english, urdu: "", note: `Short for ${latin}`, borrowedFrom: "", audio: "", id: "", pos: "" });
    }
    return typed;
  }
  /** bahá kare: the word, and then a form of kannińg. */
  function typedVerb(chunk: string, arabic: boolean): Match[] {
    const cut = chunk.lastIndexOf(" ");
    const [first, second] = [chunk.slice(0, cut), chunk.slice(cut + 1)];
    const found = typedForms()[arabic ? "script" : "latin"].get(arabic ? scriptKey(second) : latinKey(second)) ?? [];
    return found.filter((match) => match.form && /^(kannińg|mannińg|tinińg|etińg)$/.test(data.entries.find((entry) => entry[7] === match.id)?.[0] ?? "")).flatMap((match) => {
      const helper = data.entries.find((entry) => entry[7] === match.id)![0];
      return data.entries.filter((entry) => entry[2].startsWith("v") && entry[0].endsWith(` ${helper}`) && (arabic ? scriptKey(entry[1].slice(0, entry[1].lastIndexOf(" "))) === scriptKey(first) : latinKey(entry[0].slice(0, -helper.length - 1)) === latinKey(first)))
        .map((entry): Match => ({ ...match, latin: `${entry[0].slice(0, -helper.length)}${match.latin}`, script: `${entry[1].slice(0, entry[1].lastIndexOf(" ") + 1)}${match.script}`, english: senses(entry[3]).map(withoutTo).join("; "), urdu: urduOfVerb(entry).slice(0, 3).join("، "), id: entry[7], pos: entry[2],
          note: match.note.replace(`from ${helper}`, `from ${entry[0]}`), form: { tag: match.form!.tag, urdu: urduOfVerb(entry), english: senses(entry[3]).map(withoutTo), object: entry[2] !== "vi." } }));
    });
  }
  const strip = (script: string) => script.normalize("NFC").replace(/[\u064b-\u0655\u0670]/g, "");
  /* A word that only Bray's dictionary of 1934 spells so waits for the other readings: how
     people write a common word, and an Urdu word Brahui writing uses, come before it. */
  function brahui(chunk: string): Match[] {
    const exact = asSpelled(chunk);
    if (!exact.length || !exact.every((match) => match.id.startsWith("w-b34-"))) return otherwise(chunk, exact);
    const other = otherwise(chunk, []);
    return other.length ? [...other, ...exact].slice(0, 8) : exact;
  }
  function otherwise(chunk: string, found: Match[]): Match[] {
    // جوان is javán in the word list, but people write it for juán, "good".
    if (/^جوانو?$/.test(strip(chunk))) return [...asSpelled(chunk.replace("و", "")).filter((match) => /^juán/.test(match.latin)), ...found];
    if (!isArabicScript(chunk)) return found;
    const written = strip(chunk);
    const real = realOf.get(written);
    if (real) return [{ latin: real.latin || real.script, script: real.script, english: real.english, urdu: real.urdu, note: `From real Brahui writing, read beside its English; no speaker has checked it yet${real.latin ? "" : ". Its Latin spelling is not known"}`, borrowedFrom: "", audio: "", id: "", pos: real.pos }, ...found];
    if (found.length || chunk.includes(" ")) return found;
    const noted = (matches: Match[]) => matches.map((match) => ({ ...match, note: [match.note, `Written ${chunk} here`].filter(Boolean).join(". ") }));
    if (Object.hasOwn(SPELLED, written)) return noted(asSpelled(SPELLED[written]));
    const like: Match[] = [];
    for (const other of otherSpellings(written)) like.push(...asSpelled(other).filter((match) => soundsLike(written, match.latin) && !like.some((one) => one.latin === match.latin && one.english === match.english)));
    /* An Urdu word is the Brahui one only if they mean the same: بادشاہ is bádşá, but بھی is not be. */
    const urduWords = [...urduForms(urduKey(written))];
    const senses = urduWords.flatMap((word) => (byUrdu.get(word) ?? []).map(({ sense }) => sense));
    if (!senses.length && Object.hasOwn(sharedWords, written)) senses.push(sharedWords[written]);
    const small = !senses.length && Object.hasOwn(URDU_LITTLE, urduKey(written)) ? little(URDU_LITTLE[urduKey(written)])[0]?.english.split(/[;,]/)[0] : "";
    if (small) senses.push(small);
    if (senses.length || Object.hasOwn(URDU_LITTLE, urduKey(written))) {
      const agrees = like.filter((match) => match.urdu.split("، ").some((word) => urduWords.includes(urduKey(word))) || match.english.split(/[;,]/).some((sense) => senses.includes(sense.trim().toLowerCase())));
      return agrees.length ? noted(agrees) : lending && senses.length ? [{ latin: chunk, script: chunk, english: senses[0], urdu: chunk, note: "An Urdu word; the Brahui words we have do not include it", borrowedFrom: "Urdu", audio: "", id: "", pos: senses[0].startsWith("to ") ? "v." : "n." }] : [];
    }
    return noted(like.slice(0, 8));
  }
  /** ارا ٹی is uráŧí: the ending is written apart, and says something of the word before it. */
  function withApart(words: WordResult[]): WordResult[] {
    const out: WordResult[] = [];
    words.forEach((word, at) => {
      const before = out[out.length - 1];
      const written = strip(word.source);
      const ending = ENDINGS.get(written);
      const next = words[at + 1];
      const verb = (one?: WordResult) => Boolean(one?.matches[0]?.form || one?.matches[0]?.pos.startsWith("v"));
      // ئے before a verb is the -e of what it is done to; else it is "is".
      const object = /^(ئے|ئ)$/.test(written) && next && verb(next);
      const things = (ending || object) && before ? before.matches.filter((match) => (match.pos.startsWith("n") || match.pos === "name" || match.pos === "a.") && !match.ending && !match.form) : [];
      // "Ná" is "your" after a pronoun, and where nothing follows to be owned.
      const owner = written === "نا" && (!next || before?.matches[0]?.pos.startsWith("pron") || next.matches.some((match) => match.latin === "ant"));
      // ء says nothing more of a word that is not a thing.
      if ((written === "ء" && before && !things.length) || (written === "انگا" && before?.matches.length)) { out[out.length - 1] = { ...before, source: `${before.source} ${word.source}` }; return; }
      // After a name or a word we do not know, the ending still says something: "in", "from".
      if (ending?.kind && !things.length && !word.matches.length && before) { out.push({ ...word, matches: [{ latin: written, script: written, english: APART[ending.kind][0], urdu: APART[ending.kind][1], note: "An ending of the word before it", borrowedFrom: "", audio: "", id: "", pos: "postp." }] }); return; }
      if (ending?.many && !ending.kind && !things.length && !word.matches.length && before) { out[out.length - 1] = { ...before, source: `${before.source} ${word.source}` }; return; }
      if (!things.length || owner || (written === "آ" && !next)) { out.push(word); return; }
      out[out.length - 1] = { ...before, source: `${before.source} ${word.source}`, matches: things.map((match) => ended(match, ending ?? { kind: "give" })) };
    });
    return out;
  }
  function ended(match: Match, { kind, many, some }: Ending): Match {
    const main = match.english.split(/[;,]/)[0];
    const doubled = doubles.has(match.latin);
    const plural = data.plurals[match.latin] ?? [pluralOf(match.latin, doubled), ""];
    const [latin, script] = some ? someOf(match.latin, match.script, kind, doubled) : !kind ? plural
      : kind === "whose" ? data.possessives[`${match.latin}|${many ? "pl" : "sg"}`] ?? possessiveOf(match.latin, match.script, many) : data.cases[`${match.latin}|${kind}|${many ? "pl" : "sg"}`] ?? caseOf(match.latin, match.script, kind, many, doubled);
    const name = many ? manyEnglish(main) : some ? `${/^[aeiou]/.test(main) ? "an" : "a"} ${main}` : main;
    const english = kind === "whose" ? `${name}'s` : !kind || kind === "give" ? name : `${kind === "by" ? "with" : kind} ${name}`;
    return { ...match, latin, script, english, audio: "", note: `${match.latin} (${main}), with the ending written apart`, ...(kind ? { ending: { kind, english: name } } : {}) };
  }
  /** Murúas, "a hare"; rastaraseá, "to a tigress": a noun the texts do not have with this ending. */
  function someTyped(chunk: string, arabic: boolean): Match[] {
    if (chunk.includes(" ")) return [];
    const keyOf = arabic ? scriptKey : latinKey;
    const key = keyOf(chunk);
    const stems = new Set((arabic ? [/^(.{2,}?)ا?س(ی(ٹی|ا|ان|تون|تو|کن|کی|نا|ٹ)?)?$/] : [/^(.{2,}?)a?s(e(ti|a|an|ton|to|kin|ki|na|at)?)?$/]).flatMap((pattern) => { const found = key.match(pattern); return found ? [found[1], `${found[1]}${arabic ? "ا" : "a"}`, `${found[1]}ہ`] : []; }));
    return [...stems].flatMap((stem) => (arabic ? byScript : byLatin).get(stem) ?? []).filter((entry) => entry[2].startsWith("n")).flatMap((entry) => {
      const main = entry[3].split(/[;,]/)[0];
      const a = `${/^[aeiou]/.test(main) ? "an" : "a"} ${main}`;
      return ([undefined, "whose", "in", "to", "from", "with", "for", "give", "by"] as const).flatMap((kind): Match[] => {
        const [latin, script] = someOf(entry[0], entry[1], kind, doubles.has(entry[0]));
        if (keyOf(arabic ? script : latin) !== key && !(arabic && keyOf(script) === key.replace(/اس(?=ی|$)/, "س")) && !(kind && /^(with|for)$/.test(kind) && keyOf(latin.slice(0, -1)) === key)) return [];
        return [{ ...toMatch(entry, `${entry[0]} (${main}) with the ending for “a”`), latin, script, audio: "", english: kind === "whose" ? `${a}'s` : !kind || kind === "give" ? a : `${CASE_WORD[kind]} ${a}`, ...(kind ? { ending: { kind, english: a } } : {}) }];
      });
    }).slice(0, 4);
  }
  /** Ríşta, "his beard"; párta, "said to him". Tried only when nothing is spelled so as a whole. */
  function leaningOn(chunk: string, arabic: boolean): Match[] {
    const marked = /[-=][^-=]+$/.test(chunk);
    for (const [latin, script, whose, whom, urduWhose] of data.leaning) {
      const end = arabic ? strip(script) : latin;
      const whole = arabic ? strip(chunk) : chunk.normalize("NFC").toLowerCase();
      if (!whole.endsWith(end) && !(latin === "tá" && !arabic && whole.endsWith("ta"))) continue;
      const stem = whole.slice(0, -end.length).replace(/[-=]$/, "");
      if (stem.length < 2) continue;
      const found = asSpelled(stem).filter((match) => ((match.pos.startsWith("n") || (!match.pos && !match.note)) && (!match.ending || match.ending.kind === "give") && !match.form) || (match.form && !/^(INF|CVB|GRDV|DOER)/.test(match.form.tag) && (marked || latin !== "ka"))).sort((a, b) => Number(b.latin === stem) - Number(a.latin === stem) || Number(b.pos.startsWith("n")) - Number(a.pos.startsWith("n")));
      if (found.length) return found.slice(0, 4).map((match) => {
        const main = match.english.split(/[;,]/)[0];
        return { ...match, latin: `${match.latin}${latin}`, script: `${match.script}${script}`, audio: "", english: match.form ? `${main} (${whom})` : `${whose} ${main}`, urdu: match.form || !match.urdu ? match.urdu : `${urduWhose} ${match.urdu.split("، ")[0]}`, form: undefined, note: [match.note, `${match.latin} with the small ending -${latin}, “${match.form ? whom : whose}”`].filter(Boolean).join(". ") };
      });
    }
    return [];
  }
  function asSpelled(chunk: string): Match[] {
    const arabic = isArabicScript(chunk);
    const key = arabic ? scriptKey(chunk) : latinKey(chunk);
    const exact = chunk.normalize("NFC").toLowerCase();
    // Two words are one entry only if that entry is two words: "iļ e" is not alláí.
    const apart = (latin: string) => !chunk.includes(" ") || latin.includes(" ");
    const own = ((arabic ? byScript : byLatin).get(key) ?? []).filter((entry) => apart(entry[0]));
    const matches = [...own].sort((a, b) => Number(older.has(a)) - Number(older.has(b)) || b[4] - a[4]).map((entry) => toMatch(entry));
    const forms = ((arabic ? formsByScript : formsByLatin).get(key) ?? []).filter((form) => apart(form[0]))
      .map(([latin, script, meaning, note]): Match => ({
        latin, script, english: meaning, urdu: urduOf.get(meaning)?.[0]?.urdu ?? urduOf.get(`to ${meaning}`)?.[0]?.urdu ?? "",
        note, borrowedFrom: "", audio: "", id: "", pos: "",
      }));
    const some = matches.length || forms.length || typedForms()[arabic ? "script" : "latin"].has(key) ? [] : someTyped(chunk, arabic);
    if (some.length) return some;
    const leans = matches.length || forms.length || typedForms()[arabic ? "script" : "latin"].has(key) ? [] : leaningOn(chunk, arabic);
    if (leans.length) return leans;
    /* An owner's ending the texts happen not to show with this word: xarmáná. */
    if (!matches.length && !forms.length && !arabic) {
      for (const [, stem] of [/^(.{2,})(?:gh|)ata$/, /^(.{2,})ana$/, /^(.{2,})[nt]a$/].flatMap((pattern) => key.match(pattern) ? [key.match(pattern)!] : [])) {
        const base = (byLatin.get(stem) ?? []).filter((entry) => entry[2].startsWith("n"));
        if (base.length) return base.slice(0, 3).map((entry) => ({ ...toMatch(entry, `${entry[0]} with the ending for an owner`), latin: chunk, script: "", english: `${entry[3].split(/[;,]/)[0]}'s`, audio: "" }));
      }
    }
    /* Length is meaning in Brahui: kaná is "my", kána is "we go". So whatever is
       spelled exactly as typed comes first, headword or not. */
    /* What the index has for this very word, and is not listed yet. A form the texts have
       is listed already, without saying which one it is; that is added to it. */
    const more = chunk.includes(" ") ? typedVerb(chunk, arabic) : typedForms()[arabic ? "script" : "latin"].get(key) ?? [];
    for (const list of [matches, forms]) list.forEach((match, at) => {
      const twin = more.find((other) => other.latin === match.latin && (other.form ? (match.pos ? match.id === other.id : match.note.startsWith(verbLabel(other.form.tag)) || (match.note.startsWith("command") && other.form.tag === "IMP")) && senses(other.english).includes(match.english.split(/[;,]/)[0].replace(/^to /, "").toLowerCase()) : !match.pos && !match.note && senses(other.english)[0] === senses(match.english)[0]));
      if (twin) list[at] = { ...match, ...(match.urdu ? {} : { urdu: twin.urdu }), form: twin.form, ending: twin.ending };
    });
    /* A form glossed with another English word than its verb has, párer "speak", still says who and when in its note. */
    forms.forEach((match, at) => {
      const tag = match.form || match.ending ? undefined : tagOfNote(match.note);
      if (tag && /نا$/.test(match.urdu)) forms[at] = { ...match, form: { tag, urdu: match.urdu.split("، "), english: [match.english], object: true } };
    });
    for (const [latin, script, english, urdu] of data.readings) if ((arabic ? scriptKey(script) : latinKey(latin)) === key && !(arabic && forms.some((form) => form.latin === latin && form.english === english)))
      forms.push({ latin, script, english, urdu, note: AS_GLOSSED, borrowedFrom: "", audio: "", id: "", pos: "" });
    /* "Past", with nobody named, beside the same form that does say who. */
    const vague = forms.filter((match) => /^(past|present|command)$/.test(match.note) && !match.form && more.some((other) => other.latin === match.latin && other.form));
    if (vague.length) forms.splice(0, forms.length, ...forms.filter((match) => !vague.includes(match)));
    const listed = [...matches, ...forms];
    forms.push(...more.filter((match) => !listed.some((other) => other.latin === match.latin && (other.form?.tag === match.form?.tag && (!match.form || senses(match.english).includes(senses(other.english)[0].replace(/^to /, "")))) && (match.form || other.english === match.english))));
    if (!listed.length && !forms.length) {
      const name = arabic ? Object.keys(NAMES).find((item) => scriptKey(NAMES[item]) === key) : Object.keys(NAMES).find((item) => latinKey(item) === key);
      if (name) { const said = name[0].toUpperCase() + name.slice(1); return [{ latin: said, script: NAMES[name], english: said, urdu: NAMES[name], note: "A name, kept as written", borrowedFrom: "", audio: "", id: "", pos: "name" }]; }
    }
    // Xalk is خلق, the village, and خلک, struck: what was typed says which.
    const typed = arabic ? strip(chunk) : "";
    // In the easy spelling length is written too: naa is ná, your, and not na, neither.
    const easy = new Map(arabic ? [] : [...matches, ...forms].map((match) => [match.latin, Number(easyLetters(match.latin) === exact)]));
    return [...matches, ...forms]
      .sort((a, b) => (arabic ? Number(strip(b.script) === typed) - Number(strip(a.script) === typed) : 0) || Number(b.latin.toLowerCase() === exact) - Number(a.latin.toLowerCase() === exact) || (easy.get(b.latin) ?? 0) - (easy.get(a.latin) ?? 0)).slice(0, 8);
  }

  /** Which of its meanings a word has where it stands, by what the texts gloss most often there. */
  function settled(words: WordResult[]): WordResult[] {
    if (words.length < 2) return words;
    const front = (word: WordResult, first: number) => (first < 1 ? word : { ...word, matches: [word.matches[first], ...word.matches.filter((_, index) => index !== first)] });
    return words.map((given, at) => {
      const typed = strip(given.source);
      const after = words[at + 1]?.matches[0];
      const mine = /^(my|your|his|our|their|own|of this)\b|'s$/.test(words[at - 1]?.matches[0]?.english ?? "");
      /* ارا is urá, a house, but irá, two, before what is counted: ارا مسڑ. */
      const meant = Object.hasOwn(readAs, typed) ? readAs[typed] : typed === "ارا" && !mine && after?.pos.startsWith("n") && !after.ending && words.length > at + 1 && !words[at + 1].matches[0].form ? "irá" : "";
      const word = meant ? front(given, given.matches.findIndex((match) => match.latin === meant)) : given;
      const { latin } = word.matches[0] ?? { latin: "" };
      const [before, next] = [words[at - 1]?.matches[0], words[at + 1]?.matches[0]];
      const owned = before && (/'s$/.test(before.english) || /^(my|your|his|our|their|own|of this)\b/.test(before.english));
      const closes = at > 0 && (!next || next.latin === "ki");
      const wanted = (match: Match): boolean => {
        // O is "and" between words 374 times of 463, and "are" at the end; e is "is" anywhere but at the start.
        if (latin === "o") return at > 0 && match.english === (closes ? "are" : "and");
        if (latin === "e") return at > 0 && match.english === "is";
        if (latin === "cáva") return match.form?.tag === "PRS.1SG"; // "I know" 15 times, "maybe" once
        if (latin === "dunyáná") return /^world's/.test(match.english); // 10 times of 12
        if (match.note === AS_GLOSSED) return match.latin === "de" ? Boolean(next) && !next!.pos.startsWith("v") && !next!.form : true;
        if (match.form?.tag === "PST.3SG") return latin === "bas" || (latin === "xalk" && !owned);
        if (match.form?.tag === "IMP") return COMMANDS.has(match.latin) && !owned;
        return (match.latin === "nan" && /^we\b/.test(match.english)) || (match.latin === "bʰallá" && /^big\b/.test(match.english) && Boolean(next));
      };
      const first = word.matches.findIndex((match) => match.latin === latin && wanted(match));
      return front(word, first);
    });
  }

  const CASE_WORD: Record<Case, string> = { in: "in", to: "to", from: "from", with: "with", for: "for", give: "to", by: "by" };
  const isThing = (match?: Match) => Boolean(match && match.latin && (match.script || match.pos === "name") && (match.pos === "name" || match.pos.startsWith("n.") || (!match.pos && !match.verb)));
  /** The same noun with the ending for in, to, from, with or for. Null when there is none to give. */
  function cased(item: Item, kind: Case, words: string, object = false): Item | null {
    if (item.cased || item.finite || item.infinitive) return null;
    /* "Brothers" has a word of its own in the list; the ending goes on "brother". */
    const several = item.plural || (/[^s]s$/.test(item.key) && !item.matches[0]?.pos);
    const single = several ? englishForms(item.key).slice(1).find(isNoun) : undefined;
    const plural = item.plural || Boolean(single);
    const matches = (single ? english(single) : item.matches).filter(isThing).map((match) => {
      const [latin, script] = item.some ? someOf(match.latin, match.script, kind, doubles.has(match.latin)) : data.cases[`${match.latin}|${kind}|${plural ? "pl" : "sg"}`] ?? caseOf(match.latin, match.script, kind, plural, doubles.has(match.latin));
      const main = match.english.split(/[;,]/)[0];
      return {
        ...match, latin, script, audio: "", sense: "", english: object ? match.english : `${CASE_WORD[kind]} ${main}`,
        note: `${match.latin} (${main}) with the ending for ${object ? "what something is done to" : `“${CASE_WORD[kind]}”`}`,
      };
    });
    return matches.length ? { ...item, matches, source: words, cased: true, owner: false } : null;
  }
  function casedPronoun(word: string, kind: Case | "until" | "at", words: string): Item | null {
    // "What" is a thing asked about, and has the same endings: antakin, "what for".
    const whom = word === "what" ? "what" : Object.hasOwn(WHOM, word) ? WHOM[word] : "";
    if (!whom) return null;
    // ne has no hyphen in the texts, so it is not among the counted endings.
    const form = data.pronounCases[`${whom}|${kind}`] ?? (whom === "you" && kind === "give" ? data.little["to you"] : undefined);
    if (!form) return null;
    return { source: words, key: word, cased: true, matches: [{ latin: form[0], script: form[1], english: whom === "who" && kind !== "at" ? `${kind === "until" ? "up to" : CASE_WORD[kind]} whom` : kind === "at" ? `at ${whom === "who" ? "whose" : OWNER_OF[whom] ?? whom} place` : `${kind === "until" ? "up to" : CASE_WORD[kind]} ${whom.replace("you (several people)", "you all")}`, urdu: "", note: "", borrowedFrom: "", audio: "", id: "", pos: "pron." }] };
  }
  const UNTIL_WHEN = /^(today|tomorrow|yesterday|آج|کل)$/;
  /** Şámiskán, "until evening". The texts have it after a consonant, a short a (nannemaiskán) and o
      (daroiskán), and the paper after e (deiská, "for days"); after á it is not known. */
  function untilOf(item: Item, source: string): Item | null {
    const matches = item.matches.filter((match) => (isThing(match) && /[^áíoúiu]$/.test(match.latin)) || (UNTIL_WHEN.test(item.key) && /[^áíúiu]$/.test(match.latin))).map((match) => ({
      ...match, latin: `${match.latin}iskán`, script: /[ae]$/.test(match.latin) ? `${match.script.slice(0, -1)}${match.latin.endsWith("a") ? "\u064e" : ""}یسک\u064eان` : `${match.script}\u0650سک\u064eان`, audio: "", note: `${match.latin} with the ending for “until” or “as far as”`,
    }));
    return matches.length && !item.cased && !item.plural && !item.owner ? { ...item, cased: true, source, matches } : null;
  }
  /** "Under the tree" → draxtná keraģán. Not before a sentence: "before the king came". */
  function afterThing(items: Item[], at: number): { items: Item[]; end: number } | undefined {
    const word = items[at];
    // "Until evening" is an ending, şámiskán. Tán ki is for a whole sentence, "until he comes".
    if (word.key === "until") {
      const [noun, then] = [items[at + 1], items[at + 2]];
      // "Up to me": kaneiskán, in the texts.
      const whom = noun && Object.hasOwn(WHOM, noun.key) && !noun.owner && !isThing(then?.matches[0]) && !then?.finite && !/^(this|that|it|you)$/.test(noun.key) ? casedPronoun(noun.key, "until", `until ${noun.source}`) : null;
      if (whom) return { items: [whom], end: at + 1 };
      if (!noun || !(isThing(noun.matches[0]) || UNTIL_WHEN.test(noun.key)) || noun.finite || noun.owner || noun.plural || Object.hasOwn(SUBJECT_PERSON, noun.key) || (then && (then.finite || COPULA.has(then.key)))) return undefined;
      const done = untilOf(noun, `until ${noun.source}`);
      return done ? { items: [done], end: at + 1 } : undefined;
    }
    const ending = Object.hasOwn(STANDS_AFTER, word.key) && !word.finite && !word.infinitive ? STANDS_AFTER[word.key] : undefined;
    if (!ending) return undefined;
    let end = at + 1;
    const person = items[end] && Object.hasOwn(WHOM, items[end].key) && !(items[end + 1] && isThing(items[end + 1].matches[0]) && !items[end + 1].prep && !items[end + 1].finite && /^(this|that|her)$/.test(items[end].key));
    if (!person) while (end < items.length && !items[end].prep && !items[end].finite && !COPULA.has(items[end].key) && (items[end].owner || !isThing(items[end].matches[0])) && items[end].matches.length && !items[end].matches[0].pos.startsWith("v") && !Object.hasOwn(SUBJECT_PERSON, items[end].key)) end++;
    const thing = items[end];
    const next = items[end + 1];
    if (!thing || (!person && !isThing(thing.matches[0])) || thing.finite || thing.infinitive || thing.key === "who" || (word.key === "between" && next?.key === "and")) return undefined;
    if ((word.key === "before" || word.key === "after") && next && (next.finite || COPULA.has(next.key))) return undefined;
    const words = thing.source;
    const done = ending === "whose" ? owned(thing, "'s") : person ? casedPronoun(thing.key, "from", words) : cased(thing, "from", words);
    if (!done?.matches.length) return undefined;
    // Alone the owner says xuŕk; after its thing the texts have xuŕká.
    const near = word.key === "near" ? word.matches.map((match) => (match.latin === "xuŕk" ? { ...match, latin: "xuŕká", script: `${match.script}\u064eا`, audio: "" } : match)) : word.matches;
    return { items: [...items.slice(at + 1, end), done, { ...word, matches: near, prep: undefined }], end };
  }
  /** "In my brother's house" → kaná ílumná uráŧí: the ending goes on the last word. */
  function placeCases(items: Item[]): Item[] {
    const out: Item[] = [];
    const verbOf = (at: number) => (items.slice(0, at).reverse().find((item) => item.finite || item.infinitive || item.matches[0]?.verb) ?? items.slice(at).find((item) => item.finite))?.key.replace(/^to /, "") ?? "";
    for (let at = 0; at < items.length; at++) {
      const item = items[at];
      const beside = afterThing(items, at);
      if (beside) { out.push(...beside.items); at = beside.end; continue; }
      if (!item.prep) {
        const going = item.key === "home" && GOING.has(verbOf(at)) ? cased(item, "to", item.source) : null;
        out.push(going ?? item);
        continue;
      }
      const kind: Case = item.prep === "to" && item.key === "to" && GIVING.has(verbOf(at)) ? "give" : item.prep;
      const next = items[at + 1];
      const after = items[at + 2];
      /* "With her" is a person; "with her brother" is a brother. */
      const alone = next && Object.hasOwn(WHOM, next.key) && !(after && !after.prep && (next.owner || next.key === "this" || next.key === "that") && isThing(after.matches[0]) && !after.finite);
      let end = at + 1;
      let done: Item | null = null;
      const asksWhat = next?.key === "what" && !(after && isThing(after.matches[0]) && !after.finite && !Object.hasOwn(SUBJECT_PERSON, after.key));
      if (asksWhat) done = casedPronoun("what", kind === "with" && items.some((one) => /^(cut|make|break|kill|hit|open|close|write|eat|wash|clean|tie|dig|sew|do)$/.test(one.key)) ? "by" : kind, `${item.source} ${next.source}`);
      else if (alone) done = casedPronoun(next.key, kind, `${item.source} ${next.source}`);
      else {
        while (end < items.length && !items[end].prep && !items[end].finite && !COPULA.has(items[end].key) && (items[end].owner || !isThing(items[end].matches[0])) && items[end].matches.length && !items[end].matches[0].pos.startsWith("v")) end++;
        // Someone is uráŧí, "at home", but goes uráģá, "home". The texts keep the two apart.
        const still = item.key === "at" && /^(home|house)$/.test(items[end]?.key ?? "");
        if (items[end]) done = cased(items[end], still ? "in" : kind, `${item.source} ${items[end].source}`);
      }
      // "Than yesterday": the texts have daroán.
      const when = item.key === "#than" && !done ? items[at + 1] : undefined;
      if (when?.matches[0]?.pos === "adv.") {
        const [latin, script] = caseOf(when.matches[0].latin, when.matches[0].script, "from");
        done = { ...when, cased: true, matches: [{ ...when.matches[0], latin, script, audio: "", note: `from ${when.matches[0].latin}` }] };
        end = at + 1;
      }
      if (done) { out.push(...[...items.slice(at + 1, end), done].map((one) => (item.key === "#than" ? { ...one, than: true } : one))); at = end; }
      else if (item.key === "from" && out.some((earlier) => earlier.key === "where")) {
        const where = out.findIndex((earlier) => earlier.key === "where");
        out[where] = { ...out[where], source: "where from", matches: english("from where") };
      }
      // "To" before a name or a word with no ending on record was never shown, and is not now.
      else if (item.key !== "to") out.push({ ...item, prep: undefined });
    }
    // "Far from the city": şárán mur.
    const far = out.findIndex((item, at) => item.key === "far" && out[at + 1]?.source.startsWith("from "));
    if (far !== -1) {
      let end = far + 1;
      while (end < out.length && !out[end].cased) end++;
      if (out[end]) out.splice(far, end - far + 1, ...out.slice(far + 1, end + 1), out[far]);
    }
    return out;
  }
  /** "Both you and I" → ní o í haŕtomák, as the owner says it: both comes after the two. */
  function placeBoth(items: Item[]): Item[] {
    const one = (item?: Item) => Boolean(item && (Object.hasOwn(SUBJECT_PERSON, item.key) || Object.hasOwn(WHOM, item.key) || isThing(item.matches[0])));
    const at = items.findIndex((item, index) => item.key === "both" && items[index + 2]?.key === "and" && one(items[index + 1]) && one(items[index + 3]) && !isThing(items[index + 4]?.matches[0]));
    if (at === -1) return items;
    const both = { ...items[at], matches: items[at].matches.map((match) => ({ ...match, latin: `${match.latin}k`, script: `${match.script}ک`, audio: "" })) };
    return [...items.slice(0, at), ...items.slice(at + 1, at + 4), both, ...items.slice(at + 4)];
  }
  /**
   * "He sold his horse": o tená hullíe. When the owner is the one the sentence is about, all
   * persons say tená, "own" (Bray §120; for he and she the texts do so 74 times against 16).
   */
  function placeOwn(items: Item[]): Item[] {
    const OWN: Record<string, RegExp> = { my: /^I$/, your: /^you$/, his: /^(he|it)$/, her: /^(she|it)$/, its: /^it$/, our: /^we$/, their: /^they$/ };
    return items.map((item, at) => {
      if (!item.owner || !Object.hasOwn(OWN, item.key)) return item;
      let from = at;
      while (from > 0 && !LINK.has(items[from - 1].key)) from--;
      const before = items.slice(from, at);
      const about = before.find((one) => !one.owner && !one.cased && Object.hasOwn(SUBJECT_PERSON, one.key));
      const named = !about && before.some((one) => one.finite) && before.find((one) => !one.owner && !one.cased && isThing(one.matches[0]));
      // "Wash your hands": the one told to is the one meant.
      const told = item.key === "your" && !about && !named && items.slice(from).some((one) => one.again?.tags.some((tag) => /IMP/.test(tag)));
      const own = told || (about ? OWN[item.key].test(about.key) : named ? (/^(his|her)$/.test(item.key) && !named.plural) || (item.key === "their" && Boolean(named.plural)) : false);
      return own ? { ...item, matches: [...little("own").map((match) => ({ ...match, note: "Tená: the owner is the one the sentence is about" })), ...item.matches] } : item;
    });
  }
  /** "Even the king came": bádşá ham bas. Ham stands after what it speaks of. */
  function placeEven(items: Item[]): Item[] {
    const at = items.findIndex((item) => item.key === "even");
    if (at === -1) return items;
    const ham: Item = { ...items[at], matches: little("too").map((match) => ({ ...match, english: "even, too", note: "It stands after what it speaks of" })) };
    const rest = [...items.slice(0, at), ...items.slice(at + 1)];
    let end = at;
    while (rest[end] && !rest[end].finite && !COPULA.has(rest[end].key) && !isThing(rest[end].matches[0]) && !Object.hasOwn(SUBJECT_PERSON, rest[end].key) && !LINK.has(rest[end].key)) end++;
    // Before a verb it speaks of the verb, and stands just before it.
    const on = rest[end] && !rest[end].finite && !COPULA.has(rest[end].key) && !LINK.has(rest[end].key) ? end + 1 : at;
    return [...rest.slice(0, on), ham, ...rest.slice(on)];
  }
  /** "Although he is ill he came" → o bímár e ham bas: ham closes its part, and "he" is not said twice. */
  function placeAlthough(items: Item[], place: (items: Item[]) => Item[]): Item[] {
    const at = items.findIndex((item) => /^(although|though|even though)$/.test(item.key));
    if (at !== 0) return place(items);
    const rest = items.slice(1);
    const end = rest.findIndex((item) => item.finite || COPULA.has(item.key));
    // "He is ill, he came": is comes second in English, and the clause ends before the next doer.
    const next = end === -1 ? -1 : rest.findIndex((item, index) => index > end && Object.hasOwn(SUBJECT_PERSON, item.key) && !item.owner && !item.cased);
    if (next === -1) return place(items);
    const [first, second] = [place(placeCopula(rest.slice(0, next))), place(placeCopula(rest.slice(next)))];
    return [...first, items[0], ...(second[0]?.key === rest[0].key ? second.slice(1) : second)];
  }

  const isDone = (item?: Item) => Boolean(item && (item.matches[0]?.verb || item.infinitive) && item.matches.some((match) => match.pos === "vt."));
  const POINTING = new Set(["this", "that", "these", "those", "یہ", "وہ", "اس", "ان"].map(urduKey));
  /**
   * Where a noun phrase that starts here has its noun, or -1. Owners, "this" and
   * describing words come before it.
   */
  function headAt(items: Item[], from: number): number {
    for (let at = from; at < items.length; at++) {
      const item = items[at];
      if (item.cased || item.finite || item.infinitive || item.matches[0]?.verb || item.prep || (LINK.has(item.key) && (item.key !== "that" || item.joins)) || COPULA.has(item.key)) return -1;
      if (isThing(item.matches[0]) && !item.owner && !POINTING.has(item.key) && !Object.hasOwn(WHOM, item.key)) return at;
      if (!item.owner && !POINTING.has(item.key) && !/^(a\.|num\.)/.test(item.matches[0]?.pos ?? "")) return -1;
    }
    return -1;
  }
  const isCertain = (items: Item[], from: number, head: number) => items.slice(from, head + 1).some((item) => item.certain || item.owner || POINTING.has(item.key));
  /** "A big man" → bʰallo bandaģas. The word "a" was heard on whatever came right after it. */
  function placeSome(items: Item[]): Item[] {
    const out = [...items];
    items.forEach((item, from) => {
      const head = item.some && !item.owner ? headAt(items, from) : -1;
      if (head === -1) return;
      for (let at = from; at < head; at++) out[at] = { ...items[at], some: true };
      out[head] = { ...items[head], some: true };
    });
    return out;
  }
  /** After every other ending has found its noun, "a something" with none gets a plain -as. */
  const finishSome = (items: Item[]) => items.map((item) => !item.some || item.key.startsWith("#") || item.cased || item.owner ? item : {
    ...item,
    matches: item.matches.map((match) => {
      if (match.pos === "a." && Object.hasOwn(data.describing, match.latin)) {
        const [latin, script] = data.describing[match.latin];
        return { ...match, latin, script, audio: "", note: `${match.latin} beside “a something”` };
      }
      if (!isThing(match) || item.matches[0].pos === "a.") return match;
      const [latin, script] = someOf(match.latin, match.script, undefined, doubles.has(match.latin));
      return { ...match, latin, script, audio: "", note: `${match.latin} with the ending for “a”` };
    }),
  });
  /** The owner's correction, and what the texts have: "where is" is aráŕek e. */
  const placeWhere = (items: Item[]) => items.some((item) => item.key === "is" || item.source === "is") && !items.some((item) => item.finite)
    ? items.map((item) => item.key === "where" || item.key === "کہاں" ? { ...item, matches: [...item.matches].sort((a, b) => Number(b.latin === "aráŕek") - Number(a.latin === "aráŕek")) } : item)
    : items;
  /**
   * What something is done to takes -e when it is a certain one: "the bucket" caŕahe, "his
   * hand" oná dúe, but "drank water" dír kuńg. That is how the texts have it, and of two
   * joined by "and" only the last takes it (22 against 2).
   */
  /** "The horses came" is hullík bassur. After a number the thing stays single, and an
      ending of its own ("in the houses") already says that there are several. */
  function placePlurals(items: Item[]): Item[] {
    return items.map((item, at) => {
      const top = item.matches[0];
      /* "Goats" has a word of its own, buzgal, a herd of them. Two goats are irá heŧ. */
      const one = items[at - 1]?.matches[0]?.pos === "num." && /[^s]s$/.test(item.key) && !item.cased && !item.owner ? englishForms(item.key).slice(1).find(isNoun) : undefined;
      if (one && byEnglish.has(item.key)) return { ...item, matches: english(one) };
      if (!item.plural || item.cased || item.owner || item.of || item.some || item.finite || !top?.pos.startsWith("n.")) return item;
      let before = at - 1;
      while (before >= 0 && items[before].matches[0]?.pos === "a.") before--;
      if (before >= 0 && (items[before].matches[0]?.pos === "num." || /many$/.test(items[before].key))) return item;
      return { ...item, matches: item.matches.map((match) => {
        // Zehzád is "children" already.
        if (!match.pos.startsWith("n.") || !match.script || match.sense === item.key) return match;
        const doubled = doubles.has(match.latin);
        const latin = data.plurals[match.latin]?.[0] ?? pluralOf(match.latin, doubled);
        const tail = latin.endsWith("ģák") ? "غَاک" : latin.endsWith("ák") && !match.latin.endsWith("á") ? `${latin.length > match.latin.length + 2 ? "\u0651" : ""}\u064eاک` : "ک";
        const stem = latin.startsWith(match.latin) ? joinable(match.latin.slice(-1), match.script) : match.script.slice(0, -1) + (latin.endsWith("nk") ? "ن" : "");
        return { ...match, latin, script: data.plurals[match.latin]?.[1] ?? stem + tail, audio: "", note: `more than one: from ${match.latin}` };
      }) };
    });
  }
  function placeObjects(items: Item[]): Item[] {
    const out = [...items];
    const mark = (at: number) => { out[at] = cased(out[at], "give", out[at].source, true) ?? out[at]; };
    items.forEach((verb, index) => {
      // "Love" is said with the one loved: neton mehr.
      if (verb.key === "love" && verb.matches[0]?.verb) {
        const one = items[index + 1];
        const head = headAt(items, index + 1);
        if (one && Object.hasOwn(WHOM, one.key) && !one.owner) out[index + 1] = casedPronoun(one.key, "with", one.source) ?? one;
        else if (head !== -1) out[head] = cased(out[head], "with", out[head].source) ?? out[head];
        return;
      }
      if (!isDone(verb)) return;
      let from = index + 1;
      // "Gave me the bread": me has its own form already.
      if (items[from] && (Object.hasOwn(WHOM, items[from].key) && !items[from].owner && headAt(items, from + 1) !== -1 && items[from].key !== "this" && items[from].key !== "that")) from++;
      const first = headAt(items, from);
      const pointed = items[index + 1];
      if (first === -1 && pointed && ["this", "that", "it"].includes(pointed.key) && !pointed.joins) {
        out[index + 1] = casedPronoun(pointed.key, "give", pointed.source) ?? pointed;
        const [match] = out[index + 1].matches;
        out[index + 1].matches = [{ ...match, english: pointed.key }];
      }
      // "I know the king came": he is the doer of the next verb.
      if (first === -1 || items[first + 1]?.finite || COPULA.has(items[first + 1]?.key ?? "")) return;
      const second = headAt(items, first + 1);
      // "Gave the king water": the first is the one it is given to.
      if (second !== -1 && GIVING.has(verb.key.replace(/^to /, ""))) {
        mark(first);
        if (isCertain(items, first + 1, second)) mark(second);
        return;
      }
      let last = first;
      let certain = isCertain(items, from, first);
      while (items[last + 1]?.key === "and") {
        const next = headAt(items, last + 2);
        // "Took the horse and the king came" has a verb after the second: another sentence.
        if (next === -1 || items[next + 1]?.finite || COPULA.has(items[next + 1]?.key ?? "")) break;
        certain = isCertain(items, last + 2, next);
        last = next;
      }
      if (certain) mark(last);
    });
    return out;
  }

  /** "The name of my brother" → my brother's name: the owner goes first. */
  function resolveOf(items: Item[]): Item[] {
    const out = [...items];
    const stops = (item: Item) => Boolean(item.of || item.prep) || COPULA.has(item.key) || BREAK.has(item.key) || QUESTION.has(item.key) || Boolean(item.matches[0]?.pos.startsWith("v"));
    for (let at = out.length - 1; at >= 0; at--) {
      if (!out[at].of) continue;
      let end = at + 1;
      while (end < out.length && (end === at + 1 ? !out[end].of && !COPULA.has(out[end].key) : !stops(out[end]))) end++;
      let start = at;
      while (start > 0 && !stops(out[start - 1])) start--;
      const [thing, owner] = [out.slice(start, at), out.slice(at + 1, end)];
      if (!thing.length || !owner.length || PART_OF.has(thing[thing.length - 1].key)) { out.splice(at, 1); continue; }
      owner[owner.length - 1] = owned(owner[owner.length - 1], "'s");
      out.splice(start, end - start, ...owner, ...thing);
    }
    return out;
  }
  /** "What is your name" → ná pin ant e: what is asked about, the question word, then "is". */
  function placeCopula(items: Item[]): Item[] {
    const at = items.findIndex((item) => COPULA.has(item.key));
    const simple = at !== -1 && items.length > 2 && !items.some((item, index) =>
      (index !== at && COPULA.has(item.key)) || ["and", "or", "but", "if", "because"].includes(item.key) || item.matches[0]?.pos.startsWith("v"));
    if (!simple) return items;
    const [left, right] = [items.slice(0, at), items.slice(at + 1)];
    const asks = (item: Item) => isAsked(item.key) || QUESTION.has(item.key.split(" ")[0]);
    // "Beautiful tonight": when it is so comes before how it is.
    const when = right.filter((item) => item.matches[0]?.pos === "adv." && item.key !== "very" && !STANDS_AFTER[item.key] && right.some((other) => other.matches[0]?.pos === "a."));
    const told = [...when.filter((item) => TIME.test(item.key)), ...right.filter((item) => !when.includes(item) || !TIME.test(item.key))];
    return left.some(asks) ? [...told, ...left, items[at]] : [...left, ...told, items[at]];
  }
  const TIME = /^(today|tonight|tomorrow|yesterday|now|always|nowadays|last night|this year|last year|next year|in the (?:morning|evening)|#by-(?:day|night))$/;
  /** "Where are you going" → ní aráŕe kása: who it is about comes before what is asked. */
  function askInPlace(items: Item[]): Item[] {
    const verb = items.findIndex((item) => item.finite);
    if (verb < 2 || !isAsked(items[0].key) || (items[0].key === "who" && !items[0].cased)) return items;
    // "Which road goes there": the road is what goes, and "which" belongs to it.
    if (/^(which|whose|what)$/.test(items[0].key) && isThing(items[1]?.matches[0]) && !items[1].certain && !items.slice(1, verb).some((item) => Object.hasOwn(SUBJECT_PERSON, item.key) && !item.owner)) return items;
    const doer = items.findIndex((item, at) => at > 0 && at < verb && Object.hasOwn(SUBJECT_PERSON, item.key) && !item.owner && !item.cased);
    const from = doer !== -1 ? doer : items.findIndex((item, at) => at > 0 && at < verb && (item.owner || isThing(item.matches[0])));
    const to = doer !== -1 ? doer : from === -1 ? -1 : headAt(items, from);
    return to === -1 ? items : [...items.slice(from, to + 1), ...items.slice(0, from), ...items.slice(to + 1)];
  }
  /**
   * The verb goes last in a statement: ní ode xanissa. The owner's rule, and what the
   * texts do 256 times against 40. "To go" stands before the verb it hangs on: hinińg xuáva.
   *
   * Each clause keeps its own verb. When a sentence has a verb whose part in it is not
   * understood, nothing is moved: a wrong order would be worse than the English one.
   */
  function verbLast(items: Item[]): Item[] {
    const unread = (item: Item) => !item.finite && !item.infinitive && Boolean(item.matches[0]?.pos.startsWith("v"));
    if (!items.some((item) => item.finite) || items.some((item, at) => unread(item) || (item.key === "who" && at > 0))) return items;
    const heads = items.flatMap((item, at) => item.finite || COPULA.has(item.key) ? [at] : []);
    const cuts = heads.slice(1).map((next, index) => {
      for (let at = next - 1; at > heads[index]; at--) if (LINK.has(items[at].key) || SUBJECT.has(items[at].key)) {
        // "And I came": the clause starts at the link, not at the subject after it.
        return LINK.has(items[at - 1]?.key) && at - 1 > heads[index] ? at - 1 : at;
      }
      return -1;
    });
    if (cuts.includes(-1)) return items;
    return [0, ...cuts].flatMap((from, index) => {
      const clause = items.slice(from, cuts[index] ?? items.length);
      const verb = clause.find((item) => item.finite);
      // "Because he was sick": here it is "was" that goes last.
      if (!verb) return LINK.has(clause[0]?.key) ? [clause[0], ...placeCopula(clause.slice(1))] : placeCopula(clause);
      const rest = clause.filter((item) => item !== verb);
      const to = rest.findIndex((item) => item.infinitive);
      return to === -1 ? [...rest, verb] : [...rest.slice(0, to), ...rest.slice(to + 1), rest[to], verb];
    });
  }
  const DOER_AS_WHOM: Record<string, string> = { I: "me", he: "him", she: "him", it: "it", we: "us", they: "them", you: "you", who: "who" };
  /** The words from the start of a clause up to `at` that name the one it is about. */
  function doerOf(items: Item[], at: number): { from: number; head: number } | null {
    let from = at;
    while (from > 0 && !LINK.has(items[from - 1].key) && !QUESTION.has(items[from - 1].key) && !items[from - 1].finite) from--;
    for (let index = from; index < at; index++) if (Object.hasOwn(DOER_AS_WHOM, items[index].key) && !items[index].owner) return { from: index, head: index };
    const head = headAt(items, from);
    return head === -1 || head >= at ? null : { from, head };
  }
  /** "I must go" is said of me: kane hinoí e. */
  function placeMust(items: Item[]): Item[] {
    const out = [...items];
    items.forEach((item, at) => {
      const doer = item.must ? doerOf(items, at) : null;
      if (!doer) return;
      const who = items[doer.head];
      out[doer.head] = (Object.hasOwn(DOER_AS_WHOM, who.key) ? casedPronoun(DOER_AS_WHOM[who.key], "give", who.source) : cased(who, "give", who.source, true)) ?? who;
    });
    return out;
  }
  /** "Have": kanto urás are, kane ílumas are. */
  function placeHave(items: Item[]): Item[] {
    const at = items.findIndex((item) => item.have);
    if (at === -1) return items;
    const { past, not } = items[at].have!;
    const doer = doerOf(items, at);
    /* "What do you have": what stands in front, and is the thing. */
    const what = items.findIndex((item, index) => index < at && item.key === "what");
    const thing = headAt(items, at + 1) === -1 ? what : headAt(items, at + 1);
    if (!doer || thing === -1) return items;
    const who = items[doer.head];
    const single = [items[thing].key, ...englishForms(items[thing].key)];
    const several = items[thing].plural || items.slice(at + 1, thing).some((item) => item.matches[0]?.pos === "num." && item.key !== "one");
    const mine = single.some((word) => BODY.has(word));
    const way: Case = single.some((word) => TO_ONE.has(word)) ? "give" : "with";
    const pronoun = DOER_AS_WHOM[who.key];
    const holder = mine
      ? (Object.hasOwn(OWNER_OF, who.key) && little(OWNER_OF[who.key]).length ? { ...who, owner: true, matches: little(OWNER_OF[who.key]) } : owned(who, "'s"))
      : pronoun ? casedPronoun(pronoun, way, who.source) : cased(who, way, who.source, way === "give");
    const is = mine ? (not ? (past ? "was not" : "is not") : past ? (several ? "were" : "was") : several ? "are" : "is")
      : not ? (past ? "there was not" : "is not") : past ? "there was" : "there is";
    if (!holder) return items;
    let end = Math.max(thing, at) + 1;
    // "A horse and a camel" is one thing had; "and he came" is another sentence.
    while (end < items.length && !(LINK.has(items[end].key) && items.slice(end).some((item) => item.finite || COPULA.has(item.key)))) end++;
    const close: Item = { source: items[at].source, key: "has", matches: little(is).map((match) => ({ ...match, note: "Brahui says “I have” as “with me is” or “to me is”" })) };
    const before = items.slice(0, doer.head).filter((_, index) => index !== thing);
    const things = thing === what ? [items[what], ...items.slice(at + 1, end)] : items.slice(at + 1, end);
    return [...before, { ...holder, cased: true }, ...things, close, ...items.slice(end)];
  }

  /** "You are" is us and "we are" is un, not the o of "they are". */
  function agree(items: Item[]): Item[] {
    const out: Item[] = [];
    items.forEach((item, index) => {
      // "Not" beside "is" is part of it: affuŧ, "I am not".
      const beside = items[index - 1] && COPULA.has(items[index - 1].key) ? items[index - 1] : items[index + 1] && COPULA.has(items[index + 1].key) ? items[index + 1] : undefined;
      if ((item.key === "not" || item.key === "نہیں") && beside) return;
      if (!COPULA.has(item.key)) { out.push(item); return; }
      const form = COPULA_FORMS[copulaName(items, item)];
      const found = form ? little(form) : [];
      // Better a gap than "he was not" where the form is not known.
      out.push(found.length ? { ...item, ...(item.key === "#had-been" && denied(items, item) ? { source: "had not been" } : {}), matches: found } : denied(items, item) ? { ...item, source: / not$/.test(item.source) ? item.source : `${item.source} not`, matches: [] } : item);
    });
    return out;
  }
  const denied = (items: Item[], item: Item) => /^(af|allav)/.test(item.matches[0]?.latin ?? "") || / not$/.test(item.key) || [items[items.indexOf(item) - 1], items[items.indexOf(item) + 1]].some((other) => other?.key === "not" || other?.key === "نہیں");
  function copulaName(items: Item[], item: Item): string {
    const at = items.indexOf(item);
    const past = /was|were|تھا|تھی|تھے|تھیں/.test(item.source);
    const time = item.key === "#had-been" ? "PLPF" : item.key === "#exist" && !denied(items, item) ? "EMPH" : past ? "PST" : "PRS";
    const near = [...items.slice(0, at).reverse(), ...items.slice(at + 1)].find((other) => (Object.hasOwn(SUBJECT_PERSON, other.key) || other.key === "وہ") && !other.owner && !other.cased);
    const many = item.key === "are" || item.key === "were" || item.key === "are not" || item.key === "were not" || /تھے|تھیں/.test(item.source) || (item.key.startsWith("#") && items.slice(0, at).some((other) => other.plural));
    const who = near && near.key !== "وہ" && !(SUBJECT_PERSON[near.key] === "3SG" && many) ? SUBJECT_PERSON[near.key] : item.key === "am" ? "1SG" : item.key === "are you" ? "2SG" : many ? "3PL" : "3SG";
    return `${time}${denied(items, item) ? " not" : ""} ${who}`;
  }

  const NEAR_WHAT = /^(river|house|tree|road|door|fire|wall|window|sea|lake|well|mountain|village|city|gate|bed|grave|tomb|mosque|shop|school|bridge|stream|pool|side|tent|field|garden)$/;
  const plainWords = {
    isDescribing: (word: string) => (byEnglish.get(word) ?? []).some(({ entry }) => entry[2] === "a."), isVerb: (word: string) => verbHits(word).length > 0, isPlace: (word: string) => NEAR_WHAT.test(word),
    isPlural: (word: string) => word === "people" || IRREGULAR_PLURAL.has(word) || (/[^s]s$/.test(word) && englishForms(word).slice(1).some(isNoun)),
  };
  /** "Ahmed came": the first word has a capital anyway, so it is a name only if it is no English word we know of. */
  function firstName(text: string): string[] {
    const word = text.match(/^\p{Lu}[\p{L}ʰ]+/u)?.[0];
    if (!word || !text.includes(" ") || /^['’](?!s\b)/.test(text.slice(word.length))) return [];
    const lower = word.toLowerCase();
    return NOT_A_NAME.has(lower) || englishForms(lower).some((form) => NOT_A_NAME.has(form) || verbHits(form).length) || english(lower).length || Object.hasOwn(PREPOSITION, lower) || Object.hasOwn(STANDS_AFTER, lower) ? [] : [word];
  }
  let lending = false;
  /** Brahui typed while English or Urdu is chosen is read as Brahui, if every word of it is. */
  function translate(text: string, direction: Direction): Translation {
    lending = direction === "brh";
    const said = translated(text, direction);
    lending = false;
    if (direction === "brh" || said.missing.length * 2 < said.words.length || !said.missing.length) return said;
    const other = translated(text, "brh");
    // Ta, de and the like also look like Urdu: they do not make a text Brahui.
    const sure = other.words.filter((word) => word.matches[0]?.note !== AS_GLOSSED).length;
    return other.missing.length || sure * 2 <= other.words.length ? said : { ...other, read: "brh" };
  }
  function translated(text: string, direction: Direction): Translation {
    const words: WordResult[] = [];
    /* One sentence at a time: where "is" goes and who owns what stop at a full stop. */
    for (const [, body, mark] of text.slice(0, 2000).matchAll(/([^.!?۔؟\n]+)([.!?۔؟]*)/g)) {
      /* He said, "Come here": what was said is a sentence of its own. */
      const quoted = direction === "en" ? body.match(/^(.*\b(?:said|says|asked|replied|answered|shouted|told [^,]+|called|thought|cried)(?: (?:to|at) (?:me|him|her|us|them))?)\s*[,:]\s*["“‘']?\s*(\S.*)$/iu) : null;
      const asks = /[?؟]/.test(mark);
      const part = quoted ? [...sentence(quoted[1], direction, false), ...sentence(quoted[2], direction, asks)] : sentence(body, direction, asks);
      if (part.length) part[part.length - 1].stop = /[?؟]/.test(mark) ? "?" : mark ? "." : "";
      words.push(...part);
    }
    return { words, missing: [...new Set(words.filter((word) => !word.matches.length).map((word) => word.source))], phrases: similar(direction, text, words) };
  }

  /**
   * "How are you, brother": the one spoken to stays last, ní amar us ílum. The owner, 26
   * December; the texts too: xaer e ílum? With no comma, only where nothing else can be
   * meant: "did you see brother" is about a brother.
   */
  function spokenTo(text: string, direction: "en" | "ur"): [main: string, called: string] {
    if (direction === "ur") {
      const found = text.trim().match(/^(.*?(?:ہو|ہے|ہیں|ہوں|گا|گی|گے|ؤ|تھا|تھے|تھی|کرو|دو|لو|سنو|دیکھو|بیٹھو|چلو|شکریہ|سلام|علیکم|حافظ))\s*[،,]?\s+((?:میر[ےی] |پیار[ےی] )?(?:بھائی|بہن|دوست|یار|ماں|امی|اماں|باپ|ابو|ابا|بابا|چچا|ماموں|بیٹا|بیٹے|بیٹی|جناب))$/u);
      return found ? [found[1], found[2].replace(/بیٹے$/, "بیٹا")] : [text, ""];
    }
    const found = text.trim().match(/^(.+?)(\s*,)?\s+((?:my |dear )?([a-z]+))$/iu);
    if (!found || !CALLED.has(found[4].toLowerCase())) return [text, ""];
    const [, main, comma, called] = found;
    if (comma) return /,/.test(main) ? [text, ""] : [main, called];
    const whole = /^(how|where|who) (are|were) you$|^(what|where|why|when|how) (are|were|do|did|will) you( \w+(ing|)| going| come| go)?$|^(please )?(come|go|sit|stand|look|listen|wait|stop|run)( here| there| down| up| in| back| now| on)*$|^(hello|hi|hey|thanks|thank you|goodbye|bye|welcome|yes|no|ok|okay|good (morning|night|evening))$/i.test(main);
    return whole ? [main, called] : [text, ""];
  }
  function sentence(text: string, direction: Direction, asked = false): WordResult[] {
    /* "وہ، یہ، اس": words in a row, each on its own. */
    const row = text.split(/[,،]/).map((part) => part.trim()).filter(Boolean);
    if (row.length > 2 && row.every((part) => part.split(/\s+/).length <= 2 && !/^(and|or|but|اور|یا) /i.test(part))) {
      return row.flatMap((part, index) => {
        const words = part === "ان" ? [{ source: part, matches: urdu(urduKey("انہوں")) }] : sentence(part, direction);
        if (words.length && index < row.length - 1) words[words.length - 1].comma = true;
        return words;
      });
    }
    const opening = direction === "en" ? text.trim().match(/^((?:my |dear )?([a-z]+))(?:\s*,\s*(.+)|\s+((?:how|where|what|why|when|who|come|go|sit|look|listen|wait)\b.+))$/i) : null;
    if (opening && CALLED.has(opening[2].toLowerCase()) && !opening[3]?.includes(",")) return [...composed(opening[1], direction, false), ...sentence(opening[3] ?? opening[4], direction, asked)];
    const [main, called] = direction === "brh" ? [text, ""] : spokenTo(text, direction);
    if (called) return [...sentence(main, direction, asked), ...composed(called, direction, false)];
    const clean = text.replace(/[,;:"“”()،؛]|(?<!\p{L})['‘’]|['‘’](?!\p{L})/gu, " ").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const saying = direction === "brh" ? undefined : sayingOf.get(sayingKey(clean, direction));
    if (saying) {
      // A single word, "goodbye", also shows what the dictionary has for it.
      const more = clean.includes(" ") ? [] : (direction === "en" ? english(clean.toLowerCase()) : urdu(urduKey(clean))).filter((match) => !saying.some((first) => first.latin === match.latin));
      return [{ source: clean, matches: [...saying, ...more].slice(0, 6) }];
    }
    /* A whole sentence the texts have, with the same English. Ours, made word by word, is beside it. */
    const published = direction === "en" ? publishedOf.get(publishedKey(clean)) : undefined;
    if (published) {
      const ours = composed(clean, direction, asked).map((item) => item.matches[0]);
      return [{
        source: clean, matches: [{ latin: published[1].replace(/[.?!]+$/, ""), script: published[2].replace(/[.?!۔؟]+$/, ""), english: published[0], urdu: "", note: "A whole sentence from a Brahui text", borrowedFrom: "", audio: "", id: "", pos: "phr." }],
        ...(ours.length > 1 && ours.every((match) => match?.script) ? { other: { latin: ours.map((match) => match.latin).join(" "), script: ours.map((match) => match.script).join(" "), note: "Word by word" } } : {}),
      }];
    }
    const words = composed(clean, direction, asked);
    if (direction !== "brh" && (words.length === 1 || words.some((word) => !word.matches.length))) {
      const rest = byItself(clean, direction).filter((match) => words.length > 1 || !words[0].matches.some((first) => first.latin === match.latin));
      if (rest.length && words.length > 1) return [{ source: clean, matches: rest }];
      if (rest.length) words[0] = { ...words[0], matches: [...words[0].matches, ...rest].slice(0, 6) };
    }
    // One alone is asiŧ; asi stands before a thing. The owner wrote اسٹ for it.
    if (clean === "ایک" || clean.toLowerCase() === "one") words[0].matches.sort((a, b) => Number(b.latin === "asiŧ") - Number(a.latin === "asiŧ"));
    const also = direction === "brh" ? undefined : severalPeople(clean, direction);
    if (also && words.length && !words[0].other) words[0] = { ...words[0], other: also };
    /* "Let him go" allows him, and is also a wish: o káe, "may he go". The paper has the second, bíst şaf túle. */
    const wish = direction === "en" ? clean.match(/^let (him|her|it|them|(?:the|my|your|his|our|their) \p{L}+) (.+)$/iu) : null;
    if (wish && words.length && !words[0].other) {
      const said = composed(`${({ him: "he", her: "she", it: "it", them: "they" } as Record<string, string>)[wish[1].toLowerCase()] ?? wish[1]} should ${wish[2]}`, "en", false).map((item) => item.matches[0]);
      if (said.length > 1 && said.every((match) => match?.script && match.verb !== "dictionary")) words[0] = { ...words[0], other: { latin: said.map((match) => match.latin).join(" "), script: said.map((match) => match.script).join(" "), note: "As a wish: may it be so" } };
    }
    if (direction === "brh" && words.length) {
      if (isArabicScript(clean)) words.splice(0, words.length, ...withApart(words));
      words.splice(0, words.length, ...settled(words));
      const back = readBack(words, asked, (said, language) => sentence(said, language, asked));
      if (back.urdu || back.english) words[0] = { ...words[0], back };
    }
    return words;
  }
  /* "I have two brothers" is kane irá ílum are, and also kaná irá ílum o, "my two brothers are":
     the owner says both, and the texts have the second. */
  function severalPeople(clean: string, direction: Direction): WordResult["other"] {
    const said = direction === "en"
      ? clean.match(/^(i|you|he|she|we|they|(?:the|this|that|my|your|his|her|our|their) [\p{L}]+) (have|has|had) ((?:two|three|four|five|six|seven|eight|nine|ten) .+)$/iu)
      : clean.match(/^(میرے|تمہارے|ہمارے|اس کے|ان کے) ((?:دو|تین|چار|پانچ|چھ|سات|آٹھ|نو|دس) .+) (ہیں|تھے)$/);
    if (!said) return undefined;
    const [who, be, what] = direction === "en" ? [said[1], said[2].toLowerCase(), said[3]] : [said[1], said[3], said[2]];
    const owner = direction === "ur" ? who : ({ i: "my", you: "your", he: "his", she: "her", we: "our", they: "their" } as Record<string, string>)[who.toLowerCase()] ?? `${who}'s`;
    const words = composed(`${owner} ${what}`, direction, false);
    const last = words[words.length - 1]?.matches[0];
    if (!last || !last.english.split(/[;,]/).some((sense) => TO_ONE.has(sense.trim().toLowerCase()))) return undefined;
    const all = [...words, small(be, /^(had|تھے)$/.test(be) ? "were" : "are")].map((word) => word.matches[0]);
    return all.every((match) => match?.script) ? { latin: all.map((match) => match.latin).join(" "), script: all.map((match) => match.script).join(" "), note: "As the source texts say it" } : undefined;
  }
  const publishedKey = (text: string) => text.toLowerCase().replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ").trim();
  const publishedOf = new Map(data.phrases.filter(([text]) => text.trim().split(/\s+/).length > 1).map((phrase) => [publishedKey(phrase[0]), phrase]));
  const small = (source: string, key: string): WordResult => ({ source, matches: little(key) });
  /** Kinds of sentence that Brahui builds another way. Each is put together from smaller ones. */
  function rebuilt(clean: string): WordResult[] | undefined {
    const text = expandContractions(clean.replace(/[’`]/g, "'"));
    const part = (words: string) => composed(words, "en", false);
    const lower = text.toLowerCase();
    const tokens = lower.split(" ");

    /* "The girl who came is my sister": hamo masiŕ ki bas kaná íŕ e. Brahui has no "who" for
       this, only ki between the two (Bray §§425–429). */
    const at = tokens.findIndex((word, index) => index > 0 && /^(who|whom|which|that)$/.test(word) && Boolean(tokens[index + 1])
      && (plainWords.isPlural(tokens[index - 1]) || isNoun(tokens[index - 1])) && !(word === "that" && tokens.slice(0, index).some((other) => englishForms(other).some((form) => TELLS.has(form)))));
    if (at > 0) {
      const spoken = text.split(" ");
      const verbs = kindsAt(tokens);
      const own = verbs.findIndex((yes, index) => yes && index > at);
      const first = verbs.findIndex((yes, index) => yes && index < at);
      const next = verbs.findIndex((yes, index) => yes && index > own && !/^(and|to|not)$/.test(tokens[index - 1]) && !HELPS.has(tokens[index - 1]) && !/^(the|a|an|my|your|his|her|our|their|very)$/.test(tokens[index - 1]));
      const plural = plainWords.isPlural(tokens[at - 1]);
      const who = plural ? "they" : "he";
      const whole = first !== -1 && !/^(what|who|where|when|why|how)$/.test(tokens[0]);
      if (own !== -1 && (whole || next !== -1)) {
        const inner = spoken.slice(at + 1, whole ? undefined : next).join(" ");
        const about = own === at + 1 ? part(`${who} ${inner}`).slice(1) : part(inner);
        const that = { source: "that", matches: little("that").filter((match) => match.latin === "hamo").concat(english("that").filter((match) => match.latin === "hamo")).slice(0, 1) };
        const ki: WordResult = { source: spoken[at], matches: little("that (joins two sentences)").map((match) => ({ ...match, english: "who, which, that", note: "Ki joins what is said about someone to them" })) };
        // Hamo stands right before the one who is meant.
        const before = spoken.slice(0, at);
        const the = before.map((word) => word.toLowerCase()).lastIndexOf("the");
        const words = part((whole ? before : before.slice(Math.max(0, the))).join(" "));
        if (that.matches.length && about.length) {
          if (whole) {
            const thing = words.findIndex((word) => word.source.toLowerCase().split(" ").pop() === tokens[at - 1] || word.source.toLowerCase().endsWith(` ${tokens[at - 1]}`));
            return thing === -1 ? undefined : [...words.slice(0, thing), ...(the === -1 ? [] : [that]), ...words.slice(thing), ki, ...about];
          }
          return [...(the === -1 ? [] : [that]), ...words, ki, ...about, ...part(`${who} ${spoken.slice(next).join(" ")}`).slice(1)];
        }
      }
    }

    /* "Whoever comes": harkas ki bare, everyone who may come. */
    if (/^(whoever|anyone who|everyone who)$/.test(tokens[0]) || /^(anyone|everyone) who /.test(lower)) {
      const spoken = text.split(" ").slice(tokens[0] === "whoever" ? 1 : 2);
      const verbs = kindsAt(spoken.map((word) => word.toLowerCase()));
      const next = verbs.findIndex((yes, index) => yes && index > 0 && !HELPS.has(spoken[index - 1]) && !/^(and|to|not)$/.test(spoken[index - 1]));
      const [who, whole] = [english("everyone").slice(0, 1), spoken.slice(0, next === -1 ? undefined : next)];
      const base = englishForms(whole[0] ?? "").find((form) => form !== whole[0] && verbHits(form).length);
      if (base && who.length) return [
        { source: "whoever", matches: who }, { source: "who", matches: little("that (joins two sentences)") }, ...part(`he should ${[base, ...whole.slice(1)].join(" ")}`).slice(1),
        ...(next === -1 ? [] : part(`he ${spoken.slice(next).join(" ")}`).slice(1)),
      ];
    }

    /* "How many brothers do you have": ne aŧ ílum are. */
    const howMany = lower.match(/^how many ([a-z]+) (?:do|does|did) (i|you|he|she|we|they|(?:the|my|your|his|her|our|their) [a-z]+) have$/);
    if (howMany) {
      const thing = englishForms(howMany[1]).slice(1).find(isNoun) ?? howMany[1];
      const [one, ...rest] = part(`${howMany[2]} ${/ did /.test(lower) ? "had" : "have"} two ${thing}`);
      const two = rest.findIndex((word) => word.source === "two");
      if (one && two !== -1) return [one, ...rest.slice(0, two), { source: "how many", matches: english("how many") }, ...rest.slice(two + 1)];
    }

    /* "I know where he lives": í cáva, and then the question as it is asked, o aráŕe raheńgik. */
    const inside = tokens.findIndex((word, index) => index > 1 && /^(where|when|why|how|what|who)$/.test(word) && Boolean(tokens[index + 1]) && tokens.slice(0, index).some((other) => englishForms(other).some((form) => TELLS.has(form))) && !/^(is|are|was|were|do|does|did|will|can)$/.test(tokens[index + 1]));
    if (inside > 1 && !/^(where|when|why|how|what|who|which)$/.test(tokens[0])) {
      const spoken = text.split(" ");
      const about = tokens[inside] === "who" ? part(spoken.slice(inside).join(" ")) : part(spoken.slice(inside + 1).join(" "));
      if (tokens[inside] !== "who") about.splice(Math.max(0, about.length - (/^(is|are|was|were)$/.test(tokens[tokens.length - 1]) ? 1 : 1)), 0, ...part(spoken[inside]));
      return [...part(spoken.slice(0, inside).join(" ")), ...about];
    }

    /* "The man I saw" leaves out "that". */
    const left = tokens.findIndex((word, index) => index > 1 && /^(i|you|he|she|we|they)$/.test(word) && tokens[index - 2] === "the" && isNoun(tokens[index - 1]) && kindsAt(tokens)[index + 1]);
    if (left > 0 && (kindsAt(tokens).slice(0, left).some(Boolean) || kindsAt(tokens).slice(left + 2).some(Boolean)) && !tokens.slice(0, left).some((other) => /^(if|when|because|before|after)$/.test(other) || englishForms(other).some((form) => TELLS.has(form)))) {
      const spoken = text.split(" ");
      return rebuilt([...spoken.slice(0, left), "that", ...spoken.slice(left)].join(" "));
    }

    /* "There is no water in the well": dúnaŧí dír af. The place comes first, as in the texts. */
    const there = text.match(/^there (is|are|was|were) (not )?(?:(no|not|any|not any) )?(.+?)((?: (?:in|on|at|under|behind|near|inside|outside|between|above|with) .+)?)$/i);
    if (there) {
      const [, be, not, no, thing, place] = there;
      const none = Boolean(not) || /^(no|not|not any)$/.test(no ?? "");
      const words = part(thing).filter((word) => word.matches.length || word.source);
      const past = /^w/.test(be.toLowerCase());
      if (words.length) return [...(place ? part(place.trim()) : []), ...words, none ? small(`${be} not`, past ? "was not" : "is not") : small(be, past ? (/^were$/i.test(be) ? "were" : "there was") : "there is")];
    }

    /* "I need money": kane zar bakár e, "to me money is needed". */
    const need = text.match(/^(i|you|he|she|we|they|(?:the|my|your|his|her|our|their) [\p{L}]+) (do not |does not |did not )?(need|needs|needed) (?!to )(.+)$/iu);
    if (need) {
      const [, who, not, verb, thing] = need;
      const past = verb.toLowerCase() === "needed" || /^did/.test(not ?? "");
      const whom = { i: "me", he: "him", she: "him", we: "us", they: "them", you: "you" }[who.toLowerCase()];
      const person = whom ? casedPronoun(whom, "give", who) : undefined;
      const one = person ? [{ source: person.source, matches: person.matches }] : part(`see ${who}`).slice(0, -1);
      const wanted = { source: verb, matches: english("necessary").filter((match) => match.latin === "bakár") };
      if (one.length && wanted.matches.length) return [...one, ...part(thing), wanted, small("is", not ? (past ? "was not" : "is not") : past ? "was" : "is")];
    }

    /* "I hope he comes": to me there is hope that. Work, hope and need are to one, kane. */
    const hope = text.match(/^(i|we|you|they) hope (?:that )?(.+)$/i);
    const omet = english("hope").filter((match) => match.latin === "omet");
    if (hope && omet.length) {
      const person = casedPronoun({ i: "me", we: "us", you: "you", they: "them" }[hope[1].toLowerCase()]!, "give", hope[1]);
      if (person) return [{ source: person.source, matches: person.matches }, { source: "hope", matches: omet }, small("there is", "there is"), { source: "that", matches: little("that (joins two sentences)") }, ...part(hope[2])];
    }

    /* "My hand hurts": kaná dúŧí xaļ e, "in my hand is pain". The owner's word for the head. */
    const pain = lower.match(/^(my|your|his|her|our|their) (\w+) (?:hurts?|aches?|is hurting|is aching|are hurting)$/) ?? (lower.match(/^i have (?:a )?(head|tooth|stomach|back|ear)ache$/) ? ["", "my", lower.match(/(head|tooth|stomach|back|ear)ache/)![1]] : null);
    if (pain) {
      const where = part(`in ${pain[1]} ${pain[2]}`);
      if (where.every((word) => word.matches.length)) return [...where, { source: "hurts", matches: english("pain").filter((match) => match.latin === "xaļ") }, small("is", "is")];
    }

    /* "It is raining": pʰir karsá e. Nothing is meant by "it". */
    if (/^it (is|was|will|rain|snow|had|has)/.test(lower) && tokens.some((word) => /^(rain|rains|rained|raining|snow|snows|snowed|snowing|cold|hot|warm|dark|late|early|sunny|cloudy)$/.test(word)) && !tokens.some((word) => /^(a|an|the|my|your)$/.test(word))) {
      const words = part(`he ${tokens.slice(1).join(" ")}`).slice(1);
      const time = words.findIndex((word) => word.matches[0]?.pos === "adv.");
      return time > 0 ? [words[time], ...words.slice(0, time), ...words.slice(time + 1)] : words;
    }
    return undefined;
  }
  /** The same kinds of sentence, from Urdu. */
  function rebuiltUrdu(clean: string): WordResult[] | undefined {
    const part = (words: string) => composed(words, "ur", false);
    const WHOSE: Record<string, string> = { مجھے: "me", تمہیں: "you", "آپ کو": "you", تجھے: "you", اسے: "him", "اس کو": "him", ہمیں: "us", "ہم کو": "us", انہیں: "them", "ان کو": "them", میرے: "me", میرا: "me", میری: "me", تمہارے: "you", تمہارا: "you", تمہاری: "you", ہمارے: "us", ہمارا: "us", ہماری: "us", "اس کے": "him", "اس کا": "him", "اس کی": "him", "ان کے": "them" };
    const to = (word: string) => casedPronoun(WHOSE[word], "give", word);

    /* مجھے پیسے چاہیے: kane zar bakár e, as the texts say it. With a verb it is another thing: مجھے جانا چاہیے. */
    const need = clean.match(/^(مجھے|تمہیں|آپ کو|تجھے|اسے|اس کو|ہمیں|ہم کو|انہیں|ان کو) (.+?) (نہیں )?(چاہیے|چاہئے|چاہییں|چاہئیں)( تھا| تھی| تھے)?$/);
    if (need && !/نا$/.test(need[2])) {
      const wanted = { source: need[4], matches: english("necessary").filter((match) => match.latin === "bakár") };
      const person = to(need[1]);
      if (person && wanted.matches.length) return [{ source: person.source, matches: person.matches }, ...part(need[2]), wanted, small(need[3] ? "نہیں" : "ہے", need[3] ? (need[5] ? "was not" : "is not") : need[5] ? "was" : "is")];
    }

    /* میرے دو بھائی ہیں: kane irá ílum are, the owner's way of saying how many children one has. */
    const have = clean.match(/^(میرے|میرا|میری|تمہارے|تمہارا|تمہاری|ہمارے|ہمارا|ہماری|اس کے|اس کا|اس کی|ان کے) ((?:ایک|دو|تین|چار|پانچ|چھ|سات|آٹھ|نو|دس|کتنے) .+) (ہیں|ہے|تھے|تھا|تھی|تھیں)$/);
    if (have) {
      const person = to(have[1]);
      if (person) return [{ source: person.source, matches: person.matches }, ...part(have[2]), small(have[3], /^تھ/.test(have[3]) ? "there was" : "there is")];
    }

    /* اسے جانے دو: ode hinińgkin ille, as from English "let him go". */
    const let_ = clean.match(/^(?:(مجھے|اسے|اس کو|ہمیں|ہم کو|انہیں|ان کو|(?:\S+ ){1,3}?کو) )(?:(.+) )?(\S+)نے (?:دو|دیں|دیجیے)$/);
    if (let_) {
      const matches = conjugated(urduVerbHits(`${urduKey(let_[3])}نا`), ["IMP"], { aspect: "let" });
      const person = Object.hasOwn(WHOSE, let_[1]) ? [to(let_[1])!] : part(let_[1]);
      const food = let_[2] === "کھانا" ? [{ source: "کھانا", matches: english("food") }] : let_[2] ? part(let_[2]) : [];
      if (matches.length) return [...person.map(({ source, matches: who }) => ({ source, matches: who })), ...food, { source: `${let_[3]}نے دو`, matches }];
    }

    /* کوئی نہیں آیا: kas batav, "nobody did not come". */
    const none = clean.match(/^کوئی (?:بھی )?نہیں (.+)$/);
    if (none) {
      const said = part(`وہ نہیں ${none[1]}`);
      if (said.length > 1) return [{ source: "کوئی", matches: english("nobody") }, ...said.slice(1)];
    }

    /* وہ لڑکی جو آئی میری بہن ہے: ki stands between, as from English. */
    const who = clean.match(/^(?:وہ |یہ )?(.+?) جو (.+)$/);
    if (who) {
      const rest = who[2].split(" ");
      // The first place where what stands before it is whole, with a verb at its end.
      const whole = (upTo: number) => readUrduVerbs(["وہ", ...rest.slice(0, upTo).map(urduKey)], { isVerb: (infinitive) => urduVerbHits(infinitive).length > 0, isNoun: isUrduNoun }).verbs.some((verb) => verb.at + verb.size === upTo + 1);
      let end = 1;
      while (end < rest.length && !whole(end)) end++;
      while (end < rest.length && /^(ہے|ہیں|تھا|تھی|تھے|گا|گی|گے)$/.test(rest[end]) && whole(end + 1)) end++;
      if (end > 0 && end < rest.length) {
        const that = english("that").filter((match) => match.latin === "hamo").slice(0, 1);
        const ki: WordResult = { source: "جو", matches: little("that (joins two sentences)").map((match) => ({ ...match, english: "who, which, that", note: "Ki joins what is said about someone to them" })) };
        return [{ source: "وہ", matches: that }, ...part(who[1]), ki, ...part(`وہ ${rest.slice(0, end).join(" ")}`).slice(1), ...part(`وہ ${rest.slice(end).join(" ")}`).slice(1)];
      }
    }
    return undefined;
  }
  const SAID_AS: Record<string, string> = { "#had-been": "had been", "#exist": "exist", "#among-us": "with each other" };
  const TELLS = new Set(["say", "tell", "know", "think", "hear", "believe", "see", "understand", "hope", "promise", "forget", "remember", "learn", "show", "write", "ask"]);
  const HELPS = new Set(["is", "are", "was", "were", "has", "have", "had", "will", "can", "could", "must", "should", "would", "may", "might", "does", "do", "did", "am"]);
  /** Which words of an English sentence are a verb that says when. */
  const kindsAt = (tokens: string[]) => tokens.map((word, index) => HELPS.has(word) || (/^(i|you|we|they)$/.test(tokens[index - 1] ?? "") && verbHits(word).length > 0) || (!/^(the|a|an|my|your|his|her|our|their|to)$/.test(tokens[index - 1] ?? "") && finiteVerb(word, (base) => verbHits(base).length > 0)));
  /** "Had been ill" is one word, assusuŧ. "Had been seen" and "had been waiting" are another thing. */
  function hadBeen(tokens: string[]): string[] {
    const at = tokens.findIndex((token, index) => token === "had" && (tokens[index + 1] === "been" || (tokens[index + 1] === "not" && tokens[index + 2] === "been")));
    if (at === -1 || tokens.lastIndexOf("if", at) !== -1) return tokens;
    const not = tokens[at + 1] === "not";
    const next = tokens[at + (not ? 3 : 2)] ?? "";
    const done = /ing$/.test(next) || (!byEnglish.has(next) && (Object.hasOwn(irregularBase, next) || /ed$/.test(next)) && englishForms(next).some((form) => verbHits(form).length));
    return !next || done ? tokens : [...tokens.slice(0, at), "#had-been", ...(not ? ["not"] : []), ...tokens.slice(at + (not ? 3 : 2))];
  }
  function composed(clean: string, direction: Direction, asked: boolean): WordResult[] {
    const other = direction === "en" ? rebuilt(clean) : direction === "ur" ? rebuiltUrdu(clean) : undefined;
    if (other) return other;
    let normal = clean;
    const names = new Map(direction === "en" ? (clean.match(/(?<=\s)\p{Lu}[\p{L}ʰ]+/gu) ?? [] as string[]).concat(firstName(clean)).map((name) => [name.toLowerCase(), name]) : []);
    if (direction === "en") {
      normal = expandContractions(clean.toLowerCase().replace(/[’`]/g, "'"))
        // "Threw her under the bed" is him or her, not whose bed.
        .replace(/\bher(?= (?:under|on|in|into|to|at|from|with|by|down|up|away|out|off|over|near|again|and|but|when|because|if|here|there|today|now|a|an|the|some|this|that|my|your|our|two|three)\b)/g, "him")
        // Brahui comes near: bádşáná jind bas dúná, the king himself approached the well.
        .replace(/\bapproach(es|ed|ing)?\b/g, (_, end = "") => `${({ es: "comes", ed: "came", ing: "coming" } as Record<string, string>)[end] ?? "come"} near`)
        // "She sat crying": hoģisá, beside the verb that is said of her.
        .replace(/^(.*\b(?:came|comes|come|went|goes|sat|sits|walked|walks|ran|runs|stood|stands|returned|left|said|says|spoke|lay|entered|passed|arrived|died|laughed|looked)\b.*) (?!running|shopping|hunting|fishing|swimming|morning|evening|king|ring|spring|thing|nothing|something|anything|everything)([a-z]+ing)$/, "$1 #while_$2")
        .replace(/\b(what|who|where|how|when|why|it|that|this|he|she|there|here)'s\b/g, "$1 is")
        .replace(/\bi'm\b/g, "i am").replace(/\b(you|we|they)'re\b/g, "$1 are").replace(/\bisn't\b/g, "is not")
        .replace(/\b(?:my|your|his|her|its|our|their) own\b/g, "own")
        .replace(/s'(?= |$)/g, "s 's").replace(/(\w)'s\b/g, "$1 's");
    } else if (direction === "ur") {
      // One loves "with" someone: neton mehr keva.
      normal = urduKey(clean.replace(/ سے (پیار|محبت)(?= کر)/g, " کے ساتھ $1"));
      // روتے ہوئے: hoģisá.
      normal = normal.replace(/(\S+)تے ہو[ئی]ے?(?= )/g, (whole, stem: string) => (urduVerbHits(`${stem}نا`).length ? `#while_${stem}نا` : whole));
      // چلانا is to drive something, and by oneself to shout.
      if (!/ (نے|کو) /.test(normal)) normal = normal.replace(/(?<= )چلا(یا|ئی|ئے)$/, (_, end: string) => `چیخ${end === "یا" ? "ا" : end === "ئی" ? "ی" : "ے"}`);
      for (const [pattern, word] of URDU_TO_WHOM) normal = normal.replace(pattern, word);
      for (const [pattern, word] of URDU_WITH_FOR) normal = normal.replace(pattern, word);
      /* میرے پاس گھر ہے: "with me a house is". Without ہے at the end, پاس is only "near". */
      if (/(ہے|ہیں|تھا|تھی|تھے|تھیں)$/.test(normal)) for (const [pattern, word] of URDU_HAVE) normal = normal.replace(pattern, word);
      normal = normal.replace(/ +/g, " ").trim();
      for (const [pattern, key] of URDU_OWNER) {
        normal = normal.replace(pattern, (whole, offset: number, all: string) =>
          URDU_NOT_OWNED.has(all.slice(offset + whole.length).trim().split(" ")[0]) ? whole : `${key}|${whole.replace(/ /g, "_")}`);
      }
    }
    if (direction === "en") normal = plainOrder(normal, (last, with_) => englishForms(last).some((form) => verbHits(`${form} ${with_}`).length > 0));
    if (direction === "brh") normal = fromScholars(normal);
    let plain = normal.split(" ").slice(0, 60);
    if (direction !== "brh" && plain.length) plain = readNumbers(plain, direction);
    if (direction === "en") plain = hadBeen(plain);
    // A "a" that stands before a verb only says that it goes on: hít a kera, "they are talking".
    if (direction === "brh") plain = plain.filter((word, at) => !(/^(a|ا|اَ)$/.test(word) && plain[at + 1] && asSpelled(plain[at + 1]).some((match) => /^(NEG\.)?(PRS|IPF)\./.test(match.form?.tag ?? ""))));
    const tokens = direction === "en" ? compareEnglish(doerEnglish(plainEnglish(plain, plainWords)), (word) => names.has(word)) : direction === "ur" ? compareUrdu(plain) : plain;
    // "Like a flower" on its own is not a command to like one.
    if (direction === "en" && tokens[0] === "like" && /^(a|an|the|my|your|his|her|our|their|me|him|us|them)$/.test(tokens[1] ?? "")) tokens[0] = "#like";
    const known = direction === "en" ? english : direction === "ur" ? urdu : brahui;
    const look = (chunk: string) => compared(chunk) ?? (/#.* | #/.test(chunk) ? [] : known(chunk));
    let items: Item[] = [];
    let certain = false;
    let some = false;
    if (direction === "en" && tokens[0] === "please") tokens.shift();
    const isPlural = (word: string) => word === "people" || IRREGULAR_PLURAL.has(word) || (/[^s]s$/.test(word) && englishForms(word).slice(1).some(isNoun));
    const verbs = direction !== "en" ? [] : readEnglishVerbs(tokens, { isVerb: (base) => verbHits(base).length > 0, isNoun: (word) => names.has(word) || word.startsWith("#of|") || isNoun(word), isPlural: (word) => /^#of\|(two|three)$/.test(word) || isPlural(word),
      isDoneTo: (base) => verbHits(base).some(({ entry }) => entry[2] === "vt."), isKnown: (word) => byEnglish.has(word),
      isDescribing: (word) => (byEnglish.get(word) ?? []).some(({ entry }) => entry[2] === "a.") }).map((verb) => (verb.base ? { ...verb, base: plainVerb(verb.base) } : verb));
    const read: UrduSentence = direction !== "ur" ? { verbs: [], subjects: [], they: [], should: [], silent: [] }
      : readUrduVerbs(tokens, { isVerb: (infinitive) => urduVerbHits(infinitive).length > 0, isNoun: isUrduNoun });
    for (let at = 0; at < tokens.length;) {
      const done = read.verbs.find((item) => item.at === at);
      if (done) {
        /* شہر جاتا ہوں: the place needs its ending, unless it is what does the going. */
        const place = items[items.length - 1];
        if (place && GOING.has(done.infinitive) && items.length > 1 && place.matches[0]?.english.split(/[;,]/).some((sense) => PLACE.test(sense.trim()))) items[items.length - 1] = cased(place, "to", place.source) ?? place;
        /* میری کتاب پڑھی، یہ کتاب پڑھی: a certain thing, just before the verb. Urdu marks the
           others itself, with کو. It has to be clear that somebody else is the doer. */
        const heads = items.length - 1;
        const command = done.tags[0].endsWith("IMP");
        const doers = items.map((item) => Boolean(item.doer)).lastIndexOf(true);
        if (heads > doers && (doers !== -1 || command) && conjugated(urduVerbHits(done.infinitive), done.tags).some((match) => match.pos === "vt.")
          && headAt(items, heads) === heads && heads > 0 && heads - 1 > doers && (items[heads - 1].owner || POINTING.has(items[heads - 1].key))) items[heads] = cased(items[heads], "give", items[heads].source, true) ?? items[heads];
        const form = (tags: string[]) => conjugated(urduVerbHits(done.infinitive), tags, { ...done, now: false, was: false });
        items.push({ source: tokens.slice(at, at + done.size).join(" "), key: done.infinitive, matches: conjugated(urduVerbHits(done.infinitive), done.tags, done), again: { tags: done.tags, form } });
        at += done.size;
        continue;
      }
      if (read.silent.includes(at)) { at++; continue; }
      if (read.should.includes(at)) {
        // مجھے جانا چاہیے: í káv. After a noun it is only کو that goes.
        const who = { مجھے: "I", تمہیں: "you", تجھے: "you", اسے: "he", ہمیں: "we", انہیں: "they" }[tokens[at]];
        if (who) items.push({ source: tokens[at], key: who, matches: english(who === "I" ? "i" : who), doer: true });
        at++; continue;
      }
      /* کل is yesterday or tomorrow, and only the verb says which. "کھانا کھاتا ہوں" is food. */
      const next = read.verbs.find((item) => item.at > at);
      const twin = tokens[at] === "کل" && next && /(PST|PRF|IPF|PLPF)/.test(next.tags[0]) ? "yesterday"
        : tokens[at] === "کھانا" && next?.at === at + 1 && next.infinitive === "کھانا" ? "food"
          : tokens[at] === "تو" && at > 0 && read.verbs.length ? "then (after if)" : "";
      if (twin) { items.push({ source: tokens[at], key: twin, matches: english(twin) }); at++; continue; }
      if (read.they.includes(at)) { items.push({ source: tokens[at], key: "they", matches: english("they") }); at++; continue; }
      /* "I have a house", "I don't have a house". "Has gone" and "have to go" were read already. */
      if (direction === "en") {
        const helped = /^(do|does|did)$/.test(tokens[at]) ? (tokens[at + 1] === "not" ? 2 : 1) : 0;
        const has = at + helped;
        const free = !verbs.some((item) => has >= item.at && has < item.at + item.size);
        const asks = helped === 1 && !tokens.slice(0, at).some((word) => !QUESTION.has(word)) ? tokens.findIndex((word, index) => index > at + 1 && word === "have") : -1;
        if (free && /^(have|has|had)$/.test(tokens[has] ?? "") && (tokens[has + 1] || tokens.includes("what")) && (items.length || helped)) {
          const none = tokens[has + 1] === "no";
          items.push({ source: tokens.slice(at, has + 1).join(" "), key: "have", matches: [], have: { past: tokens[at] === "did" || tokens[has] === "had" || tokens[0] === "did", not: helped === 2 || none } });
          at = has + 1 + Number(none);
          continue;
        }
        if (asks > 0 && !verbs.length) { at++; continue; }
      }
      const verb = verbs.find((item) => item.at === at);
      if (verb) {
        const source = tokens.slice(at, at + verb.size).join(" ");
        if (verb.base && verb.maybe) {
          // Navá opens its own part of the sentence, before the one who may do it.
          let from = items.length;
          while (from > 0 && !LINK.has(items[from - 1].key) && !items[from - 1].finite) from--;
          items.splice(from, 0, { source: tokens[verb.at], key: "maybe", matches: english("maybe") });
        }
        if (verb.base) {
          const { base } = verb;
          const hits = fitting(base, tokens[at + verb.size]);
          items.push({ source, key: base, matches: conjugated(hits, verb.tags, verb), must: Boolean(verb.must), finite: true, again: { tags: verb.tags, form: (tags) => conjugated(hits, tags, { ...verb, now: false, was: false }) } });
        }
        at += verb.size;
        continue;
      }
      const token = tokens[at];
      if (token.startsWith("#while_")) {
        const said = token.slice(7);
        const hits = direction === "ur" ? urduVerbHits(said) : [said.slice(0, -3), `${said.slice(0, -3)}e`, said.slice(0, -4), said.replace(/ying$/, "ie")].map(verbHits).find((list) => list.length) ?? [];
        const matches = conjugated(hits, ["CVB"]).filter((match) => match.verb !== "dictionary").map((match) => ({ ...match, pos: "adv." }));
        items.push({ source: direction === "ur" ? `${said.slice(0, -2)}تے ہوئے` : said, key: "while", matches: matches.length ? matches : known(said) });
        at++; continue;
      }
      const before = items[items.length - 1];
      if (direction === "en" && token === "'s") { if (before) items[items.length - 1] = owned(before, "'s"); at++; continue; }
      if (direction === "ur" && URDU_OF.has(token)) {
        /* شام کے بعد: şámán pad. These take -án, not -ná. */
        if (before && /^(بعد|بغیر|علاوہ|طرح)$/.test(tokens[at + 1] ?? "") && !Object.hasOwn(WHOM, before.key)) {
          const from = cased(before, "from", `${before.source} ${token}`);
          if (from) { items[items.length - 1] = from; at++; continue; }
        }
        if (before && !URDU_NOT_OWNED.has(tokens[at + 1]) && !URDU_PLACE.has(before.key)) items[items.length - 1] = owned(before, ` ${token}`);
        at++; continue;
      }
      // شام تک: şámiskán.
      if (direction === "ur" && token === "تک" && before) {
        const done = Object.hasOwn(WHOM, before.key) ? casedPronoun(before.key, "until", `${before.source} تک`) : untilOf(before, `${before.source} تک`);
        if (done) { items[items.length - 1] = done; at++; continue; }
      }
      // A phrase may not swallow the verb that follows it.
      const upTo = direction === "en" && token === "to" && Object.hasOwn(WHOM, tokens[at + 1] ?? "") ? 1 : 5;
      let size = Math.min(upTo, tokens.length - at, ...[...verbs, ...read.verbs].filter((item) => item.at > at).map((item) => item.at - at));
      let matches: Match[] = [];
      for (; size > 0; size--) {
        /* "I am", "you are" and "are you" are single words in the dictionary (uŧ, us),
           but taken whole inside a sentence they lose the subject and the place of "is". */
        if (direction === "en" && size > 1 && tokens.length > size && SUBJECT_COPULA.test(tokens.slice(at, at + size).join(" "))) continue;
        matches = look(tokens.slice(at, at + size).join(" "));
        /* میں is "I" at the start of a sentence and "in" after a noun. */
        const filler = size === 1 && tokens.length > 1 &&
          (direction === "en" ? ENGLISH_SKIP.has(token) || token === "of" : direction === "ur" && URDU_SKIP.has(token) && !(token === "میں" && (at === 0 || read.subjects.includes(at))));
        if (filler) { size = -1; break; }
        if (matches.length) break;
      }
      const kind = direction === "en" && Object.hasOwn(PREPOSITION, token) && size < 2 && (at + 1 < tokens.length || (token === "from" && tokens.includes("where"))) ? PREPOSITION[token]
        : direction === "ur" && Object.hasOwn(URDU_POST, token) && size < 2 && !read.subjects.includes(at) ? URDU_POST[token] : undefined;
      if (kind && direction === "en") { items.push({ source: token.replace(/^#/, ""), key: token, matches, prep: kind }); at++; continue; }
      if (kind && before && !["پہلے", "زیادہ", "کم", "بعد"].includes(tokens[at + 1])) {
        const later = read.verbs.find((item) => item.at > at);
        /* مجھ سے کہو is "tell me", with the ending for the one who is told. */
        const ending = token === "سے" && later && GIVING.has(later.infinitive) ? "give" : kind;
        const words = `${before.source} ${token.replace(/^(ساتھ|لیے|پاس)_$/, "کے $1")}`;
        const done = Object.hasOwn(WHOM, before.key) ? casedPronoun(before.key, ending, words) : cased(before, ending, words);
        if (done) { items[items.length - 1] = done; at++; continue; }
      }
      if (size === -1) {
        if (direction === "en" && token === "of") items.push({ source: "of", key: "of", matches: [], of: true });
        if (direction === "en" && token === "the") certain = true;
        if (direction === "en" && (token === "a" || token === "an")) some = true;
        if (direction === "ur" && token === "نے" && before) before.doer = true;
        at++; continue;
      }
      const step = Math.max(1, size);
      const chunk = tokens.slice(at, at + step).join(" ");
      /* A capital inside an English sentence marks a name, and names are not translated. */
      if (!matches.length && names.has(chunk)) {
        matches = [{ latin: names.get(chunk)!, script: NAMES[chunk] ?? "", english: names.get(chunk)!, urdu: "", note: "A name, kept as written", borrowedFrom: "", audio: "", id: "", pos: "name" }];
      }
      const source = direction === "en" && chunk === "i" ? "I" : direction === "ur" && chunk.startsWith("@") ? chunk.split("|")[1].replace(/_/g, " ") : chunk;
      items.push({
        source: SAID_AS[source] ?? (source.startsWith("#ord|") ? matches[0]?.english.split(/[;,]/)[0] ?? source.slice(5) : source.replace(/^#(num\||of\||at\|)?/, "")), matches, certain, some, doer: read.subjects.includes(at),
        infinitive: direction === "en" && (tokens[at - 1] === "to" || token === "to") && Boolean(matches[0]?.pos.startsWith("v")),
        key: direction === "ur" ? URDU_LITTLE[chunk] ?? chunk : source === "were" ? "are" : source,
        owner: direction === "en" ? Object.hasOwn(ENGLISH_OWNER, chunk) : chunk.startsWith("@"),
        plural: direction === "en"
          ? IRREGULAR_PLURAL.has(chunk) || (/[^s]s$/.test(chunk) && !byEnglish.has(chunk))
          : direction === "ur" && /(وں|یاں|یں)$/.test(chunk) && !byUrdu.has(chunk) && !byChecked.has(chunk),
      });
      certain = false;
      // ایک is asi, "one", and the thing after it is "a something" too.
      some = direction === "ur" && (token === "ایک" || (some && matches[0]?.pos === "a."));
      at += step;
    }
    if (direction === "en") {
      /* "I see her" is not "her house": with nothing after it, she is the object. */
      items = items.map((item, index) => {
        const after = items[index + 1];
        const alone = item.key === "her" && index > 0 && !COPULA.has(items[index - 1].key) && (!after || BREAK.has(after.key) || after.of);
        return alone ? { ...item, owner: false, key: "him", matches: little("him").map((match) => ({ ...match, english: "her" })) } : item;
      });
      const acts = (item?: Item) => Boolean(item && (item.finite || item.infinitive || item.matches[0]?.verb));
      items = items.map((item, index) => {
        // "I saw you": ne. The texts never have ní for the one something is done to.
        if (item.key === "you" && acts(items[index - 1]) && !items[index + 1]?.finite) return { ...item, matches: little("to you") };
        // "I know that he came": ki. "I saw that king" has no second verb, and keeps its that.
        const joins = item.key === "that" && items[index - 1]?.finite && items.slice(index + 2).some((later) => later.finite || COPULA.has(later.key));
        return joins ? { ...item, joins: true, matches: little("that (joins two sentences)") } : item;
      });
      items = placeWhere(placeCopula(agree(finishSome(placeHave(placeMust(placePlurals(placeObjects(placeDescribing(placeThan(placeEven(placeCases(resolveOf(placeSome(placeBoth(placeOwn(items)))))))))))))))); 
      /* "When he came I slept" asks nothing; "when did he come" has its helper next. */
      const question = asked || ASKS.has(tokens[0]) || ((QUESTION.has(tokens[0]) || isAsked(tokens.slice(0, 2).join(" "))) && (tokens[0] !== "when" || ASKS.has(tokens[1])));
      /* The owner put the verb last in questions and commands too, and the texts agree: the
         question word stands after the doer or right before the verb 17 times, first twice. */
      /* "Go on" and "put on" are not "on top of", and before a whole sentence "as if" is dun ki. */
      if (items.length > 1) items = items.map((item) => item.key === "on" ? { ...item, matches: [] }
        : item.key === "as if" ? { ...item, matches: [...item.matches].sort((a, b) => Number(b.latin === "dun ki") - Number(a.latin === "dun ki")) } : item);
      const purpose = items.findIndex((item, index) => item.infinitive && items[index - 1]?.finite && GOING.has(items[index - 1].key));
      // "I came to eat": the owner chose kunińgkin, the ending for "for", over plain kunińg.
      if (purpose !== -1) items[purpose] = { ...items[purpose], matches: items[purpose].matches.map((match) => {
        const [latin, script] = caseOf(match.latin, match.script, "for");
        return { ...match, latin, script, audio: "", note: `for ${match.latin}: what one comes or goes for` };
      }) };
      items = placeAlthough(items, (part) => verbLast(question ? askInPlace(part) : part));
    } else if (direction === "ur") {
      items = placeWhere(agree(finishSome(placePlurals(placeDescribing(placeThan(items))))));
      // What one has "is there": kanto urás are.
      if (tokens.includes("پاس_")) items = items.map((item) => !COPULA.has(item.key) || (denied(items, item) && !/تھ/.test(item.source)) ? (/^affas/.test(item.matches[0]?.latin ?? "") ? { ...item, matches: little("is not") } : item)
        : { ...item, matches: little(/تھ/.test(item.source) ? (denied(items, item) ? "there was not" : "there was") : "there is") });
    }
    else if (items.length > 1) {
      /* e is "and" between words and "is" at the end of a sentence; o, as likewise. */
      const last = items[items.length - 1];
      const copula = [...COPULA].find((word) => data.little[word]?.[0] === last.source.toLowerCase() || data.little[word]?.[1] === last.source);
      if (copula) last.matches = [...little(copula), ...last.matches];
    }
    /* "Two came": iraŧ. Before a thing, or as part of a longer number, it stays irá. */
    if (direction !== "brh" && items.length > 1) items = items.map((item, at) => {
      const next = items.slice(at + 1).find((other) => other.matches[0]?.pos !== "a." && !/^\p{L}+míko$/u.test(other.matches[0]?.latin ?? ""));
      const top = item.matches[0];
      const follows = next && (isThing(next.matches[0]) || next.matches[0]?.pos === "num." || next.matches[0]?.pos === "phr." || items[at + 1]?.key === "or" || items[at + 1]?.key === "یا" || next.cased || next.owner || !next.matches.length);
      return top?.pos === "num." && !follows && Object.hasOwn(BY_ITSELF_NUMBER, top.latin) ? { ...item, matches: [counted(top), ...item.matches.filter((match) => match.latin !== BY_ITSELF_NUMBER[top.latin])] } : item;
    });
    const plainly = (list: Item[]): WordResult[] => list.map(({ source, matches }) => ({ source, matches }));
    const without = direction === "brh" ? undefined : withoutIf(items);
    if (!without) return plainly(items);
    const said = items.map((item) => item.matches[0]);
    const out = plainly(without);
    if (said.every((match) => match?.script)) out[0].other = { latin: said.map((match) => match.latin).join(" "), script: said.map((match) => match.script).join(" "), note: "With aga, “if”" };
    return out;
  }
  /**
   * "If he comes, I will go" → o bas guŕá í káva. The owner chose this over aga o barek:
   * the condition is in the past and comes first. "Is" becomes mas there, as in the texts:
   * bádşás mas, "if he is a king". The perfect is never used so (Ali & Kobayashi), and a
   * condition that cannot be put this way keeps aga alone.
   */
  function withoutIf(items: Item[]): Item[] | undefined {
    const at = items.findIndex((item) => item.key === "if" || item.key === "اگر");
    const acts = (item: Item) => Boolean(item.again) || COPULA.has(item.key);
    const end = items.findIndex((item, index) => index > at && acts(item));
    if (at === -1 || end === -1 || end === at + 1) return undefined;
    const after = items.slice(end + 1);
    const main = at ? items.slice(0, at) : after;
    // In "if he dies, how will I live" the question word belongs to the second part.
    if (items.slice(at + 1, end).some((item) => QUESTION.has(item.key))) return undefined;
    if (!main.some(acts) || (at && after.length) || /^(and|or|not|اور|یا|نہیں)$/.test(after[0]?.key ?? "")) return undefined;
    const verb = items[end];
    let past: Match[];
    if (verb.again) {
      const tags = verb.again.tags.flatMap((tag) => /^(NEG\.)?(PRS|FUT|SBJV)\./.test(tag) ? [tag.replace(/PRS|FUT|SBJV/, "PST")] : /^(NEG\.)?IMP$/.test(tag) ? [tag.replace("IMP", "PST.2SG")] : /^(NEG\.)?(PST|IPF|PCOND)\./.test(tag) ? [tag] : []);
      past = tags.length ? verb.again.form([...new Set(tags)]) : [];
    } else {
      const [when, ...rest] = copulaName(items, verb).split(" ");
      past = when === "PRS" ? conjugated(verbHits("become"), [`${rest[0] === "not" ? "NEG." : ""}PST.${rest[rest.length - 1]}`]).filter((match) => /^ma/.test(match.latin)) : [];
    }
    if (!past.length || past[0].verb === "dictionary") return undefined;
    const then = english("then").sort((a, b) => Number(b.latin === "guŕá") - Number(a.latin === "guŕá"));
    return [
      ...items.slice(at + 1, end), { ...verb, matches: past.map((match) => ({ ...match, note: `The past form here means “if”. ${match.note}` })) },
      { source: "then", key: "then", matches: then }, ...main.filter((item, index) => index || !/^(then|then \(after if\)|تو)$/.test(item.key)),
    ];
  }

  const common = new Set("the a an of to in and is it that he his was for on with as i you we they she her him be are this at by from my your me not have had has said".split(" "));
  const phraseWords = data.phrases.map(([text]) => new Set((text.toLowerCase().match(/[a-z']+/g) ?? []).flatMap(englishForms)));
  const phraseBrahui = data.phrases.map(([, latin]) => new Set(latin.split(" ").map(latinKey)));
  function similar(direction: Direction, raw: string, words: WordResult[]) {
    // Over a paragraph, "shares some words" matches everything and helps nobody.
    if (words.length > 12) return [];
    const text = raw.replace(/[.,!?;:"“”()۔،؟؛]/g, " ").replace(/\s+/g, " ").trim();
    const wanted = direction === "en"
      ? (text.toLowerCase().match(/[a-z']+/g) ?? []).filter((word) => !common.has(word))
      : direction === "ur"
        ? words.flatMap((word) => word.matches.slice(0, 1).flatMap((match) => senses(match.english).slice(0, 1).map((sense) => withoutTo(sense).replace(/'s$/, "")))).filter((word) => !common.has(word))
        : text.split(" ").map((word) => (isArabicScript(word) ? latinKey(words.find((item) => item.source === word)?.matches[0]?.latin ?? "") : latinKey(word))).filter((word) => word.length > 2);
    if (!wanted.length) return [];
    const pool = direction === "brh" ? phraseBrahui : phraseWords;
    return data.phrases
      .map((phrase, index) => ({
        phrase,
        score: wanted.filter((word) => (direction === "brh" ? [word] : englishForms(word)).some((form) => pool[index].has(form))).length,
      }))
      .filter(({ score }) => score >= Math.max(1, Math.ceil(wanted.length * 0.6)))
      .sort((a, b) => b.score - a.score || a.phrase[0].length - b.phrase[0].length)
      .slice(0, 3).map(({ phrase }) => phrase);
  }
  return translate;
}
