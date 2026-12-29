/*
  Brahui spoken in the AI voice, for a sentence that has no sound file.

  Only for this site's own pages: the voice's licence is non-commercial, and its maker asks that nobody puts words in a
  real person's mouth with it. The address holds the whole sentence, so Vercel keeps the finished sound and the same
  sentence is made once.
*/
import { speakBrahui } from "@/lib/server/brahui-voice";
import { VOICE_LIMIT, voiceLetters } from "@/lib/tools/brahui-sound";

export const runtime = "nodejs";
export const maxDuration = 60;

const MINUTE = 60_000;
const MOST = 30;
const asked = new Map<string, { count: number; until: number }>();
function tooMany(request: Request) {
  const who = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  if (asked.size > 5000) for (const [key, value] of asked) if (now > value.until) asked.delete(key);
  const seen = asked.get(who);
  if (!seen || now > seen.until) { asked.set(who, { count: 1, until: now + MINUTE }); return false; }
  return ++seen.count > MOST;
}

const refuse = (status: number, error: string) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin" && from !== "none") return refuse(403, "Only for this site's own pages.");
  const text = new URL(request.url).searchParams.get("text") ?? "";
  if (text.length > VOICE_LIMIT) return refuse(413, `At most ${VOICE_LIMIT} letters.`);
  // voiceLetters() takes the last mark off, and a question is said as one.
  const letters = voiceLetters(text);
  if (!letters) return refuse(400, "Only Brahui in Latin letters can be spoken.");
  if (tooMany(request)) return refuse(429, "Too many at once. Try again in a minute.");
  try {
    const sound = await speakBrahui(letters + (/\?\s*$/.test(text) ? "?" : ""));
    return new Response(sound, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=86400, s-maxage=31536000", "X-Robots-Tag": "noindex" } });
  } catch (error) {
    console.error("brahui-voice", error);
    return refuse(500, "The sound could not be made.");
  }
}
