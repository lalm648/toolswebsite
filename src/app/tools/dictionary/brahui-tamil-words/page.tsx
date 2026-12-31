import type { Metadata } from "next";
import Link from "next/link";
import BrahuiPage, { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import BrahuiTamilFinder from "@/components/tool/BrahuiTamilFinder";
import { readTranslatorData } from "@/lib/data/brahui-source";
import tamil from "@/lib/data/brahui-tamil.json";
import { relatedRows, tamilRows, type TamilRow } from "@/lib/data/brahui-tamil";
import { buildMetadata } from "@/lib/seo/metadata";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { plainLatin } from "@/lib/tools/brahui-plain";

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

/* One string for each letter, for the reasons given in BrahuiWordIndex. */
const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isolate = (value: string) => `\u2068${escapeHtml(value)}\u2069`;
const head = ({ latin, audio }: TamilRow) => `${audio ? `<button type="button" data-say="${audio}" aria-label="Listen to ${escapeHtml(easyLetters(latin))}"></button> ` : ""}<b lang="brh" data-b="${escapeHtml(latin)}">${escapeHtml(easyLetters(latin))}</b>`;
const line = (row: TamilRow) => `<p>${head(row)} ${isolate(row.script)} <i lang="ta">${row.tamil}</i> ${row.sound} — ${escapeHtml(row.english)}${row.urdu ? ` ${isolate(row.urdu)}` : ""}</p>`;

const listClass = "text-base leading-7 text-[var(--muted-foreground)] [&_p]:break-inside-avoid [&_p]:border-b [&_p]:border-[var(--outline-soft)] [&_p]:py-2 [&_b]:font-bold [&_b]:text-[var(--ink-900)] [&_button]:-my-1 [&_button]:align-middle [&_i]:font-semibold [&_i]:not-italic [&_i]:text-[var(--ink-900)]";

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
      <header className="space-y-3 pt-2">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-3xl">Brahui and Tamil words</h1>
        <p className="max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
          Brahui and Tamil are both Dravidian languages. See the words they still share, or look up {about} Brahui words with their Tamil meaning. For sentences, use the{" "}
          <Link href="/tools/dictionary/brahui-translator" className="font-semibold text-[var(--accent-700)] underline underline-offset-2">Brahui translator</Link>.
        </p>
      </header>

      <BrahuiTamilFinder total={rows.length} listClass={listClass}>
        <section id="similar" aria-labelledby="similar-title" className={`${brahuiCard} scroll-mt-24`}>
          <h2 id="similar-title" className={brahuiHeading}>{`${related.length} similar words with one origin`}</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">Linguists count each pair as one old Dravidian word, even where the sounds have moved apart.</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((row) => (
              <li key={row.latin} className="grid grid-cols-2 gap-x-3 rounded-[var(--radius-sm)] bg-[var(--surface-panel)] px-4 py-3">
                <span className="col-span-2 text-base text-[var(--muted-foreground)]">{row.english} {row.urdu ? <span lang="ur" dir="rtl">{row.urdu}</span> : null}</span>
                <span className="flex items-center gap-2 text-lg">
                  <button type="button" data-say={row.audio} aria-label={`Listen to ${easyLetters(row.latin)}`} className="shrink-0" />
                  <span lang="brh"><b className="text-[var(--ink-900)]">{easyLetters(row.latin)}</b> <span dir="rtl">{row.script}</span></span>
                </span>
                <span className="self-center text-lg font-semibold text-[var(--ink-900)]"><span lang="ta">{row.tamil}</span> <span className="text-base font-normal text-[var(--muted-foreground)]">{row.sound}</span></span>
              </li>
            ))}
          </ul>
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
                <div data-lines className={`${listClass} mt-2 px-4 pb-2 lg:columns-2 lg:gap-x-10`} dangerouslySetInnerHTML={{ __html: group.map(line).join("") }} />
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
