/*
  A plain table of everyday words, in the page's own HTML.

  The first words a learner wants, on the phrases page. Every row is looked up in the dictionary at build: a word that is
  not there stops the build instead of being typed in.
*/
import Link from "next/link";
import type { WordPage } from "@/lib/data/brahui-word-pages";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { urduForMeaning, type TranslatorData } from "@/lib/tools/brahui-translate";

export const everydayWords: Array<[heading: string, words: string[]]> = [
  ["Family", ["mother:lumma", "father:báva", "brother:ílum", "sister:íŕ", "son:maļ", "daughter:masiŕ", "husband:ariģ", "grandmother:balla", "grandfather:píra", "child:cuná"]],
  ["Body", ["head:káŧum", "eye:xan", "ear:xaf", "nose:bámus", "mouth:bá", "tongue:duví", "hand:dú", "knee:gođ", "heart:ust", "blood:ditar"]],
  ["Food and water", ["water:dír", "bread:iraģ", "meat:sú", "wheat:xolum", "milk:páļ", "fish:mací", "sweet:hanen", "bitter:xaren"]],
  ["Animals", ["horse:hullí", "donkey:bíş", "camel:huc", "sheep:meļ", "cat:pişşí", "wolf:xarmá", "fox:şok", "bird:cuk", "snake:dúşa"]],
  ["Nature", ["sun:de", "moon:túbe", "rain:pir", "wind:taho", "fire:xáxar", "stone:xal", "mountain:maş", "cloud:jammar"]],
  ["Time", ["today:aeno", "yesterday:daro", "tomorrow:pagga", "day:de", "night:nan", "month:tú", "now:dásá"]],
  ["Colours", ["black:maon", "white:píhun", "red:xísun", "green:xarrun", "yellow:púşkun"]],
  ["Useful words", ["yes:hao", "no:áxá", "what:ant", "who:der", "where:aráŕe", "when:arátam", "why:antae", "good:juán", "name:pin", "house:urá"]],
];

export function resolveEverydayWords(data: TranslatorData) {
  const urdu = new Map(data.urdu.map(([sense, words, headword]) => [`${sense}|${headword}`, words[0]]));
  const checked = new Map(data.checked.map(([at, words]) => [data.entries[at], words]));
  return everydayWords.map(([heading, words]) => ({
    heading,
    rows: words.map((item) => {
      const [english, latin] = item.split(":");
      const entry = data.entries.find((row) =>
        row[0] === latin && row[3].split(/[;,]/).some((sense) => sense.trim().replace(/[!?.]$/, "") === english));
      if (!entry) throw new Error(`Everyday word not in the dictionary: ${item}`);
      const guess = urdu.get(`${english}|${latin}`) ?? urdu.get(`${english}|`) ?? "";
      return { english, latin, script: entry[1], urdu: urduForMeaning(guess, checked.get(entry)) };
    }),
  }));
}

export default function BrahuiPhrasebook({ data, pages }: { data: TranslatorData; pages: WordPage[] }) {
  const addresses = new Map(pages.map((page) => [page.latin, page]));
  const linked = (latin: string, english: string) => {
    const page = addresses.get(latin);
    return page?.senses.includes(english) ? page.slug : undefined;
  };
  return (
    <section aria-labelledby="everyday-brahui" className="scroll-mt-24 rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-5 sm:p-7">
      <h2 id="everyday-brahui" className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-900)] sm:text-2xl">Everyday Brahui words in English and Urdu</h2>
      <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
        A short list to start with. A linked word has its own page, with sentences and sound. The{" "}
        <Link href="/tools/dictionary/brahui-dictionary" className="font-semibold text-[var(--accent-700)] underline underline-offset-2">Brahui dictionary</Link>{" "}
        has every word.
      </p>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {resolveEverydayWords(data).map(({ heading, rows }) => (
          <table key={heading} className="w-full self-start text-left text-base">
            <caption className="pb-2 text-left text-lg font-semibold text-[var(--ink-900)]">{heading}</caption>
            <thead className="text-sm text-[var(--muted-foreground)]">
              <tr><th scope="col" className="py-1.5 pr-3 font-medium">English</th><th scope="col" className="py-1.5 pr-3 font-medium">Urdu</th><th scope="col" className="py-1.5 pr-3 font-medium">Brahui</th><th scope="col" className="py-1.5 text-right font-medium">Script</th></tr>
            </thead>
            <tbody className="divide-y divide-[var(--outline-soft)] text-[var(--ink-900)]">
              {rows.map((row) => (
                <tr key={row.english + row.latin}>
                  <td className="py-2 pr-3">{row.english}</td>
                  <td className="py-2 pr-3" lang="ur" dir="rtl">{row.urdu}</td>
                  <td className="py-2 pr-3 font-semibold" lang="brh">{linked(row.latin, row.english) ? <Link prefetch={false} href={`/tools/dictionary/brahui-dictionary/${linked(row.latin, row.english)}`} className="text-[var(--accent-700)] underline underline-offset-2">{easyLetters(row.latin)}</Link> : easyLetters(row.latin)}</td>
                  <td className="py-2 text-lg" lang="brh" dir="rtl">{row.script}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
    </section>
  );
}
