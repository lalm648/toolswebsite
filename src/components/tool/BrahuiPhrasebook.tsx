/*
  A plain table of everyday words, in the page's own HTML.

  The first words a learner wants, on the phrases page. Every row is looked up in the dictionary at build: a word that is
  not there stops the build instead of being typed in.
*/
import Link from "next/link";
import type { WordPage } from "@/lib/data/brahui-word-pages";
import { resolveEverydayWords } from "@/lib/data/brahui-first-words";
import { easyLetters } from "@/lib/tools/brahui-easy";
import type { TranslatorData } from "@/lib/tools/brahui-translate";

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
