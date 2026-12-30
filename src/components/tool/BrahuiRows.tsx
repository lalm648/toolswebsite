/*
  Dictionary rows. Made as one string, because hundreds of rows as elements are sent to the browser
  twice, and it has to go through them again. A row off the screen is not laid out until it is scrolled to (content-visibility, in globals.css). BrahuiRowSounds plays data-say.
*/
import type { DictionaryRow } from "@/lib/data/brahui-address";
import { rowMarkup } from "@/lib/tools/brahui-row";

export default function BrahuiRows({ rows, label, className = "" }: { rows: DictionaryRow[]; label: string; className?: string }) {
  return <ul aria-label={label} className={`brahui-rows ${className}`} dangerouslySetInnerHTML={{ __html: rows.map(rowMarkup).join("") }} />;
}
