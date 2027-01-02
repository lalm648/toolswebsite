/*
  The grammar page: parts of speech and tenses, English beside Brahui (the owner, 2 January 2027).

  No Brahui is typed here. Each row is English, and the translator gives the Brahui, so a form the owner corrects there
  changes here too. A word nobody has on record stops the build.

  A row is "what is shown | what the translator is asked | Brahui", where the last two may be left out:
    ~hinoŧ   also show this form of the last word, which the translator offers beside the first
    =áxá     show this one of the translator's answers
    ?        for the owner to check, whatever the translator says about it
    -        nothing is on record: a gap, and the page says so
  A row shows a star when a form in it was made by the regular endings, or comes from a paper, and no speaker has read it.
*/
import { asSaid, soundKey } from "../tools/brahui-sound.ts";
import type { Match, Translation, TranslatorData } from "../tools/brahui-translate";
import { beingForms, pronounEndings } from "./brahui-two-texts.ts";

type Table = { title: string; note?: string; rows: string[]; more?: boolean };
type Section = { id: string; title: string; short: string; lead: string; tables: Table[] };
export type GrammarRow = { english: string; brahui: Array<[latin: string, script: string]>; check: boolean; audio: string; say: string };
export type GrammarTable = { title: string; note: string; rows: GrammarRow[]; more: boolean };
export type GrammarSection = Omit<Section, "tables"> & { tables: GrammarTable[] };

/** Name, English words, and what is asked. */
export const partsOfSpeech: Array<[part: string, use: string, words: string[], id: string]> = [
  ["Noun", "names a person, place or thing", ["house", "mother", "water"], "nouns"],
  ["Pronoun", "stands for a noun", ["I", "you", "they"], "pronouns"],
  ["Adjective", "describes a noun", ["good", "big", "red"], "adjectives"],
  ["Article and number", "a, an, one, two", ["a house", "two horses"], "numbers"],
  ["Verb", "says what is done", ["to eat", "to come", "to see"], "verbs"],
  ["Adverb", "says when, where or how", ["now", "here", "quickly"], "adverbs"],
  ["Preposition", "says where or with whom", ["in the house", "with me", "under the tree"], "prepositions"],
  ["Conjunction", "joins words and sentences", ["and", "but", "because"], "conjunctions"],
  ["Question word", "asks", ["what", "who", "where"], "questions"],
  ["Interjection", "a sudden feeling", ["hey", "wow", "well done"], "interjections"],
];

const people: Array<[who: string, am: string, was: string, have: string, one?: true]> = [
  ["I", "am", "was", "have"], ["you", "are", "were", "have"], ["he", "is", "was", "has", true], ["we", "are", "were", "have"], ["you all", "are", "were", "have"], ["they", "are", "were", "have"],
];
const shownWho = (who: string) => (who === "he" ? "he / she" : who === "you all" ? "you (several people)" : who);
const everyone = (say: (person: (typeof people)[number]) => string) => people.map((person) => `${say(person).replace(person[0], shownWho(person[0]))} | ${say(person)}`);

/** to go, he goes, I went, gone, going; then what to leave out, where another verb's form would come in. */
const verbs: Array<[base: string, he: string, past: string, done: string, doing: string, without?: RegExp]> = [
  ["go", "goes", "went", "gone", "going"], ["come", "comes", "came", "come", "coming"], ["do", "does", "did", "done", "doing"],
  ["see", "sees", "saw", "seen", "seeing", /^do not|^I did not/], ["give", "gives", "gave", "given", "giving"], ["take", "takes", "took", "taken", "taking"],
  ["bring", "brings", "brought", "brought", "bringing", /^I was/], ["sleep", "sleeps", "slept", "slept", "sleeping"], ["hear", "hears", "heard", "heard", "hearing"],
  ["laugh", "laughs", "laughed", "laughed", "laughing"], ["write", "writes", "wrote", "written", "writing"], ["speak", "speaks", "spoke", "spoken", "speaking"],
];
const verbTable = ([base, he, past, done, doing, without]: (typeof verbs)[number]): Table => ({
  title: `To ${base}`, more: true,
  rows: [`to ${base}`, `do not ${base}!`, `I ${base}`, `I am ${doing}`, `I ${past}`, `I was ${doing}`, `I have ${done}`, `I had ${done}`, `I used to ${base}`, `I do not ${base}`, `I did not ${base}`, `he ${he}`, `he ${past}`, `he does not ${base}`, `he did not ${base}`]
    .filter((row) => !without?.test(row)),
});

const sections: Section[] = [
  {
    id: "nouns", title: "Nouns", short: "Nouns", lead: "Brahui joins an ending to the noun where English puts a small word before it.",
    tables: [
      { title: "One and more than one", rows: ["house", "houses", "horse", "horses", "tree", "trees", "stone", "stones", "book", "books", "brother", "brothers", "sister", "sisters", "mother", "mothers", "boy", "boys", "girl", "girls"] },
      { title: "Endings, one house", rows: ["the house", "a house", "I see the house", "the door of the house", "in the house", "to the house", "from the house", "with the house", "for the house"] },
      { title: "Endings, several houses", rows: ["the houses", "I see the horses", "in the houses", "to the houses", "from the houses", "with the houses"] },
      { title: "Whose it is", rows: ["my brother's house", "the girl's house", "the horse's head"] },
      { title: "To someone, by, until", rows: ["I gave bread to my brother", "by hand | by the hand", "until evening"] },
    ],
  },
  {
    id: "pronouns", title: "Pronouns", short: "Pronouns", lead: "He and she are the same word in Brahui.",
    tables: [
      { title: "Who does it", rows: ["I", "you", "he / she | he", "it", "we", "you (several people) | you all", "they"] },
      { title: "Whom it is done to", rows: ["me", "you (I see you) | I see you", "him / her | him", "us", "them"] },
      { title: "Whose", rows: ["my", "your", "his / her | his", "our", "your (several people) | your all", "their", "my own, his own | own", "my house", "this is mine"] },
      { title: "This and that", rows: ["this", "that", "these", "those", "this house", "that house"] },
      { title: "With and for", rows: ["with me", "with you", "with him / her | with him", "with us", "with them", "for me", "for you", "for him / her | for him"] },
      { title: "From and in", rows: ["from me", "from you", "from him / her | from him", "in me"] },
      { title: "Self", rows: ["self", "I myself", "he himself", "each other"] },
      { title: "Anyone and everyone", rows: ["someone", "anyone", "everyone", "something", "nothing", "other", "nobody came", "everyone came"] },
    ],
  },
  {
    id: "adjectives", title: "Adjectives", short: "Adjectives", lead: "The describing word stands before its noun and changes a little there.",
    tables: [
      { title: "Describing words", rows: ["good", "bad", "big", "small", "long", "tall", "short", "new", "old (a thing) | old", "hot", "cold", "sweet", "bitter", "beautiful", "black", "white", "red", "green"] },
      { title: "Before a noun", rows: ["the big house", "a big house", "the good horse", "a good horse", "small child", "new house", "black horse", "white horse"] },
      { title: "After the noun, with “is”", rows: ["the house is big", "the houses are big", "the house was big", "the house is new", "he is good"] },
      { title: "Comparing", note: "The word for “than” is an ending on the person or thing.", rows: ["good", "better", "best", "he is taller than me", "he is smaller than me", "he is the tallest", "the best horse"] },
    ],
  },
  {
    id: "numbers", title: "Articles, numbers and amounts", short: "Numbers", lead: "There is no word for “the”. “A” is an ending, and after a number the noun stays single.",
    tables: [
      { title: "A and the", rows: ["the house", "a house", "the tree", "a tree", "a girl", "I saw a horse"] },
      { title: "Numbers", rows: ["one house", "two horses", "three houses", "five books", "first", "second | second | =iraŧŧamíko", "third", "half", "last"] },
      { title: "Amounts", rows: ["all", "both", "many", "much", "some", "a little", "much water", "enough"] },
    ],
  },
  {
    id: "verbs", title: "Verbs", short: "Verbs", lead: "The verb comes last, and its ending says who does it.",
    tables: [
      { title: "Am, is, are", rows: everyone(([who, am]) => `${who} ${am} ill`) },
      { title: "Was, were", rows: everyone(([who, , was]) => `${who} ${was} ill`) },
      { title: "Am not, is not, are not", rows: everyone(([who, am]) => `${who} ${am} not ill`) },
      { title: "Was not, were not", rows: everyone(([who, , was]) => `${who} ${was} not ill`) },
      { title: "To have", note: "A thing is “with” me. A person is “to” me.", rows: ["I have a house", "I do not have a house", "I had a house", "do you have a house?", "I have a brother", "I do not have a brother", "I had a brother"] },
      { title: "There is", rows: ["there is water", "there is no water", "there was water", "there was no water"] },
      { title: "Telling someone to do it", rows: ["come! | come | =bar", "come here! (to several people) | come here all of you", "do not come!", "go! | go | =hin", "eat! | eat | =kun", "eat! (to several people) | eat all of you", "do not eat!", "go and bring!", "give me water"] },
      { title: "Can, must, should, may", rows: ["I can go", "I cannot go", "I could go", "I could not go", "I must go", "I had to go", "I should go", "I should have gone", "he may come", "may I come?", "let us go"] },
      { title: "Want, start, keep, let", rows: ["I want to go", "I do not want to go", "I want to eat", "I started to eat", "I keep eating", "let me eat", "I came to eat"] },
      { title: "Making someone do it", rows: ["I made him laugh", "he made me eat", "I make him eat"] },
      { title: "It was done (passive)", rows: ["the bread is eaten", "the bread was eaten", "he was seen", "he opened the door", "the door opened"] },
      { title: "Other forms of the verb", rows: ["to eat", "the one who eats", "having eaten, he went | having eaten he went", "he sat crying"] },
    ],
  },
  {
    id: "tenses", title: "Tenses", short: "Tenses", lead: "Each English tense with “to eat”: the statement, with “not”, and as a question.",
    tables: [
      { title: "Present simple", rows: ["I eat bread", "I do not eat bread", "do you eat bread?"] },
      { title: "Present continuous", rows: ["I am eating bread", "I am not eating bread || ?", "are you eating bread?"] },
      { title: "Present perfect", rows: ["I have eaten bread", "I have not eaten bread", "have you eaten bread?"] },
      { title: "Present perfect continuous", note: "We know no form of its own, so this is the present continuous.", rows: ["I have been eating bread || ?"] },
      { title: "Past simple", rows: ["I ate bread", "I did not eat bread", "did you eat bread?"] },
      { title: "Past continuous", rows: ["I was eating bread", "I was not eating bread", "were you eating bread?"] },
      { title: "Past perfect", rows: ["I had eaten bread", "I had not eaten bread", "had you eaten bread?"] },
      { title: "Past perfect continuous", note: "We know no form of its own, so this is the past continuous.", rows: ["I had been eating bread || ?"] },
      { title: "Past habit (used to)", rows: ["I used to eat bread"] },
      { title: "Future simple", note: "The present form is the usual one. The second form is the future by itself.", rows: ["I will eat | I will eat | ~kunoŧ", "I will go | I will go | ~hinoŧ", "I will not eat", "will you eat bread?"] },
      { title: "Future continuous", rows: ["I will be eating bread || -"] },
      { title: "Future perfect", note: "Known for “come” only, as a phrase.", rows: ["I will have come", "I will have eaten bread || -"] },
      { title: "Future perfect continuous", rows: ["I will have been eating bread || -"] },
      { title: "Conditional", rows: ["I would eat bread", "I would have eaten bread"] },
      { title: "If", note: "Said two ways, without and with the word for “if”.", rows: ["if he comes, I will go | if he comes I will go", "if he is ill, I will go | if he is ill I will go", "if he does not come, I will not go | if he does not come I will not go", "if he had come, I would have gone | if he had come I would have gone"] },
    ],
  },
  {
    id: "persons", title: "One verb with every person", short: "I, you, he…", lead: "“To eat” in each tense. The other verbs take the same endings.",
    tables: [
      { title: "I eat", rows: everyone(([who, , , , one]) => `${who} ${one ? "eats" : "eat"}`) },
      { title: "I am eating", rows: everyone(([who, am]) => `${who} ${am} eating`) },
      { title: "I ate", rows: everyone(([who]) => `${who} ate`) },
      { title: "I was eating", rows: everyone(([who, , was]) => `${who} ${was} eating`) },
      // "I have eaten" alone is a phrase of the owner's, in the past: í kuńguŧ.
      { title: "I have eaten bread", rows: everyone(([who, , , have]) => `${who} ${have} eaten bread`) },
      { title: "I had eaten", rows: everyone(([who]) => `${who} had eaten`) },
      { title: "I used to eat", rows: everyone(([who]) => `${who} used to eat`) },
      { title: "I do not eat", rows: everyone(([who, , , , one]) => `${who} ${one ? "does" : "do"} not eat`) },
      { title: "I did not eat", rows: everyone(([who]) => `${who} did not eat`) },
    ],
  },
  { id: "more-verbs", title: "Twelve more verbs", short: "More verbs", lead: "Press a verb to open it.", tables: verbs.map(verbTable) },
  {
    id: "adverbs", title: "Adverbs", short: "Adverbs", lead: "When, where and how.",
    tables: [
      { title: "When", rows: ["now", "today", "yesterday", "tomorrow", "day before yesterday", "day after tomorrow", "tonight", "in the evening", "early", "always", "sometimes", "again", "never", "every day", "this year", "last year", "next year", "until now"] },
      { title: "Where", rows: ["here", "there", "everywhere", "near", "far", "above", "below", "inside", "outside", "I am here", "he is there"] },
      { title: "How", rows: ["quickly", "slowly", "suddenly", "together", "very", "very good", "only", "also"] },
      { title: "In a sentence", rows: ["I come every day", "he came quickly", "he always comes", "he never comes", "I also came"] },
    ],
  },
  {
    id: "prepositions", title: "Prepositions", short: "Prepositions", lead: "In Brahui these come after the noun, as an ending or a word of their own.",
    tables: [
      { title: "Joined to the noun", rows: ["in the city", "to the city", "from the city", "with my brother", "for my brother", "on the tree"] },
      { title: "A word after the noun", rows: ["under the tree", "in front of the house", "behind the house", "near the house", "beside the house", "towards the house", "far from the house", "between the houses", "inside the house", "outside the house"] },
      { title: "Time and other meanings", rows: ["before evening", "after evening", "before me", "after me", "without water", "about you", "instead of me", "like a dog"] },
    ],
  },
  {
    id: "conjunctions", title: "Conjunctions", short: "Conjunctions", lead: "Words that join words and sentences.",
    tables: [
      { title: "Joining words", rows: ["and", "or", "but", "because", "if", "then", "so that", "therefore", "otherwise", "when"] },
      { title: "In a sentence", rows: ["tea or water", "he came but he went", "he did not come because he was ill", "he said that he will come", "when he came I went", "neither you nor I", "both you and I", "although he is ill, he came | although he is ill he came", "as soon as he came", "that is why I came"] },
    ],
  },
  {
    id: "questions", title: "Question words", short: "Questions", lead: "A question keeps the order of a statement. The question word usually stands just before the verb.",
    tables: [
      { title: "Question words", rows: ["what", "who", "whom", "whose", "which", "when", "where", "why", "how", "how much", "how many"] },
      { title: "In a sentence", rows: ["what is this?", "who is he?", "where is the house?", "where are you going?", "why did you come?", "when will you come?", "how are you?", "what are you doing?", "whose house is this?", "who came?", "is he ill?"] },
    ],
  },
  {
    id: "interjections", title: "Interjections", short: "Interjections", lead: "Short words for a feeling, a call or an answer.",
    tables: [{ title: "Feelings and answers", rows: ["hey!", "wow!", "ouch!", "well done!", "yes", "no | no | =áxá"] }],
  },
];

const bare = (latin: string) => latin.replace(/-/g, "");
/** From the 2020 paper, which no speaker has read. Its are, "exists", is in the texts and the owner's answers too. */
const unread = new Set([...Object.values(beingForms), ...Object.values(pronounEndings)].map(bare).filter((form) => form !== "are"));

type Translate = (text: string, from: "en") => Translation;

export function grammarRow(row: string, data: Pick<TranslatorData, "confirmed">, translate: Translate, sounds: string[] = []): GrammarRow {
  const [english, asked, mark = ""] = row.split("|").map((part) => part.trim());
  const gap = mark === "-";
  if (gap) return { english, brahui: [], check: false, audio: "", say: "" };
  const query = (asked || english).replace(/[?!]/g, "");
  const { words } = translate(query, "en");
  const own = new Set(data.confirmed);
  const picked = words.map(({ matches }, at): Match | undefined => (mark[0] === "=" && at === words.length - 1 ? matches.find(({ latin }) => latin === mark.slice(1)) : matches[0]));
  const second = mark[0] === "~" ? words.at(-1)?.matches.find(({ latin }) => latin === mark.slice(1)) : undefined;
  const inSentence = /^(I|you|he|she|it|we|they|who|what|when|why|if|do not)\b.* /.test(query);
  const found = picked.flatMap((match) => (match ? [match] : []));
  if (!found.length || found.length < words.length || (mark[0] === "~" && !second)) throw new Error(`Nothing on record for the grammar page: ${row}`);
  if (inSentence && found.some(({ verb, latin }) => verb === "dictionary" && !/ińg$|ing$/.test(latin))) throw new Error(`A verb without its form on the grammar page: ${row}`);
  const join = (list: Match[]): [string, string] => [list.map(({ latin }) => latin).join(" "), list.map(({ script }) => script).join(" ")];
  const brahui = [join(found)];
  if (second) brahui.push(join([...found.slice(0, -1), second]));
  const other = /^if .* /.test(query) ? words[0].other : undefined;
  if (other) brahui.push([other.latin, other.script]);
  const check = mark === "?" || [...found, ...(second ? [second] : [])].some(({ verb, latin }) => (verb === "rule" && !own.has(latin)) || unread.has(latin));
  // A question is spoken as one, so it has a sound of its own.
  const plain = asSaid(brahui[0][0]);
  const say = plain + (english.endsWith("?") ? "?" : "");
  const word = found.length === 1 ? found[0].audio : "";
  return { english, brahui, check, say, audio: word || [say, plain].map(soundKey).find((key) => sounds.includes(key)) || "" };
}

export function grammarSections(data: Pick<TranslatorData, "confirmed">, translate: Translate, sounds: string[] = []): GrammarSection[] {
  return sections.map(({ tables, ...section }) => ({
    ...section,
    tables: tables.map(({ title, note = "", rows, more = false }) => ({ title, note, more, rows: rows.map((row) => grammarRow(row, data, translate, sounds)) })),
  }));
}
