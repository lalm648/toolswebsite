/**
 * Give a word in the dictionary app only sentences that are about that word.
 *
 *   node scripts/fix-brahui-examples.mjs           change public/brahui
 *   node scripts/fix-brahui-examples.mjs --check   say what would change, change nothing
 *
 * The app's sentences were picked by spelling, so xalk "village" came with xalk "struck",
 * kar "deaf" with kar "do!", and şakar "sweet" with a man called Şakar. The book explains
 * every word of every sentence, and that is what decides here: a sentence goes when the
 * word in it is somebody's name, a form of a verb, or another word spelled the same.
 *
 * No word and no meaning is touched. A sentence that goes is not lost: it is kept in
 * brahui-more-sentences.json, where the translator reads it. The sentence file is named by
 * its contents, so its name changes with it, in the app and in its service worker.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROW = /<article class="lexrow"[^>]*>/g;
const read = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const trim = (word) => word.toLowerCase().replace(/^[“‘(]+|[.,!?;:”’)…]+$/g, "");
const plain = (text) => text.toLowerCase().replace(/^to /, "").replace(/\./g, " ").replace(/[^a-z’' ]/g, "").trim();
const VERB = /\b(PST|PRS|IPF|PRF|PLPF|FUT|SBJV|IMP|PCOND)\b/;
/* "Maybe" is cá-va, "I know", said as a word; hal-es "from" is "you take" in the same way. */
const AS_IT_IS = new Set(["w-ca-va", "w-hal-es"]);

const sensesOf = (gloss) => new Set(gloss.split(/[;,]/).map(plain));
/** What the book says this word is, wherever it stands in the sentence. */
function glossesOf([brahui, gloss], latin, verb) {
  const [words, glosses] = [brahui.split(/\s+/), gloss.split(/\s+/)];
  if (words.length !== glosses.length) return [];
  const stem = verb ? latin.replace(/-?i[nń]g$/, "") : latin;
  return glosses.filter((_, at) => {
    const word = trim(words[at]);
    const start = word.split("-")[0];
    return word === stem || start === stem || start.replace(/(.)\1$/, "$1") === stem;
  });
}
const isAbout = (glosses, senses, verb) => glosses.some((gloss) => !gloss.startsWith("PROP") && (verb || !VERB.test(gloss)) && senses.has(plain(gloss.split("-")[0])));

export function findWrong(html, detail) {
  const rows = [...html.matchAll(ROW)].map(([tag]) => ({ id: read(tag, "id"), latin: read(tag, "data-b"), pos: read(tag, "data-p"), senses: sensesOf(read(tag, "data-e")), name: /(^|[;,] )[A-Z]/.test(read(tag, "data-e")) }));
  const spelled = Map.groupBy(rows, (row) => row.latin);
  return rows.flatMap((row) => {
    const examples = detail[row.id.replace(/^w-/, "")]?.ex ?? [];
    if (!examples.length || !row.pos || row.pos === "prop." || AS_IT_IS.has(row.id)) return [];
    const verb = row.pos.startsWith("v");
    const others = spelled.get(row.latin).filter((other) => other !== row);
    const wrong = examples.filter((example) => {
      const glosses = glossesOf(example, row.latin, verb);
      if (!glosses.length || isAbout(glosses, row.senses, verb)) return false;
      return glosses.every((gloss) => (!row.name && /^PROP\b/.test(gloss)) || (!verb && VERB.test(gloss)))
        || others.some((other) => !/^(pron)/.test(row.pos) && ![...other.senses].some((sense) => [...row.senses].some((mine) => sense.includes(mine))) && isAbout(glosses, other.senses, other.pos.startsWith("v")));
    });
    return wrong.length ? [{ ...row, verb, wrong }] : [];
  });
}

export function fixExamples(html, detail, more) {
  const next = structuredClone(detail);
  const texts = new Map([...Object.values(detail).flatMap((item) => item.ex ?? []), ...more].map((example) => [example[0], example]));
  const changes = findWrong(html, detail).map(({ id, latin, verb, senses, wrong }) => {
    const slug = id.replace(/^w-/, "");
    const before = detail[slug].ex;
    const kept = before.filter((example) => !wrong.includes(example));
    // Only sentences with a place in the book: the app prints it under each one.
    const found = [...texts.values()].filter((example) => example[3] && !before.includes(example) && !before.some((one) => one[0] === example[0]) && example[2].length <= 160 && !/urinat|\bpee\b|fart/i.test(example[2]) && isAbout(glossesOf(example, latin, verb), senses, verb))
      .sort((a, b) => a[2].length - b[2].length).slice(0, before.length - kept.length);
    const after = [...kept, ...found];
    if (after.length) next[slug].ex = after;
    else delete next[slug].ex;
    return { id, latin, wrong: wrong.map((example) => example[0]), found: found.map((example) => example[0]), left: after.length };
  });
  const still = new Set([...Object.values(next).flatMap((item) => item.ex ?? []), ...more].map((example) => example[0]));
  const saved = [...new Map(Object.values(detail).flatMap((item) => item.ex ?? []).filter((example) => !still.has(example[0])).map((example) => [example[0], example])).values()];
  const count = new Map(changes.map(({ id, left }) => [id, left]));
  const page = html.replace(ROW, (tag) => {
    const id = read(tag, "id");
    return count.has(id) ? tag.replace(/\sdata-x="[^"]*"/, count.get(id) ? ` data-x="${count.get(id)}"` : "") : tag;
  });
  return { html: page, detail: next, more: [...more, ...saved], changes, saved };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const app = join(root, "public/brahui");
  const old = readdirSync(app).find((name) => /^lexdetail\..*\.json$/.test(name));
  const morePath = join(root, "src/lib/data/brahui-more-sentences.json");
  const result = fixExamples(readFileSync(join(app, "index.html"), "utf8"), JSON.parse(readFileSync(join(app, old), "utf8")), JSON.parse(readFileSync(morePath, "utf8")));
  for (const { latin, wrong, found, left } of result.changes) console.log(`${latin}: ${wrong.length} out, ${found.length} in, ${left} now\n  - ${wrong.join("\n  - ")}${found.map((text) => `\n  + ${text}`).join("")}`);
  console.log(`${result.changes.length} words, ${result.saved.length} sentences kept for the translator`);
  if (!process.argv.includes("--check") && result.changes.length) {
    const json = JSON.stringify(result.detail);
    const name = `lexdetail.${createHash("sha256").update(json).digest("hex").slice(0, 12)}.json`;
    writeFileSync(join(app, name), json);
    writeFileSync(join(app, "index.html"), result.html.replaceAll(old, name));
    const worker = readFileSync(join(app, "sw.js"), "utf8");
    writeFileSync(join(app, "sw.js"), worker.replaceAll(old, name).replace(/const VERSION = "(\d+)"/, (_, n) => `const VERSION = "${Number(n) + 1}"`));
    writeFileSync(morePath, JSON.stringify(result.more).replace(/\],\[/g, "],\n["));
    rmSync(join(app, old));
    console.log(`${old} is now ${name}`);
  }
}
