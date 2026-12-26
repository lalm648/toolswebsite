import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { confirmedForms, ownerForms, sourceForms } from "../src/lib/data/brahui-owner-grammar.ts";
import { paperForms } from "../src/lib/data/brahui-verb-paper.ts";
import { buildTranslatorData, moreSentences } from "../src/lib/data/brahui-translator-data.ts";
import { parseUrduMeanings } from "../src/lib/data/brahui-urdu.ts";
import { readEnglishVerbs } from "../src/lib/tools/brahui-verbs.ts";
import { createTranslator } from "../src/lib/tools/brahui-translate.ts";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "public/brahui");
const detail = JSON.parse(readFileSync(path.join(app, readdirSync(app).find((name) => /^lexdetail\./.test(name))), "utf8"));
const data = buildTranslatorData(readFileSync(path.join(app, "index.html"), "utf8"), detail, parseUrduMeanings());
const translate = createTranslator(data);
const said = (text) => translate(text, "en").words.map((word) => word.matches[0]?.latin ?? "?").join(" ");
const all = (cases) => { for (const [text, expected] of Object.entries(cases)) assert.equal(said(text), expected, text); };

test("a verb agrees with who does it, in the forms the texts use", () => {
  all({
    "you see her": "ní ode xanissa", "I go": "í káva", "he goes": "o káik", "we go": "nan kána", "they go": "ofk kára",
    "I come": "í bareva", "she comes": "o barek", "I want water": "í dír xuáva",
  });
});

test("past, future, has and was -ing each take their own form", () => {
  all({
    "she came": "o bas", "they came": "ofk bassur", "I went": "í hináŧ", "he said": "o páre", 
    "he has come": "o bassune", "he was going": "o hinissa as", "he used to go": "o hináka",
  });
});

test("not is part of the Brahui verb, however English spells it", () => {
  all({
    "he does not come": "o bafak", "he doesn't come": "o bafak", "I did not say": "í pátavaŧ", "I didn't say": "í pátavaŧ",
    "he has not come": "o batane", "don't go": "himpá", "do not go": "himpá",
  });
});

test("questions and nouns find their verb too", () => {
  all({ "do you see her": "ní ode xanissa", "are you going": "ní hinissa us", "did you come": "ní bassus", "the king came": "bádşá bas", "who came": "der bas" });
});

test("two people take the form for they", () => {
  all({ "the king and his brother came": "bádşá o oná ílum bassur" });
  assert.match(said("he took the horse and the king came"), /bas$/, "here and joins two sentences");
  assert.ok(!translate("I and my brother came", "en").words.at(-1).matches.some((match) => match.verb === "attested"), "we or they is not guessed");
});

test("why don't you is not", () => {
  assert.equal(said("why don't they come"), "ofk antae bafasa");
  all({ "why doesn't he come": "o antae bafak", "why didn't he come": "o antae batav" });
});

test("each clause has its own verb", () => {
  const forms = (text) => translate(text, "en").words.flatMap((word) => word.matches[0]?.verb === "attested" ? [word.matches[0].latin] : []);
  assert.deepEqual(forms("if he comes they will go"), ["bas", "kára"]);
  assert.deepEqual(forms("he came and sat"), ["bas", "tús"]);
  assert.deepEqual(forms("my brothers went home"), ["hinár"]);
});

test("a verb is found under any of its meanings", () => {
  assert.equal(translate("I bought a horse", "en").words.at(-1).matches[0].latin, "halkuŧ", "to take; buy");
});

test("a command to one person", () => {
  all({ "come here": said("come here"), "give me water": `${said("me")} dír et` });
  assert.match(translate("give me water", "en").words.at(-1).matches[0].note, /command/);
});

test("a form on record is really in a source, and a made one says so", () => {
  const cry = translate("I cry", "en").words.at(-1).matches[0];
  assert.equal(cry.latin, "hoģiva");
  assert.equal(cry.verb, "rule");
  assert.match(cry.note, /not in a text we have; it is made with the regular endings/);
  // Forms the glossary lists as words of their own count too: ti-ppak, "does not know".
  const page = readFileSync(path.join(app, "index.html"), "utf8");
  const attested = new Set([...page.matchAll(/<article class="lexrow"[^>]*\sdata-b="([^"]*)"/g)].map((row) => row[1].replace(/[-=]/g, "")));
  // And what the owner said, and the paper they gave, which are kept in lists of their own.
  for (const form of confirmedForms) attested.add(form.split(" ").pop());
  for (const [, , , form] of [...ownerForms, ...sourceForms, ...paperForms]) attested.add(form.replace(/-/g, "").split(" ").pop());
  for (const item of [...Object.values(detail), { ex: moreSentences }]) for (const example of item.ex ?? []) {
    for (const token of example[0].split(/\s+/)) attested.add(token.replace(/^[“‘(]+|[.,!?;:”’)…]+$/g, "").toLowerCase().replace(/[-=]/g, "").split(".").pop());
  }
  const made = Object.values(data.verbs).flatMap((forms) => Object.values(forms)).filter(([latin]) => !attested.has(latin.split(" ").pop()));
  assert.deepEqual(made, []);
});

test("a form counts only for the meaning it was used with", () => {
  // kannińg is "to do; to make; to see": keva is "I do", and never "I see".
  assert.ok(!translate("I see her", "en").words.at(-1).matches.some((match) => match.latin === "keva"));
  assert.equal(translate("I do", "en").words.at(-1).matches[0].latin, "keva");
  assert.notEqual(said("he goes"), "o dek", "dek is he takes");
});

test("verbs built with kannińg take kannińg's forms", () => {
  assert.equal(said("I sell"), "í bahá keva");
});

test("will gives the present form first, as the texts do, and the future beside it", () => {
  assert.equal(said("I will know"), "í cáva");
  assert.deepEqual(translate("I will go", "en").words[1].matches.slice(0, 2).map((match) => match.latin), ["káva", "hinoŧ"]);
  assert.equal(said("he will not come"), "o bafak");
});

test("only a verb with a clear subject is changed", () => {
  const read = (text) => readEnglishVerbs(text.split(" "), {
    isVerb: (word) => ["go", "come", "kill", "work", "see", "eat"].includes(word), isNoun: (word) => ["king", "work", "house"].includes(word), isPlural: () => false,
  }).map((verb) => `${verb.base} ${verb.tags[0]}`);
  assert.deepEqual(read("i want to go"), []);
  assert.deepEqual(read("the king was killed"), [], "he did not do the killing");
  assert.deepEqual(read("my work"), []);
  assert.deepEqual(read("i can go"), ["go PRS.1SG"]);
  assert.deepEqual(read("i might go"), ["go SBJV.1SG"], "navá í káv");
  assert.deepEqual(read("go"), [], "a single word is looked up, not conjugated");
  assert.deepEqual(read("he and i go"), [], "two people");
  assert.deepEqual(read("he came and ate"), ["come PST.3SG", "eat PST.3SG"]);
  assert.deepEqual(read("i saw you go"), ["see PST.1SG"]);
});

test("single words and sentences with is still read as before", () => {
  assert.equal(translate("see", "en").words[0].matches[0].latin, "xanińg");
  all({ "what is your name": "ná pin ant e", "I am a shepherd": "í şohánas uŧ", "we are happy": "nan cúr un" });
});

test("two verbs whose forms look alike are kept apart", () => {
  all({ "I don't know": "í tippara", "he doesn't know": "o tippak" });
  assert.ok(!Object.entries(data.verbs).some(([key, forms]) => key.endsWith("|to know") && Object.values(forms).some(([latin]) => /^tif/.test(latin))), "tif- is do not give");
});

test("slips in the glossing are not taken as evidence", () => {
  const come = Object.entries(data.verbs).find(([key]) => key.endsWith("|to come") && data.entries[+key.split("|")[0]][0] === "bannińg")[1];
  assert.equal(come["PST.2SG"][0], "bassus", "not bas, which is he came");
  assert.equal(come["PST.3SG"][0], "bas");
});

test("the verb ends a statement, as the owner says", () => {
  all({
    "you see her": "ní ode xanissa", "I see her": "í ode xaniva", "he gave me water": "o kane dír tis",
    "the man killed the wolf": "bandaģ xarmáe kasfe", "I will go to the king": "í bádşáģá káva",
  });
});

test("questions and commands end with the verb too, by the owner's corrections", () => {
  all({ "do you see her": "ní ode xanissa", "what do you want": "ní ant xuása", "give me water": "kane dír et" });
  assert.equal(said("you see her?"), "ní ode xanissa", "a question mark changes nothing");
});

test("each clause ends with its own verb", () => {
  all({
    "he took my horse and gave me water": "o kaná hullíe halk o kane dír tis",
    "he gave me bread and water": "o kane iraģ o dír tis",
    "if you see the king I will go": "ní bádşáe xanás guŕá í káva",
    "he came because he was sick": "o bas antae ki o nájoŕ as",
  });
  const said2 = said("when he took the horse I went home");
  assert.match(said2, /hullíe halk í uráģá hináŧ$/, "when, here, asks nothing");
});

test("to go stands before the verb it hangs on", () => {
  all({ "I want to go": "í hinińg xuáva", "I want to see the king": "í bádşáe xanińg xuáva" });
});

test("a sentence that cannot be taken apart safely keeps its order", () => {
  // Swim has no Brahui here yet, so "make" and "swim" are both still there.
  assert.equal(said("he made me swim"), "o kane ? joŕ kare", "swim stays a gap");
});

test("you is ne when something is done to you", () => {
  all({ "I gave you water": "í ne dír tissuŧ", "he saw you": "o ne xaná", "I want to see you": "í ne xanińg xuáva", "you came": "ní bassus", "you are my brother": "ní kaná ílum us" });
  assert.equal(translate("you", "en").words[0].matches[0].latin, "ní");
});

test("that is ki between two sentences, and o before a thing", () => {
  all({ "I know that he came": "í cáva ki o bas", "he said that I am a shepherd": "o páre ki í şohánas uŧ" });
  assert.notEqual(translate("I saw that king", "en").words[1].matches[0].latin, "ki");
  assert.notEqual(translate("that", "en").words[0].matches[0].latin, "ki");
});
