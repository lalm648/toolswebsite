/*
  The frame of the Brahui pages that open on a tool or a table: a small path, the links
  between the pages, the questions and the structured data. The heading is the page's own,
  so the translator can stand beside its tabs instead of under a title block.
*/
import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import BrahuiBar from "@/components/tool/BrahuiBar";
import { brahuiPages } from "@/lib/data/brahui-topics";
import { siteUrl } from "@/lib/seo/metadata";

const DICTIONARY = "/tools/dictionary";
export const brahuiCard = "rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-5 sm:p-7";
export const brahuiHeading = "text-xl font-bold tracking-[-0.02em] text-[var(--ink-900)] sm:text-2xl";

export function BrahuiPageLinks({ current }: { current?: string }) {
  return (
    <nav aria-label="Brahui pages" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {brahuiPages.filter((page) => page.href !== current).map((page) => (
        <Link key={page.href} href={page.href} className="rounded-[var(--radius-md)] border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 py-3 transition-colors hover:border-[var(--accent-500)]">
          <span className="block text-base font-semibold text-[var(--accent-700)]">{page.label}</span>
          <span dir="auto" className="block text-left text-sm leading-6 text-[var(--muted-foreground)]">{page.about}</span>
        </Link>
      ))}
    </nav>
  );
}

type BrahuiPageProps = {
  path: string;
  name: string;
  description: string;
  /* The language the page is written in. */
  language?: "en" | "ur";
  faqTitle?: string;
  faq?: Array<{ question: string; answer: string }>;
  /* The page this one belongs to, between the tools and itself. */
  under?: [name: string, path: string];
  /* What the page is about, beside the page itself: the app, or the list. */
  about?: Record<string, unknown>;
  children: ReactNode;
};

export default function BrahuiPage({ path, name, description, language = "en", faqTitle, faq = [], under, about, children }: BrahuiPageProps) {
  const url = `${siteUrl}${path}`;
  const crumbs = [["Home", siteUrl], ["Dictionary & Language Tools", `${siteUrl}${DICTIONARY}`], ...(under ? [[under[0], `${siteUrl}${under[1]}`]] : []), [name, url]];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name, description, inLanguage: language,
      isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": `${siteUrl}/#organization` }, isAccessibleForFree: true,
      breadcrumb: { "@id": `${url}#breadcrumb` },
      about: { "@type": "Language", name: "Brahui", alternateName: ["Brahvi", "Brohi", "Barahui", "براہوئی", "براہوی"], identifier: "brh", sameAs: "https://en.wikipedia.org/wiki/Brahui_language" },
      ...(about ? { mainEntity: { "@id": `${url}#main` } } : {}),
    },
    ...(about ? [{ "@context": "https://schema.org", "@id": `${url}#main`, url, publisher: { "@id": `${siteUrl}/#organization` }, ...about }] : []),
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map(([label, item], at) => ({ "@type": "ListItem", position: at + 1, name: label, item })),
    },
    ...(faq.length ? [{
      "@context": "https://schema.org", "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: language,
      mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    }] : []),
  ];

  return (
    <section className="pb-6 pt-1">
      <Container className="space-y-5">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <BrahuiBar current={path} />
        {children}

        {faq.length ? <section aria-labelledby="questions" lang={language} dir={language === "ur" ? "rtl" : undefined} className={brahuiCard}>
          <h2 id="questions" className={brahuiHeading}>{faqTitle}</h2>
          <div className="mt-3 divide-y divide-[var(--outline-soft)]">
            {faq.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 text-base font-semibold text-[var(--ink-900)] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-xl font-normal text-[var(--muted-foreground)] group-open:rotate-45">+</span>
                </summary>
                <p className={`max-w-3xl pb-4 text-base text-[var(--muted-foreground)] ${language === "ur" ? "leading-9" : "leading-7"}`}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section> : null}

        <BrahuiPageLinks current={path} />

        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
          <Link href="/" className="hover:text-[var(--accent-700)]">Home</Link><span aria-hidden="true">›</span>
          <Link href={DICTIONARY} className="hover:text-[var(--accent-700)]">Dictionary &amp; Language Tools</Link><span aria-hidden="true">›</span>
          {under ? <><Link href={under[1]} className="hover:text-[var(--accent-700)]">{under[0]}</Link><span aria-hidden="true">›</span></> : null}
          <span className="font-medium text-[var(--ink-900)]">{name}</span>
        </nav>
      </Container>
    </section>
  );
}
