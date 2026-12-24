import { readTranslatorData } from "@/lib/data/brahui-source";

/* Rendered once at build and served as a static file, so the words reach the
   browser as data on demand rather than inside the page's JavaScript. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(readTranslatorData(), { headers: { "X-Robots-Tag": "noindex" } });
}
