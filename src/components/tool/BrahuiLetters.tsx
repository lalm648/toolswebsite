import Link from "next/link";
import { DICTIONARY_HOME, letterName } from "@/lib/data/brahui-address";

/* A to Z, each a page of its own. */
export default function BrahuiLetters({ letters, current }: { letters: string[]; current?: string }) {
  return (
    <nav aria-label="Brahui words by letter" className={current ? "-mx-4 -mt-4 mb-1 flex gap-1.5 overflow-x-auto px-4 pb-6 pt-4 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0" : "grid grid-cols-7 gap-1.5 sm:flex sm:flex-wrap"}>
      {letters.map((letter) => (
        <Link key={letter} prefetch={false} href={`${DICTIONARY_HOME}/letter/${letter}`} aria-label={`Words with ${letterName(letter)}`} aria-current={letter === current ? "page" : undefined}
          className="brahui-chip flex h-11 min-w-11 shrink-0 items-center justify-center text-lg font-semibold">
          {letterName(letter)}
        </Link>
      ))}
    </nav>
  );
}
