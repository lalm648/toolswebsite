import type { Metadata } from "next";
import Link from "next/link";
import BrahuiPage, { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiSound from "@/components/tool/BrahuiSound";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import BrahuiPhrasebook from "@/components/tool/BrahuiPhrasebook";
import { readTranslatorData, readWordPages } from "@/lib/data/brahui-source";
import { phraseGroups } from "@/lib/data/brahui-topics";
import { buildMetadata } from "@/lib/seo/metadata";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { sayingKey } from "@/lib/tools/brahui-translate";

const PATH = "/tools/dictionary/brahui-phrases";
const description = "Everyday Brahui (Brahvi) words and phrases with Urdu and English meaning: hello, how are you, thank you, family, home, and numbers from 1 to 100.";
export const metadata: Metadata = buildMetadata("Brahui Language Words, Phrases & Numbers in Urdu | Webutilia", description, { path: PATH, category: "Dictionary" });

const data = readTranslatorData();
const groups = phraseGroups(data, (text) => sayingKey(text, "en"));
const counted = [...Array.from({ length: 20 }, (_, index) => index + 1), 30, 40, 50, 60, 70, 80, 90, 100].map((value) => {
  const found = data.numbers[value];
  if (!found) throw new Error(`No Brahui number for ${value}`);
  return { value, latin: easyLetters(found[0]), script: found[1] };
});
const said = (english: string) => groups.flatMap((group) => group.rows).find((row) => row.typed === english)!.brahui.map(([latin]) => easyLetters(latin)).join(" or ");

const faq = [
  { question: "How do you say hello in Brahui?", answer: `Hello is ${said("hello")}. The answer is ${said("and upon you peace")}.` },
  { question: "How do you say “how are you” in Brahui?", answer: `${said("how are you")}. You can answer ${said("I am fine")}, “I am fine”.` },
  { question: "How do you say thank you in Brahui?", answer: `${said("thank you")}.` },
  { question: "How do you say “I love you” in Brahui?", answer: `${said("I love you")}.` },
  { question: "How do you count in Brahui?", answer: `${counted.slice(0, 10).map(({ value, latin }) => `${value} ${latin}`).join(", ")}. Thirty-nine is ${easyLetters(data.numbers[39][0])}, “thirty and nine”.` },
];

export default function BrahuiPhrasesPage() {
  return (
    <BrahuiPage
      path={PATH} name="Brahui phrases and numbers" description={description} faqTitle="Common questions" faq={faq}
      about={{ "@type": "LearningResource", name: "Brahui phrases and numbers", description, learningResourceType: "Phrase list", teaches: "Everyday Brahui phrases, words and numbers", inLanguage: ["en", "ur", "brh"], isAccessibleForFree: true }}
    >
      <header className="space-y-3 pt-2">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-3xl">Brahui language words, phrases and numbers</h1>
        <p className="max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
          The phrases were settled with a Brahui speaker. Each has its meaning in English and Urdu. The sound is an <BrahuiVoiceCredit /> For anything else, use the{" "}
          <Link href="/tools/dictionary/brahui-translator" className="font-semibold text-[var(--accent-700)] underline underline-offset-2">Brahui translator</Link>.
        </p>
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {[...groups.map(({ id, title }) => [id, title]), ["numbers", "Numbers"], ["everyday-brahui", "First words"]].map(([id, title]) => (
            <a key={id} href={`#${id}`} className="flex min-h-11 items-center rounded-full border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 text-base font-medium text-[var(--ink-900)] hover:border-[var(--accent-500)]">{title}</a>
          ))}
        </nav>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className={`${brahuiCard} scroll-mt-24`}>
            <h2 id={`${group.id}-title`} className={brahuiHeading}>{group.title}</h2>
            <ul className="mt-2 divide-y divide-[var(--outline-soft)]">
              {group.rows.map((row) => (
                <li key={row.typed} className="flex items-center gap-2 py-3">
                  {row.audio ? <BrahuiSound small audio={row.audio} word={row.brahui[0][0]} /> : null}
                  <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] gap-x-4">
                  <b lang="brh" className="text-lg font-semibold text-[var(--ink-900)]">{row.brahui.map(([latin]) => easyLetters(latin)).join(" / ")}</b>
                  <span lang="brh" dir="rtl" className="text-xl leading-9 text-[var(--ink-900)]">{row.brahui[0][1]}</span>
                  <span className="text-base text-[var(--muted-foreground)]">{row.english}</span>
                  <span lang="ur" dir="rtl" className="text-base text-[var(--muted-foreground)]">{row.urdu}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section id="numbers" aria-labelledby="numbers-title" className={`${brahuiCard} scroll-mt-24`}>
        <h2 id="numbers-title" className={brahuiHeading}>Brahui numbers from 1 to 100</h2>
        <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {counted.map(({ value, latin, script }) => (
            <li key={value} className="rounded-[var(--radius-sm)] bg-[var(--surface-panel)] px-3 py-2">
              <span className="text-sm tabular-nums text-[var(--muted-foreground)]">{value}</span>
              <b lang="brh" className="block text-base font-semibold text-[var(--ink-900)]">{latin}</b>
              <span lang="brh" dir="rtl" className="block text-lg text-[var(--ink-900)]">{script}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
          Numbers between are joined with <i lang="brh">o</i>, “and”: 39 is <b lang="brh" className="text-[var(--ink-900)]">{easyLetters(data.numbers[39][0])}</b>. That example and the words for nine and thirty come from a 2020 paper by Behrooz Barjasteh Delforooz.
        </p>
      </section>

      <BrahuiPhrasebook data={data} pages={readWordPages()} />
      <BrahuiRowSounds />
    </BrahuiPage>
  );
}
