import type { Metadata } from "next";
import Link from "next/link";
import BrahuiPage, { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import BrahuiTranslatorTool from "@/components/tool/BrahuiTranslatorTool";
import { readTranslatorData, readWordPages } from "@/lib/data/brahui-source";
import { phraseGroups } from "@/lib/data/brahui-topics";
import { getToolBySlug } from "@/lib/data/tools";
import { toolSeoContent } from "@/lib/seo/content";
import { buildToolMetadata } from "@/lib/seo/metadata";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { sayingKey } from "@/lib/tools/brahui-translate";

export const metadata: Metadata = buildToolMetadata("brahui-translator");

const tool = getToolBySlug("brahui-translator")!;
const content = toolSeoContent["brahui-translator"];
const phrases = phraseGroups(readTranslatorData(), (text) => sayingKey(text, "en"));
/* Everyday words that have a page of their own to go to. */
const pages = new Map(readWordPages().map((page) => [page.slug, page]));
const popular = ["bava-father", "yar-friend", "mehr-love", "khuash-happy", "juan-good", "bhallun-big", "cha-tea", "nimik-salt", "kuchak-dog", "drakht-tree", "shar-city", "kotav-room", "karem-work", "sob-morning", "sham-evening", "badsha-king"].map((slug) => {
  const page = pages.get(slug);
  if (!page) throw new Error(`No Brahui word page: ${slug}`);
  return { english: page.senses[0], page };
});

export default function BrahuiTranslatorPage() {
  return (
    <BrahuiPage
      path={tool.href}
      name={tool.title}
      description={tool.description}
      faqTitle="Questions about the Brahui translator"
      faq={content.faq}
      about={{
        "@type": "WebApplication", name: "Brahui Translator", applicationCategory: "EducationalApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript",
        description: tool.description, inLanguage: ["en", "ur", "brh"], isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        featureList: ["English to Brahui", "Urdu to Brahui", "Brahui to English and Urdu", "Latin letters and Urdu script", "Word recordings", "Phrases by subject", "Saved translations"],
      }}
    >
      <BrahuiTranslatorTool
        phrases={phrases}
        heading={<h1 className="text-xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-2xl">Brahui Translator</h1>}
      />

      <section aria-labelledby="popular" className="space-y-3 pt-2">
        <h2 id="popular" className={brahuiHeading}>Common words in Brahui</h2>
        <ul className="flex flex-wrap gap-2">
          {popular.map(({ english, page }) => (
            <li key={page.slug}>
              <Link prefetch={false} href={`/tools/dictionary/brahui-dictionary/${page.slug}`} className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 text-base text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent-500)]">
                {english} <b lang="brh" className="font-semibold text-[var(--ink-900)]">{easyLetters(page.latin)}</b>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about" className={brahuiCard}>
        <h2 id="about" className={brahuiHeading}>English to Brahui, Urdu to Brahui, and back</h2>
        <div className="mt-3 max-w-3xl space-y-3 text-base leading-7 text-[var(--muted-foreground)]">
          {content.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>The sound of a word is an <BrahuiVoiceCredit /></p>
        </div>
      </section>
    </BrahuiPage>
  );
}
