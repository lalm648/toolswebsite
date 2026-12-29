import languages from "@/lib/data/brahui-other-languages.json";

/* Its own file, fetched only when a single word is looked up, so sentences and
   first visits do not pay for it. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(languages, { headers: { "X-Robots-Tag": "noindex" } });
}
