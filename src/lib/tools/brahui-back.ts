import { irregularForms } from "./brahui-verbs.ts";
import { manyEnglish } from "./brahui-written.ts";
import type { Case, Direction, Match, WordResult } from "./brahui-translate";

/*
  Brahui back into Urdu and English, a whole sentence at a time.

  Urdu keeps Brahui's order, so it is the words in place with the verb put into its form.
  English is put in English order. Either one is shown only if this same translator turns it
  back into the very Brahui that was typed; if it does not, nothing is claimed and the
  sentence stays word by word.
*/
type Kind = "who" | "whose" | "whom" | "ask" | "is" | "and" | "verb" | "thing" | "like" | "place" | "other";
type Part = { latin: string; kind: Kind; urdu: string; english: string; person?: string; tag?: string; ending?: Case; object?: boolean; how?: "now" | "was" | "can" | "must"; done?: boolean; female?: boolean; word?: string };

/** Whom one speaks to: "how are you, brother". */
export const CALLED = new Set("brother sister friend father mother son daughter uncle aunt sir boy girl child grandfather grandmother dear mum dad".split(" "));

const WHO: Record<string, [urdu: string, english: string, person: string]> = {
  í: ["میں", "I", "1SG"], ní: ["تم", "you", "2SG"], o: ["وہ", "he", "3SG"], nan: ["ہم", "we", "1PL"], num: ["تم لوگ", "you all", "2PL"], ofk: ["وہ لوگ", "they", "3PL"], dá: ["یہ", "this", "3SG"],
};
const WHOSE: Record<string, [urdu: string, english: string]> = {
  kaná: ["میرا", "my"], ná: ["تمہارا", "your"], oná: ["اس کا", "his"], naná: ["ہمارا", "our"], oftá: ["ان کا", "their"], dinná: ["کس کا", "whose"], tená: ["اپنا", "own"], numá: ["تم لوگوں کا", "your"], dáná: ["اس کا", "his"], otá: ["ان کا", "their"], dáftá: ["ان کا", "their"],
};
const WHOM: Record<string, [urdu: string, english: string, ending?: Case]> = {
  kane: ["مجھے", "me"], ne: ["تمہیں", "you"], ode: ["اسے", "him"], nane: ["ہمیں", "us"], ofte: ["انہیں", "them"],
  kanto: ["میرے ساتھ", "with me", "with"], neton: ["تمہارے ساتھ", "with you", "with"], oŕton: ["اس کے ساتھ", "with him", "with"], kankin: ["میرے لیے", "for me", "for"], nekin: ["تمہارے لیے", "for you", "for"], oŕkin: ["اس کے لیے", "for him", "for"],
  kaneán: ["مجھ سے", "from me", "from"], neán: ["تم سے", "from you", "from"], oŕán: ["اس سے", "from him", "from"],
};
const ASK: Record<string, [urdu: string, english: string]> = { ant: ["کیا", "what"], der: ["کون", "who"], aráŕek: ["کہاں", "where"], aráŕe: ["کہاں", "where"], amar: ["کیسے", "how"], antae: ["کیوں", "why"] };
const IS: Record<string, Array<[person: string, not?: boolean, past?: boolean]>> = {
  are: [["3SG"]], uŧ: [["1SG"]], us: [["2SG"]], e: [["3SG"]], un: [["1PL"]], ure: [["2PL"]], o: [["3PL"]], affuŧ: [["1SG", true]], affes: [["2SG", true]], af: [["3SG", true]], affas: [["3PL", true]],
  assuŧ: [["1SG", false, true]], assus: [["2SG", false, true]], as: [["3SG", false, true]], assun: [["1PL", false, true]], assur: [["3PL", false, true]], allav: [["3SG", true, true]], allavas: [["3PL", true, true]],
  affan: [["1PL", true]], affere: [["2PL", true]], assure: [["2PL", false, true]], allavaŧ: [["1SG", true, true]], allaves: [["2SG", true, true]], allavan: [["1PL", true, true]], allavere: [["2PL", true, true]],
};
const URDU_IS: Record<string, string> = { "1SG": "ہوں", "2SG": "ہو", "3SG": "ہے", "1PL": "ہیں", "2PL": "ہو", "3PL": "ہیں" };
const several = (person: string) => person !== "1SG" && person !== "3SG";
const was = (person: string, female = false) => (female ? "تھی" : several(person) ? "تھے" : "تھا");

/* Feminine in Urdu: nearly every thing that ends in ی, but not these; and these, which do not. */
const MALE = new Set("پانی آدمی بھائی گھی موتی دہی جی ہاتھی ساتھی قاضی سپاہی درزی قیدی".split(" "));
const FEMALE = new Set("بہن ماں عورت آنکھ رات بات کتاب بھینس گائے زمین دیوار آواز نیند خبر جگہ شام صبح زبان چیز آگ ہوا دعا بارش سڑک میز ناک گردن محبت جنگ مدد قیمت شادی لومڑی چائے".split(" "));
const isFemale = (word: string) => { const last = word.split(" ").pop()!; return FEMALE.has(last) || (/ی$/.test(last) && !MALE.has(last)); };
const she = (word: string) => word.replace(/ا$/, "ی");
/** Before کا، میں، سے and the rest: گھوڑا → گھوڑے. */
const bent = (word: string) => word.replace(/([^\sآ]{2,})ا$/, (whole, stem: string) => (/(خد|دری|باب|راج|چچ|دع|ہو)$/.test(stem) ? whole : `${stem}ے`));

const DONE: Record<string, string> = { کر: "کیا", جا: "گیا", دی: "دیا", لی: "لیا", پی: "پیا", ہو: "ہوا" };
/* Verbs done to nothing, which take no نے. */
const NO_NE = new Set("آ جا بیٹھ سو ہنس گر مر پہنچ نکل رہ چل بھاگ لا بول ہو اٹھ چڑھ مل رو ڈر اتر دوڑ لوٹ جاگ کود بھول پھنس لگ بن ٹھہر رک بچ تھک".split(" "));

export function urduVerb(infinitive: string, tag: string, { how, female = false }: { how?: Part["how"]; female?: boolean } = {}): string | undefined {
  const words = infinitive.split(" ");
  const last = words.pop()!;
  if (!/نا$/.test(last)) return undefined;
  const stem = last.slice(0, -2);
  const before = words.length ? `${words.join(" ")} ` : "";
  const parts = tag.split(".");
  const not = parts[0] === "NEG" ? (parts.shift(), "نہیں ") : "";
  const [tense, person = "2SG"] = parts;
  const one = !several(person);
  const doing = (root: string) => root + (female ? "تی" : one ? "تا" : "تے");
  const past = DONE[stem] ?? (/[اآویے]$/.test(stem) ? `${stem}یا` : `${stem}ا`);
  const done = female ? (stem === "کر" ? "کی" : /^(دی|لی|پی)$/.test(stem) ? stem : /یا$|وا$/.test(past) ? `${past.slice(0, -2)}${stem === "ہو" ? "وئی" : "ئی"}` : `${past.slice(0, -1)}ی`)
    : one || !NO_NE.has(stem) ? past : /یا$/.test(past) ? `${past.slice(0, -2)}ئے` : stem === "ہو" ? "ہوئے" : `${past.slice(0, -1)}ے`;
  const vowel = /[اآو]$/.test(stem);
  const may = { دی: { "1SG": "دوں", "2SG": "دو", "3SG": "دے", MANY: "دیں" }, لی: { "1SG": "لوں", "2SG": "لو", "3SG": "لے", MANY: "لیں" } }[stem]
    ?? { "1SG": `${stem}${vowel ? "ؤں" : "وں"}`, "2SG": `${stem}${vowel ? "ؤ" : "و"}`, "3SG": `${stem}${vowel ? "ئے" : "ے"}`, MANY: `${stem}${vowel ? "ئیں" : "یں"}` };
  const maybe = may[(person === "2PL" ? "2SG" : /1PL|3PL/.test(person) ? "MANY" : person) as "MANY"];
  if (how === "must") return `${infinitive} ${tag}`;
  if (how === "now" || how === "was") return `${before}${not}${stem} ${female ? "رہی" : one ? "رہا" : "رہے"} ${how === "now" ? URDU_IS[person] : was(person, female)}`;
  if (how === "can") return tense === "PRS" ? `${before}${not}${stem} ${doing("سک")}${not ? "" : ` ${URDU_IS[person]}`}` : undefined;
  const taken = !NO_NE.has(stem);
  switch (tense) {
    case "PRS": return `${before}${not}${doing(stem)}${not ? "" : ` ${URDU_IS[person]}`}`;
    case "PST": return `${before}${not}${done}`;
    case "PRF": return `${before}${not}${done} ${taken ? "ہے" : URDU_IS[person]}`;
    case "PLPF": return `${before}${not}${done} ${taken ? (female ? "تھی" : "تھا") : was(person, female)}`;
    case "IPF": return `${before}${not}${doing(stem)} ${was(person, female)}`;
    case "PCOND": return `${before}${not}${done} ہوتا`;
    case "FUT": return `${before}${not}${maybe} ${female ? "گی" : one ? "گا" : "گے"}`;
    case "SBJV": return `${before}${not ? "نہ " : ""}${maybe}`;
    case "IMP": return `${before}${not ? "مت " : ""}${may["2SG"]}`;
    default: return undefined;
  }
}

const AM: Record<string, string> = { "1SG": "am", "3SG": "is" };
const WERE = (person: string) => (person === "1SG" || person === "3SG" ? "was" : "were");
const vowelEnd = /^(open|visit|listen|gather|happen|remember|answer|enter|offer|suffer|wander|cover|gallop|whisper|ripen|frighten)$/;
const double = (base: string) => /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base) && !vowelEnd.test(base);
const ing = (base: string) => (/ie$/.test(base) ? `${base.slice(0, -2)}ying` : /[^eo]e$/.test(base) ? `${base.slice(0, -1)}ing` : `${base}${double(base) ? base.slice(-1) : ""}ing`);
const ed = (base: string) => (/e$/.test(base) ? `${base}d` : /[^aeiou]y$/.test(base) ? `${base.slice(0, -1)}ied` : `${base}${double(base) ? base.slice(-1) : ""}ed`);
const es = (base: string) => (base === "have" ? "has" : /(s|sh|ch|x|z|o)$/.test(base) ? `${base}es` : /[^aeiou]y$/.test(base) ? `${base.slice(0, -1)}ies` : `${base}s`);

/** The helper, which goes before the doer in a question, and the rest. */
export function englishVerb(verb: string, tag: string, how: Part["how"], ask: boolean): [helper: string, rest: string] | undefined {
  const [base, ...more] = verb.split(" ");
  const tail = more.length ? ` ${more.join(" ")}` : "";
  const parts = tag.split(".");
  const not = parts[0] === "NEG" ? (parts.shift(), " not") : "";
  const [tense, person = "2SG"] = parts;
  const odd = irregularForms[base];
  const [past, participle] = odd ?? [ed(base), ed(base)];
  if (how === "now") return [`${AM[person] ?? "are"}${not}`, ing(base) + tail];
  if (how === "was") return [`${WERE(person)}${not}`, ing(base) + tail];
  if (how === "can") return tense === "PRS" ? [not ? "cannot" : "can", base + tail] : undefined;
  switch (tense) {
    case "PRS": return not || ask ? [`${person === "3SG" ? "does" : "do"}${not}`, base + tail] : ["", (person === "3SG" ? es(base) : base) + tail];
    case "PST": return not || ask ? [`did${not}`, base + tail] : ["", past + tail];
    case "PRF": return [`${person === "3SG" ? "has" : "have"}${not}`, participle + tail];
    case "PLPF": return [`had${not}`, participle + tail];
    case "IPF": return not || ask ? undefined : ["", `used to ${base}${tail}`];
    case "PCOND": return [`would${not} have`, participle + tail];
    case "FUT": return [`will${not}`, base + tail];
    case "SBJV": return [`should${not}`, base + tail];
    case "IMP": return ["", `${not ? "do not " : ""}${base}${tail}`];
    default: return undefined;
  }
}

const URDU_CASE: Record<Case, string> = { in: "میں", to: "کی طرف", from: "سے", with: "کے ساتھ", for: "کے لیے", give: "کو", by: "سے" };
/* kunińg is "eat" and "drink": which one depends on what. */
const DRINK = /^(water|milk|tea|juice|wine|buttermilk|sherbet)$/;
const plain = (sense: string) => sense.replace(/\([^)]*\)/g, "").replace(/^to /, "").trim();

/** What one typed word can be, likeliest first. */
function partsOf({ source, matches: all }: WordResult, last: boolean, first: boolean): Part[] {
  // Dá is "this" and da is "ten": what is spelled exactly as typed is what was meant.
  const exact = all.filter((match) => match.latin === source.normalize("NFC").toLowerCase());
  // "Big brother" before "elder, brother".
  const matches = [...(exact.length ? exact : all)].sort((a, b) => (last ? 0 : Number(b.pos === "a.") - Number(a.pos === "a.")));
  const out: Part[] = [];
  const seen = new Set<string>();
  const put = (part: Part) => { const key = [part.latin, part.kind, part.urdu, part.english, part.tag].join("|"); if (!seen.has(key)) { seen.add(key); out.push(part); } };
  for (const match of matches) {
    const { latin } = match;
    if (Object.hasOwn(IS, latin)) for (const [person, not, past] of IS[latin]) if (last) put({ latin, kind: "is", person, urdu: `${not ? "نہیں " : ""}${past ? was(person) : URDU_IS[person]}`, english: `${past ? WERE(person) : AM[person] ?? "are"}${not ? " not" : ""}` });
    if (match.form) {
      const { tag, urdu, english, object } = match.form;
      for (let index = 0; index < Math.min(2, Math.max(urdu.length, english.length)); index++) put({ latin, kind: "verb", tag, person: tag.match(/[123][SP][GL]/)?.[0], object, urdu: urdu[index] ?? urdu[0] ?? "", english: plain(english[index] ?? english[0] ?? "") });
      // The owner gave کھانا for kunińg; it is drinking too when it is water.
      if (english.includes("drink") && !urdu.includes("پینا")) put({ latin, kind: "verb", tag, person: tag.match(/[123][SP][GL]/)?.[0], object, urdu: "پینا", english: "drink" });
      continue;
    }
    if (Object.hasOwn(WHO, latin) && !last) {
      const [urdu, english, person] = WHO[latin];
      put({ latin, kind: "who", urdu, english, person });
      if (latin === "o" && !first) put({ latin, kind: "and", urdu: "اور", english: "and" });
      continue;
    }
    if (Object.hasOwn(WHOSE, latin)) { put({ latin, kind: "whose", urdu: WHOSE[latin][0], english: WHOSE[latin][1] }); continue; }
    if (Object.hasOwn(WHOM, latin)) { const [urdu, english, ending] = WHOM[latin]; put({ latin, kind: ending ? "place" : "whom", urdu, english, ending }); continue; }
    if (Object.hasOwn(ASK, latin)) { put({ latin, kind: "ask", urdu: ASK[latin][0], english: ASK[latin][1] }); continue; }
    const urdu = match.urdu.split("، ").filter(Boolean);
    const english = match.english.split(/[;,]/).map(plain).filter(Boolean);
    if (!english.length) continue;
    const kind: Kind = match.ending ? (match.ending.kind === "whose" ? "whose" : match.ending.kind === "give" ? "whom" : "place") : match.pos === "num." || /^(every|each|all|some|one|first|totally)$/.test(english[0]) ? "other" : match.pos.startsWith("n") ? "thing" : match.pos === "a." ? "like" : "other";
    for (let index = 0; index < (match.ending ? 1 : 2); index++) {
      const said = urdu[index] ?? (index ? "" : urdu[0] ?? "");
      const word = english[index] ?? english[0];
      if (index && !urdu[index] && !english[index]) break;
      if (!match.ending) { put({ latin, kind, urdu: said, english: word, female: isFemale(said) }); continue; }
      const end = match.ending.kind;
      const name = match.ending.english === "home" ? "house" : match.ending.english;
      put({ latin, kind, ending: end === "whose" ? undefined : end, urdu: said && (end === "whose" ? `${bent(said)} کا` : `${bent(said)} ${URDU_CASE[end]}`), word: said, english: end === "whose" ? `the ${name}'s` : end === "give" ? name : `${end}|${name}`, female: isFemale(said) });
    }
  }
  return out.slice(0, 4);
}

/** karsá us, hinińg keva and hinoí e are one verb each. */
function joined(parts: Part[]): Part[] {
  const out: Part[] = [];
  for (const part of parts) {
    const before = out[out.length - 1];
    const latin = before ? `${before.latin} ${part.latin}` : "";
    const denied = /نہیں/.test(part.urdu) ? "NEG." : "";
    const past = /تھ/.test(part.urdu);
    if (before?.kind === "verb" && before.tag === "CVB" && part.kind === "is") out[out.length - 1] = { ...before, latin, person: part.person, tag: `${denied}PRS.${part.person}`, how: past ? "was" : "now" };
    else if (before?.kind === "verb" && before.tag === "GRDV" && part.kind === "is" && part.person === "3SG") out[out.length - 1] = { ...before, latin, tag: `${denied ? "نہیں " : ""}${past ? "تھا" : "ہے"}`, how: "must", english: `${past ? (denied ? "did not have to" : "had to") : denied ? "do not have to" : "must"} ${before.english}` };
    else if (before?.kind === "verb" && before.tag === "INF" && part.kind === "verb" && /^k(e|a)/.test(part.latin) && /PRS/.test(part.tag ?? "")) out[out.length - 1] = { ...before, latin, person: part.person, tag: part.tag, how: "can" };
    else out.push(part);
  }
  return out;
}

/** The person when the doer is not said, as Brahui often leaves it out. */
const leftOut = (person?: string) => Object.entries(WHO).find(([latin, who]) => who[2] === person && latin !== "dá")?.[1];
const OWN: Record<string, string> = { "1SG": "my", "2SG": "your", "3SG": "his", "1PL": "our", "2PL": "your", "3PL": "their" };
/** kanto zar are: "with me money is" is having it. */
function having(parts: Part[]): { with: Part; what: Part[]; not: boolean; past: boolean } | undefined {
  const last = parts[parts.length - 1];
  if (last.kind !== "is" || last.person !== "3SG" || parts[0].ending !== "with" || !Object.hasOwn(WHOM, parts[0].latin) || parts.length < 3) return undefined;
  return { with: parts[0], what: parts.slice(1, -1), not: /نہیں/.test(last.urdu), past: /تھ/.test(last.urdu) };
}

function toUrdu(parts: Part[], asked: boolean, bareObject = false): string | undefined {
  const verb = parts[parts.length - 1];
  if (parts.some((part) => !part.urdu)) return undefined;
  if (having(parts)) return toUrdu([{ ...parts[0], urdu: parts[0].urdu.replace("ساتھ", "پاس"), ending: undefined, kind: "other" }, ...parts.slice(1)], asked);
  // One loves "with" someone, and Urdu says سے.
  if (/^(محبت|پیار) /.test(verb.urdu) && parts.some((part) => part.ending === "with")) return toUrdu(parts.map((part) => (part.ending === "with" ? { ...part, ending: "from", urdu: ({ kanto: "مجھ سے", neton: "تم سے", oŕton: "اس سے" } as Record<string, string>)[part.latin] ?? part.urdu.replace("کے ساتھ", "سے") } : part)), asked);
  if (bareObject) {
    if (!parts.some((part) => part.ending === "give" && !Object.hasOwn(WHOM, part.latin))) return undefined;
    parts = parts.map((part) => (part.ending === "give" && !Object.hasOwn(WHOM, part.latin) ? { ...part, kind: "thing", ending: undefined, urdu: part.word ?? part.urdu } : part));
  }
  const until = parts.findIndex((part) => part.kind === "who" || part.kind === "thing" || (part.kind === "ask" && part.latin === "der"));
  const doer = parts[until];
  const spoken = !doer || parts.slice(0, until).every((part) => part.kind === "whose" || part.kind === "like" || part.kind === "ask");
  const things = parts.filter((part, index) => part.kind === "thing" && index !== until);
  const stem = verb.urdu.split(" ").pop()!.slice(0, -2);
  const marks = verb.kind === "verb" && !verb.how && /^(NEG\.)?(PST|PRF|PLPF|PCOND)/.test(verb.tag ?? "") && !NO_NE.has(stem);
  const female = marks ? !parts.some((part) => part.kind === "whom") && Boolean(verb.urdu.includes(" ") ? isFemale(verb.urdu.split(" ").slice(0, -1).join(" ")) : things[things.length - 1]?.female) : Boolean(doer?.kind === "thing" && doer.female);
  // "Took two goats": who took them is not said, and نے needs someone.
  if (marks && (!doer || !spoken)) return undefined;
  const words = parts.map((part, index) => {
    if (part.kind === "verb") return urduVerb(part.urdu, part.tag!, { how: part.how, female });
    if (part.kind === "is") return female ? part.urdu.replace("تھا", "تھی") : part.urdu;
    const thing = parts.slice(index + 1).find((next) => next.kind === "thing" || next.ending || next.kind === "whom" || next.kind === "whose");
    if (part.kind === "whose" || (part.kind === "like" && thing)) {
      if (thing?.female) return she(part.urdu);
      return thing && (thing.ending || thing.kind === "whom" || thing.kind === "whose" || (marks && thing === doer)) ? part.urdu.replace(/ا$/, "ے") : part.urdu;
    }
    if (part.kind === "like" && female && !thing) return she(part.urdu);
    if (part === doer && marks) return `${({ وہ: "اس", "وہ لوگ": "ان لوگوں", یہ: "اس", کون: "کس" } as Record<string, string>)[part.urdu] ?? bent(part.urdu)} نے`.replace("ان لوگوں نے", "انہوں نے");
    return part.urdu;
  });
  return words.every(Boolean) ? words.join(" ") + (asked ? "؟" : "") : undefined;
}

function toEnglish(parts: Part[], asked: boolean): string | undefined {
  const verb = parts[parts.length - 1];
  const has = having(parts);
  if (has) {
    const [, english] = WHOM[has.with.latin];
    const who = ({ "with me": ["I", "have"], "with you": ["you", "have"], "with him": ["he", "has"] } as Record<string, [string, string]>)[english];
    if (!who || asked || has.what.some((part) => !/^(thing|like)$/.test(part.kind) || !part.english)) return undefined;
    const what = has.what.map((part) => part.english).join(" ");
    return has.past ? `${who[0]} ${has.not ? "did not have" : "had"} ${what}` : `${who[0]} ${has.not ? `${who[1] === "has" ? "does" : "do"} not have` : who[1]} ${what}`;
  }
  const rest = parts.slice(0, -1);
  if (rest.some((part) => part.kind === "verb" || part.kind === "is" || !part.english)) return undefined;
  if (rest.some((part) => (part.kind === "other" && !WHEN.has(part.english)) || part.kind === "and" || (part.kind === "thing" && !/^[a-z' ]+$/i.test(part.english)))) return undefined;
  /* Words that belong together: "my big house". */
  type Group = { text: string; kind: Kind; person: string; ending?: Case };
  const groups: Group[] = [];
  let open: string[] = [];
  let marked = false;
  const owner = verb.person ?? rest.find((part) => part.kind === "who")?.person ?? "3SG";
  for (const part of rest) {
    if (part.kind === "whose" || part.kind === "like") { open.push(part.latin === "tená" ? OWN[owner] : open.length && part.kind === "whose" ? part.english.replace(/^the /, "") : part.english); marked ||= part.kind === "whose"; continue; }
    const place = part.ending && part.kind === "place" && part.english.includes("|") ? part.english.split("|") : undefined;
    const name = place ? place[1] : part.english;
    const the = !marked && !/^[A-Z]/.test(name) && (part.kind === "thing" || place || (part.kind === "whom" && part.ending)) ? "the " : "";
    groups.push({ text: `${place ? `${place[0]} ` : ""}${open.length ? `${marked ? "" : "the "}${open.join(" ")} ` : the}${name}`, kind: part.kind, person: part.person ?? "3SG", ending: part.ending });
    open = []; marked = false;
  }
  const ask = groups.find((group) => group.kind === "ask");
  let others = groups.filter((group) => group !== ask);
  const command = /IMP/.test(verb.tag ?? "");
  let doer = command ? undefined : others.find((group) => group.kind === "who") ?? (verb.how === "must" ? others.find((group) => group.kind === "whom") : others.find((group) => group.kind === "thing"));
  const hidden = !command && !doer && ask?.text !== "who" ? leftOut(verb.person) : undefined;
  if (!command && !doer && ask?.text !== "who") {
    if (!hidden) return undefined;
    doer = { text: hidden[1], kind: "who", person: hidden[2] };
  }
  others = others.filter((group) => group !== doer);
  // Bread is eaten, not "the bread": a thing without the ending is any such thing.
  const bare = (group: Group) => (group.kind === "thing" && !open.length ? group.text.replace(/^the (?=\S+$)/, "") : group.text);
  const after = [...others.filter((group) => group.kind === "whom"), ...others.filter((group) => group.kind === "thing"), ...others.filter((group) => group.kind !== "whom" && group.kind !== "thing")].map(bare);
  const end = asked || ask ? "?" : "";
  const mark = asked ? end : "";
  const put = (...words: Array<string | undefined>) => words.filter(Boolean).join(" ") + mark;
  if (verb.kind === "is") {
    const what = open.join(" ");
    if (ask) return ask.text === "who" && !doer ? put("who", verb.english, ...after, what) : put(ask.text, verb.english, doer!.text, ...after, what);
    return asked ? put(verb.english, doer!.text, ...after, what) : put(doer!.text, verb.english, ...after, what);
  }
  if (open.length) return undefined;
  // Nothing is done to a thing by coming or going.
  if (verb.object === false && others.some((group) => group.kind === "thing")) return undefined;
  const love = verb.english === "love" ? after.findIndex((words) => words.startsWith("with ")) : -1;
  if (love !== -1) after[love] = after[love].slice(5);
  if (verb.how === "must") return ask || asked ? undefined : put(({ me: "I", him: "he", us: "we", them: "they" } as Record<string, string>)[doer!.text] ?? doer!.text, verb.english, ...after);
  const person = verb.tag!.match(/[123][SP][GL]/)?.[0];
  if (doer && person && doer.person !== person && !(doer.kind === "thing" && person === "3PL")) return undefined;
  const who = ask?.text === "who" && !doer;
  const made = englishVerb(verb.english, verb.tag!, verb.how, Boolean((ask && !who) || asked));
  if (!made) return undefined;
  const [helper, said] = made;
  if (who) return put("who", helper, said, ...after);
  if (ask || asked) return put(ask?.text, helper, doer?.text, said, ...after);
  return put(doer?.text, helper, said, ...after);
}

/* Where a word like this goes in English is known; for any other, nothing is claimed. */
const WHEN = new Set("today tomorrow yesterday tonight now here there again".split(" "));
/** Too much for these simple rules: the sentence is left word by word. */
function tooMuch(parts: Part[]): boolean {
  const things = parts.filter((part) => part.kind === "thing").length;
  const verb = parts[parts.length - 1];
  if (parts.length > 6 || things > 2) return true;
  // The second noun with -e would be a second object.
  if (parts.filter((part) => part.ending === "give").length > 1) return true;
  if (verb.object === false && parts.some((part) => part.kind === "whom")) return !/^GRDV$|^(ہے|نہیں|تھا)/.test(verb.tag ?? "");
  const doer = parts.find((part) => part.kind === "who" || part.kind === "thing");
  if (doer?.kind === "thing" && !/IMP/.test(verb.tag ?? "") && verb.person !== "3SG" && verb.how !== "must" && !(verb.object && verb.person)) return true;
  return parts.some((part, index) => {
    const next = parts[index + 1];
    // "Inside of the ruins" is ruins' and then inside: not one of the simple endings.
    if ((part.kind === "whose" || part.kind === "like") && next && !["thing", "like", "whose", "whom", "place", "is"].includes(next.kind)) return true;
    return part.kind === "whose" && next?.kind === "is";
  });
}

/** Whether the words that came back are the ones that were typed. */
function same(wanted: string, words: WordResult[]): boolean {
  if (words[0]?.other?.latin === wanted) return true;
  let left = `${wanted} `;
  for (const { matches } of words) {
    const next = matches.find((match) => left.startsWith(`${match.latin} `));
    if (!next) return false;
    left = left.slice(next.latin.length + 1);
  }
  return left === "";
}

export function readBack(words: WordResult[], asked: boolean, forward: (text: string, direction: Direction) => WordResult[]): { urdu?: string; english?: string } {
  /* ní amar us ílum: the one spoken to comes last. */
  const called = words.length > 2 ? words[words.length - 1].matches.find((match) => match.english.split(/[;,]/).some((sense) => CALLED.has(sense.trim()))) : undefined;
  if (called && !words[words.length - 1].matches.some((match) => match.form || Object.hasOwn(IS, match.latin))) {
    const mine = words[words.length - 2].matches[0]?.latin === "kaná" ? 1 : 0;
    const main = readBack(words.slice(0, -1 - mine), asked, forward);
    const name = called.english.split(/[;,]/).map((sense) => sense.trim()).find((sense) => CALLED.has(sense))!;
    const urdu = called.urdu.split("، ")[0];
    return { ...(main.urdu && urdu ? { urdu: `${main.urdu}، ${mine ? (isFemale(urdu) ? "میری " : "میرے ") : ""}${urdu}` } : {}), ...(main.english ? { english: `${main.english}, ${mine ? "my " : ""}${name}` } : {}) };
  }
  if (words.length < 2 || words.length > 9 || words.some((word) => !word.matches.length)) return {};
  const people = asked ? undefined : havingPeople(words, forward);
  if (people) return people;
  const options = words.map((word, index) => partsOf(word, index === words.length - 1, index === 0));
  if (options.some((list) => !list.length)) return {};
  let ways: Part[][] = [[]];
  // The verb is last, and says most: its first choice is tried with every other word first.
  for (const list of [...options].reverse()) ways = ways.flatMap((way) => list.map((part) => [part, ...way])).slice(0, 48);
  const out: { urdu?: string; english?: string } = {};
  const tried = new Set<string>();
  for (const way of ways) {
    const parts = joined(way);
    if (!/^(verb|is)$/.test(parts[parts.length - 1].kind) || parts.slice(0, -1).some((part) => part.kind === "verb") || tooMuch(parts)) continue;
    const latin = parts.map((part) => part.latin).join(" ");
    const verb = parts[parts.length - 1];
    if (verb.kind === "verb" && /^(eat|drink)$/.test(verb.english) && parts.some((part) => DRINK.test(part.english)) !== (verb.english === "drink") && options[options.length - 1].length > 1) continue;
    const hidden = Object.entries(WHO).find(([one, who]) => who[2] === verb.person && one !== "dá")?.[0];
    for (const [key, direction, text] of [["urdu", "ur", toUrdu(parts, asked)], ["urdu", "ur", toUrdu(parts, asked, true)], ["english", "en", toEnglish(parts, asked)]] as const) {
      if (out[key] || !text || tried.has(text)) continue;
      tried.add(text);
      // That it is asked is told apart from the words, so the mark is not one of them.
      const came = forward(text.replace(/[?؟]$/, ""), direction);
      if (same(latin, came) || (hidden && same(`${hidden} ${latin}`, came))) out[key] = text.replace(/[?؟]$/, "");
    }
    if (out.urdu && out.english) break;
  }
  if (out.urdu || out.english) return out;
  /* "My big house" has no verb, and is not a sentence, but it is not word by word either. */
  for (const way of ways) {
    const thing = way[way.length - 1];
    if (!(thing.kind === "thing" || (thing.kind === "place" && thing.word)) || !way.slice(0, -1).every((part) => part.kind === "whose" || part.kind === "like") || !way.some((part) => part.kind === "whose" || part.kind === "like")) continue;
    const latin = way.map((part) => part.latin).join(" ");
    const [place, name] = thing.english.includes("|") ? thing.english.split("|") : ["", thing.english === "home" ? "house" : thing.english];
    const owner = way.findIndex((part) => part.kind === "whose");
    const english = [place, ...(owner === -1 ? ["the"] : []), ...way.slice(0, -1).map((part, index) => (index ? part.english.replace(/^the /, "") : part.english)), name].filter(Boolean).join(" ");
    const urdu = way.every((part) => part.urdu) ? agreed(way) : undefined;
    if (!out.english && same(latin, forward(english, "en"))) out.english = english;
    if (!out.urdu && urdu && same(latin, forward(urdu, "ur"))) out.urdu = urdu;
    if (out.english && out.urdu) break;
  }
  return out;
}

const HAS: Record<string, [urdu: string, english: string]> = {
  kane: ["میرے", "I have"], kaná: ["میرے", "I have"], ne: ["تمہارے", "you have"], ná: ["تمہارے", "you have"], ode: ["اس کے", "he has"], oná: ["اس کے", "he has"],
  nane: ["ہمارے", "we have"], naná: ["ہمارے", "we have"], ofte: ["ان کے", "they have"], oftá: ["ان کے", "they have"],
};
/** Kane irá ílum are, and kaná irá ílum o: the owner says both. */
function havingPeople(words: WordResult[], forward: (text: string, direction: Direction) => WordResult[]): { urdu: string; english: string } | undefined {
  if (words.length !== 4) return undefined;
  const who = words[0].matches.find((match) => Object.hasOwn(HAS, match.latin));
  const count = words[1].matches.find((match) => match.pos === "num." && !/^(one|both|first)\b/.test(match.english));
  const thing = words[2].matches.find((match) => match.pos.startsWith("n") && !match.ending);
  const is = words[3].matches.find((match) => /^(are|o|assaka|assur)$/.test(match.latin));
  if (!who || !count || !thing || !is) return undefined;
  const past = is.latin.startsWith("ass");
  const [urdu, english] = HAS[who.latin];
  const said = {
    urdu: `${urdu} ${count.urdu.split("، ")[0]} ${thing.urdu.split("، ")[0]} ${past ? "تھے" : "ہیں"}`,
    english: `${past ? english.replace(/ (have|has)$/, " had") : english} ${plain(count.english.split(/[;,]/)[0])} ${manyEnglish(plain(thing.english.split(/[;,]/)[0]))}`,
  };
  const latin = [who, count, thing, is].map((match) => match.latin).join(" ");
  return same(latin, forward(said.urdu, "ur")) || same(latin, forward(said.english, "en")) ? said : undefined;
}

/** میرا before a feminine word is میری, and before one with an ending میرے. */
function agreed(parts: Part[]): string {
  return parts.map((part, index) => {
    if (part.kind !== "whose" && part.kind !== "like") return part.urdu;
    const thing = parts.slice(index + 1).find((next) => next.kind === "thing" || next.kind === "place" || next.kind === "whom" || next.kind === "whose");
    return !thing ? part.urdu : thing.female ? she(part.urdu) : thing.ending || thing.kind === "whose" ? part.urdu.replace(/ا$/, "ے") : part.urdu;
  }).join(" ");
}

/* Ta and tá lean on the word before: "his" after a thing, "him" after a verb. */
const LEANS: Record<string, [thing: [urdu: string, english: string], verb: [urdu: string, english: string]]> = {
  ta: [["اس کا", "his"], ["اسے", "him"]], te: [["اس کا", "his"], ["اسے", "him"]], ti: [["اس کا", "his"], ["اسے", "him"]], tá: [["ان کا", "their"], ["انہیں", "them"]],
};
const SMALL: Record<string, string> = { ki: "کہ", ham: "بھی", na: "نہ" };
/** The chosen meanings in Brahui's order, each with its ending and its time. One word gives two of its meanings. */
export function wordByWord(picks: Match[]): { urdu?: string; english: string } {
  const verbs = picks.map((pick) => Boolean(pick.form && pick.form.tag !== "INF"));
  const parts = picks.map((pick, index): Part => {
    const { latin } = pick;
    const closes = index === picks.length - 1 || picks[index + 1].latin === "ki";
    const senses = (list: string) => list.split(/[;,،]/).map((sense) => sense.trim()).filter(Boolean);
    const plainly: Part = { latin, kind: "other", urdu: senses(pick.urdu)[0] ?? SMALL[latin] ?? "", english: plain(senses(pick.english)[0] ?? "") };
    if (picks.length > 1 && Object.hasOwn(LEANS, latin) && index) { const [urdu, english] = LEANS[latin][Number(verbs[index - 1])]; return { latin, kind: "other", urdu, english }; }
    if (latin === "o" && index && !closes) return { latin, kind: "and", urdu: "اور", english: "and" };
    if (picks.length === 1 && !pick.form && !pick.ending) return { ...plainly, urdu: senses(pick.urdu).slice(0, 2).join("، ") || plainly.urdu, english: senses(pick.english).slice(0, 2).join(", ") };
    const part = partsOf({ source: latin, matches: [pick] }, closes && picks.length > 1, !index)[0];
    if (!part) return plainly;
    if (part.kind !== "verb") return { ...part, urdu: part.urdu || plainly.urdu, english: part.english.includes("|") ? part.english.replace("|", " the ") : part.english || plainly.english };
    const tag = part.tag ?? "";
    // "Ant mas" is "what happened".
    if (part.english === "become" && picks[index - 1]?.latin === "ant") part.english = "happen";
    const who = picks.length === 1 && !/IMP|INF|CVB|GRDV/.test(tag) ? leftOut(part.person) : undefined;
    const english = tag === "CVB" ? ing(part.english) : tag === "INF" ? `to ${part.english}` : englishVerb(part.english, tag, undefined, false)?.filter(Boolean).join(" ") ?? part.english;
    const urdu = !part.urdu ? "" : tag === "CVB" ? `${part.urdu.replace(/نا$/, "تے")} ہوئے` : urduVerb(part.urdu, tag) ?? part.urdu;
    return { ...part, urdu: who && urdu ? `${who[0]} ${urdu}` : urdu, english: who ? `${who[1]} ${english}` : english };
  });
  return { english: parts.map((part) => part.english).join(" "), ...(parts.every((part) => part.urdu) ? { urdu: agreed(parts) } : {}) };
}
