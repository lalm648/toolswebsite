/*
  Verb forms for the translator, taken word for word from the glossed source texts.

  `xan-issa` under `see-PRS.2SG` is the form for "you see". Nothing is built from a
  rule: a person or tense the texts do not show has no form here, and the translator
  then says so. That is the owner's rule: never invent Brahui.
*/
type Example = [brahui: string, gloss: string, ...rest: unknown[]];
type Token = { stem: string; meaning: string; tag: string; form: string };
type Verb = { at: number; latin: string; gloss: string };
export type VerbForms = Record<string, Record<string, string>>;

const TAG = /^(PST|PRS|IPF|PRF|PLPF|FUT|SBJV|PCOND|IMP|GRDV|CVB|NEG)$/;
const WANTED = /^(NEG\.)?((PST|PRS|IPF|PRF|PLPF|FUT|SBJV|PCOND)\.[123](SG|PL)|IMP(\.PL)?|GRDV|CVB)$/;
const INFINITIVE = /-?i[ńn]g$/;
/* "to take; buy; cover": only the first carries "to", and all three are verbs. */
const senses = (gloss: string) => gloss.split(/[;,]/).map((sense) => sense.replace(/\(.*?\)|[.!?]/g, "").trim().toLowerCase()).filter(Boolean)
  .map((sense) => (sense.startsWith("to ") ? sense : `to ${sense}`));

/** `come.PST.3SG` and `come-PST.3SG` → ["come", "PST.3SG"]. */
export function readVerbGloss(gloss: string): [meaning: string, tag: string] | null {
  const parts = gloss.replace(/[“”.,!?]+$/, "").split(/[-.]/);
  const at = parts.findIndex((part) => TAG.test(part));
  if (at < 1 || parts.slice(0, at).some((part) => /[A-Z0-9=/]/.test(part))) return null;
  const tag = parts.slice(at).join(".").replace(/^PST\.PL$/, "PST.3PL");
  return WANTED.test(tag) ? [`to ${parts.slice(0, at).join(" ")}`, tag] : null;
}

const trim = (token: string) => token.toLowerCase().replace(/^[“‘(]+|[.,!?;:”’)…]+$/g, "");
/** The last two letters, without length marks: him-pá and ka-ppa end alike. */
const last = (form: string) => form.normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(-2);
const shared = (a: string, b: string) => { let n = 0; while (n < a.length && a[n] === b[n]) n++; return n; };

/**
 * Keyed "entry|sense" → tag → the form as the texts write it.
 *
 * `links` are the glossary's own cross-references from an inflected row to its verb
 * (ká-ik → hinińg). They are what ties a stem to a verb it does not resemble.
 */
export function buildVerbForms(verbs: Verb[], examples: Iterable<Example>, links: Array<[form: string, gloss: string, verb: string]>): VerbForms {
  const stemOf = (latin: string) => latin.replace(INFINITIVE, "");
  const linked = new Map<string, string>();
  for (const [form, gloss, verb] of links) {
    const read = readVerbGloss(gloss) ?? readVerbGloss(gloss.replace("SBJV", "PRS"));
    if (read) linked.set(`${form.split("-")[0]}|${read[0]}`, stemOf(verb));
  }

  const simple = verbs.filter((verb) => INFINITIVE.test(verb.latin) && !/[\s.]/.test(verb.latin));
  const bySense = new Map<string, Verb[]>();
  for (const verb of simple) for (const sense of senses(verb.gloss)) bySense.set(sense, [...(bySense.get(sense) ?? []), verb]);

  const all: Token[] = [];
  for (const [brahui, gloss] of examples) {
    const [words, tags] = [brahui.split(/\s+/), gloss.split(/\s+/)];
    if (words.length !== tags.length) continue;
    words.forEach((word, index) => {
      const read = readVerbGloss(tags[index]);
      const form = trim(word);
      if (read && form && !/[.=]/.test(form)) all.push({ stem: form.split("-")[0], meaning: read[0], tag: read[1], form });
    });
  }

  /* The glossary lists some forms as words of their own: ti-ppak, "does not know". */
  for (const [form, gloss] of links) {
    const read = readVerbGloss(gloss);
    if (read) all.push({ stem: form.split("-")[0], meaning: read[0], tag: read[1], form });
  }

  /* Slips in the glossing. The texts have bas, "he came", 200 times, and three times
     label it "you came" beside a translation that says "he". A form that belongs to
     another person five times as often is not evidence. Nor is a form seen once whose
     last letters no other verb has for that person. */
  const tally = (key: (token: Token) => string) => {
    const map = new Map<string, number>();
    for (const token of all) map.set(key(token), (map.get(key(token)) ?? 0) + 1);
    return map;
  };
  const perTag = tally((token) => `${token.form}|${token.meaning}|${token.tag}`);
  const most = new Map<string, number>();
  for (const [key, n] of perTag) { const form = key.slice(0, key.lastIndexOf("|")); most.set(form, Math.max(n, most.get(form) ?? 0)); }
  const stemsWith = new Map<string, Set<string>>();
  const note = (key: string, stem: string) => (stemsWith.get(key) ?? stemsWith.set(key, new Set()).get(key)!).add(stem);
  for (const { tag, form, stem } of all) { note(tag, stem); note(`${tag}|${last(form)}`, stem); }
  const irregular = (tag: string) => tag === "PST.3SG" || tag === "IMP";
  const tokens = all.filter(({ form, meaning, tag }) => {
    const n = perTag.get(`${form}|${meaning}|${tag}`)!;
    if (most.get(`${form}|${meaning}`)! >= 5 * n) return false;
    return n > 1 || irregular(tag) || stemsWith.get(tag)!.size < 5 || stemsWith.get(`${tag}|${last(form)}`)!.size > 1;
  });

  /* Which verbs a stem belongs to, for one meaning: the glossary's link, and the verbs of
     that meaning that begin with the same two letters (bass-, bar- and bann-ińg). The
     meaning matters: ti-fara is "I do not give" and ti-ppara "I do not know". */
  const ownersOf = new Map<string, Set<string>>();
  const verbsOfStem = new Map<string, Set<string>>();
  for (const { stem, meaning } of tokens) {
    const key = `${stem}|${meaning}`;
    if (ownersOf.has(key)) continue;
    const near = (bySense.get(meaning) ?? []).map((verb) => stemOf(verb.latin)).map((verb) => [verb, shared(verb, stem)] as const).filter(([, n]) => n >= 2);
    const best = Math.max(0, ...near.map(([, n]) => n));
    const owners = new Set(near.filter(([, n]) => n === best).map(([verb]) => verb));
    if (linked.has(key)) owners.add(linked.get(key)!);
    ownersOf.set(key, owners);
    const known = verbsOfStem.get(stem) ?? verbsOfStem.set(stem, new Set()).get(stem)!;
    owners.forEach((owner) => known.add(owner));
  }

  const endings = new Map<string, number>();
  const stems = new Map<string, number>();
  const tense = (tag: string) => tag.replace(/\.[123](SG|PL)$/, "");
  const ending = (form: string) => form.split("-").slice(1).join("-");
  const count = (map: Map<string, number>, key: string) => map.set(key, (map.get(key) ?? 0) + 1);
  for (const { stem, tag, form } of tokens) { count(endings, `${tag}|${ending(form)}`); count(stems, `${tense(tag)}|${stem}`); }

  /* The commonest form wins. On a tie, the stem that tense normally uses, then the
     ending that person normally has: both are counted over the same texts. */
  /* The texts spell this one many ways: kar-sá, kar-isa, kar-issá. The owner says it with
     -sá, so that comes first, then a long á at the end. */
  const now = (form: string) => (/-sá$/.test(form) ? 2 : /á$/.test(form) ? 1 : 0);
  function choose(list: Token[]): Record<string, string> {
    const byTag = new Map<string, Map<string, number>>();
    for (const { tag, form } of list) count(byTag.get(tag) ?? byTag.set(tag, new Map()).get(tag)!, form);
    return Object.fromEntries([...byTag].map(([tag, forms]) => [tag, [...forms].sort((a, b) =>
      (tag === "CVB" ? now(b[0]) - now(a[0]) : 0)
      || b[1] - a[1]
      || (stems.get(`${tense(tag)}|${b[0].split("-")[0]}`) ?? 0) - (stems.get(`${tense(tag)}|${a[0].split("-")[0]}`) ?? 0)
      || (endings.get(`${tag}|${ending(b[0])}`) ?? 0) - (endings.get(`${tag}|${ending(a[0])}`) ?? 0)
      || (a[0] < b[0] ? -1 : 1))[0][0]]));
  }

  const out: VerbForms = {};
  for (const verb of simple) {
    const mine = stemOf(verb.latin);
    const mySenses = new Set(senses(verb.gloss));
    const own = tokens.filter(({ stem, meaning }) => mySenses.has(meaning)
      ? ownersOf.get(`${stem}|${meaning}`)!.has(mine)
      /* Glossed with a word no verb here has as its meaning ("look", "be able"): still a
         form of this verb, if the stem is this verb's and no other's. */
      : !bySense.has(meaning) && verbsOfStem.get(stem)!.size === 1 && verbsOfStem.get(stem)!.has(mine));
    senses(verb.gloss).forEach((sense, place) => {
      /* The main meaning may also use those extra forms. A side meaning may use only
         forms the texts gloss that way: kannińg "do" is not a word for "I see". */
      const forms = choose(own.filter((token) => token.meaning === sense || (place === 0 && !mySenses.has(token.meaning))));
      if (Object.keys(forms).length) out[`${verb.at}|${sense}`] = forms;
    });
  }

  /* The forms for "must" and for "doing now" are rare, and are the same whichever meaning the verb has: kar-oí is
     glossed "make", and is just as much "do". */
  for (const verb of simple) {
    const keys = senses(verb.gloss).map((sense) => `${verb.at}|${sense}`).filter((key) => out[key]);
    for (const tag of ["GRDV", "CVB"]) {
      const form = keys.map((key) => out[key][tag]).find(Boolean);
      if (form) for (const key of keys) out[key][tag] ??= form;
    }
  }

  /* bahá kannińg, "to sell", is bahá and then kannińg. */
  const main = new Map<string, Record<string, string>>();
  for (const verb of simple) {
    const forms = out[`${verb.at}|${senses(verb.gloss)[0]}`];
    if (forms && Object.keys(forms).length > Object.keys(main.get(verb.latin) ?? {}).length) main.set(verb.latin, forms);
  }
  for (const verb of verbs) {
    /* The hand-added words name such a verb by its command: kár kar, "to work". */
    const split = verb.latin.replace(/([\s.])kar$/, "$1kann-ińg").match(/^(.+[\s.])(\S+)$/);
    const forms = split && main.get(split[2]);
    if (!forms) continue;
    const joined = Object.fromEntries(Object.entries(forms).map(([tag, form]) => [tag, split[1] + form]));
    for (const sense of senses(verb.gloss)) out[`${verb.at}|${sense}`] = joined;
  }
  return out;
}
