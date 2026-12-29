/**
 * Put the owner's "Brahui" marks from the studio onto the dictionary.
 *
 *   node scripts/apply-brahui-verdicts.mjs           change public/brahui/index.html
 *   node scripts/apply-brahui-verdicts.mjs --check   say what would change, change nothing
 *
 * A word marked "Brahui" stops being labelled as borrowed (data-t). The owner is a
 * speaker, and their word outranks the source book here. It is safe to run after
 * every page of marking: what is already applied stays as it is.
 *
 * No word is labelled as coming from Urdu, marked or not: see dropUrdu below.
 *
 * It never removes a word, and never changes which word a translation puts first.
 * What the source book said is kept as data-o, which nobody sees, so the translator
 * can keep its order: an overlap in English glosses is no reason to swap words.
 *
 * "Not Brahui" with a replacement that is exactly one word in the dictionary links the
 * two (data-r): the translator then offers the replacement first. The old word stays,
 * still labelled as borrowed.
 *
 * It does NOT act on "Not sure", on "Words to add", or on a replacement that is not an
 * exact headword. Those need the owner's spelling first; the script lists them.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROW = /<article class="lexrow"[^>]*>/g;
const read = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "").replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/* Typed by ear, and only one dictionary word can be meant: "valey" for vali "but" is vale
   "but", and "varna" for varnáí "youth" is varná "youth". */
const MEANT = { "w-vali|valey": "vale", "w-varnai|varna": "varná" };
/* Settled with the owner on 26 December: they read hilál as ہلال, the crescent, and for that
   nok is right. The dictionary's hilál is حلال, "halal", so nok must not stand in for it. */
const ANOTHER_WORD = new Set(["w-hilal|nok"]);

export function applyVerdicts(html, decisions) {
  const words = Object.entries(decisions).filter(([key]) => !/^(u:|g:|\+|seed-)/.test(key));
  const answers = new Map(words.filter(([, answer]) => answer.v === "brahui" || (answer.v === "not" && answer.r)));
  const idsOf = new Map();
  for (const [tag] of html.matchAll(ROW)) idsOf.set(read(tag, "data-b"), [...(idsOf.get(read(tag, "data-b")) ?? []), read(tag, "id")]);
  const cleared = [];
  const replaced = [];
  const unspelled = [];
  const next = html.replace(ROW, (tag) => {
    const id = read(tag, "id");
    const latin = read(tag, "data-b");
    const answer = answers.get(id);
    // An id can come to mean another word, so the headword has to agree too.
    if (!answer || answer.b !== latin) return tag;
    answers.delete(id);
    const plain = tag.replace(/\sdata-r="[^"]*"/, "");
    if (answer.v === "not") {
      /* The box is free text. Only an exact, single headword is a spelling to act on. */
      const wanted = MEANT[`${id}|${answer.r}`] ?? answer.r;
      const target = ANOTHER_WORD.has(`${id}|${answer.r}`) ? [] : idsOf.get(wanted) ?? [];
      if (target.length !== 1 || target[0] === id) { unspelled.push(latin); return plain; }
      if (read(tag, "data-r") !== target[0]) replaced.push({ id, latin, by: wanted });
      return plain.replace(/(\sdata-b="[^"]*")/, `$1 data-r="${target[0]}"`);
    }
    const donor = read(tag, "data-t");
    if (!donor) return plain;
    cleared.push({ id, latin, donor });
    return plain.replace(/\sdata-t="/, ' data-o="');
  });
  return { html: next, cleared, replaced, unspelled, lost: [...answers.keys()] };
}

/**
 * No word is labelled as taken from Urdu. The owner, 26 December 2026: Brahui is older than
 * Urdu, so the label makes no sense; Sanskrit, Turkic, Arabic, Farsi and the others stay.
 * "Hindi-Urdu" goes with it. What the book said is kept as data-o, as for the marks.
 */
export function dropUrdu(html) {
  const dropped = [];
  const next = html.replace(ROW, (tag) => {
    const donors = read(tag, "data-t").split(", ").filter(Boolean);
    const kept = donors.filter((donor) => !/Urdu/.test(donor));
    if (kept.length === donors.length) return tag;
    dropped.push(read(tag, "data-b"));
    return kept.length ? tag.replace(/\sdata-t="[^"]*"/, ` data-t="${kept.join(", ")}"`) : tag.replace(/\sdata-t="/, ' data-o="');
  });
  return { html: next, dropped };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const file = join(root, "public/brahui/index.html");
  const decisions = JSON.parse(readFileSync(join(root, "brahui-studio/data/decisions.json"), "utf8"));
  const urdu = dropUrdu(readFileSync(file, "utf8"));
  const result = applyVerdicts(urdu.html, decisions);
  const check = process.argv.includes("--check");
  const before = readFileSync(file, "utf8");
  if (!check && result.html !== before) writeFileSync(file, result.html, "utf8");
  console.log(`${urdu.dropped.length} words ${check ? "would lose" : "lost"} their Urdu label: ${urdu.dropped.join(", ")}`);
  console.log(`${result.cleared.length} words ${check ? "would lose" : "lost"} their borrowed label: ${result.cleared.map((word) => word.latin).join(", ")}`);
  if (result.lost.length) console.log(`No longer in the dictionary under that spelling: ${result.lost.join(", ")}`);
  for (const word of result.replaced) console.log(`${word.by} ${check ? "would now come" : "now comes"} before ${word.latin}`);
  if (result.unspelled.length) console.log(`Replacement is not an exact dictionary word yet: ${result.unspelled.join(", ")}`);
  const count = (verdict) => Object.values(decisions).filter((answer) => answer.v === verdict).length;
  console.log(`Still waiting: ${count("unsure")} not sure, ${count("add")} to add`);
}
