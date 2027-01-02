"use client";

import { useRef, useState, type ReactNode } from "react";
import BrahuiField from "@/components/tool/BrahuiField";
import { tamilRowsClass } from "@/lib/tools/brahui-tamil-row";
import { plainLatin } from "@/lib/tools/brahui-plain";

const MOST = 60;
type Line = { html: string; text: string; words: string[]; english: string };

/*
  Search for the word list. The lines are read from the page itself the first
  time someone searches, so the list is not sent twice.
*/
export default function BrahuiTamilFinder({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const lines = useRef<Line[] | null>(null);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<{ html: string; count: number }>({ html: "", count: 0 });
  const asked = plainLatin(query).trim();

  const search = (value: string) => {
    setQuery(value);
    const wanted = plainLatin(value).trim();
    if (!wanted) return;
    lines.current ??= [...(list.current?.querySelectorAll("[data-lines] > li") ?? [])].map((line) => {
      const html = line.outerHTML;
      const english = line.querySelector("p > span")?.textContent ?? "";
      const text = plainLatin(`${line.textContent ?? ""} ${line.querySelector<HTMLElement>("[data-b]")?.dataset.b ?? ""}`).replace(/[\u2066-\u2069]/g, "");
      return { html, text, words: text.split(/[^\p{L}\p{M}']+/u), english: plainLatin(english).trim() };
    });
    const hits = lines.current.filter(({ text }) => text.includes(wanted));
    const rank = ({ words, english }: Line) => (english === wanted || words[0] === wanted ? -1 : words.includes(wanted) ? 0 : words.some((word) => word.startsWith(wanted)) ? 1 : 2);
    hits.sort((a, b) => rank(a) - rank(b));
    setFound({ html: hits.slice(0, MOST).map(({ html }) => html).join(""), count: hits.length });
  };

  return (
    <div className="space-y-5">
      <search className="block">
        <BrahuiField label="Find a word in Brahui, Tamil, English or Urdu" placeholder="English, தமிழ், اردو or Brahui" value={query} onType={search} />
        <p role="status" className="mt-3 text-base text-[var(--muted-foreground)] empty:hidden">
          {!asked ? "" : !found.count ? "No word found. Try a simpler word." : found.count > MOST ? `${found.count} words found, the closest ${MOST} shown.` : `${found.count} ${found.count === 1 ? "word" : "words"} found.`}
        </p>
        {asked && found.count ? (
          <div className="mt-3 rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] px-3 sm:px-5">
            <ul aria-label="Words found" className={`${tamilRowsClass} brahui-rows-shown`} dangerouslySetInnerHTML={{ __html: found.html }} />
          </div>
        ) : null}
      </search>
      <div ref={list} className="space-y-5">{children}</div>
    </div>
  );
}
