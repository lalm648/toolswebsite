/*
  The same meaning in other languages, found through the English meaning of a
  Brahui word. Built by brahui-studio/build_languages.mjs, which uses the same
  rules below, so the page and the file cannot disagree about what matches.
*/
export type LanguageData = {
  languages: Array<{ name: string; code: string; rtl?: boolean; dravidian?: boolean }>;
  /** "n|water" → for each language, in order, its forms with how they sound. */
  meanings: Record<string, Array<Array<[form: string, sound: string]>>>;
  /** English words with two meanings, and the only headwords each entry is for. */
  only: Record<string, string[]>;
};
type Word = { latin: string; english: string; pos: string; sense: string };
export type OtherLanguages = {
  meaning: string;
  rows: Array<{ name: string; code: string; rtl: boolean; dravidian: boolean; forms: Array<[form: string, sound: string]> }>;
};

/** The glossary's labels, "vt." or "int. adv.", as one plain class. */
export function wordClass(pos: string): string {
  const label = pos.replace(/^(int|pred)\.? /, "");
  if (/^v/.test(label)) return "v";
  if (/^a\./.test(label)) return "a";
  return ({ "n.": "n", "adv.": "adv", "num.": "num", "pron.": "pron", "conj.": "conj", "postp.": "p", "prep.": "p" } as Record<string, string>)[label] ?? "";
}

export function meaningKey(data: Pick<LanguageData, "meanings" | "only">, sense: string, pos: string, latin: string): string | null {
  // "light (in weight)" says it is not the plain word, so it is not matched as one.
  if (/[()]/.test(sense)) return null;
  const text = sense.replace(/[.!?]/g, "").trim().toLowerCase();
  const name = text.replace(/^to /, "");
  if (Object.hasOwn(data.only, name) && !data.only[name].includes(latin)) return null;
  const has = (kind: string) => Object.hasOwn(data.meanings, `${kind}|${name}`);
  if (pos) return has(wordClass(pos)) ? `${wordClass(pos)}|${name}` : null;
  /* Hand-added words carry no class. "To" marks a verb; otherwise only one class may fit. */
  const fits = (text === name ? ["n", "a", "adv", "num", "pron", "conj", "p"] : ["v"]).filter(has);
  return fits.length === 1 ? `${fits[0]}|${name}` : null;
}

/** The list for a word's best match, or null when neither source has that meaning. */
export function otherLanguages(data: LanguageData, matches: Word[]): OtherLanguages | null {
  for (const { latin, english, pos, sense } of matches) {
    for (const meaning of sense ? [sense] : english.split(/[;,]/)) {
      const key = meaningKey(data, meaning, pos, latin);
      if (!key) continue;
      const rows = data.languages.map(({ name, code, rtl = false, dravidian = false }, at) => ({ name, code, rtl, dravidian, forms: data.meanings[key][at] }));
      return { meaning: meaning.trim(), rows: rows.filter((row) => row.forms.length) };
    }
  }
  return null;
}
