/*
  Links to the words that have a page of their own. Handed over as one string for the
  reason given in BrahuiRows: two hundred links as elements would be carried
  twice, once in the page and once in the data the browser reads.
*/
import { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import { easyLetters } from "@/lib/tools/brahui-easy";
import type { WordPage } from "@/lib/data/brahui-word-pages";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function BrahuiWordLinks({ pages }: { pages: WordPage[] }) {
  const items = pages
    .map((page) => `<li><a href="/tools/dictionary/brahui-dictionary/${page.slug}"><b lang="brh">${escapeHtml(easyLetters(page.latin))}</b> ${escapeHtml(page.senses[0])}</a></li>`)
    .join("");
  return (
    <section aria-labelledby="brahui-word-pages" className={brahuiCard}>
      <h2 id="brahui-word-pages" className={brahuiHeading}>Brahui words with a page of their own</h2>
      <p className="mt-2 max-w-3xl text-base leading-7 text-[var(--muted-foreground)]">
        {`${pages.length} words a Brahui speaker has confirmed as Brahui. Each page has the meaning, the sound, and sentences from Brahui texts.`}
      </p>
      <ul
        className="mt-5 columns-2 gap-x-8 text-base leading-6 text-[var(--muted-foreground)] sm:columns-3 lg:columns-4 [&_a]:block [&_a]:py-1 [&_a:hover]:underline [&_b]:text-[var(--ink-900)]"
        dangerouslySetInnerHTML={{ __html: items }}
      />
    </section>
  );
}
