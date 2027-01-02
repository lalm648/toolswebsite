/* The same menu on every Brahui page, so that each is one press from the others. */
import Link from "next/link";
import BrahuiSlide from "@/components/tool/BrahuiSlide";

const base = "/tools/dictionary";
const places = [
  ["Translator", `${base}/brahui-translator`, [`${base}/urdu-to-brahui`]],
  ["Dictionary", `${base}/brahui-dictionary`, []],
  ["Phrases", `${base}/brahui-phrases`, []],
  ["Tamil", `${base}/brahui-tamil-words`, []],
] as const;

export default function BrahuiBar({ current }: { current: string }) {
  return (
    <nav aria-label="Brahui" className="brahui-menu">
      {places.map(([name, href, also]) => {
        const here = current === href || current.startsWith(`${href}/`) || (also as readonly string[]).includes(current);
        return <Link key={href} href={href} aria-current={current === href ? "page" : here ? "true" : undefined}>{here ? <BrahuiSlide /> : null}<span>{name}</span></Link>;
      })}
      {/* The course is a page of its own outside Next, so this is a plain link. */}
      <a href="/brahui/index.html#learn"><span>Learn</span></a>
    </nav>
  );
}
