/**
 * Put the words of Denys Bray's dictionary (1934) into the dictionary app.
 *
 *   node scripts/add-bray-words.mjs           write public/brahui/index.html
 *   node scripts/add-bray-words.mjs --check   say what would change, change nothing
 *
 * The words are in src/lib/data/brahui-bray-1934.json. Each becomes a row like the
 * others with data-q="BRAY", so the app, the word list, search engines and the
 * translator all get it from one place. It can be run again: its own rows are taken
 * out first and written afresh, and no other row is touched.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { loadBrahuiEngine } from "../src/lib/data/brahui-translator-data.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OURS = /<article class="lexrow"[^>]*\sdata-q="BRAY"[^>]*>.*?<\/article>\r?\n?/g;
const ROW = /<article class="lexrow"[^>]*\sdata-b="([^"]*)"[^>]*>/g;
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/ŧ/g, "tt").replace(/đ/g, "dd").replace(/ʰ/g, "h").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function addBrayWords(html, words) {
  const { line } = loadBrahuiEngine(html);
  const base = html.replace(OURS, "");
  const newline = base.includes("\r\n") ? "\r\n" : "\n";
  const used = new Set();
  const rows = words.map(({ latin, gloss, from, page }) => {
    let id = `w-b34-${plain(latin) || "word"}`;
    for (let n = 2; used.has(id); n++) id = id.replace(/(~\d+)?$/, `~${n}`);
    used.add(id);
    const verb = gloss.startsWith("to ");
    const donor = from ? ` data-t="${escape(from)}"` : "";
    return `<article class="lexrow" id="${id}" data-b="${escape(latin)}" data-e="${escape(gloss)}" data-p="${verb ? "v." : ""}" data-c="${verb ? "verb" : "misc"}" data-q="BRAY" data-g="${page}"${donor}>`
      + `<span class="lex-ur ur" dir="rtl">${line(latin, { sukun: false })}</span><b lang="brh">${escape(latin)}</b>${verb ? "<i>v.</i>" : ""}<span class="lex-en">${escape(gloss)}</span></article>`;
  });
  /* The list is A to Z as it stands, so each new row goes in at its own place. */
  const order = (a, b) => a.at.localeCompare(b.at, "en");
  const waiting = rows.map((row, n) => ({ row, at: words[n].latin })).sort(order);
  const placed = base.replace(ROW, (whole, latin) => {
    let before = "";
    while (waiting.length && waiting[0].at.localeCompare(latin.replace(/&#39;/g, "'"), "en") < 0) before += waiting.shift().row + newline;
    return before + whole;
  });
  // After the last row of the list: the app's own code further down has an </article> as well.
  const last = placed.indexOf("</article>", placed.lastIndexOf('<article class="lexrow"')) + "</article>".length;
  return placed.slice(0, last) + waiting.map(({ row }) => newline + row).join("") + placed.slice(last);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = join(root, "public/brahui/index.html");
  const words = JSON.parse(readFileSync(join(root, "src/lib/data/brahui-bray-1934.json"), "utf8")).words;
  const before = readFileSync(file, "utf8");
  const after = addBrayWords(before, words);
  console.log(`${words.length} words from Bray; ${before === after ? "nothing to change" : "the app needs updating"}`);
  if (process.argv.includes("--check")) process.exitCode = before === after ? 0 : 1;
  else if (before !== after) writeFileSync(file, after, "utf8");
}
