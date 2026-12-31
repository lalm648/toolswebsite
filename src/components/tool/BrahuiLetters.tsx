import Link from "next/link";
import { DICTIONARY_HOME, letterName } from "@/lib/data/brahui-address";

/* A to Z, each a page of its own. */
export default function BrahuiLetters({ letters, current }: { letters: string[]; current?: string }) {
  return (
    <nav aria-label="Brahui words by letter" className={current ? "-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0" : "grid grid-cols-7 gap-1.5 sm:flex sm:flex-wrap"}>
      {letters.map((letter) => (
        <Link key={letter} prefetch={false} href={`${DICTIONARY_HOME}/letter/${letter}`} aria-label={`Words with ${letterName(letter)}`} aria-current={letter === current ? "page" : undefined}
          className="flex h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-card)] text-lg font-semibold text-[var(--ink-900)] transition-colors hover:border-[var(--accent-500)] hover:text-[var(--accent-700)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)] aria-[current=page]:border-[var(--accent-700)] aria-[current=page]:bg-[var(--accent-700)] aria-[current=page]:text-[var(--surface-card)]">
          {letterName(letter)}
        </Link>
      ))}
    </nav>
  );
}
