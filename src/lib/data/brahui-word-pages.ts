/*
  One page for each word the owner has marked as Brahui. A word nobody has marked gets
  none: the source book lists every word its texts use, and many are Urdu or English.

  Everything shown comes from the dictionary, the texts, or the owner. Nothing is
  written here to fill a gap: a word with no recording has no sound button, and a verb
  shows only the forms the texts have.
*/
import { asSaid, soundKey } from "../tools/brahui-sound.ts";
import { plainLetters, type TranslatorData } from "../tools/brahui-translate.ts";
import { sentenceScript } from "./brahui-two-spellings.ts";
import { loadBrahuiEngine, moreSentences, type LexiconDetail } from "./brahui-translator-data.ts";

export type Written = [latin: string, script: string];
export type VerbRow = { who: string; past?: Written; present?: Written; now?: Written };
export type WordPage = {
  slug: string; id: string; latin: string; typed: string; script: string; kind: string; senses: string[];
  urdu: string[]; uses: number; audio: string;
  examples: Array<{ latin: string; script: string; english: string; page: number; audio: string }>;
  forms: VerbRow[]; command?: Written;
  phrases: Array<{ english: string; urdu: string; latin: string; script: string; audio: string }>;
  related: Array<{ slug: string; latin: string; sense: string }>;
};

export const KINDS: Record<string, string> = {
  "n.": "noun", "a.": "adjective", "adv.": "adverb", "vt.": "verb", "vi.": "verb", "conj.": "conjunction",
  "pron.": "pronoun", "num.": "number", "postp.": "postposition", "onom.": "sound word", "intj.": "interjection",
};
const PEOPLE: Array<[tag: string, who: string, is: string]> = [
  ["1SG", "I", "am"], ["2SG", "you", "are you"], ["3SG", "he, she, it", "is"],
  ["1PL", "we", "are we"], ["2PL", "you all", "are you all"], ["3PL", "they", "are"],
];

const address = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sensesOf = (gloss: string) => gloss.split(/[;,]/).map((sense) => sense.trim()).filter(Boolean);
const withoutTo = (sense: string) => sense.toLowerCase().replace(/^to /, "");

/** The meaning is part of the address: vaŕ and vár are the same in plain letters. */
export const wordSlug = (latin: string, gloss: string) => `${address(plainLetters(latin))}-${address(sensesOf(gloss)[0])}`;

export function buildWordPages(data: TranslatorData, detail: LexiconDetail, decisions: Record<string, { v?: string }>, html: string, withRelated = true): WordPage[] {
  const engine = loadBrahuiEngine(html);
  const checked = new Map(data.checked);
  const urdu = new Map(data.urdu.map(([sense, words, headword]) => [`${sense}|${headword}`, words]));
  type Example = [brahui: string, gloss: string, english: string, place: string, page: number];
  const texts = new Map<string, Example>();
  for (const item of Object.values(detail)) for (const example of (item.ex ?? []) as Example[]) texts.set(example[0], example);
  for (const example of moreSentences) if (!texts.has(example[0])) texts.set(example[0], example);

  const recorded = new Set(engine.AUDIOKEYS);
  const soundOf = (text: string) => { const key = soundKey(asSaid(text)); return recorded.has(key) ? key : ""; };
  const show = ([brahui, gloss, english, , page]: Example) => ({
    latin: brahui.replace(/[-=]/g, "").replace(/\.(?=[^\s.”’)])/g, " ").replace(/\s+/g, " "),
    script: sentenceScript(brahui, gloss, engine.line(brahui, { sukun: false })),
    english: /“/.test(english) === /”/.test(english) ? english : english.replace(/[“”]/g, ""),
    page,
    audio: soundOf(brahui),
  });

  /* The texts are glossed word by word, so a sentence counts only where the word itself
     is there with this meaning: kar is "deaf", and far more often "do". */
  const isWhole = ([brahui, , english]: Example) => /[.?!][”’]?$/.test(brahui) && /^[“‘]?[A-Z]/.test(english) && /[.?!][”’]?$/.test(english) && english.length <= 90;
  const trim = (word: string) => word.toLowerCase().replace(/^[“‘(]+|[.,!?”’)…]+$/g, "");
  /** What the book says this word is in this sentence: "king-ALL", "do.IMP", "PROP". */
  function glossesOf([brahui, gloss]: Example, latin: string, verb: boolean) {
    const [words, glosses] = [brahui.split(/\s+/), gloss.split(/\s+/)];
    const stem = stemOf(latin, verb);
    return words.length !== glosses.length ? [] : glosses.filter((_, at) => {
      return startsOf(words[at]).includes(stem);
    });
  }
  const stemOf = (latin: string, verb: boolean) => (verb ? latin.replace(/i[nń]g$/, "") : latin);
  /** What a word of a text can be an entry's form of: itself without its endings, and that with one letter for a double at its end. */
  const startsOf = (word: string) => { const start = trim(word).split("-")[0]; return [start, start.replace(/(.)\1$/, "$1")]; };
  /* The whole sentences by the words in them. Without this every word would read every text: over a minute for the app's 6,900. */
  const wholeWith = new Map<string, Example[]>();
  for (const example of texts.values()) if (isWhole(example)) for (const start of new Set(example[0].split(/\s+/).flatMap(startsOf))) {
    const list = wholeWith.get(start);
    if (list) list.push(example); else wholeWith.set(start, [example]);
  }
  const means = (gloss: string, wanted: Set<string>) => wanted.has(gloss.split("-")[0].replace(/\./g, " ").toLowerCase());
  /* The app lists sentences by spelling alone, so xalk "village" came with xalk "struck",
     and şakar "sweet" with a man called Şakar. */
  const another = (gloss: string, verb: boolean) => /^PROP\b/.test(gloss) || (!verb && /\b(PST|PRS|IPF|PRF|PLPF|FUT|SBJV|IMP|PCOND)\b/.test(gloss)) || /^(no|isn[’']t)\b/.test(gloss);

  function sentencesFor(own: Example[], latin: string, verb: boolean, senses: string[]) {
    const wanted = new Set(senses.map(withoutTo));
    const about = (example: Example) => glossesOf(example, latin, verb).some((gloss) => means(gloss, wanted));
    const sure = [...own.filter(about), ...(wholeWith.get(stemOf(latin, verb)) ?? []).filter(about).sort((a, b) => a[2].length - b[2].length)];
    // The book words a meaning in more than one way ("cock", "rooster"), so its own choice may stay.
    const likely = own.filter((example) => !about(example) && !glossesOf(example, latin, verb).some((gloss) => another(gloss, verb)));
    const unique = [...new Map(sure.map((example) => [example[0], example])).values()];
    return (unique.length >= 2 ? unique : [...unique, ...likely]).slice(0, 5);
  }

  const pages = data.entries.flatMap(([latin, script, pos, gloss, uses, , audio, id], at) => {
    if (!id || decisions[id]?.v !== "brahui") return [];
    const senses = sensesOf(gloss);
    const verb = pos.startsWith("v");

    const own = (detail[id.replace(/^w-/, "")]?.ex ?? []) as Example[];
    const examples = sentencesFor(own, latin, verb, senses).map(show);

    const words = checked.get(at) ?? senses.flatMap((sense) => {
      const guess = urdu.get(`${sense}|${latin}`) ?? urdu.get(`${sense}|`);
      return guess ? [guess[0]] : [];
    });

    // One verb can be listed under several meanings; the fullest list is the one to show.
    const known = senses.map((sense) => data.verbs[`${at}|${sense}`] ?? {}).sort((a, b) => Object.keys(b).length - Object.keys(a).length)[0] ?? {};
    const forms = verb ? PEOPLE.map(([tag, who, is]) => {
      const row: VerbRow = { who };
      if (known[`PST.${tag}`]) row.past = known[`PST.${tag}`];
      if (known[`PRS.${tag}`]) row.present = known[`PRS.${tag}`];
      const close = data.little[is];
      if (known.CVB && close) row.now = [`${known.CVB[0]} ${close[0]}`, `${known.CVB[1]} ${close[1]}`];
      return row;
    }).filter((row) => row.past || row.present || row.now) : [];

    const phrases = data.sayings.flatMap(([, english, inUrdu, brahui]) => {
      const said = brahui.find(([text]) => text.split(" ").includes(latin));
      const meant = senses.some((sense) => new RegExp(`\\b${withoutTo(sense).replace(/[^a-z ]/g, ".")}\\b`, "i").test(english));
      return said && meant ? [{ english, urdu: inUrdu, latin: said[0], script: said[1], audio: soundOf(said[0]) }] : [];
    });

    const page: WordPage = {
      slug: wordSlug(latin, gloss), id, latin, typed: plainLetters(latin), script, kind: KINDS[pos] ?? "word", senses, urdu: [...new Set(words)].slice(0, 5), uses, audio,
      examples, forms, ...(verb && known.IMP ? { command: known.IMP } : {}), phrases, related: [],
    };
    return [page];
  });

  const used = new Set<string>();
  /* Kas is in the glossary twice, as a noun and as a pronoun, with one meaning. The owner can
     mark both at any time, so the second says what kind it is instead of stopping the build. */
  for (const page of pages) {
    for (let at = 2, first = page.slug; used.has(page.slug); at++) page.slug = at === 2 ? `${first}-${address(page.kind)}` : `${first}-${at}`;
    used.add(page.slug);
  }

  if (!withRelated) return pages;
  /* Words that share a meaning first, then the same kind of word, then what is next to it. */
  pages.forEach((page, at) => {
    const mine = new Set(page.senses.map(withoutTo));
    const near = pages.map((other, place) => ({
      other, rank: (other.senses.some((sense) => mine.has(withoutTo(sense))) ? 0 : other.kind === page.kind ? 1000 : 2000) + Math.abs(place - at),
    })).filter(({ other }) => other !== page).sort((a, b) => a.rank - b.rank);
    page.related = near.slice(0, 8).map(({ other }) => ({ slug: other.slug, latin: other.latin, sense: other.senses[0] }));
  });
  return pages;
}
