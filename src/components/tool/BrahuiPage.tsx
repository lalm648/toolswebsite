/*
  The frame of every Brahui page, so that nothing moves from one to the next: the menu, the
  search box, the title with one line under it, then the page itself, the questions, the links
  to the other pages and the structured data. The translator has no search box above it,
  because its own box is one.
*/
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import BrahuiBar from "@/components/tool/BrahuiBar";
import { brahuiPages } from "@/lib/data/brahui-topics";
import { siteUrl } from "@/lib/seo/metadata";
import "./brahui.css";

const DICTIONARY = "/tools/dictionary";
export const brahuiCard = "brahui-card p-5 sm:p-7";
export const brahuiHeading = "text-xl font-bold tracking-[-0.02em] text-[var(--ink-900)] sm:text-2xl";

/* The turquoise top of a page: the menu, where the page stands, and its title. What follows goes in .brahui-under. */
export function BrahuiTop({ current, title, lead, path }: { current: string; title?: ReactNode; lead?: ReactNode; path?: ReactNode }) {
  return (
    <div className="brahui-top">
      <Container className="space-y-4">
        <BrahuiBar current={current} />
        {path}
        {title ? <header className="space-y-1.5"><h1>{title}</h1>{lead ? <p className="max-w-3xl text-base leading-7">{lead}</p> : null}</header> : null}
      </Container>
    </div>
  );
}

/* A title lower on the page, for a page that gives none to BrahuiPage. */
export function BrahuiTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="space-y-1 pt-1">
      <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink-900)] sm:text-3xl">{children}</h1>
      {lead ? <p className="max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">{lead}</p> : null}
    </header>
  );
}

/* Where a page inside the dictionary stands. */
export function BrahuiPath({ steps, here }: { steps: Array<[name: string, path: string]>; here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
      {steps.map(([name, path]) => <Fragment key={path}><Link prefetch={false} href={path} className="hover:text-[var(--accent-700)]">{name}</Link><span aria-hidden="true">›</span></Fragment>)}
      <span className="font-medium text-[var(--ink-900)]">{here}</span>
    </nav>
  );
}

export function BrahuiPageLinks({ current }: { current?: string }) {
  return (
    <nav aria-label="Brahui pages" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {brahuiPages.filter((page) => page.href !== current).map((page) => (
        <Link key={page.href} href={page.href} className="brahui-card brahui-press px-4 py-3">
          <span className="block text-base font-semibold text-[var(--accent-700)]">{page.label}</span>
          <span dir="auto" className="block text-left text-sm leading-6 text-[var(--muted-foreground)]">{page.about}</span>
        </Link>
      ))}
    </nav>
  );
}

type BrahuiPageProps = {
  path: string;
  /* The title at the top of the page, and the one line under it. */
  title?: ReactNode;
  lead?: ReactNode;
  /* The search box, in the same place on every page that has one. */
  search?: ReactNode;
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

export default function BrahuiPage({ path, title, lead, search, name, description, language = "en", faqTitle, faq = [], under, about, children }: BrahuiPageProps) {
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
    <section className="brahui">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <BrahuiTop current={path} title={title} lead={lead} path={under ? <BrahuiPath steps={[under]} here={name} /> : null} />
      <Container className="brahui-under brahui-rise space-y-8">
        {search}
        {children}

        {faq.length ? <section aria-labelledby="questions" lang={language} dir={language === "ur" ? "rtl" : undefined} className={brahuiCard}>
          <h2 id="questions" className={brahuiHeading}>{faqTitle}</h2>
          <div className="mt-4 space-y-2">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-[var(--radius-md)] bg-[var(--surface-panel)] px-4">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 text-base font-semibold text-[var(--ink-900)] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-xl font-normal text-[var(--accent-700)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`max-w-3xl pb-4 text-base text-[var(--muted-foreground)] ${language === "ur" ? "leading-9" : "leading-7"}`}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section> : null}

        <BrahuiPageLinks current={path} />

        {under ? null : <BrahuiPath steps={[["Home", "/"], ["Dictionary & Language Tools", DICTIONARY]]} here={name} />}
      </Container>
    </section>
  );
}
