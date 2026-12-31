import type { Metadata } from "next";
import BrahuiPage, { brahuiCard, brahuiHeading } from "@/components/tool/BrahuiPage";
import BrahuiTranslatorTool from "@/components/tool/BrahuiTranslatorTool";
import { readTranslatorData } from "@/lib/data/brahui-source";
import { phraseGroups } from "@/lib/data/brahui-topics";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { buildMetadata } from "@/lib/seo/metadata";
import { sentenceLines } from "@/lib/tools/brahui-sentences";
import { createTranslator, sayingKey } from "@/lib/tools/brahui-translate";

const PATH = "/tools/dictionary/urdu-to-brahui";
const description = "اردو سے براہوی ترجمہ مفت کریں۔ Free Urdu to Brahui and Brahvi to Urdu translation of words and short sentences, in Urdu script and Latin letters.";
export const metadata: Metadata = buildMetadata("Urdu to Brahui & Brahvi to Urdu Translation | Webutilia", description, { path: PATH, category: "Dictionary" });

const data = readTranslatorData();
const phrases = phraseGroups(data, (text) => sayingKey(text, "en"));
const translate = createTranslator(data);
/* Put into Brahui by the translator itself when the page is built, so the two cannot differ. */
const examples = ["میرا نام", "آپ کا نام کیا ہے", "وہ گھر میں ہے", "وہ شہر سے آیا", "وہ میرے بھائی کے ساتھ آیا", "میں گھر جاتا ہوں", "میں نے گھوڑے کو پانی دیا", "میرے پاس دو گھوڑے ہیں", "تم کہاں سے آئے", "تم کس کے ساتھ آئے"].map((urdu) => {
  const result = translate(urdu, "ur");
  const [line] = sentenceLines(result, result.words.map((word) => word.matches[0]), true);
  if (!line?.latin) throw new Error(`No whole translation for the example: ${urdu}`);
  return { urdu, latin: easyLetters(line.latin), script: line.script };
});

const faq = [
  { question: "کیا یہ پورے جملے کا ترجمہ کرتا ہے؟", answer: "چھوٹے اور سادہ جملوں کا۔ جس جملے کا کوئی لفظ لغت میں نہ ہو، اس کا آدھا ترجمہ نہیں دکھایا جاتا بلکہ بتا دیا جاتا ہے کہ کون سا لفظ نہیں ملا۔ ضروری بات کے لیے کسی براہوی بولنے والے سے پوچھ لیں۔" },
  { question: "براہوی سے اردو ترجمہ کیسے کریں؟", answer: "اوپر Brahui چنیں اور براہوی لکھیں، اردو رسم الخط میں یا لاطینی حروف میں۔ معنی اردو اور انگریزی دونوں میں ملیں گے۔" },
  { question: "کیا میرا لکھا ہوا کہیں بھیجا جاتا ہے؟", answer: "نہیں۔ الفاظ کی فہرست ایک بار آپ کے براؤزر میں آتی ہے اور ترجمہ وہیں ہوتا ہے۔" },
  { question: "براہوی، براہوئی اور بروہی میں کیا فرق ہے؟", answer: "یہ ایک ہی زبان کے نام ہیں۔ براہوی زیادہ تر بلوچستان میں بولی جاتی ہے اور دراوڑی زبانوں میں سے ہے۔" },
];

export default function UrduToBrahuiPage() {
  return (
    <BrahuiPage
      path={PATH} name="Urdu to Brahui translation" description={description} language="ur" faqTitle="عام سوالات" faq={faq}
      about={{ "@type": "WebApplication", name: "Urdu to Brahui Translator", alternateName: "اردو سے براہوی ترجمہ", applicationCategory: "EducationalApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", inLanguage: ["ur", "brh", "en"], isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } }}
    >
      <BrahuiTranslatorTool
        from="ur"
        phrases={phrases}
        heading={<h1 className="flex flex-wrap items-baseline gap-x-3 text-xl font-semibold tracking-tight text-[var(--ink-900)] sm:text-2xl">Urdu to Brahui <span lang="ur" dir="rtl" className="font-normal">اردو سے براہوی ترجمہ</span></h1>}
      />

      <section lang="ur" dir="rtl" aria-labelledby="examples" className={brahuiCard}>
        <h2 id="examples" className={brahuiHeading}>اردو جملے اور ان کا براہوی ترجمہ</h2>
        <p className="mt-3 max-w-3xl text-base leading-9 text-[var(--muted-foreground)]">براہوی میں فعل آخر میں آتا ہے، جیسے اردو میں۔ لیکن «میں»، «سے»، «کے ساتھ» اور «کے لیے» الگ لفظ نہیں، بلکہ اسم کے آخر میں جڑ جاتے ہیں۔</p>
        <ul className="mt-3 grid gap-x-8 md:grid-cols-2">
          {examples.map((item) => (
            <li key={item.urdu} className="border-t border-[var(--outline-soft)] py-3">
              <span className="block text-base leading-8 text-[var(--muted-foreground)]">{item.urdu}</span>
              <span lang="brh" className="block text-xl leading-10 text-[var(--ink-900)]">{item.script}</span>
              <b lang="brh" dir="ltr" className="block text-right text-base font-semibold text-[var(--ink-900)]">{item.latin}</b>
            </li>
          ))}
        </ul>
      </section>
    </BrahuiPage>
  );
}
