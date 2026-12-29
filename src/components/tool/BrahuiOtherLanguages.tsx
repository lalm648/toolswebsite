"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { otherLanguages, type LanguageData } from "@/lib/tools/brahui-languages";
import type { Match } from "@/lib/tools/brahui-translate";

const LIST_URL = "/tools/dictionary/brahui-translator/other-languages.json";

/* One request per visit, however many words are looked up. A failure is forgotten, so
   the next word tries again. */
let request: Promise<LanguageData> | undefined;
function loadLanguages() {
  request ??= fetch(LIST_URL).then((response) => {
    if (!response.ok) throw new Error(String(response.status));
    return response.json() as Promise<LanguageData>;
  }).catch((error) => {
    request = undefined;
    throw error;
  });
  return request;
}

export default function BrahuiOtherLanguages({ matches }: { matches: Match[] }) {
  const [data, setData] = useState<LanguageData | null>(null);

  useEffect(() => {
    let open = true;
    // An extra under the answer: without it the translation above is still complete.
    loadLanguages().then((loaded) => { if (open) setData(loaded); }).catch(() => {});
    return () => { open = false; };
  }, []);

  const result = data && otherLanguages(data, matches.map((match) => ({ ...match, sense: match.sense ?? "" })));
  if (!result) return null;
  const groups = [
    { title: "Related to Brahui (Dravidian)", rows: result.rows.filter((row) => row.dravidian) },
    { title: "Other languages of the region", rows: result.rows.filter((row) => !row.dravidian) },
  ].filter((group) => group.rows.length);

  return (
    <details className="border-t border-[var(--outline-soft)]">
      <summary className="flex min-h-12 cursor-pointer items-center text-base font-semibold text-[var(--ink-900)]">“{result.meaning}” in other languages</summary>
      <div className="mt-3 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-semibold text-[var(--muted-foreground)]">{group.title}</h3>
            <dl className="mt-1 divide-y divide-[var(--outline-soft)]">
              {group.rows.map((row) => (
                <div key={row.code} className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="shrink-0 text-sm text-[var(--muted-foreground)]">{row.name}</dt>
                  <dd className="min-w-0 text-right text-[var(--ink-900)]">
                    {row.forms.map(([form, sound]) => (
                      <span key={form} className="block break-words">
                        <bdi lang={row.code} dir={row.rtl ? "rtl" : "ltr"} className="text-lg leading-8">{form}</bdi>
                        {sound ? <span className="ml-2 text-sm text-[var(--muted-foreground)]">{sound}</span> : null}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
        Matched by English meaning. Speakers of these languages have not checked this list. The small letters show the sound in phonetic spelling. Sources:{" "}
        <a href="https://github.com/lexibank/northeuralex" className="underline underline-offset-2">NorthEuraLex</a> (Dellert et al., 2020) and{" "}
        <a href="https://github.com/lexibank/dravlex" className="underline underline-offset-2">DravLex</a> (Kolipakam et al., 2018), both CC BY 4.0.{" "}
        <Link href="/tools/dictionary/brahui-tamil-words" className="underline underline-offset-2">See the Brahui and Tamil word list</Link>.
      </p>
    </details>
  );
}
