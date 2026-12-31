import { readAppData } from "@/lib/data/brahui-source";

/*
  /brahui-app/made.json, words.json and more.json: newer words for the Android app (brahui-app/). Made once at build.
  The app asks for made.json once a day, and for the other two only when it says that they have changed.
*/
export const dynamic = "force-static";
export const dynamicParams = false;
const FILES = ["made", "words", "more"] as const;
export const generateStaticParams = () => FILES.map((name) => ({ file: `${name}.json` }));

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const name = FILES.find((item) => `${item}.json` === file);
  if (!name) return new Response("Not found", { status: 404 });
  return new Response(readAppData()[name], { headers: { "Content-Type": "application/json; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
