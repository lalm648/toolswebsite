/*
  What the Brahui pages show around the translator: its phrases by subject, and the links
  between the pages. The Brahui is never typed here. A phrase that is not among those
  settled with the owner stops the build.
*/
import { asSaid, soundKey } from "../tools/brahui-sound.ts";
import type { TranslatorData } from "../tools/brahui-translate";

export type PhraseRow = { typed: string; english: string; urdu: string; brahui: Array<[latin: string, script: string]>; audio: string };
export type PhraseGroup = { id: string; title: string; rows: PhraseRow[] };

/** "asked for|shown as", where the two differ. */
const groups: Array<[id: string, title: string, asked: string[]]> = [
  ["greetings", "Greetings", ["hello|hello, peace be upon you", "and upon you peace|and peace be upon you (the answer)", "how are you", "I am fine", "welcome", "thank you", "excuse me|excuse me, sorry", "congratulations", "God willing", "see you tomorrow", "God be with you", "goodbye"]],
  ["talking", "Talking", ["do you speak Brahui", "I speak Brahui", "I understand", "I don't understand", "say it again", "speak slowly", "what is this", "what do you call this in Brahui", "okay", "no problem"]],
  ["people", "People and family", ["where are you going", "how old are you", "are you married", "how many children do you have", "I have two children", "what happened", "I love you", "I miss you", "don't cry", "don't be afraid"]],
  ["home", "At home", ["come in", "sit down", "come and sit", "eat with us", "I have eaten", "open the door", "close the door", "stand up", "be quiet"]],
  ["going", "Going out", ["let's go", "follow me", "go slowly", "hurry up", "stop here", "how much is this", "make it cheaper", "give it to me", "I like it"]],
  ["health", "Health and help", ["help me", "call the doctor", "my head hurts", "I have a fever", "I am tired"]],
  ["time", "Time and weather", ["what time is it", "I will come in the evening", "it is cold", "it is hot", "it is raining"]],
];

export function phraseGroups(data: Pick<TranslatorData, "sayings" | "silent">, keyOf: (text: string) => string): PhraseGroup[] {
  const silent = new Set(data.silent);
  return groups.map(([id, title, asked]) => ({
    id, title,
    rows: asked.map((item) => {
      const [typed, shown = typed] = item.split("|");
      const saying = data.sayings.find(([keys]) => keys.includes(keyOf(typed)));
      if (!saying) throw new Error(`Not among the settled phrases: ${typed}`);
      const key = soundKey(asSaid(saying[3][0][0]));
      return { typed, english: shown, urdu: saying[2], brahui: saying[3], audio: silent.has(key) ? "" : key };
    }),
  }));
}

const base = "/tools/dictionary";
export const brahuiPages = [
  { href: `${base}/brahui-translator`, label: "Brahui translator", about: "English and Urdu to Brahui, and back" },
  { href: `${base}/urdu-to-brahui`, label: "Urdu to Brahui", about: "اردو سے براہوی ترجمہ" },
  { href: `${base}/brahui-phrases`, label: "Brahui phrases and numbers", about: "Greetings, questions, counting, first words" },
  { href: `${base}/brahui-grammar`, label: "Brahui grammar", about: "Parts of speech and tenses, beside English" },
  { href: `${base}/brahui-tamil-words`, label: "Brahui and Tamil words", about: "Similar words, and thousands with Tamil meaning" },
  { href: `${base}/brahui-dictionary`, label: "Brahui dictionary", about: "6,599 words with sound and sentences" },
] as const;
