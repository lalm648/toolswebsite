"use client";

import { clipAddress } from "@/lib/tools/brahui-sound";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { plainLatin } from "@/lib/tools/brahui-plain";

const MOST = 60;
type Line = { html: string; text: string; words: string[]; english: string };

/*
  Search and sound for the word list. The lines are read from the page itself the first
  time someone searches, so the list is not sent twice. One listener plays every word.
*/
export default function BrahuiTamilFinder({ total, listClass, children }: { total: number; listClass: string; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const lines = useRef<Line[] | null>(null);
  const clip = useRef<HTMLAudioElement | null>(null);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<{ html: string; count: number }>({ html: "", count: 0 });
  const [problem, setProblem] = useState("");
  const asked = plainLatin(query).trim();

  const search = (value: string) => {
    setQuery(value);
    const wanted = plainLatin(value).trim();
    if (!wanted) return;
    lines.current ??= [...(list.current?.querySelectorAll("[data-lines] > p") ?? [])].map((line) => {
      const html = line.outerHTML;
      const text = plainLatin(line.textContent ?? "").replace(/[\u2066-\u2069]/g, "");
      return { html, text, words: text.split(/[^\p{L}\p{M}']+/u), english: (text.split("—")[1] ?? "").replace(/[\u0600-\u06ff].*/, "").trim() };
    });
    const hits = lines.current.filter(({ text }) => text.includes(wanted));
    const rank = ({ words, english }: Line) => (english === wanted || words[0] === wanted ? -1 : words.includes(wanted) ? 0 : words.some((word) => word.startsWith(wanted)) ? 1 : 2);
    hits.sort((a, b) => rank(a) - rank(b));
    setFound({ html: hits.slice(0, MOST).map(({ html }) => html).join(""), count: hits.length });
  };

  const play = (event: MouseEvent) => {
    const key = (event.target as Element).closest<HTMLElement>("button[data-a]")?.dataset.a;
    if (!key) return;
    setProblem("");
    clip.current?.pause();
    clip.current = new Audio(clipAddress(key));
    clip.current.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setProblem("The sound could not be played. Please try again.");
    });
  };

  return (
    <div onClick={play} className="space-y-6">
      <div className="rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-4 sm:p-6">
        <label htmlFor="tamil-search" className="block text-base font-semibold text-[var(--ink-900)]">Find a word in Brahui, Tamil, English or Urdu</label>
        <input
          id="tamil-search" type="search" value={query} onChange={(event) => search(event.target.value)} placeholder="water, dír, நீர், پانی" autoComplete="off" spellCheck={false} dir="auto"
          className="mt-2 min-h-12 w-full rounded-[var(--radius-md)] border border-[var(--outline-soft)] bg-[var(--surface-panel)] px-4 text-lg text-[var(--ink-900)] focus-visible:border-[var(--accent-500)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]"
        />
        <p role="status" className="mt-2 text-base text-[var(--muted-foreground)]">
          {problem || (!asked ? `${total.toLocaleString("en")} words. Tap a green Brahui word to hear it.` : !found.count ? "No word found. Try a simpler word." : found.count > MOST ? `${found.count} words found, the closest ${MOST} shown.` : `${found.count} ${found.count === 1 ? "word" : "words"} found.`)}
        </p>
        {asked && found.count ? <div className={`${listClass} mt-3 max-h-[60vh] overflow-y-auto`} dangerouslySetInnerHTML={{ __html: found.html }} /> : null}
      </div>
      <div ref={list} className="space-y-6">{children}</div>
    </div>
  );
}
