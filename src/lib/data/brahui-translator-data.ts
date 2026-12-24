/*
  Builds the translator's word data out of the shipped dictionary, at build time.

  Nothing here is typed in by hand: when the dictionary changes, the translator
  changes with it. Spelling, script and audio names come from running the app's own
  engine out of public/brahui/index.html, because a second copy of those rules
  would drift and start naming recordings that do not exist.
*/
import vm from "node:vm";
import { possessiveOf, type TranslatorData, type TranslatorEntry } from "../tools/brahui-translate.ts";
import type { UrduMeaning } from "./brahui-urdu";

type Engine = {
  line: (text: string, options?: { sukun: boolean }) => string;
  canon: (word: string) => string;
  audioKey: (word: string) => string;
  AUDIOKEYS: string[];
  SEED: Array<{ br: string; en: string; src: string }>;
};
type Example = [brahui: string, gloss: string, english: string, ...rest: unknown[]];
export type LexiconDetail = Record<string, { ex?: Example[] }>;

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
  too: ["=too"],
};

/* What a genitive pronoun means to a reader. Without this "2SG.GEN" has no word in
   it at all, and "that-GEN" came out as "that" when it means "his". */
const POSSESSIVE: Array<[RegExp, string]> = [
  [/^1SG/, "my"], [/^1PL/, "our"], [/^2SG/, "your"], [/^2PL/, "your (several people)"],
  [/^(he|she|that)\b/, "his or her"], [/^this\b/, "of this one, his or her"], [/^(they|those|these)\b/, "their"],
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

export function buildTranslatorData(html: string, detail: LexiconDetail, urdu: UrduMeaning[]): TranslatorData {
  const engine = loadBrahuiEngine(html);
  const recorded = new Set(engine.AUDIOKEYS);
  const script = (latin: string) => engine.line(latin, { sukun: false });

  const entries: TranslatorEntry[] = [];
  const seen = new Set<string>();
  const add = (latin: string, pos: string, gloss: string, uses: number, borrowed: string, id: string) => {
    const word = engine.canon(latin);
    const key = engine.audioKey(word);
    seen.add(word);
    entries.push([bare(latin), script(latin), pos, gloss, uses, borrowed, recorded.has(key) ? key : "", id]);
  };
  for (const row of html.match(/<article class="lexrow"[^>]*>/g) ?? []) {
    const read = (name: string) => row.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "";
    const latin = read("data-b");
    // "what; Q": the lone Q marks a question particle in the book's notation.
    const gloss = read("data-e").replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/; Q$/, "");
    if (latin) seen.add(engine.canon(latin));
    if (!latin || !gloss || GRAMMAR.test(gloss) || /^[-=]|[-=]$/.test(latin)) continue;
    add(latin, read("data-p"), gloss, Number(read("data-f")) || 0, read("data-t"), read("id"));
  }
  /* The app's hand-added everyday words, kept under the app's own rule: only where
     the glossary has no entry of its own. */
  for (const { br, en, src } of engine.SEED) {
    if (!seen.has(engine.canon(br))) add(br, "", en.replace(/ \(infinitive\)/, ""), 0, src === "LOAN" ? "a neighbouring language" : "", "");
  }

  const headwords = new Set(entries.map((entry) => entry[0].toLowerCase()));
  const examples = new Map<string, Example>();
  for (const item of Object.values(detail)) for (const example of item.ex ?? []) examples.set(example[0], example);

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
    if (read) forms.push([latin, script(token), ...read]);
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

  const phrases: TranslatorData["phrases"] = [...examples.values()]
    .filter(([brahui, , english]) => english && english.length <= 60 && brahui.split(/\s+/).length > 1)
    // A pair cut mid-sentence on either side does not translate the other side.
    .filter(([brahui, , english]) => /[.?!]$/.test(brahui) && /^[“‘]?[A-Z]/.test(english) && /[.?!][”’]?$/.test(english))
    .map(([brahui, , english]) => [
      /“/.test(english) === /”/.test(english) ? english : english.replace(/[“”]/g, ""), bare(brahui).replace(/\s+/g, " "), script(brahui),
    ]);

  return {
    entries, forms, little, phrases, possessives,
    urdu: urdu.map(({ sense, headword, urdu: words }) => [sense, words, headword ? bare(headword) : ""]),
  };
}
