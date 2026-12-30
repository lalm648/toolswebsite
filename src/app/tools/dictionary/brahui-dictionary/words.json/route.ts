import { readDictionaryRows } from "@/lib/data/brahui-source";

/* Made once at build. The search box fetches it when it is needed. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(readDictionaryRows(), { headers: { "X-Robots-Tag": "noindex" } });
}
