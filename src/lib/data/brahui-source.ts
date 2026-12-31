import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { APP_DATA_SHAPE, buildAppData } from "@/lib/data/brahui-app-data";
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

let app: { words: string; more: string; made: string } | undefined;
/** What the Android app fetches when the words have changed. `made` is the same mark brahui-app/scripts/make-data.mjs gives. */
export function readAppData() {
  if (app) return app;
  const { html, detail, decisions } = readFiles();
  const data = buildAppData(html, detail, decisions);
  const [words, more] = [JSON.stringify(data.words), JSON.stringify(data.more)];
  const made = createHash("sha256").update(words).update(more).digest("hex").slice(0, 12);
  return (app = { words, more, made: JSON.stringify({ made, shape: APP_DATA_SHAPE }) });
}
