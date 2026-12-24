import type { Metadata } from "next";
import BrahuiPhrasebook from "@/components/tool/BrahuiPhrasebook";
import BrahuiTranslatorTool from "@/components/tool/BrahuiTranslatorTool";
import ToolShell from "@/components/tool/ToolShell";
import { readTranslatorData } from "@/lib/data/brahui-source";
import { getToolBySlug } from "@/lib/data/tools";
import { buildToolMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildToolMetadata("brahui-translator");

const tool = getToolBySlug("brahui-translator")!;
const data = readTranslatorData();

export default function BrahuiTranslatorPage() {
  return (
    <ToolShell
      eyebrow={tool.meta}
      title={tool.title}
      description={tool.description}
      afterWorkbench={<BrahuiPhrasebook data={data} />}
    >
      <BrahuiTranslatorTool />
    </ToolShell>
  );
}
