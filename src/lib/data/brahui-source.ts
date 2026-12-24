import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { buildTranslatorData, type LexiconDetail } from "@/lib/data/brahui-translator-data";
import { parseUrduMeanings } from "@/lib/data/brahui-urdu";

/* Runs during the static build only. The sidecar's name carries a content hash. */
export function readTranslatorData() {
  const folder = path.join(process.cwd(), "public/brahui");
  const sidecar = readdirSync(folder).find((name) => /^lexdetail\..*\.json$/.test(name));
  if (!sidecar) throw new Error("public/brahui has no lexdetail file");
  return buildTranslatorData(
    readFileSync(path.join(folder, "index.html"), "utf8"),
    JSON.parse(readFileSync(path.join(folder, sidecar), "utf8")) as LexiconDetail,
    parseUrduMeanings(),
  );
}
