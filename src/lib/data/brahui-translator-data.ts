/*
  Builds the translator's word data out of the shipped dictionary, at build time.

  Nothing here is typed in by hand: when the dictionary changes, the translator
  changes with it. Spelling, script and audio names come from running the app's own
  engine out of public/brahui/index.html, because a second copy of those rules
  would drift and start naming recordings that do not exist.
*/
import { asSaid, soundKey } from "../tools/brahui-sound.ts";
import vm from "node:vm";
import { caseOf, possessiveOf, sayingKey, type Case, type TranslatorData, type TranslatorEntry } from "../tools/brahui-translate.ts";
import { phrases as everyday } from "./brahui-phrases.ts";
import { readings } from "./brahui-readings.ts";
import { addedMeanings, addedVerbs, confirmedForms, firstForms, ownerForms, ownerNouns, ownerWords, preferredWords, sourceForms } from "./brahui-owner-grammar.ts";
/* 550 more sentences of the same book, "Brahui Texts" (CC BY 4.0), read out of the PDF. The
   1,564 that could be compared with the dictionary's own came out the same, word for word. */
import more from "./brahui-more-sentences.json" with { type: "json" };
import { paperForms, paperVerbs } from "./brahui-verb-paper.ts";
import { ahmadzaiMeanings, ahmadzaiWords } from "./brahui-ahmadzai.ts";
import { brayAlias, brayVerbs, brayWords, timeWords } from "./brahui-bray.ts";
import { beingForms, leaning, numberOf, ordinalOf, pronounEndings, taleMeanings, taleWords } from "./brahui-two-texts.ts";
import { conjugate, partsOf, type VerbParts } from "../tools/brahui-conjugate.ts";
import { isHome, sentenceScript, withQaf } from "./brahui-two-spellings.ts";
import { moreMeanings, textVerbs } from "./brahui-text-verbs.ts";
import { buildVerbForms } from "./brahui-verb-forms.ts";
import type { CheckedUrdu, UrduMeaning } from "./brahui-urdu";

type Engine = {
  line: (text: string, options?: { sukun: boolean }) => string;
  canon: (word: string) => string;
  audioKey: (word: string) => string;
  AUDIOKEYS: string[];
  SEED: Array<{ br: string; en: string; src: string }>;
};
type Example = [brahui: string, gloss: string, english: string, ...rest: unknown[]];
export const moreSentences = more as unknown as Array<[brahui: string, gloss: string, english: string, place: string, page: number]>;
export type LexiconDetail = Record<string, { ex?: Example[]; x?: string[] }>;

function between(html: string, start: string, end: string): string {
  const from = html.indexOf(start);
  const to = from === -1 ? -1 : html.indexOf(end, from);
  if (to === -1) throw new Error(`Brahui engine: could not find "${start}" … "${end}" in the app`);
  return html.slice(from, to);
}

export function loadBrahuiEngine(html: string): Engine {
  const source = [
    between(html, "const C", "function lineIPA"),
    between(html, "const AUDIOCOLLISIONKEYS", "const AUDIOSET"),
    "const AUDIOCOLLISIONSET=new Set(AUDIOCOLLISIONKEYS);",
    between(html, "function audioKey", "let clip=null"),
    between(html, "const SEED = [", "const SEED_PHRASES"),
    between(html, "function canon", "\n"),
    "\n;this.engine={line,canon,audioKey,AUDIOKEYS,SEED};",
  ].join("\n");
  const context: { engine?: Engine } = {};
  vm.runInNewContext(source, context);
  if (!context.engine) throw new Error("Brahui engine did not load");
  return context.engine;
}

/* Glosses such as "PROPR" or "=2SG" name a grammatical role, not a meaning. */
const GRAMMAR = /\b[A-Z]{2,}\b|=|\d|\b[A-Z][-/][A-Z]/;

const PERSON: Record<string, string> = {
  "1SG": "I", "2SG": "you", "3SG": "he, she or it", "1PL": "we", "2PL": "you all", "3PL": "they",
};
const TENSE: Record<string, string> = { PST: "past", PRS: "present", FUT: "future", IMP: "command", NEG: "not" };

/* Everyday little words the glossary lists only as grammar. The Brahui for each
   is whatever the source texts themselves use under that gloss. */
const LITTLE_WORDS: Record<string, string[]> = {
  my: ["1SG-GEN"], me: ["1SG-D/A"], our: ["1PL-GEN"], us: ["1PL-D/A"], your: ["2SG.GEN"], "your all": ["2PL-GEN"],
  his: ["he-GEN"], "of this": ["this-GEN"], their: ["they-GEN"], "of these": ["these-GEN"], own: ["self-GEN"],
  whose: ["who-GEN"], him: ["he-D/A"], am: ["COP.PRS.1SG"], is: ["COP.PRS.3SG"], "is not": ["COP.NEG.PRS.3SG"],
  are: ["COP.PRS.3PL"], "are you": ["COP.PRS.2SG"], "are we": ["COP.PRS.1PL"], was: ["COP.PST.3SG"],
  too: ["=too"], "to you": ["2SG.D/A"], "that (joins two sentences)": ["COMP"],
  "you (several people)": ["2PL"], "you all": ["2PL"], "then (after if)": ["then"],
  "are you all": ["COP.PRS.2PL"], "i was": ["COP-PST.1SG"], "you were": ["COP-PST.2SG"], "we were": ["COP-PST.1PL"], were: ["COP-PST.3PL"],
  "am not": ["COP.NEG-PRS.1SG"], "you are not": ["COP.NEG-PRS.2SG"], "are not": ["COP.NEG-PRS.3PL"], "was not": ["COP.NEG.PST.3SG"], "were not": ["COP.NEG-PST.3PL"],
  "there is": ["be-PRS.3SG"], "there was": ["COP-IPF.3SG"], "there was not": ["COP.NEG-IPF.3SG"],
};

/* What a genitive pronoun means to a reader. Without this "2SG.GEN" has no word in
   it at all, and "that-GEN" came out as "that" when it means "his". */
const POSSESSIVE: Array<[RegExp, string]> = [
  [/^1SG/, "my"], [/^1PL/, "our"], [/^2SG/, "your"], [/^2PL/, "your (several people)"],
  [/^(he|she|that)\b(?!.goat)/, "his or her"], [/^this\b/, "of this one, his or her"], [/^(they|those|these)\b/, "their"],
  [/^self\b/, "own"], [/^who\b/, "whose"],
];

/** `see-PRS.1SG` → ["see", "I, present"]. Null when the gloss carries no meaning. */
export function readGloss(gloss: string): [meaning: string, note: string] | null {
  const owner = /[-.]GEN$/.test(gloss);
  const pronoun = owner && POSSESSIVE.find(([pattern]) => pattern.test(gloss));
  if (pronoun) return [pronoun[1], ""];
  const [head, ...rest] = gloss.split("-");
  const parts = head.split(".");
  const meaning = parts.filter((part) => !/^=?[A-Z0-9/=]+$/.test(part) || part === "I").join(" ").trim();
  if (!meaning || /[0-9=]/.test(meaning)) return null;
  const tags = [...parts, ...rest.join(".").split(".")];
  const note = [tags.map((tag) => PERSON[tag]).find(Boolean), ...tags.map((tag) => TENSE[tag]).filter(Boolean)];
  if (owner) return [`${meaning}'s`, tags.includes("PL") ? "more than one" : ""];
  return [meaning, note.filter(Boolean).join(", ")];
}

/* Hyphens and dots are the book's analysis marks, not spelling. A dot joins words
   (asi.elo), except at the end of a word, where it is a full stop. */
const bare = (value: string) => value.replace(/[-=]/g, "").replace(/\.(?=[^\s.”’)])/g, " ");
const trimToken = (value: string) => value.replace(/^[“‘(]+|[.,!?”’)…]+$/g, "");

export function buildTranslatorData(html: string, detail: LexiconDetail, urdu: UrduMeaning[], answers: CheckedUrdu[] = []): TranslatorData {
  const engine = loadBrahuiEngine(html);
  const recorded = new Set(engine.AUDIOKEYS);
  const script = (latin: string) => engine.line(latin, { sukun: false });

  const entries: TranslatorEntry[] = [];
  /* Words the source book calls borrowed and the owner calls Brahui (data-o). */
  const accepted: number[] = [];
  const verbRows: Array<{ at: number; latin: string; gloss: string }> = [];
  const verbLinks: Array<[string, string, string]> = [];
  /* Words the owner wants another word offered before (data-r). */
  const replacedBy = new Map<number, string>();
  const seen = new Set<string>();
  const later: Array<{ latin: string; gloss: string; pos: string; from: string; id: string }> = [];
  const add = (latin: string, pos: string, gloss: string, uses: number, borrowed: string, id: string) => {
    const word = engine.canon(latin);
    /* The clip of the word as it is shown. An older one can be filed under its book spelling, with the joining marks. */
    const key = [bare(latin), latin].map((text) => engine.audioKey(engine.canon(text))).find((name) => recorded.has(name)) ?? "";
    seen.add(word);
    entries.push([bare(latin), isHome(latin, gloss) ? withQaf(script(latin)) : script(latin), pos, gloss, uses, borrowed, key, id]);
  };
  for (const row of html.match(/<article class="lexrow"[^>]*>/g) ?? []) {
    const read = (name: string) => row.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "";
    const latin = read("data-b");
    // "what; Q": the lone Q marks a question particle in the book's notation.
    const gloss = read("data-e").replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/; Q$/, "");
    /* Denys Bray's dictionary of 1934 comes after everything else, below. */
    if (read("data-q") === "BRAY") {
      later.push({ latin, gloss, pos: read("data-p"), from: read("data-t"), id: read("id") });
      continue;
    }
    if (latin) seen.add(engine.canon(latin));
    if (/^[a-z ]+[-.](NEG\.)?(PST|PRS|IMP|SBJV|PRF)\b/.test(gloss)) {
      for (const verb of detail[read("id").replace(/^w-/, "")]?.x ?? []) if (/i[ńn]g$/.test(verb)) verbLinks.push([latin.toLowerCase(), gloss, verb]);
    }
    if (!latin || !gloss || GRAMMAR.test(gloss) || /^[-=]|[-=]$/.test(latin)) continue;
    add(latin, read("data-p"), gloss, Number(read("data-f")) || 0, read("data-t"), read("id"));
    if (/^to /.test(gloss) && read("data-p").startsWith("v")) verbRows.push({ at: entries.length - 1, latin, gloss });
    if (read("data-o")) accepted.push(entries.length - 1);
    if (read("data-r")) replacedBy.set(entries.length - 1, read("data-r"));
  }
  /* The app's hand-added everyday words, kept under the app's own rule: only where
     the glossary has no entry of its own. */
  for (const { br: typed, en, src } of engine.SEED) {
    // Typed without the accent: it is ílumk, the plural of ílum.
    const br = typed === "iilumk" ? "ílumk" : typed;
    if (!seen.has(engine.canon(br))) add(br, "", en.replace(/ \(infinitive\)/, ""), 0, src === "LOAN" ? "a neighbouring language" : "", "");
    else continue;
    if (/^to /.test(en) && / kar$/.test(br)) verbRows.push({ at: entries.length - 1, latin: engine.canon(br), gloss: en });
  }

  for (const [latin, gloss] of [...addedVerbs, ...paperVerbs, ...textVerbs]) {
    add(latin, "vt.", gloss, 0, "", "");
    verbRows.push({ at: entries.length - 1, latin, gloss });
  }

  for (const [headword, meaning] of [...ahmadzaiMeanings, ...ownerNouns, ...taleMeanings]) {
    const entry = entries.find((item) => item[0] === headword && item[2] === "n.");
    // A verb with its own line elsewhere is here only for its Urdu.
    if (!entry) continue;
    if (!entry[3].split(/[;,]/).some((sense) => sense.trim() === meaning)) entry[3] += `; ${meaning}`;
  }
  for (const [latin, pos, gloss] of [...ahmadzaiWords, ...taleWords]) {
    if (entries.some((entry) => entry[0] === bare(latin) && entry[3] === gloss)) continue;
    add(latin, pos, gloss, 0, "", "");
    if (pos.startsWith("v")) verbRows.push({ at: entries.length - 1, latin, gloss });
  }

  for (const [latin, pos, gloss] of [...ownerWords, ...brayWords, ...timeWords]) {
    const line = entries.find((entry) => entry[0] === bare(latin) && entry[2] === pos);
    // Arabic بغير. Bray does not say so; the owner asked for it on 27 December 2026.
    if (!line) add(latin, pos, gloss, 0, latin === "baģair" ? "Arabic" : "", "");
    else for (const sense of gloss.split("; ")) if (!line[3].split(/[;,]/).some((has) => has.trim() === sense)) line[3] += `; ${sense}`;
  }

  /* Verbs only Bray has. They come after everything else, and say where they are from. */
  const older: number[] = [];
  for (const { latin, gloss } of brayVerbs) {
    if (entries.some((entry) => entry[0] === bare(brayAlias[latin] ?? latin))) continue;
    add(latin, "v.", gloss, 0, "", "");
    older.push(entries.length - 1);
  }
  for (const { latin, gloss, pos, from, id } of later) {
    add(latin, pos, gloss, 0, from, id);
    older.push(entries.length - 1);
  }

  const headwords = new Set(entries.map((entry) => entry[0].toLowerCase()));
  const examples = new Map<string, Example>();
  for (const item of Object.values(detail)) for (const example of item.ex ?? []) examples.set(example[0], example);
  for (const example of moreSentences) if (!examples.has(example[0])) examples.set(example[0], example);

  /* Each example is glossed token for token, so a form met in the texts can be read
     back to its meaning without guessing at Brahui suffixes. The commonest gloss wins. */
  const counts = new Map<string, Map<string, number>>();
  const byGloss = new Map<string, Map<string, number>>();
  const bump = (map: typeof counts, a: string, b: string) => {
    const inner = map.get(a) ?? map.set(a, new Map()).get(a)!;
    inner.set(b, (inner.get(b) ?? 0) + 1);
  };
  for (const [brahui, gloss] of examples.values()) {
    const [words, tags] = [brahui.split(/\s+/), gloss.split(/\s+/)];
    if (words.length !== tags.length) continue;
    words.forEach((word, index) => {
      const token = trimToken(word).toLowerCase();
      if (!token) return;
      bump(byGloss, tags[index], token);
      // =ham leans on the word before it; it is not a word form to look up alone.
      if (!token.startsWith("=")) bump(counts, token, tags[index]);
    });
  }
  const commonest = (map?: Map<string, number>) =>
    map ? [...map].sort((a, b) => b[1] - a[1])[0][0] : undefined;

  const forms: TranslatorData["forms"] = [];
  // Commonest first: that is the order they are offered in when a spelling is ambiguous.
  const total = (glosses: Map<string, number>) => [...glosses.values()].reduce((sum, count) => sum + count, 0);
  for (const [token, glosses] of [...counts].sort((a, b) => total(b[1]) - total(a[1]))) {
    const latin = bare(token);
    if (headwords.has(latin)) continue;
    const read = readGloss(commonest(glosses)!);
    if (read) forms.push([latin, isHome(latin, read[0]) ? withQaf(script(token)) : script(token), ...read]);
  }

  const little: TranslatorData["little"] = {};
  for (const [english, glosses] of Object.entries(LITTLE_WORDS)) {
    const token = commonest(glosses.map((gloss) => byGloss.get(gloss)).find(Boolean));
    if (!token) continue;
    little[english] = [bare(token), script(token)];
    const same = forms.find((form) => form[0] === bare(token));
    if (same) same[2] = `${same[2]}; ${english}`;
    else if (!headwords.has(bare(token))) forms.unshift([bare(token), script(token), english, ""]);
  }

  // The rest of "is", "was" and "had been", from the paper; the texts go before it.
  for (const [english, form] of Object.entries(beingForms)) little[`#${english}`] = [bare(form), script(form)];

  /* -ná or -aná follows a rule (see possessiveOf), but the texts overrule it: real
     Brahui says draxtná and huccaná. Only the words that differ are carried. */
  const genitives = new Map<string, Map<string, number>>();
  for (const [token, glosses] of counts) {
    const ending = token.match(/^(.+)-(?:ģátá|átá|tá|aná|ná)$/);
    if (!ending) continue;
    const single = ending[1].replace(/(.)\1$/, "$1");
    const base = [ending[1], single].map(bare).find((word) => headwords.has(word));
    if (!base) continue;
    for (const [gloss, count] of glosses) {
      if (!/^[a-z][^-]*-(PL\.)?GEN$/.test(gloss)) continue;
      const key = `${base}|${gloss.includes("PL.") ? "pl" : "sg"}`;
      const forms = genitives.get(key) ?? genitives.set(key, new Map()).get(key)!;
      forms.set(token, (forms.get(token) ?? 0) + count);
    }
  }
  const possessives: TranslatorData["possessives"] = {};
  for (const [key, forms] of genitives) {
    const [base, number] = key.split("|");
    const token = commonest(forms)!;
    if (bare(token) !== possessiveOf(base, "", number === "pl")[0]) possessives[key] = [bare(token), script(token)];
  }

  /* The same for "in", "to", "from", "with", "for" and the one given something. -to and
     -ki are short ways of saying -ton and -kin, so they are not counted as exceptions. */
  const CASES: Record<string, Case> = { LOC: "in", ALL: "to", ABL: "from", COM: "with", BEN: "for", "D/A": "give" };
  const twice = new Map<string, number>();
  for (const [token, glosses] of counts) {
    const stem = token.match(/^(.+)-[aáe][^-]*$/)?.[1];
    const single = stem?.replace(/([^aeiouáíú])\1$/, "$1");
    if (!stem || !single) continue;
    for (const [gloss, count] of glosses) {
      if (!/^[a-z][^-]*-(PL\.)?(GEN|LOC|ALL|ABL|COM|BEN|INS|D\/A)$/.test(gloss) || !headwords.has(bare(single)) || (stem !== single && headwords.has(bare(stem)))) continue;
      twice.set(bare(single), (twice.get(bare(single)) ?? 0) + (stem === single ? -count : count));
    }
  }
  const doubles = [...twice].filter(([, votes]) => votes > 0).map(([word]) => word);
  const ENDS: Record<Case, RegExp> = { in: /-.*ŧí$/, to: /-(ģ?á|.*t[ie]á)$/, from: /-(ģ?án|.*t[ie]án)$/, with: /ton$/, for: /kin$/, give: /-(e|.*te)$/, by: /ŧ$/ };
  const attested = new Map<string, Map<string, number>>();
  const pronouns = new Map<string, Map<string, number>>();
  const PERSONS: Array<[RegExp, RegExp, string]> = [
    [/^1SG$/, /^k/, "me"], [/^1PL$/, /^n/, "us"], [/^2SG$/, /^n/, "you"], [/^2PL$/, /^n/, "you (several people)"], [/^(he|she|that)$/, /^o/, "him"],
    [/^(this|he|she)$/, /^d/, "this"], [/^(they|those|that)-PL$/, /^o/, "them"], [/^who$/, /^d/, "who"], [/^self$/, /^t/, "own"],
  ];
  for (const [token, glosses] of counts) for (const [gloss, count] of glosses) {
    const read = gloss.match(/^([^-]+?)-(PL\.)?(LOC|ALL|ABL|COM|BEN|D\/A)$/);
    if (!read || !token.includes("-")) continue;
    const kind = CASES[read[3]];
    for (const [who, start, name] of PERSONS) if (who.test(read[1] + (read[2] ? "-PL" : "")) && start.test(token)) {
      const key = `${name}|${kind}`;
      const forms = pronouns.get(key) ?? pronouns.set(key, new Map()).get(key)!;
      forms.set(token, (forms.get(token) ?? 0) + count);
    }
    const stem = token.slice(0, token.lastIndexOf("-"));
    const base = [stem, stem.replace(/(.)\1$/, "$1")].map(bare).find((word) => headwords.has(word));
    if (!base || !/^[a-z]/.test(gloss)) continue;
    const rule = caseOf(base, "", kind, Boolean(read[2]), doubles.includes(base))[0];
    if (`${bare(token)}n` === rule) continue;
    // Slips in the glossing: an ending that belongs to another case.
    if (!ENDS[kind].test(token)) continue;
    const key = `${base}|${kind}|${read[2] ? "pl" : "sg"}`;
    const forms = attested.get(key) ?? attested.set(key, new Map()).get(key)!;
    forms.set(token, (forms.get(token) ?? 0) + count);
  }
  const cases: TranslatorData["cases"] = {};
  for (const [key, forms] of attested) {
    const [base, kind, number] = key.split("|");
    const rule = caseOf(base, "", kind as Case, number === "pl", doubles.includes(base))[0];
    const token = commonest(forms)!;
    const usual = [...forms].find(([form]) => bare(form) === rule)?.[1] ?? 0;
    if (forms.get(token)! > usual) cases[key] = [bare(token), script(token)];
  }
  const pronounCases = Object.fromEntries([...pronouns].map(([key, forms]) => [key, [bare(commonest(forms)!), script(commonest(forms)!)] as [string, string]]));

  for (const [key, form] of Object.entries(pronounEndings)) pronounCases[key] ??= [bare(form), script(form)];

  /* Beside "a something" a describing word takes -o: bʰallun, but bʰall-o bandaģ-as.
     Only the words the texts show that way. */
  const describing: TranslatorData["describing"] = {};
  for (const entry of entries.filter((item) => item[2] === "a.")) {
    const meanings = entry[3].split(/[;,]/).map((sense) => sense.trim().toLowerCase());
    const found = [...counts].filter(([token, glosses]) => {
      const stem = token.match(/^(.+)-o$/)?.[1];
      if (!stem || ![...glosses.keys()].some((gloss) => /-IDF$/.test(gloss) && meanings.includes(gloss.replace(/-IDF$/, "").replace(/\./g, " ")))) return false;
      return bare(stem) === entry[0] || bare(stem).replace(/([^aeiouáíú])\1$/, "$1") === entry[0] || (stem.length > 3 && entry[0].startsWith(bare(stem)));
    }).sort((a, b) => [...b[1].values()].reduce((x, y) => x + y) - [...a[1].values()].reduce((x, y) => x + y))[0];
    if (found) describing[entry[0]] = [bare(found[0]), script(found[0])];
  }

  /* "The big one" before a thing: bʰall-á, juán-ińgá. The texts gloss them big-ADJ, good-DADJ.
     The owner: -á in ordinary talk, -ińgá when it is asked which one. So -á where there are both. */
  const definite: TranslatorData["definite"] = {};
  for (const entry of entries.filter((item) => item[2] === "a.")) {
    const meanings = entry[3].split(/[;,]/).map((sense) => sense.trim().toLowerCase());
    const found = [...counts].flatMap(([token, glosses]) => {
      const stem = token.match(/^(.+)-(?:ińg|ģ)?á$/)?.[1];
      const uses = stem ? [...glosses].filter(([gloss]) => /-D?ADJ$/.test(gloss) && meanings.includes(gloss.replace(/-D?ADJ$/, "").replace(/\./g, " "))).reduce((sum, [, count]) => sum + count, 0) : 0;
      const same = stem && [bare(stem), bare(stem).replace(/([^aeiouáíú])\1$/, "$1")].some((form) => form === entry[0] || (form.length > 3 && entry[0].startsWith(form)));
      return uses && same ? [[token, uses] as const] : [];
    }).sort((a, b) => Number(/ińgá$/.test(a[0])) - Number(/ińgá$/.test(b[0])) || b[1] - a[1])[0];
    if (found) definite[entry[0]] = [bare(found[0]), script(found[0])];
  }

  const phrases: TranslatorData["phrases"] = [...examples.values()]
    .filter(([brahui, , english]) => english && english.length <= 60 && brahui.split(/\s+/).length > 1)
    // A pair cut mid-sentence on either side does not translate the other side.
    .filter(([brahui, , english]) => /[.?!]$/.test(brahui) && /^[“‘]?[A-Z]/.test(english) && /[.?!][”’]?$/.test(english))
    .map(([brahui, gloss, english]) => [
      /“/.test(english) === /”/.test(english) ? english : english.replace(/[“”]/g, ""), bare(brahui).replace(/\s+/g, " "), sentenceScript(brahui, gloss, script(brahui)),
    ]);

  /* Hand-added words have no id on the site, so those are found by headword. The
     headword must still agree: ids are numbered, and could come to mean another word. */
  const checked: TranslatorData["checked"] = answers.flatMap(({ id, headword, urdu: words }) => {
    const at = entries.findIndex((entry) => entry[0] === bare(headword) && entry[7] === (id.startsWith("seed-") ? "" : id));
    return at === -1 ? [] : [[at, words] as [number, string[]]];
  });

  const instead: TranslatorData["instead"] = [...replacedBy].map(([at, id]) => {
    const by = entries.findIndex((entry) => entry[7] === id);
    if (by === -1) throw new Error(`Brahui replacement ${id} for ${entries[at][0]} is not in the dictionary`);
    return [at, by];
  });

  const verbs: TranslatorData["verbs"] = {};
  for (const [key, forms] of Object.entries(buildVerbForms(verbRows, examples.values(), verbLinks))) {
    verbs[key] = Object.fromEntries(Object.entries(forms).map(([tag, form]) => [tag, [bare(form), script(form)]]));
  }
  /* The owner's word comes last, so it stands over whatever the texts have. */
  const isVerb = (entry: TranslatorEntry, latin: string) => entry[0] === bare(latin) && entry[2].startsWith("v");
  for (const [headword, meaning] of addedMeanings) {
    const entry = entries.find((item) => isVerb(item, headword));
    if (!entry) throw new Error(`The owner's verb ${headword} is not in the dictionary`);
    entry[3] += `; ${meaning}`;
  }
  const given = [...sourceForms, ...ownerForms];
  for (const [headword, meaning, tag, form] of [...paperForms, ...given]) {
    const plain = meaning.replace(/^to /, "");
    const at = entries.findIndex((item) => isVerb(item, headword) && item[3].split(/[;,]/).some((sense) => sense.trim().replace(/^to /, "") === plain));
    if (at === -1) throw new Error(`The form ${form} has no verb ${headword} "${meaning}"`);
    const forms = (verbs[`${at}|${meaning}`] ??= {});
    // The paper only fills gaps. The owner's word stands over whatever was there.
    if (forms[tag] && !given.some((item) => item[3] === form && item[2] === tag)) continue;
    forms[tag] = [bare(form), script(form)];
  }
  for (const [headword, meaning] of moreMeanings) {
    const at = entries.findIndex((item) => isVerb(item, headword));
    if (at === -1) throw new Error(`${headword} "${meaning}" is not in the dictionary`);
    const main = `to ${entries[at][3].split(/[;,]/)[0].trim().replace(/^to /, "")}`;
    entries[at][3] += `; ${meaning}`;
    verbs[`${at}|${meaning}`] = { ...verbs[`${at}|${main}`] };
  }
  /* The rest of each verb, by Bray's endings, from the parts that are known: from the
     texts and the owner first, then from Bray's list. Only the parts are carried, and the
     script; brahui-conjugate puts them together again in the browser. */
  const ruled: TranslatorData["ruled"] = [];
  const N_VERB = /^(bann|mann|kann|dann|hunn|pán|ton|tin|hin|et|hatr?)$/;
  entries.forEach(([latin, , pos, gloss], at) => {
    if (!pos.startsWith("v") || /\s/.test(latin) || !/i[ńn]g$/.test(latin)) return;
    const stem = latin.replace(/i[ńn]g$/, "");
    const forms = Object.fromEntries(gloss.split(/[;,]/).map((sense) => sense.trim().replace(/^to /, "")).reverse()
      .flatMap((sense) => Object.entries(verbs[`${at}|to ${sense}`] ?? {}).map(([tag, form]) => [tag, form[0]])));
    const twins = entries.filter((entry) => entry[0] === latin && !entry[7].startsWith("w-b34-")).length > 1;
    const listed = brayVerbs.find((verb) => bare(brayAlias[verb.latin] ?? verb.latin) === latin && (!twins || gloss.split(/[;,]/).some((sense) => sense.trim() === verb.gloss)));
    const parts: VerbParts = partsOf(forms);
    /* §215: "the past stem of by far the largest number of verbs is formed by -á". Only for
       those Ahmadzai lists, which are new to us and in common use. */
    if (!/f$/.test(stem) && ahmadzaiWords.some((word) => bare(word[0]) === latin)) parts.past ??= `${stem}á`;
    const known = Boolean(parts.present || parts.past);
    if (listed) {
      parts.past ??= listed.past;
      parts.not ??= listed.not.slice(0, -1);
      parts.imperative = listed.imperative;
    } else if (/f$/.test(stem)) {
      // §216, §230: every verb in -f, and so every "make someone do it".
      parts.past ??= `${stem}e`; parts.not ??= `${stem}p`; parts.imperative = stem;
    } else if (/[eáia]ńg$/.test(stem)) {
      parts.past ??= `${stem}á`; parts.not ??= `${stem}p`; parts.imperative = stem;
    } else if (!known) return;
    if (!N_VERB.test(stem)) { parts.present ??= `${stem}i`; parts.future ??= stem; }
    // §193, §232: a base ending in two consonants takes -a for a command, and -ipa for "do not".
    if (/[^aeiouáíú]{2}$/.test(stem) && !/[ńf][gf]?$/.test(stem)) { parts.not ??= `${stem}ip`; parts.imperative ??= `${stem}a`; }
    // Mar and ma are both "become!"; -bo goes on the short one: mabo, kabo.
    parts.imperative ??= forms.IMP?.replace(/^(ba|ma|ka|da|to|pá)r$/, "$1");
    if (parts.not) parts.never ??= partsOf({ "NEG.IMP": `${parts.not}a` }).never;
    ruled.push([at, parts, Object.values(conjugate(parts)).map(script).join("|"), Object.keys(forms).length]);
  });
  // "Mannińg" is become and obey. What is joined to a noun is the one with the most on record.
  ruled.sort((a, b) => b[3] - a[3]);
  /* More than one, as the texts write it: ílumk, kucakkák. */
  const nouns = new Set(entries.filter((entry) => entry[2] === "n.").map((entry) => entry[0]));
  const many = new Map<string, Map<string, number>>();
  for (const [token, glosses] of counts) for (const [gloss, count] of glosses) {
    const found = /^[a-z.'’]+-PL$/.test(gloss) ? token.match(/^(.+)-ģ?á?k+$/) : null;
    const base = found && [found[1], found[1].replace(/(.)\1$/, "$1")].map(bare).find((word) => nouns.has(word));
    if (!base) continue;
    const forms = many.get(base) ?? many.set(base, new Map()).get(base)!;
    forms.set(token, (forms.get(token) ?? 0) + count);
  }
  const plurals: TranslatorData["plurals"] = Object.fromEntries([...many].map(([base, forms]) => [base, [bare(commonest(forms)!), script(commonest(forms)!)]]));
  /* The endings of "home, village" are its own too; and xalk alone is also "struck", خلک,
     which the headword above it would otherwise hide. */
  for (const table of [possessives, cases, plurals]) for (const [key, value] of Object.entries(table)) if (/^xalk(\||$)/.test(key)) table[key] = [value[0], withQaf(value[1])];
  forms.push(["xalk", script("xalk"), "struck", "he, she or it, past"]);
  const preferred = Object.fromEntries(Object.entries(preferredWords).map(([word, latin]) => [word, [bare(latin), script(latin)] as [string, string]]));

  // "The best": kull-án gicen in the texts, "fine from all".
  little["#most"] = [bare("kull-án"), script("kull-án")];
  // Báyad and the form for what used to be: "should have". Ahmadzai, pp. 138–140.
  little["should have"] = ["báyad", script("báyad")];

  const numbers: TranslatorData["numbers"] = {};
  for (let value = 1; value <= 100; value++) {
    const [plain, nth] = [numberOf(value), ordinalOf(value)];
    if (plain) numbers[value] = [plain, script(plain), true];
    if (nth) numbers[`${value}th`] = [bare(nth[0]), script(nth[0]), nth[1]];
  }

  /* Matched whole, so the spelling here is the translator's own way of comparing. */
  const sayings: TranslatorData["sayings"] = everyday.map(({ en, ur, brahui }) => [
    [...en.map((text) => sayingKey(text, "en")), ...ur.map((text) => sayingKey(text, "ur"))], en[0], ur[0], brahui.map((text) => [bare(text), script(text)] as [string, string]),
  ]);

  const silent = [...new Set([...phrases.map(([, latin]) => latin), ...sayings.flatMap(([, , , brahui]) => brahui.map(([latin]) => latin))].map((text) => soundKey(asSaid(text))))].filter((key) => !recorded.has(key));

  return {
    silent, sayings, verbs, ruled, older, plurals, preferred, firstForms: firstForms.map(bare), confirmed: confirmedForms.map(bare), cases, doubles, pronounCases, describing, definite, numbers, leaning,
    readings: readings.map(([latin, english, urdu]) => [latin, script(latin), english, urdu] as [string, string, string, string]),
    entries, forms, little, phrases, possessives, checked, accepted, instead,
    urdu: [
      ...urdu.map(({ sense, headword, urdu: words, later }) => [sense, words, headword ? bare(headword) : "", ...(later ? [1] : [])] as TranslatorData["urdu"][number]),
      ...[...ahmadzaiMeanings, ...ownerNouns, ...taleMeanings].map(([headword, meaning, word]) => [meaning, [word], headword] as [string, string[], string]),
      ...[...ownerWords, ...brayWords, ...timeWords].map(([latin, , gloss, word]) => [gloss.split(";")[0], word.split(","), bare(latin)] as [string, string[], string]),
      ...[...ahmadzaiWords, ...taleWords.filter((word) => word[3])].map(([latin, , gloss, words]) => [gloss.split(";")[0], words.split(","), bare(latin)] as [string, string[], string]),
    ],
  };
}
