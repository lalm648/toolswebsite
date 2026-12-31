import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import BrahuiBar from "@/components/tool/BrahuiBar";
import BrahuiLookup from "@/components/tool/BrahuiLookup";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiSound from "@/components/tool/BrahuiSound";
import BrahuiVoiceCredit from "@/components/tool/BrahuiVoiceCredit";
import { letterName, letterOf, rowAddress } from "@/lib/data/brahui-browse";
import { readDictionaryRows, readWordPages } from "@/lib/data/brahui-source";
import { easyLetters, sayLetters } from "@/lib/tools/brahui-easy";
import { sharedLink } from "@/lib/tools/brahui-kept";
import type { WordPage, Written } from "@/lib/data/brahui-word-pages";
import { buildMetadata, siteUrl } from "@/lib/seo/metadata";

const HOME = "/tools/dictionary/brahui-dictionary";
const card = "rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-5 shadow-[var(--shadow-soft)] sm:p-7";
const heading = "text-xl font-bold tracking-[-0.02em] text-[var(--ink-900)] sm:text-2xl";
const link = "font-semibold text-[var(--accent-700)] underline underline-offset-2";

type Props = { params: Promise<{ word: string }> };

// Every page is made at build. An address that is not one of them is simply not found.
export const dynamicParams = false;
export function generateStaticParams() {
  return readWordPages().map(({ slug }) => ({ word: slug }));
}

const find = async (params: Props["params"]) => {
  const { word } = await params;
  return readWordPages().find((page) => page.slug === word);
};
const meaning = (page: WordPage) => page.senses.slice(0, 3).join(", ");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  if (!page) return {};
  const urdu = page.urdu.length ? ` In Urdu: ${page.urdu.slice(0, 2).join("، ")}.` : "";
  const count = page.examples.length;
  const offers = [count && `see it in ${count} Brahui ${count === 1 ? "sentence" : "sentences"} with English`, page.audio && "hear how it sounds"].filter(Boolean).join(", and ");
  return buildMetadata(
    `${easyLetters(page.latin)} in Brahui means “${page.senses[0]}” | Webutilia`,
    `The Brahui word ${easyLetters(page.latin)} (${page.script}) means ${meaning(page)}.${urdu}${offers ? ` ${offers[0].toUpperCase()}${offers.slice(1)}.` : ""}`,
    { path: `${HOME}/${page.slug}`, category: "Dictionary" },
  );
}

function Script({ children, className = "" }: { children: string; className?: string }) {
  return <span lang="brh-Arab" dir="rtl" className={className}>{children}</span>;
}

function Cell({ form }: { form?: Written }) {
  return (
    <td className="py-2 pr-4 align-top">
      {form ? <><b lang="brh" className="block font-semibold">{easyLetters(form[0])}</b><Script className="text-base text-[var(--muted-foreground)]">{form[1]}</Script></> : <span className="text-[var(--muted-foreground)]">—</span>}
    </td>
  );
}

export default async function BrahuiWordPage({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();

  const url = `${siteUrl}${HOME}/${page.slug}`;
  const letter = letterOf(page.latin);
  const easy = easyLetters(page.latin);
  const said = sayLetters(page.latin);
  const crumbs = [["Home", siteUrl], ["Dictionary", `${siteUrl}/tools/dictionary`], ["Brahui Dictionary", `${siteUrl}${HOME}`], [`Words with ${letterName(letter)}`, `${siteUrl}${HOME}/letter/${letter}`], [easy, url]];
  // What stands next to it in the dictionary, as on a printed page.
  const all = readDictionaryRows();
  const at = all.findIndex((row) => row[7] === page.slug);
  const near = all.slice(Math.max(0, at - 5), at + 6);
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "DefinedTerm", "@id": `${url}#term`, url, name: easy,
      alternateName: [...new Set([page.script, page.typed, page.latin])], description: page.senses.join("; "), inLanguage: "brh",
      inDefinedTermSet: { "@type": "DefinedTermSet", name: "Brahui Dictionary", url: `${siteUrl}${HOME}` },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], at) => ({ "@type": "ListItem", position: at + 1, name, item })),
    },
  ];
  const columns = ([["past", "Past"], ["present", "In general, and “will”"], ["now", "Happening now"]] as const).filter(([key]) => page.forms.some((row) => row[key]));

  return (
    <section className="pb-6 pt-1">
      <Container className="space-y-4">
        <BrahuiBar current={`${HOME}/${page.slug}`} />
        <BrahuiLookup />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
          <Link href={HOME} className="hover:text-[var(--accent-700)]">Brahui Dictionary</Link><span aria-hidden="true">›</span>
          <Link prefetch={false} href={`${HOME}/letter/${letter}`} className="hover:text-[var(--accent-700)]">{letterName(letter)}</Link><span aria-hidden="true">›</span>
          <span className="font-medium text-[var(--ink-900)]">{easy}</span>
        </nav>

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="min-w-0 space-y-4">
          <header className={card}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-4xl">
                <span lang="brh">{easy}</span>{" "}
                <Script className="text-3xl sm:text-4xl">{page.script}</Script>
              </h1>
              {page.audio ? <BrahuiSound audio={page.audio} word={page.latin} /> : null}
            </div>
            {said === easy ? null : <p className="mt-2 text-lg leading-8 text-[var(--ink-900)]"><span className="text-[var(--muted-foreground)]">Say it: </span>{said}</p>}
            <p className="mt-4 text-lg leading-8 text-[var(--ink-900)]">
              <span className="text-[var(--muted-foreground)]">Brahui {page.kind}: </span>
              <strong>{page.senses.join(", ")}</strong>
            </p>
            {page.urdu.length ? <p className="mt-1 text-lg leading-9 text-[var(--ink-900)]"><span className="text-[var(--muted-foreground)]">In Urdu: </span><span lang="ur" dir="rtl">{page.urdu.join("، ")}</span></p> : null}
            <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
              {page.latin === easy ? null : <>In the letters of the books: <span lang="brh">{page.latin}</span>. </>}
              A Brahui speaker has confirmed this word.
              {page.audio ? <> The sound is an <BrahuiVoiceCredit /></> : null}
            </p>
          </header>

          <section aria-labelledby="sentences" className={card}>
            <h2 id="sentences" className={heading}>Sentences with {easy}</h2>
            {page.examples.length ? null : <p className="mt-3 text-base leading-7 text-[var(--muted-foreground)]">We have not found a sentence with this meaning yet.</p>}
            <ul className="mt-4 divide-y divide-[var(--outline-soft)] empty:hidden">
              {page.examples.map((example) => (
                <li key={example.latin} className="space-y-1 py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <p lang="brh" className="pt-2 text-lg font-semibold leading-7 text-[var(--ink-900)]">{easyLetters(example.latin)}</p>
                    {example.audio ? <BrahuiSound small audio={example.audio} word={example.latin} /> : null}
                  </div>
                  <p lang="brh-Arab" dir="rtl" className="text-lg leading-9 text-[var(--ink-900)]">{example.script}</p>
                  <p className="text-base leading-7 text-[var(--muted-foreground)]">{example.english} <span className="whitespace-nowrap text-sm">(page {example.page})</span></p>
                </li>
              ))}
            </ul>
          </section>

          {page.phrases.length ? (
            <section aria-labelledby="everyday" className={card}>
              <h2 id="everyday" className={heading}>In everyday speech</h2>
              <ul className="mt-4 space-y-3">
                {page.phrases.map((phrase) => (
                  <li key={phrase.latin} className="flex items-start justify-between gap-3 text-lg leading-8 text-[var(--ink-900)]">
                    <div>
                      <b lang="brh">{easyLetters(phrase.latin)}</b> <Script>{phrase.script}</Script>
                      <span className="block text-base text-[var(--muted-foreground)]">{phrase.english} · <span lang="ur" dir="rtl">{phrase.urdu}</span></span>
                    </div>
                    {phrase.audio ? <BrahuiSound small audio={phrase.audio} word={phrase.latin} /> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {page.forms.length ? (
            <section aria-labelledby="forms" className={card}>
              <h2 id="forms" className={heading}>Forms of {easy}</h2>
              <p className="mt-2 text-base leading-7 text-[var(--muted-foreground)]">
                Taken from Brahui texts and a Brahui speaker. A dash means we have not found that form yet.
                {page.command ? <> To tell one person to do it: <b lang="brh" className="text-[var(--ink-900)]">{easyLetters(page.command[0])}</b>.</> : null}
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-base text-[var(--ink-900)]">
                  <thead className="text-sm text-[var(--muted-foreground)]">
                    <tr><th scope="col" className="py-2 pr-4 font-medium">Who</th>{columns.map(([key, label]) => <th key={key} scope="col" className="py-2 pr-4 font-medium">{label}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--outline-soft)]">
                    {page.forms.map((row) => (
                      <tr key={row.who}><th scope="row" className="py-2 pr-4 align-top font-medium">{row.who}</th>{columns.map(([key]) => <Cell key={key} form={row[key]} />)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <section aria-labelledby="more" className={card}>
            <h2 id="more" className={heading}>More Brahui words</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {page.related.map((next) => (
                <li key={next.slug}>
                  <Link prefetch={false} href={`${HOME}/${next.slug}`} className="block min-h-11 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-panel)] px-3 py-2 hover:border-[var(--accent-300)]">
                    <b lang="brh" className="block text-[var(--ink-900)]">{easyLetters(next.latin)}</b>
                    <span className="text-sm text-[var(--muted-foreground)]">{next.sense}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-base leading-7 text-[var(--muted-foreground)]">
              Search every word in the <Link href={HOME} className={link}>Brahui dictionary</Link>, or write a sentence in the{" "}
              <Link href="/tools/dictionary/brahui-translator" className={link}>Brahui translator</Link>. Greetings and numbers are on the{" "}
              <Link href="/tools/dictionary/brahui-phrases" className={link}>Brahui phrases</Link> page.
            </p>
          </section>

          <footer className="px-1 text-sm leading-6 text-[var(--muted-foreground)]">
            Meanings{page.examples.length ? " and sentences" : ""}: Liaquat Ali and Masato Kobayashi (2024), <cite>Brahui Texts: Glossed and Translated Short Stories and Folktales</cite>, ILCAA, Tokyo,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2">CC BY 4.0</a>. The page numbers are from that book. The spelling marks that split words have been taken out, and the Urdu-style script and Urdu meanings were added by Webutilia.
          </footer>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-20">
          <nav aria-labelledby="near" className={card}>
            <h2 id="near" className="text-lg font-bold text-[var(--ink-900)]">Next to it in the dictionary</h2>
            <ul className="mt-2">
              {near.map((row) => (
                <li key={row[7]}>
                  <Link prefetch={false} href={rowAddress(row)} aria-current={row[7] === page.slug ? "page" : undefined} className="flex min-h-11 items-baseline gap-2 rounded-[var(--radius-sm)] px-2 py-2 text-base hover:bg-[var(--accent-50)] aria-[current=page]:bg-[var(--accent-50)]">
                    <b lang="brh" className="shrink-0 text-[var(--ink-900)]">{easyLetters(row[0])}</b>
                    <span className="min-w-0 truncate text-[var(--muted-foreground)]">{row[3]}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link prefetch={false} href={`${HOME}/letter/${letter}`} className={`${link} mt-2 inline-flex min-h-11 items-center px-2 text-base`}>All words with {letterName(letter)}</Link>
          </nav>
          <a href={sharedLink("/tools/dictionary/brahui-translator", { from: "en", text: page.senses[0] })} className={`${card} block transition-colors hover:border-[var(--accent-500)]`}>
            <b className="text-lg text-[var(--ink-900)]">Use it in a sentence</b>
            <span className="mt-1 block text-base leading-7 text-[var(--muted-foreground)]">Open “{page.senses[0]}” in the translator and add to it.</span>
          </a>
        </aside>
        </div>
        <BrahuiRowSounds />
      </Container>
    </section>
  );
}
