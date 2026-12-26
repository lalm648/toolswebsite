/*
  A plain table of everyday words, in the page's own HTML.

  The translator needs a keypress before it shows anything, so without this the
  page would hold no Brahui at all for a reader who is only looking, or for a
  search engine. Every row is looked up in the dictionary at build: a word that is
  not there stops the build instead of being typed in.
*/
import Link from "next/link";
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

export default function BrahuiPhrasebook({ data }: { data: TranslatorData }) {
  return (
    <section aria-labelledby="everyday-brahui" className="rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-5 shadow-[var(--shadow-soft)] sm:p-7">
      <h2 id="everyday-brahui" className="text-2xl font-bold tracking-[-0.025em] text-[var(--ink-900)] sm:text-3xl">Everyday Brahui words in English and Urdu</h2>
      <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
        A short list to start with. The{" "}
        <Link href="/tools/dictionary/brahui-dictionary" className="font-semibold text-[var(--accent-700)] underline underline-offset-2">Brahui dictionary</Link>{" "}
        has every word, with example sentences and practice.
      </p>
      <p lang="ur" dir="rtl" className="mt-4 max-w-3xl text-lg leading-10 text-[var(--ink-900)]">
        اردو سے براہوی ترجمہ: اوپر کے خانے میں اردو لفظ یا جملہ لکھیں اور براہوی لفظ لاطینی اور اردو رسم الخط میں دیکھیں۔ براہوی سے اردو ترجمہ بھی ممکن ہے۔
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
                  <td className="py-2 pr-3 font-semibold" lang="brh">{row.latin}</td>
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
