/*
  Makes the sounds of the grammar page that the dictionary does not have, in the site's own AI voice, and lists them in
  src/lib/data/brahui-grammar-voice.json. Run it after a row of the page changes: node scripts/say-brahui-grammar.mjs
  With --again every sound is made anew, for when the voice itself has changed. Needs ffmpeg.

  They are not among AUDIOKEYS in public/brahui/index.html, because the learning app does not play them.
*/
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { grammarSections } from "../src/lib/data/brahui-grammar.ts";
import { buildTranslatorData, loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings, readCheckedUrdu } from "../src/lib/data/brahui-urdu.ts";
import { speakBrahui } from "../src/lib/server/brahui-voice.ts";
import { soundKey, voiceLetters } from "../src/lib/tools/brahui-sound.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const listFile = path.join(root, "src/lib/data/brahui-grammar-voice.json");
const again = process.argv.includes("--again");
const html = readFileSync(path.join(app, "index.html"), "utf8");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const answers = readCheckedUrdu(JSON.parse(readFileSync(path.join(root, "brahui-studio/data/decisions.json"), "utf8")));
const data = buildTranslatorData(html, detail, parseUrduMeanings(), answers);
const stored = new Set(loadBrahuiEngine(html).AUDIOKEYS);
const before = new Set(existsSync(listFile) ? JSON.parse(readFileSync(listFile, "utf8")).keys : []);

const keys = new Set();
let made = 0;
for (const row of grammarSections(data, createTranslator(data)).flatMap(({ tables }) => tables).flatMap(({ rows }) => rows)) {
  if (!row.say || row.audio) continue;
  const plain = soundKey(row.say.replace(/\?$/, ""));
  if (stored.has(plain)) { keys.add(plain); continue; }
  const key = soundKey(row.say);
  if (keys.has(key)) continue;
  keys.add(key);
  if (before.has(key) && !again) continue;
  const letters = voiceLetters(row.say);
  if (!letters) throw new Error(`The voice cannot read ${row.say}`);
  const sound = await speakBrahui(letters + (row.say.endsWith("?") ? "?" : ""));
  const done = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", "-", "-c:a", "aac", "-b:a", "32k", "-ar", "22050", "-ac", "1", "-movflags", "+faststart", "-map_metadata", "-1", path.join(app, `audio/${key}.m4a`)], { input: sound });
  if (done.status) throw new Error(String(done.stderr));
  made++;
}
writeFileSync(listFile, `${JSON.stringify({ about: "Sounds of the grammar page, by soundKey(): the Brahui AI voice. Made by scripts/say-brahui-grammar.mjs. Nobody has checked them by ear.", keys: [...keys].sort() }, null, 1)}\n`);
console.log(`${keys.size} sounds, ${made} made now`);
