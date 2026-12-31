import { readDictionaryRows, readTranslatorData, readWordPages } from "@/lib/data/brahui-source";
import { phraseGroups } from "@/lib/data/brahui-topics";
import { sayingKey } from "@/lib/tools/brahui-translate";

/*
  What the learning app (public/brahui/index.html) lacks: the Urdu of its words and the phrases settled
  with the owner. Made once at build. The app fetches it after it is on the screen and keeps it for use offline.
*/
export const dynamic = "force-static";

export function GET() {
  const ids = new Map(readWordPages().map(({ slug, id }) => [slug, id]));
  const urdu = Object.fromEntries(readDictionaryRows().flatMap(([, , , , words, , , at]) => {
    const id = at.startsWith("#") ? at.slice(1) : ids.get(at);
    return words && id?.startsWith("w-") ? [[id.slice(2), words]] : [];
  }));
  const phrases = phraseGroups(readTranslatorData(), (text) => sayingKey(text, "en"))
    .map(({ title, rows }) => [title, rows.map((row) => [row.brahui[0][0], row.brahui[0][1], row.english, row.urdu])]);
  return Response.json({ urdu, phrases }, { headers: { "X-Robots-Tag": "noindex" } });
}
