import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrahuiLetters from "@/components/tool/BrahuiLetters";
import BrahuiLookup from "@/components/tool/BrahuiLookup";
import BrahuiPage, { brahuiCard } from "@/components/tool/BrahuiPage";
import BrahuiRows from "@/components/tool/BrahuiRows";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import { byLetter, DICTIONARY_HOME, letterName } from "@/lib/data/brahui-browse";
import { readDictionaryRows } from "@/lib/data/brahui-source";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ letter: string }> };
const groups = byLetter(readDictionaryRows());
const letters = groups.map(({ letter }) => letter);

export const dynamicParams = false;
export const generateStaticParams = () => letters.map((letter) => ({ letter }));

const some = (rows: (typeof groups)[number]["rows"]) => [...rows].filter((row) => row[5]).sort((a, b) => b[5] - a[5]).slice(0, 4).map((row) => `${easyLetters(row[0])} (${row[3].split(", ")[0]})`).join(", ");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { letter } = await params;
  const group = groups.find((one) => one.letter === letter);
  if (!group) return {};
  const name = letterName(letter);
  return buildMetadata(
    `Brahui Words Starting with ${name}: Meanings & Sound | Webutilia`,
    `${group.rows.length} Brahui words with ${name}, with English meanings, Brahui script and sound: ${some(group.rows)}.`,
    { path: `${DICTIONARY_HOME}/letter/${letter}`, category: "Dictionary" },
  );
}

export default async function BrahuiLetterPage({ params }: Props) {
  const { letter } = await params;
  const at = letters.indexOf(letter);
  if (at < 0) notFound();
  const { rows } = groups[at];
  const name = `Brahui words starting with ${letterName(letter)}`;
  const step = "flex min-h-11 items-center rounded-full border border-[var(--outline-soft)] bg-[var(--surface-card)] px-5 text-base font-semibold text-[var(--accent-700)] hover:border-[var(--accent-500)]";

  return (
    <BrahuiPage
      path={`${DICTIONARY_HOME}/letter/${letter}`} name={name} under={["Brahui Dictionary", DICTIONARY_HOME]}
      description={`${rows.length} Brahui words with ${letterName(letter)}, with their meanings.`}
      about={{ "@type": "DefinedTermSet", name, inLanguage: "brh", isAccessibleForFree: true }}
    >
      <header className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-3xl">{name}</h1>
        <BrahuiLookup />
        <BrahuiLetters letters={letters} current={letter} />
      </header>
      <section aria-label={name} className={`${brahuiCard} px-3! py-2! sm:px-5!`}>
        <p className="px-1 py-2 text-sm text-[var(--muted-foreground)]">{`${rows.length.toLocaleString("en-US")} words. A word in green has a page of its own.`}</p>
        <BrahuiRows rows={rows} label={name} className="brahui-rows-wide" />
      </section>
      <nav aria-label="Next letters" className="flex justify-between gap-3">
        {at ? <Link prefetch={false} className={step} href={`${DICTIONARY_HOME}/letter/${letters[at - 1]}`}>← {letterName(letters[at - 1])}</Link> : <span />}
        {letters[at + 1] ? <Link prefetch={false} className={step} href={`${DICTIONARY_HOME}/letter/${letters[at + 1]}`}>{letterName(letters[at + 1])} →</Link> : null}
      </nav>
      <BrahuiRowSounds />
    </BrahuiPage>
  );
}
