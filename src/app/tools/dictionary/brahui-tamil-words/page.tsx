import type { Metadata } from "next";
import BrahuiPage, { BrahuiTitle, brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import BrahuiTamilFinder from "@/components/tool/BrahuiTamilFinder";
import { readTranslatorData } from "@/lib/data/brahui-source";
import tamil from "@/lib/data/brahui-tamil.json";
import { relatedRows, tamilRows, type TamilRow } from "@/lib/data/brahui-tamil";
import { buildMetadata } from "@/lib/seo/metadata";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { plainLatin } from "@/lib/tools/brahui-plain";
import { tamilRowMarkup, tamilRowsClass } from "@/lib/tools/brahui-tamil-row";

const PATH = "/tools/dictionary/brahui-tamil-words";
const data = readTranslatorData();
const related = relatedRows(data, tamil);
const rows = tamilRows(data, tamil);
const about = `${(Math.floor(rows.length / 100) * 100).toLocaleString("en")}+`;

const description = `Brahui and Tamil words side by side: ${related.length} related words that share a Dravidian origin, and ${about} Brahui words with Tamil, English and Urdu meaning and sound.`;
export const metadata: Metadata = buildMetadata("Brahui Tamil Words: Similar & Common Words List | Webutilia", description, { path: PATH, category: "Dictionary" });

const letters = new Map<string, TamilRow[]>();
for (const row of rows) {
  const letter = plainLatin(row.latin).match(/[a-z]/)?.[0].toUpperCase() ?? "#";
  letters.set(letter, [...(letters.get(letter) ?? []), row]);
}

const pair = (english: string) => {
  const row = related.find((item) => item.english === english)!;
  return `${english} is ${easyLetters(row.latin)} in Brahui and ${row.tamil} (${row.sound}) in Tamil`;
};
const faq = [
  { question: "Is Brahui related to Tamil?", answer: "Yes. Both belong to the Dravidian language family. Brahui is spoken mainly in Balochistan, far from Tamil and the other large Dravidian languages of South India, and it has taken many words from Balochi, Persian, Arabic and Urdu." },
  { question: "Which Brahui words are similar to Tamil?", answer: `${["eye", "stone", "water", "name"].map(pair).join("; ")}. The table on this page has ${related.length} such words.` },
  { question: "How many words do Brahui and Tamil share?", answer: `The DravLex study compared 100 basic meanings across Dravidian languages. ${related.length} of the pairs it puts in one family for Brahui and Tamil are shown here. There are more outside those 100 meanings, so this is not a full count.` },
  { question: "Can a Tamil speaker understand Brahui?", answer: "No. The shared words are few and their sounds have changed a great deal, so a Tamil speaker has to learn Brahui as a new language." },
];

export default function BrahuiTamilPage() {
  return (
    <BrahuiPage
      path={PATH} name="Brahui and Tamil words" description={description} faqTitle="Common questions" faq={faq}
      about={{ "@type": "LearningResource", name: "Brahui and Tamil words", description, learningResourceType: "Word list", teaches: "Brahui words with their Tamil, English and Urdu meaning", inLanguage: ["en", "brh", "ta", "ur"], isAccessibleForFree: true }}
    >
      <BrahuiTamilFinder>
        <BrahuiTitle lead={`Two Dravidian languages: the words they still share, and ${about} Brahui words with their Tamil meaning.`}>Brahui and Tamil words</BrahuiTitle>
        <section id="similar" aria-labelledby="similar-title" className={`${brahuiCard} scroll-mt-24`}>
          <h2 id="similar-title" className={brahuiHeading}>{`${related.length} similar words with one origin`}</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">Linguists count each pair as one old Dravidian word, even where the sounds have moved apart.</p>
          <ul aria-label="Similar words" className={`${tamilRowsClass} brahui-rows-shown mt-3`} dangerouslySetInnerHTML={{ __html: related.map(tamilRowMarkup).join("") }} />
        </section>

        <section id="words" aria-labelledby="words-title" className={`${brahuiCard} scroll-mt-24`}>
          <h2 id="words-title" className={brahuiHeading}>{`${rows.length.toLocaleString("en")} Brahui words in Tamil, A–Z`}</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">These are translations, so most of the pairs are not related. Tamil verbs are given as the bare stem.</p>
          <div className="mt-4 space-y-2">
            {[...letters].map(([letter, group]) => (
              <details key={letter} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-panel)] px-4 hover:border-[var(--accent-500)] [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="text-xs text-[var(--accent-700)] group-open:rotate-90">▶</span>
                  <span className="text-lg font-bold text-[var(--ink-900)]">{letter}</span>
                  <span className="text-base text-[var(--muted-foreground)]">{`${group.length} ${group.length === 1 ? "word" : "words"}`}</span>
                </summary>
                <ul data-lines aria-label={`Words with ${letter}`} className={`${tamilRowsClass} mt-1 pb-2`} dangerouslySetInnerHTML={{ __html: group.map(tamilRowMarkup).join("") }} />
              </details>
            ))}
          </div>
        </section>
      </BrahuiTamilFinder>
      <BrahuiRowSounds />

      <section aria-labelledby="sources" className={brahuiCard}>
        <h2 id="sources" className={brahuiHeading}>Where this comes from</h2>
        <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
          The similar words follow{" "}
          <a href="https://github.com/lexibank/dravlex" className="font-semibold text-[var(--accent-700)] underline underline-offset-2">DravLex</a>{" "}
          (Kolipakam and others, 2018, CC BY 4.0). The Tamil in the A–Z list was written by AI from the English meaning, and no Tamil speaker has checked it yet. The Latin letters beside it follow the Tamil spelling. The Brahui sound is an <BrahuiVoiceCredit />
        </p>
      </section>
    </BrahuiPage>
  );
}
