import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { buildTranslatorData, type LexiconDetail } from "@/lib/data/brahui-translator-data";
import { parseUrduMeanings, readCheckedUrdu } from "@/lib/data/brahui-urdu";
import { dictionaryRows, type DictionaryRow } from "@/lib/data/brahui-browse";
import { buildWordPages, type WordPage } from "@/lib/data/brahui-word-pages";

/* Runs during the static build only. The sidecar's name carries a content hash. */
function readFiles() {
  const folder = path.join(process.cwd(), "public/brahui");
  const sidecar = readdirSync(folder).find((name) => /^lexdetail\..*\.json$/.test(name));
  if (!sidecar) throw new Error("public/brahui has no lexdetail file");
  return {
    html: readFileSync(path.join(folder, "index.html"), "utf8"),
    detail: JSON.parse(readFileSync(path.join(folder, sidecar), "utf8")) as LexiconDetail,
    // The owner's checked answers, saved by the studio and carried in git.
    decisions: JSON.parse(readFileSync(path.join(process.cwd(), "brahui-studio/data/decisions.json"), "utf8")),
  };
}

export function readTranslatorData() {
  const { html, detail, decisions } = readFiles();
  return buildTranslatorData(html, detail, parseUrduMeanings(), readCheckedUrdu(decisions));
}

let pages: WordPage[] | undefined;
export function readWordPages(): WordPage[] {
  if (pages) return pages;
  const { html, detail, decisions } = readFiles();
  return (pages = buildWordPages(buildTranslatorData(html, detail, parseUrduMeanings(), readCheckedUrdu(decisions)), detail, decisions, html));
}

let rows: DictionaryRow[] | undefined;
export const readDictionaryRows = () => (rows ??= dictionaryRows(readTranslatorData(), readWordPages()));
