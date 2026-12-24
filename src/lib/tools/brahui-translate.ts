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
export type TranslatorEntry = [
  latin: string, script: string, pos: string, gloss: string, uses: number, borrowedFrom: string, audio: string, id: string,
];
export type TranslatorData = {
  entries: TranslatorEntry[];
  forms: Array<[latin: string, script: string, meaning: string, note: string]>;
  little: Record<string, [latin: string, script: string]>;
  phrases: Array<[english: string, latin: string, script: string]>;
  /** Genitives the texts write differently from the rule, keyed "word|sg" or "word|pl". */
  possessives: Record<string, [latin: string, script: string]>;
  urdu: Array<[sense: string, urdu: string[], headword: string]>;
};
export type Direction = "en" | "ur" | "brh";
export type Match = {
  latin: string; script: string; english: string; urdu: string; note: string;
  borrowedFrom: string; audio: string; id: string; pos: string;
};
/** `stop` is the mark that ends the sentence this word closes. */
export type WordResult = { source: string; matches: Match[]; stop?: string };
export type Translation = { words: WordResult[]; missing: string[]; phrases: TranslatorData["phrases"] };

const ARABIC = /[\u0600-\u06ff]/;
export const isArabicScript = (text: string) => ARABIC.test(text);

/* Letters that sound alike in Brahui collapse, because spelling is not settled:
   خلق and خلک are the same word. */
const LETTERS: Record<string, string> = {
  ق: "ک", ك: "ک", ص: "س", ث: "س", ذ: "ز", ض: "ز", ظ: "ز", ط: "ت", ح: "ہ", ه: "ہ", ھ: "ہ", ۃ: "ہ", ة: "ہ",
  ڷ: "ل", ں: "ن", آ: "ا", أ: "ا", إ: "ا", ي: "ی", ى: "ی", ے: "ی", ئ: "ی", ؤ: "و", ع: "", ء: "",
};
export function scriptKey(value: string): string {
  return [...value.normalize("NFC")]
    .filter((letter) => /[\u0621-\u064a\u0671-\u06d3]/.test(letter))
    .map((letter) => LETTERS[letter] ?? letter)
    .join("");
}
/* Urdu is spelled consistently, so only code-point variants are folded. Folding
   sounds here would merge real Urdu words. */
export function urduKey(value: string): string {
  return value.normalize("NFC").replace(/[\u064b-\u065f\u0670\u0640\u200c-\u200f]/g, "")
    .replace(/ك/g, "ک").replace(/[يى]/g, "ی").replace(/ه/g, "ہ").trim();
}
/* Lets "khal", "xal", "maash" and "mash" find what the dictionary writes with
   letters nobody has on a keyboard. */
export function latinKey(value: string): string {
  return value.normalize("NFC").toLowerCase().replace(/ʰ/g, "h").replace(/[-=.']/g, "")
    .replace(/ş/g, "sh").replace(/ź/g, "zh").replace(/ģ/g, "gh").replace(/x/g, "kh").replace(/ļ/g, "lh").replace(/c(?!h)/g, "ch")
    .replace(/ŧ/g, "t").replace(/đ/g, "d").replace(/w/g, "v")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ee/g, "i").replace(/oo/g, "u").replace(/(.)\1+/g, "$1").trim();
}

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
  /* The last letter changes shape once something follows it. */
  const stem = last === "a" ? script.replace(/ہ$/, "\u064e")
    : last === "e" ? script.replace(/ے$/, "ی")
      : last === "i" ? script.replace(/ی$/, "\u0650")
        : last === "u" ? script.replace(/و$/, "\u064f")
          : script.replace(/ں$/, "ن");
  const tail: Record<string, string> = { ná: "ن\u064eا", aná: "\u064eن\u064eا", tá: "ت\u064eا", átá: "\u064eات\u064eا", ģátá: "غ\u064eات\u064eا" };
  const doubled = (ending === "ná" && last === "n") || (ending === "tá" && last === "t");
  return [latin + ending, stem + (doubled ? "\u0651\u064eا" : tail[ending])];
}

const senses = (gloss: string) =>
  gloss.split(/[;,]/).map((sense) => sense.replace(/\(.*?\)/g, "").replace(/[.!?]/g, "").trim().toLowerCase()).filter(Boolean);
const withoutTo = (sense: string) => sense.replace(/^to /, "");

const IRREGULAR: Record<string, string> = Object.fromEntries(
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
);
function englishForms(word: string): string[] {
  const out = [word];
  if (IRREGULAR[word]) out.push(IRREGULAR[word]);
  if (/ies$/.test(word)) out.push(word.replace(/ies$/, "y"));
  if (/es$/.test(word)) out.push(word.slice(0, -2));
  if (/[^s]s$/.test(word)) out.push(word.slice(0, -1));
  for (const end of ["ing", "ed"]) {
    if (!word.endsWith(end) || word.length < end.length + 3) continue;
    const stem = word.slice(0, -end.length);
    out.push(stem, `${stem}e`, stem.replace(/(.)\1$/, "$1"), stem.replace(/i$/, "y"));
  }
  return out;
}
const ENGLISH_SKIP = new Set(["a", "an", "the", "to", "do", "does", "did", "please"]);
const IRREGULAR_PLURAL = new Set(["children", "men", "women", "wives", "feet", "teeth", "mice", "lice", "leaves", "knives"]);
/* "Some of the water" is not the water's anything. */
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
};
const COPULA = new Set(["is", "am", "are", "was", "is not", "are you", "are we"]);
const SUBJECT_COPULA = /^(?:(?:i|you|he|she|it|we|they) (?:am|are|is|was|were)|are (?:you|we))(?: not)?$/;
const QUESTION = new Set(["what", "who", "whose", "where", "when", "why", "how", "which"]);
/* Words that cannot be inside the thing owned, so "of" does not reach across them. */
const BREAK = new Set(["and", "or", "but", "if", "because", "in", "on", "at", "with", "from", "for", "by", "I", "you", "he", "she", "we", "they", "it", "not"]);

const URDU_LITTLE: Record<string, string> = {
  مجھے: "me", ہمیں: "us", اسے: "him", ہوں: "am", ہے: "is", ہیں: "are", ہو: "are you", تھا: "was", تھی: "was", "نہیں ہے": "is not", بھی: "too",
};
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

export function createTranslator(data: TranslatorData) {
  type Hit = { entry: TranslatorEntry; place: number };
  const byEnglish = new Map<string, Hit[]>();
  const byLatin = new Map<string, TranslatorEntry[]>();
  const byScript = new Map<string, TranslatorEntry[]>();
  const push = <T,>(map: Map<string, T[]>, key: string, value: T) => {
    if (!key) return;
    const list = map.get(key);
    if (list) list.push(value); else map.set(key, [value]);
  };
  for (const entry of data.entries) {
    senses(entry[3]).forEach((sense, place) => {
      push(byEnglish, sense, { entry, place });
      // "open" the adjective outranks "to open" when only "open" was typed.
      if (withoutTo(sense) !== sense) push(byEnglish, withoutTo(sense), { entry, place: place + 0.5 });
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
  const byUrdu = new Map<string, Array<{ sense: string; headword: string }>>();
  const urduOf = new Map<string, Array<{ urdu: string; headword: string }>>();
  for (const [sense, words, headword] of data.urdu) {
    for (const word of words) push(byUrdu, urduKey(word), { sense: sense.toLowerCase(), headword });
    push(urduOf, sense.toLowerCase(), { urdu: words[0], headword });
  }

  const urduFor = (entry: TranslatorEntry) => [
    ...new Set(senses(entry[3]).flatMap((sense) =>
      (urduOf.get(sense) ?? []).filter((item) => !item.headword || item.headword === entry[0]).map((item) => item.urdu))),
  ].slice(0, 3).join("، ");
  const toMatch = (entry: TranslatorEntry, note = ""): Match => ({
    latin: entry[0], script: entry[1], english: entry[3], urdu: urduFor(entry), note,
    borrowedFrom: entry[5], audio: entry[6], id: entry[7], pos: entry[2],
  });
  /* Brahui's own word first, then the entry whose main meaning this is, then the
     one the source texts use most. */
  const rank = (hits: Hit[]) => {
    const best = new Map<TranslatorEntry, number>();
    for (const { entry, place } of hits) best.set(entry, Math.min(place, best.get(entry) ?? 99));
    return [...best].sort(([a, x], [b, y]) => Number(!!a[5]) - Number(!!b[5]) || x - y || b[4] - a[4])
      .slice(0, 6).map(([entry]) => toMatch(entry));
  };
  const byName = new Map(data.entries.map((entry) => [entry[0], entry]));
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

  type Item = WordResult & { key: string; plural?: boolean; owner?: boolean; of?: boolean };
  /** The same word as an owner: brother → brother's, ílum → ílumná. */
  function owned(item: Item, mark: string): Item {
    if (item.owner) return item;
    const source = mark === "'s" ? `${item.source}${item.source.endsWith("s") && item.plural ? "'" : "'s"}` : `${item.source}${mark}`;
    const pronoun = OWNER_OF[item.key];
    if (pronoun) return { ...item, source, owner: true, matches: little(pronoun) };
    return {
      ...item, source, owner: true,
      matches: item.matches.filter((match) => !match.pos.startsWith("v")).map((match) => {
        const [latin, script] = data.possessives[`${match.latin}|${item.plural ? "pl" : "sg"}`] ?? possessiveOf(match.latin, match.script, item.plural);
        const main = match.english.split(/[;,]/)[0];
        return { ...match, latin, script, english: `${main}'s`, note: `${match.latin} (${main}) with the ending for an owner`, audio: "" };
      }),
    };
  }

  function english(chunk: string): Match[] {
    if (Object.hasOwn(ENGLISH_OWNER, chunk)) return little(ENGLISH_OWNER[chunk]);
    if (chunk === "also") return little("too");
    for (const form of chunk.includes(" ") ? [chunk] : englishForms(chunk)) {
      const found = little(form);
      if (found.length) return found;
      const hits = byEnglish.get(form);
      if (hits) return rank(hits);
    }
    return [];
  }
  function urdu(chunk: string): Match[] {
    if (chunk.includes("@")) return chunk.includes(" ") ? [] : little(chunk.slice(1).split("|")[0].replace("-", " "));
    if (Object.hasOwn(URDU_LITTLE, chunk)) return little(URDU_LITTLE[chunk]);
    const forms = chunk.includes(" ") ? [chunk] : [...urduForms(chunk), ...urduInfinitives(chunk)];
    for (const form of forms) {
      const found = byUrdu.get(form);
      if (!found) continue;
      const hits = found.flatMap(({ sense, headword }) =>
        (byEnglish.get(sense) ?? []).filter(({ entry }) => !headword || entry[0] === headword));
      if (hits.length) return rank(hits);
    }
    /* No Urdu meaning on file, but Brahui may simply use the same word. Only
       entries the source marks as borrowed count; anything else is a lookalike. */
    const key = scriptKey(chunk);
    return key.length < 3 ? [] : (byScript.get(key) ?? []).filter((entry) => entry[5])
      .slice(0, 3).map((entry) => toMatch(entry, "Same word as in Urdu"));
  }
  function brahui(chunk: string): Match[] {
    const arabic = isArabicScript(chunk);
    const key = arabic ? scriptKey(chunk) : latinKey(chunk);
    const exact = chunk.normalize("NFC").toLowerCase();
    const own = (arabic ? byScript : byLatin).get(key) ?? [];
    const matches = [...own].sort((a, b) => b[4] - a[4]).map((entry) => toMatch(entry));
    const forms = ((arabic ? formsByScript : formsByLatin).get(key) ?? [])
      .map(([latin, script, meaning, note]): Match => ({
        latin, script, english: meaning, urdu: urduOf.get(meaning)?.[0]?.urdu ?? urduOf.get(`to ${meaning}`)?.[0]?.urdu ?? "",
        note, borrowedFrom: "", audio: "", id: "", pos: "",
      }));
    /* An owner's ending the texts happen not to show with this word: xarmáná. */
    if (!matches.length && !forms.length && !arabic) {
      for (const [, stem] of [/^(.{2,})(?:gh|)ata$/, /^(.{2,})ana$/, /^(.{2,})[nt]a$/].flatMap((pattern) => key.match(pattern) ? [key.match(pattern)!] : [])) {
        const base = (byLatin.get(stem) ?? []).filter((entry) => entry[2].startsWith("n"));
        if (base.length) return base.slice(0, 3).map((entry) => ({ ...toMatch(entry, `${entry[0]} with the ending for an owner`), latin: chunk, script: "", english: `${entry[3].split(/[;,]/)[0]}'s`, audio: "" }));
      }
    }
    /* Length is meaning in Brahui: kaná is "my", kána is "we go". So whatever is
       spelled exactly as typed comes first, headword or not. */
    return [...matches, ...forms]
      .sort((a, b) => Number(b.latin.toLowerCase() === exact) - Number(a.latin.toLowerCase() === exact)).slice(0, 6);
  }

  /** "The name of my brother" → my brother's name: the owner goes first. */
  function resolveOf(items: Item[]): Item[] {
    const out = [...items];
    const stops = (item: Item) => Boolean(item.of) || COPULA.has(item.key) || BREAK.has(item.key) || QUESTION.has(item.key) || Boolean(item.matches[0]?.pos.startsWith("v"));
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
    return left.some((item) => QUESTION.has(item.key)) ? [...right, ...left, items[at]] : [...left, ...right, items[at]];
  }
  /** "You are" is us and "we are" is un, not the o of "they are". */
  function agree(items: Item[]): Item[] {
    const subject = items.find((item) => ["you", "we", "آپ", "تم", "تو", "ہم"].includes(item.key));
    return items.map((item) => item.key !== "are" || !subject ? item
      : { ...item, matches: little(["we", "ہم"].includes(subject.key) ? "are we" : "are you") });
  }

  function translate(text: string, direction: Direction): Translation {
    const words: WordResult[] = [];
    /* One sentence at a time: where "is" goes and who owns what stop at a full stop. */
    for (const [, body, mark] of text.slice(0, 2000).matchAll(/([^.!?۔؟\n]+)([.!?۔؟]*)/g)) {
      const part = sentence(body, direction);
      if (part.length) part[part.length - 1].stop = /[?؟]/.test(mark) ? "?" : mark ? "." : "";
      words.push(...part);
    }
    return { words, missing: [...new Set(words.filter((word) => !word.matches.length).map((word) => word.source))], phrases: similar(direction, text, words) };
  }

  function sentence(text: string, direction: Direction): WordResult[] {
    const clean = text.replace(/[,;:"“”()،؛]/g, " ").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    let normal = clean;
    const names = new Map(direction === "en" ? (clean.match(/(?<=\s)[A-Z][a-z]+/g) ?? []).map((name) => [name.toLowerCase(), name]) : []);
    if (direction === "en") {
      normal = clean.toLowerCase().replace(/[’`]/g, "'")
        .replace(/\b(what|who|where|how|when|why|it|that|this|he|she|there|here)'s\b/g, "$1 is")
        .replace(/\bi'm\b/g, "i am").replace(/\b(you|we|they)'re\b/g, "$1 are").replace(/\bisn't\b/g, "is not")
        .replace(/\b(?:my|your|his|her|its|our|their) own\b/g, "own")
        .replace(/s'(?= |$)/g, "s 's").replace(/(\w)'s\b/g, "$1 's");
    } else if (direction === "ur") {
      normal = urduKey(clean);
      for (const [pattern, key] of URDU_OWNER) {
        normal = normal.replace(pattern, (whole, offset: number, all: string) =>
          URDU_NOT_OWNED.has(all.slice(offset + whole.length).trim().split(" ")[0]) ? whole : `${key}|${whole.replace(/ /g, "_")}`);
      }
    }
    const tokens = normal.split(" ").slice(0, 60);
    const look = direction === "en" ? english : direction === "ur" ? urdu : brahui;
    let items: Item[] = [];
    for (let at = 0; at < tokens.length;) {
      const token = tokens[at];
      const before = items[items.length - 1];
      if (direction === "en" && token === "'s") { if (before) items[items.length - 1] = owned(before, "'s"); at++; continue; }
      if (direction === "ur" && URDU_OF.has(token)) {
        if (before && !URDU_NOT_OWNED.has(tokens[at + 1]) && !URDU_PLACE.has(before.key)) items[items.length - 1] = owned(before, ` ${token}`);
        at++; continue;
      }
      let size = Math.min(5, tokens.length - at);
      let matches: Match[] = [];
      for (; size > 0; size--) {
        /* "I am", "you are" and "are you" are single words in the dictionary (uŧ, us),
           but taken whole inside a sentence they lose the subject and the place of "is". */
        if (direction === "en" && size > 1 && tokens.length > size && SUBJECT_COPULA.test(tokens.slice(at, at + size).join(" "))) continue;
        matches = look(tokens.slice(at, at + size).join(" "));
        /* میں is "I" at the start of a sentence and "in" after a noun. */
        const filler = size === 1 && tokens.length > 1 &&
          (direction === "en" ? ENGLISH_SKIP.has(token) || token === "of" : direction === "ur" && URDU_SKIP.has(token) && !(token === "میں" && at === 0));
        if (filler) { size = -1; break; }
        if (matches.length) break;
      }
      if (size === -1) {
        if (direction === "en" && token === "of") items.push({ source: "of", key: "of", matches: [], of: true });
        at++; continue;
      }
      const step = Math.max(1, size);
      const chunk = tokens.slice(at, at + step).join(" ");
      /* A capital inside an English sentence marks a name, and names are not translated. */
      if (!matches.length && names.has(chunk)) {
        matches = [{ latin: names.get(chunk)!, script: "", english: names.get(chunk)!, urdu: "", note: "A name, kept as written", borrowedFrom: "", audio: "", id: "", pos: "name" }];
      }
      const source = direction === "en" && chunk === "i" ? "I" : direction === "ur" && chunk.startsWith("@") ? chunk.split("|")[1].replace(/_/g, " ") : chunk;
      items.push({
        source, matches,
        key: direction === "ur" ? URDU_LITTLE[chunk] ?? chunk : source === "were" ? "are" : source,
        owner: direction === "en" ? Object.hasOwn(ENGLISH_OWNER, chunk) : chunk.startsWith("@"),
        plural: direction === "en"
          ? IRREGULAR_PLURAL.has(chunk) || (/[^s]s$/.test(chunk) && !byEnglish.has(chunk))
          : direction === "ur" && /(وں|یاں|یں)$/.test(chunk) && !byUrdu.has(chunk),
      });
      at += step;
    }
    if (direction === "en") {
      /* "I see her" is not "her house": with nothing after it, she is the object. */
      items = items.map((item, index) => {
        const after = items[index + 1];
        const alone = item.key === "her" && index > 0 && !COPULA.has(items[index - 1].key) && (!after || BREAK.has(after.key) || after.of);
        return alone ? { ...item, owner: false, key: "him", matches: little("him").map((match) => ({ ...match, english: "her" })) } : item;
      });
      items = placeCopula(agree(resolveOf(items)));
    } else if (direction === "ur") items = agree(items);
    else if (items.length > 1) {
      /* e is "and" between words and "is" at the end of a sentence; o, as likewise. */
      const last = items[items.length - 1];
      const copula = [...COPULA].find((word) => data.little[word]?.[0] === last.source.toLowerCase() || data.little[word]?.[1] === last.source);
      if (copula) last.matches = [...little(copula), ...last.matches];
    }
    return items.map(({ source, matches }) => ({ source, matches }));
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
