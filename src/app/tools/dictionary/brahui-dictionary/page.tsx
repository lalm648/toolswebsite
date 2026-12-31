import type { Metadata } from "next";
import Link from "next/link";
import BrahuiLetters from "@/components/tool/BrahuiLetters";
import BrahuiLookup from "@/components/tool/BrahuiLookup";
import BrahuiPage, { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiRows from "@/components/tool/BrahuiRows";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import BrahuiWordLinks from "@/components/tool/BrahuiWordLinks";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { byLetter, DICTIONARY_HOME } from "@/lib/data/brahui-browse";
import { readDictionaryRows, readWordPages } from "@/lib/data/brahui-source";
import { getToolBySlug } from "@/lib/data/tools";
import { toolSeoContent } from "@/lib/seo/content";
import { buildToolMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildToolMetadata("brahui-dictionary");

/*
  Until 30 December 2026 this page held the whole learning app in a frame, and all 6,599 words again below it:
  3.4 MB for one look at a word. Now it is a search box. The words are on the pages of their letters.
*/
const tool = getToolBySlug("brahui-dictionary")!;
const content = toolSeoContent["brahui-dictionary"];
const rows = readDictionaryRows();
const letters = byLetter(rows).map(({ letter }) => letter);
/* The words the texts use most, among those a speaker has confirmed. Uses are counted by spelling, and kar is far more often "do" than "deaf". */
const common = rows.filter((row) => !row[7].startsWith("#") && row[7] !== "kar-deaf").sort((a, b) => b[5] - a[5]).slice(0, 40);

export default function BrahuiDictionaryPage() {
  return (
    <BrahuiPage
      path={tool.href} name={tool.title} description={tool.description} faqTitle="Questions about the Brahui dictionary" faq={content.faq}
      about={{
        "@type": "DefinedTermSet", name: "Brahui Dictionary", description: tool.description, inLanguage: ["brh", "en", "ur"], isAccessibleForFree: true,
        hasDefinedTerm: common.map(([latin, script, , meaning, , , , slug]) => ({ "@type": "DefinedTerm", "@id": `https://www.webutilia.com${DICTIONARY_HOME}/${slug}#term`, name: easyLetters(latin), alternateName: [script, latin], description: meaning, inLanguage: "brh" })),
      }}
    >
      <header className="mx-auto max-w-4xl space-y-4 pt-2 sm:pt-6">
        <div className="space-y-1 sm:text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-4xl">Brahui Dictionary</h1>
          <p className="text-base leading-7 text-[var(--muted-foreground)] sm:text-lg">6,599 words in English, Urdu and Brahui, with sound and sentences</p>
        </div>
        <BrahuiLookup main />
      </header>

      <section aria-labelledby="letters" className="space-y-3">
        <h2 id="letters" className={brahuiHeading}>Brahui words A to Z</h2>
        <BrahuiLetters letters={letters} />
      </section>

      <section aria-labelledby="common" className={brahuiCard}>
        <h2 id="common" className={brahuiHeading}>Common Brahui words</h2>
        <BrahuiRows rows={common} label="Common Brahui words" className="brahui-rows-shown mt-3 grid lg:grid-cols-2 lg:gap-x-10" />
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <a href="/brahui/index.html#learn" className={`${brahuiCard} block transition-colors hover:border-[var(--accent-500)]`}>
          <h2 className={brahuiHeading}>Learn Brahui</h2>
          <p className="mt-2 text-base leading-7 text-[var(--muted-foreground)]">Lessons, flashcards and practice, starting with the words used most. You can install it on your phone and use it without internet.</p>
          <span className="mt-3 block text-base font-semibold text-[var(--accent-700)]">Open the learning app →</span>
        </a>
        <Link href="/tools/dictionary/brahui-translator" className={`${brahuiCard} block transition-colors hover:border-[var(--accent-500)]`}>
          <h2 className={brahuiHeading}>Translate a sentence</h2>
          <p className="mt-2 text-base leading-7 text-[var(--muted-foreground)]">Write English or Urdu and get Brahui in both scripts, with the sound of the whole sentence.</p>
          <span className="mt-3 block text-base font-semibold text-[var(--accent-700)]">Open the translator →</span>
        </Link>
      </div>

      <BrahuiWordLinks pages={readWordPages()} />

      <section aria-labelledby="about" className={brahuiCard}>
        <h2 id="about" className={brahuiHeading}>About this dictionary</h2>
        <div className="mt-3 max-w-3xl space-y-3 text-base leading-7 text-[var(--muted-foreground)]">
          {content.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>
            The words are from Ali &amp; Kobayashi (2024), <em>Brahui Texts</em>, ILCAA Asian and African Lexicon 66 (CC BY 4.0), from Denys Bray’s dictionary of 1934, and from a Brahui speaker. The sound is an <BrahuiVoiceCredit />
          </p>
        </div>
      </section>
      <BrahuiRowSounds />
    </BrahuiPage>
  );
}
