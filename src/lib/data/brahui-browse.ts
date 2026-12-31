/*
  The dictionary as rows: what its search reads, and the A to Z shows. The same entries as the translator's,
  less the grammar codes the source book lists beside its words ("COP.PRS.3SG"), which mean nothing to a reader.
*/
import { plainLetters, type TranslatorData } from "../tools/brahui-translate.ts";
import { letterName, letterOf, type DictionaryRow } from "./brahui-address.ts";
import { KINDS, type WordPage } from "./brahui-word-pages.ts";

export * from "./brahui-address.ts";

const CODE = /[A-Z]{3,}|(^|[-.= ])[123](SG|PL)|[-=](ADJ|IDF)\b/;

/** The Urdu of each entry: what the owner checked, or else the first word for each meaning. */
export function urduOf(data: Pick<TranslatorData, "checked" | "urdu">) {
  const checked = new Map(data.checked);
  const urdu = new Map(data.urdu.map(([sense, words, headword]) => [`${sense}|${headword}`, words]));
  return (entry: number, latin: string, senses: string[]) => [...new Set(checked.get(entry) ?? senses.flatMap((sense) => (urdu.get(`${sense}|${latin}`) ?? urdu.get(`${sense}|`))?.slice(0, 1) ?? []))];
}

export function dictionaryRows(data: TranslatorData, pages: Array<Pick<WordPage, "id" | "slug">>): DictionaryRow[] {
  const slugs = new Map(pages.map((page) => [page.id, page.slug]));
  const inUrdu = urduOf(data);
  const seen = new Set<string>();
  const used = new Set<string>();
  const rows = data.entries.flatMap(([latin, script, pos, gloss, uses, , audio, id], entry): Array<DictionaryRow> => {
    const twice = `${latin}|${gloss}`;
    if (CODE.test(gloss) || !/^\p{L}/u.test(latin) || seen.has(twice)) return [];
    seen.add(twice);
    let at = slugs.get(id) ?? "";
    if (!at) {
      const first = id || `o-${plainLetters(latin).replace(/[^a-z0-9]+/g, "-")}`;
      at = `#${first}`;
      for (let more = 2; used.has(at); more++) at = `#${first}-${more}`;
      used.add(at);
    }
    const senses = gloss.split(/[;,]/).map((sense) => sense.trim()).filter(Boolean);
    return [[latin, script, KINDS[pos] ?? "", senses.join(", "), inUrdu(entry, latin, senses).slice(0, 3).join("، "), uses, audio, at]];
  });
  const key = (row: DictionaryRow) => plainLetters(row[0]);
  return rows.map((row) => [key(row), row] as const).sort(([a, x], [b, y]) => (a < b ? -1 : a > b ? 1 : y[5] - x[5])).map(([, row]) => row);
}

export function byLetter(rows: DictionaryRow[]): Array<{ letter: string; rows: DictionaryRow[] }> {
  const groups = new Map<string, DictionaryRow[]>();
  for (const row of rows) {
    const letter = letterOf(row[0]);
    groups.set(letter, [...(groups.get(letter) ?? []), row]);
  }
  return [...groups].sort(([a], [b]) => letterName(a).localeCompare(letterName(b))).map(([letter, list]) => ({ letter, rows: list }));
}
