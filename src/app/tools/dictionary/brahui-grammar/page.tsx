import type { Metadata } from "next";
import BrahuiGrammarTable from "@/components/tool/BrahuiGrammarTable";
import BrahuiLookup from "@/components/tool/BrahuiLookup";
import BrahuiPage, { BrahuiTitle, brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import { grammarRow, grammarSections, partsOfSpeech } from "@/lib/data/brahui-grammar";
import { readTranslatorData } from "@/lib/data/brahui-source";
import { keys } from "@/lib/data/brahui-grammar-voice.json";
import { buildMetadata } from "@/lib/seo/metadata";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { createTranslator } from "@/lib/tools/brahui-translate";

const PATH = "/tools/dictionary/brahui-grammar";
const description = "Brahui (Brahvi) grammar beside English: nouns, pronouns, verbs, adjectives and the other parts of speech, and every tense, in easy English letters with sound.";
export const metadata: Metadata = buildMetadata("Brahui Grammar in English: Parts of Speech & Tenses | Webutilia", description, { path: PATH, category: "Dictionary" });

const data = readTranslatorData();
const translate = createTranslator(data);
const sections = grammarSections(data, translate, keys);
const one = (english: string) => easyLetters(grammarRow(english, data, translate).brahui[0][0]);
const parts = partsOfSpeech.map(([part, use, words, id]) => ({ part, use, id, english: words.join(", "), brahui: words.map(one).join(", ") }));

const faq = [
  { question: "What is the word order in Brahui?", answer: `The verb comes last. “I eat bread” is ${one("I eat bread")}, “I bread eat”.` },
  { question: "How do you say I, you, he and we in Brahui?", answer: `I is ${one("I")}, you is ${one("you")}, he and she are ${one("he")}, we is ${one("we")}, and they is ${one("they")}.` },
  { question: "How is the past tense made in Brahui?", answer: `The verb has its own past form, and the ending says who: ${one("I ate")} is “I ate”, and ${one("they ate")} is “they ate”.` },
  { question: "How do you say “not” in Brahui?", answer: `It is inside the verb. “I eat” is ${one("I eat")}, and “I do not eat” is ${one("I do not eat")}.` },
];

export default function BrahuiGrammarPage() {
  return (
    <BrahuiPage
      path={PATH} search={<BrahuiLookup />} name="Brahui grammar" description={description} faqTitle="Common questions" faq={faq}
      about={{ "@type": "LearningResource", name: "Brahui grammar beside English", description, learningResourceType: "Grammar reference", teaches: "Brahui parts of speech and tenses", inLanguage: ["en", "brh"], isAccessibleForFree: true }}
    >
      <BrahuiTitle lead="Parts of speech and tenses, with English on the left and Brahui beside it.">Brahui grammar</BrahuiTitle>
      <nav aria-label="On this page" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {sections.map(({ id, short }) => (
          <a key={id} href={`#${id}`} className="flex min-h-11 shrink-0 items-center rounded-full bg-[var(--surface-card)] px-4 text-base font-medium text-[var(--ink-900)] hover:text-[var(--accent-700)]">{short}</a>
        ))}
      </nav>

      <section aria-labelledby="parts-title" className={brahuiCard}>
        <h2 id="parts-title" className={brahuiHeading}>The parts of speech</h2>
        <table className="mt-3 w-full table-fixed border-separate border-spacing-y-1 text-left text-base">
          <thead className="text-sm text-[var(--muted-foreground)]"><tr><th scope="col" className="w-1/2 px-3 py-1 font-medium">English</th><th scope="col" className="px-3 py-1 font-medium">Brahui</th></tr></thead>
          <tbody>
            {parts.map((row) => (
              <tr key={row.part} className="bg-[var(--surface-panel)] align-top">
                <th scope="row" className="rounded-l-[var(--radius-sm)] px-3 py-2 font-normal text-[var(--ink-900)]">
                  <a href={`#${row.id}`} className="font-semibold text-[var(--accent-700)] underline underline-offset-2">{row.part}</a>
                  <span className="block text-sm text-[var(--muted-foreground)]">{row.use}</span>
                  {row.english}
                </th>
                <td lang="brh" className="rounded-r-[var(--radius-sm)] px-3 py-2 align-bottom font-semibold text-[var(--ink-900)]">{row.brahui}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="max-w-3xl px-1 text-base leading-7 text-[var(--muted-foreground)]">
        <b className="text-[var(--accent-700)]">*</b> Made with the regular endings or taken from one paper, and not checked by a Brahui speaker yet. The other forms come from Brahui texts, grammar books and the dictionary, or from a Brahui speaker.
      </p>

      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className={`${brahuiCard} scroll-mt-24`}>
          <h2 id={`${section.id}-title`} className={brahuiHeading}>{section.title}</h2>
          <p className="mt-1 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">{section.lead}</p>
          <div className={`mt-4 grid items-start gap-x-8 lg:grid-cols-2 ${section.tables[0].more ? "gap-y-2" : "gap-y-7"}`}>
            {section.tables.map((table) => table.more ? (
              <details key={table.title} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-[var(--radius-sm)] bg-[var(--surface-panel)] px-4 text-lg font-semibold text-[var(--ink-900)] [&::-webkit-details-marker]:hidden">
                  <span>{table.title} <span lang="brh" className="font-normal text-[var(--muted-foreground)]">{easyLetters(table.rows[0].brahui[0][0])}</span></span>
                  <span aria-hidden="true" className="text-xl font-normal text-[var(--muted-foreground)] group-open:rotate-45">+</span>
                </summary>
                <BrahuiGrammarTable table={table} named={false} />
              </details>
            ) : <BrahuiGrammarTable key={table.title} table={table} />)}
          </div>
        </section>
      ))}
      <p className="max-w-3xl px-1 text-sm leading-6 text-[var(--muted-foreground)]">The sound is an <BrahuiVoiceCredit /></p>
      <BrahuiRowSounds />
    </BrahuiPage>
  );
}
