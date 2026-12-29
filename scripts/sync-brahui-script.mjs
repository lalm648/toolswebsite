/**
 * Rewrite the Brahui script stored in the word rows from the app's own spelling rule.
 *
 *   node scripts/sync-brahui-script.mjs           rewrite public/brahui/index.html
 *   node scripts/sync-brahui-script.mjs --check   list rows that disagree, change nothing
 *
 * Why this exists. The app spells a word when it opens its card, but the word list
 * — and the copy of it search engines read on the dictionary page — is stored text.
 * Correcting the rule (e8929fb, 30abb32) fixed the cards and left 938 stored rows
 * on the old spelling. Run this after changing toUrdu() or a headword;
 * tests/brahui-script.test.mjs fails until it has been.
 *
 * It touches only the text inside each row's script span.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";

const ROW = /(<article class="lexrow"[^>]*\sdata-b="([^"]*)"[^>]*><span class="lex-ur ur" dir="rtl">)([^<]*)(<)/g;

export function syncScript(html) {
  const { line } = loadBrahuiEngine(html);
  const changed = [];
  let rows = 0;
  const next = html.replace(ROW, (whole, open, latin, stored, close) => {
    rows++;
    // data-s: the owner writes it another way, as خلق for the xalk that is a village.
    const script = open.match(/ data-s="([^"]*)"/)?.[1] ?? line(latin.replace(/&#39;/g, "'"), { sukun: false });
    if (script === stored) return whole;
    changed.push({ latin, stored, script });
    return open + script + close;
  });
  const expected = html.split('<article class="lexrow"').length - 1;
  if (rows !== expected) throw new Error(`Read ${rows} of ${expected} rows; the row markup has changed`);
  return { html: next, rows, changed };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "public/brahui/index.html");
  const result = syncScript(readFileSync(file, "utf8"));
  const check = process.argv.includes("--check");
  if (!check && result.changed.length) writeFileSync(file, result.html, "utf8");
  console.log(`${result.rows} rows, ${result.changed.length} ${check ? "out of step" : "respelled"}`);
  for (const row of result.changed.slice(0, 8)) console.log(`  ${row.latin}: ${row.stored} -> ${row.script}`);
  if (check && result.changed.length) process.exitCode = 1;
}
