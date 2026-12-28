import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import BrahuiDictionaryTool from "@/components/tool/BrahuiDictionaryTool";
import { BrahuiPageLinks } from "@/components/tool/BrahuiPage";
import BrahuiWordIndex from "@/components/tool/BrahuiWordIndex";
import BrahuiWordLinks from "@/components/tool/BrahuiWordLinks";
import ToolShell from "@/components/tool/ToolShell";
import { groupByLetter, parseBrahuiEntries } from "@/lib/data/brahui-lexicon";
import { readWordPages } from "@/lib/data/brahui-source";
import { buildToolMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildToolMetadata("brahui-dictionary");

/*
  Read at module scope so the parse happens once during the static build, not per
  request. The route is prerendered, so this file never runs in a browser and the
  words ship as HTML rather than as JavaScript.
*/
const lexiconHtml = readFileSync(
  path.join(process.cwd(), "public/brahui/index.html"),
  "utf8",
);
const wordGroups = groupByLetter(parseBrahuiEntries(lexiconHtml));

export default function BrahuiDictionaryPage() {
  return (
    <ToolShell
      eyebrow="Brahui language"
      /* Must match the registry title exactly — ToolShell looks the tool up by it. */
      title="Brahui Dictionary & Learning App"
      description="Search 6,599 Brahui words in English, romanised Brahui, or Urdu script. Read cited example sentences, hear pronunciation, and practise vocabulary in frequency order."
      /* After the editorial section, not straight after the workbench: 20,480
         words of vocabulary between the H1 and the prose left the page's only
         unique writing below a wall of list. */
      afterContent={<><BrahuiWordLinks pages={readWordPages()} /><BrahuiWordIndex groups={wordGroups} /></>}
    >
      <BrahuiDictionaryTool />
      <BrahuiPageLinks current="/tools/dictionary/brahui-dictionary" />
    </ToolShell>
  );
}
