/*
  Brahui translation by lookup, not by guesswork.

  There is no reliable machine translator for Brahui, so this does the two things
  that can be done truthfully: give the dictionary's word for each word, and show
  real published sentences that use the same words. A sentence therefore comes back
  word by word, in the order it was typed, and the interface says so.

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
  urdu: Array<[sense: string, urdu: string[], headword: string]>;
};
export type Direction = "en" | "ur" | "brh";
export type Match = {
  latin: string; script: string; english: string; urdu: string; note: string;
  borrowedFrom: string; audio: string; id: string;
};
export type WordResult = { source: string; matches: Match[] };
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

const senses = (gloss: string) =>
  gloss.split(/[;,]/).map((sense) => sense.replace(/\(.*?\)/g, "").replace(/[.!?]/g, "").trim().toLowerCase()).filter(Boolean);
const withoutTo = (sense: string) => sense.replace(/^to /, "");

const IRREGULAR: Record<string, string> = Object.fromEntries(
  ("went gone:go came:come ate eaten:eat drank drunk:drink saw seen:see said:say gave given:give took taken:take did done does:do made:make " +
    "sat:sit slept:sleep ran:run fell fallen:fall brought:bring knew known:know thought:think wrote written:write heard:hear stood:stand " +
    "left:leave killed:kill died dying:die told:tell bought:buy sold:sell broke broken:break wept:weep threw:throw children:child men:man " +
    "women:woman wives:wife feet:foot teeth:tooth mice:mouse lice:louse leaves:leaf knives:knife were:are an:a him:her")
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
const ENGLISH_SKIP = new Set(["a", "an", "the", "of", "to", "do", "does", "did", "please"]);

const URDU_LITTLE: Record<string, string> = {
  میرا: "my", میری: "my", میرے: "my", مجھے: "me", ہمارا: "our", ہماری: "our", ہمارے: "our", ہمیں: "us",
  تمہارا: "your", تمہاری: "your", تمہارے: "your", ہوں: "am", ہے: "is", ہیں: "are", تھا: "was", تھی: "was",
};
const URDU_SKIP = new Set(["کا", "کی", "کے", "کو", "نے", "سے", "پر", "میں", "رہا", "رہی", "رہے"].map(urduKey));
function urduForms(word: string): string[] {
  const out = [word];
  if (word.length > 3) {
    if (/ے$|ی$/.test(word)) out.push(`${word.slice(0, -1)}ا`);
    if (/وں$/.test(word)) out.push(word.slice(0, -2), `${word.slice(0, -2)}ا`, `${word.slice(0, -2)}ی`);
    if (/یاں$/.test(word)) out.push(word.slice(0, -2));
    if (/یں$/.test(word)) out.push(word.slice(0, -2));
    /* کھاتا، کھاتی، کھاتے → کھانا */
    if (/ت[ایے]$/.test(word)) out.push(`${word.slice(0, -2)}نا`);
  }
  return out;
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
      if (withoutTo(sense) !== sense) push(byEnglish, withoutTo(sense), { entry, place });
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
    borrowedFrom: entry[5], audio: entry[6], id: entry[7],
  });
  /* Brahui's own word first, then the entry whose main meaning this is, then the
     one the source texts use most. */
  const rank = (hits: Hit[]) => {
    const best = new Map<TranslatorEntry, number>();
    for (const { entry, place } of hits) best.set(entry, Math.min(place, best.get(entry) ?? 99));
    return [...best].sort(([a, x], [b, y]) => Number(!!a[5]) - Number(!!b[5]) || x - y || b[4] - a[4])
      .slice(0, 6).map(([entry]) => toMatch(entry));
  };
  const little = (word: string): Match[] => {
    const found = data.little[word];
    return found ? [{ latin: found[0], script: found[1], english: word, urdu: "", note: "", borrowedFrom: "", audio: "", id: "" }] : [];
  };

  function english(chunk: string): Match[] {
    for (const form of chunk.includes(" ") ? [chunk] : englishForms(chunk)) {
      const found = little(form);
      if (found.length) return found;
      const hits = byEnglish.get(form);
      if (hits) return rank(hits);
    }
    return [];
  }
  function urdu(chunk: string): Match[] {
    const own = URDU_LITTLE[chunk];
    if (own) return little(own);
    for (const form of chunk.includes(" ") ? [chunk] : urduForms(chunk)) {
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
        note, borrowedFrom: "", audio: "", id: "",
      }));
    /* Length is meaning in Brahui: kaná is "my", kána is "we go". So whatever is
       spelled exactly as typed comes first, headword or not. */
    return [...matches, ...forms]
      .sort((a, b) => Number(b.latin.toLowerCase() === exact) - Number(a.latin.toLowerCase() === exact)).slice(0, 6);
  }

  function translate(text: string, direction: Direction): Translation {
    const clean = text.replace(/[.,!?;:"“”()۔،؟؛]/g, " ").replace(/\s+/g, " ").trim();
    if (!clean) return { words: [], missing: [], phrases: [] };
    const normal = direction === "en" ? clean.toLowerCase().replace(/[’']s\b/g, "") : direction === "ur" ? urduKey(clean) : clean;
    const tokens = normal.split(" ").slice(0, 60);
    const look = direction === "en" ? english : direction === "ur" ? urdu : brahui;
    const words: WordResult[] = [];
    const missing: string[] = [];
    for (let at = 0; at < tokens.length;) {
      let size = Math.min(5, tokens.length - at);
      let matches: Match[] = [];
      for (; size > 0; size--) {
        const chunk = tokens.slice(at, at + size).join(" ");
        /* میں is "I" at the start of a sentence and "in" after a noun. */
        const filler = size === 1 && tokens.length > 1 &&
          (direction === "en" ? ENGLISH_SKIP.has(chunk) : direction === "ur" && URDU_SKIP.has(chunk) && !(chunk === "میں" && at === 0));
        if (filler) { size = -1; break; }
        matches = look(chunk);
        if (matches.length) break;
      }
      if (size === -1) { at++; continue; }
      const step = Math.max(1, size);
      const source = tokens.slice(at, at + step).join(" ");
      const shown = direction === "en" && source === "i" ? "I" : source;
      if (!matches.length) missing.push(shown);
      words.push({ source: shown, matches });
      at += step;
    }
    return { words, missing, phrases: similar(direction, clean, words) };
  }

  const common = new Set("the a an of to in and is it that he his was for on with as i you we they she her him be are this at by from my your me not have had has said".split(" "));
  const phraseWords = data.phrases.map(([text]) => new Set((text.toLowerCase().match(/[a-z']+/g) ?? []).flatMap(englishForms)));
  const phraseBrahui = data.phrases.map(([, latin]) => new Set(latin.split(" ").map(latinKey)));
  function similar(direction: Direction, text: string, words: WordResult[]) {
    const wanted = direction === "en"
      ? (text.toLowerCase().match(/[a-z']+/g) ?? []).filter((word) => !common.has(word))
      : direction === "ur"
        ? words.flatMap((word) => word.matches.slice(0, 1).flatMap((match) => senses(match.english).slice(0, 1).map(withoutTo))).filter((word) => !common.has(word))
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
