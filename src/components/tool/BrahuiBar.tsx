/* The same menu on every Brahui page, so that each is one press from the others. */
import Link from "next/link";

const base = "/tools/dictionary";
const places = [
  ["Translator", `${base}/brahui-translator`, [`${base}/urdu-to-brahui`]],
  ["Dictionary", `${base}/brahui-dictionary`, []],
  ["Phrases", `${base}/brahui-phrases`, []],
  ["Grammar", `${base}/brahui-grammar`, []],
  ["Tamil", `${base}/brahui-tamil-words`, []],
] as const;

export default function BrahuiBar({ current }: { current: string }) {
  const item = "flex min-h-11 shrink-0 items-center border-b-[3px] px-2 text-[0.95rem] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[var(--ring-soft)] sm:px-4 sm:text-base";
  const quiet = "border-transparent text-[var(--muted-foreground)] hover:border-[var(--outline-strong)] hover:text-[var(--ink-900)]";
  return (
    <nav aria-label="Brahui" className="-mx-4 flex overflow-x-auto border-b border-[var(--outline-soft)] px-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
      {places.map(([name, href, also]) => {
        const here = current === href || current.startsWith(`${href}/`) || (also as readonly string[]).includes(current);
        return <Link key={href} href={href} aria-current={current === href ? "page" : here ? "true" : undefined} className={`${item} ${here ? "border-[var(--accent-700)] text-[var(--accent-700)]" : quiet}`}>{name}</Link>;
      })}
      {/* The course is a page of its own outside Next, so this is a plain link. */}
      <a href="/brahui/index.html#learn" className={`${item} ${quiet} sm:ml-auto`}>Learn</a>
    </nav>
  );
}
