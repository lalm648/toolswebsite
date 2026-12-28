/*
  Grammar from "Two Brahui Texts with Glossary and Grammatical Analysis", Behrooz Barjasteh
  Delforooz, Iranian Journal of Applied Language Studies 12(1), 2020, pp. 89–122. The owner
  gave the PDF and asked for what the translator still lacked (28 December 2026).

  Only forms and single words are taken, spelled the way the rest of the dictionary is: the
  paper's ō, ē, ṭ, ɬ, γ, š, č, ǰ and w are o, e, ŧ, ļ, ģ, ş, c, j and v here. They fill gaps.
  Whatever the glossed texts or the owner already gave stands over them.
*/

/** "Is not" and "was not" for every person, "had been", and areŧ "I exist": Table 6, p. 100. */
export const beingForms: Record<string, string> = {
  "we are not": "aff-an", "you all are not": "aff-ere", "you all were": "ass-ure",
  "i was not": "allav-aŧ", "you were not": "allav-es", "we were not": "allav-an", "you all were not": "allav-ere",
  "i had been": "ass-usuŧ", "you had been": "ass-usus", "he had been": "ass-as", "we had been": "ass-usun", "you all had been": "ass-usure", "they had been": "ass-usur",
  "i had not been": "allav-esuŧ", "you had not been": "allav-esus", "he had not been": "allav-esas", "we had not been": "allav-esun", "you all had not been": "allav-esure", "they had not been": "allav-esur",
  "i exist": "ar-eŧ", "you exist": "ar-es", "he exists": "ar-e", "we exist": "ar-en", "you all exist": "ar-ere", "they exist": "ar-er",
};

/**
 * Endings on "who", "what" and the pronouns that no glossed text shows: Tables 3 to 5, pp.
 * 98–99. "For" is -kin beside the paper's -ki, as everywhere here; the texts have both.
 * "Until" is -iskán beside its -iskā: the texts have kaneiskán, "up to me". "At" is -isk,
 * where someone is: kaneisk, "at my place".
 */
export const pronounEndings: Record<string, string> = {
  "who|with": "der-ton", "who|in": "de-ŧí", "who|by": "der-aŧ", "who|until": "der-iskán", "who|at": "der-isk",
  "what|for": "anta-kin", "what|with": "anta-ton", "what|by": "ant-aŧ", "what|from": "ant-án", "what|in": "ant-aŧí",
  "them|for": "ofte-kin", "you (several people)|in": "nume-ŧí",
  "me|by": "kane-aŧ", "us|by": "nane-aŧ", "you|by": "ne-aŧ", "you (several people)|by": "nume-aŧ", "him|by": "oŕ-aŧ", "this|by": "dáŕ-aŧ", "them|by": "ofte-aŧ", "own|by": "ten-aŧ",
  "me|until": "kane-iskán", "us|until": "nane-iskán", "you|until": "ne-iskán", "you (several people)|until": "nume-iskán", "him|until": "oŕ-iskán", "this|until": "dáŕ-iskán", "them|until": "ofte-iskán", "own|until": "tene-iskán",
  "me|at": "kane-isk", "us|at": "nane-isk", "you|at": "ne-isk", "you (several people)|at": "nume-isk", "him|at": "oŕ-isk", "this|at": "dáŕ-isk", "them|at": "ofte-isk", "own|at": "tene-isk",
};

/** Small endings that lean on the word before them, pp. 103–119: ríşka "my beard", ríşta "his
    beard", párta "said to him". -ka is the paper's; -ta and -tá are in the texts hundreds of times. */
export const leaning: Array<[latin: string, script: string, english: string, whom: string, urdu: string]> = [
  ["ka", "کہ", "my", "me", "میرا"], ["ta", "تہ", "his, her or its", "him, her or it", "اس کا"], ["tá", "تا", "their", "them", "ان کا"],
];

/** Words of the two tales the dictionary has not, or has with another meaning only. */
export const taleWords: Array<[latin: string, pos: string, meanings: string, urdu: string]> = [
  ["rastar", "n.", "tigress; tiger; predator", "شیرنی"], ["murú", "n.", "hare; rabbit", "خرگوش"], ["mainá", "n.", "maina", "مینا"],
  ["xurjín", "n.", "saddlebag; saddle-bag", "خرجین"], ["manzil", "n.", "stage of a journey; day's journey", "منزل"],
  ["noh", "num.", "nine", ""], ["sí", "num.", "thirty", ""],
  ["tavkal", "n.", "trust in God", "توکل"], ["farzind", "n.", "offspring", "اولاد"], ["avlád", "n.", "offspring; descendants", "اولاد"], ["ixtiár", "n.", "free choice; free will", "اختیار"],
];
export const taleMeanings: Array<[headword: string, meaning: string, urdu: string]> = [["aźdihár", "dragon", "اژدہا"]];

/** What each number is called on its own. Sí, noh and yakk are the paper's (sí o noh, "thirty-nine",
    bíst yakkimíko, "twenty-first"); the others are in the dictionary already. */
export const numerals: Record<number, string> = {
  1: "asi", 2: "irá", 3: "musi", 4: "cár", 5: "panc", 6: "şaş", 7: "haft", 8: "haşt", 9: "noh", 10: "da", 11: "yázda", 12: "duáńzda", 13: "senzda", 14: "cáńŕda", 15: "páńzda", 16: "şánzda", 17: "havda", 18: "haźda", 19: "nozda",
  20: "bíst", 30: "sí", 40: "cil", 50: "pańjá", 60: "şast", 70: "haftád", 80: "haştád", 90: "navad", 100: "sad",
};
/** "Third", "fortieth". On record in the texts, or, for the last three, in the paper. The rest
    take the same ending, -míko, with a before it after two consonants: haftamíko. */
export const ordinals: Record<number, string> = {
  1: "avalmíko", 2: "iraŧŧamíko", 3: "musiŧŧamíko", 4: "cármíko", 5: "pancmíko", 6: "şaşmíko", 7: "haftamíko", 8: "haştamíko", 15: "páńzdamíko", 9: "nohimíko", 40: "cillimíko", 21: "bíst yakkimíko",
};
export function ordinalOf(value: number): [latin: string, onRecord: boolean] | undefined {
  if (Object.hasOwn(ordinals, value)) return [ordinals[value], true];
  const [tens, unit] = [Math.floor(value / 10) * 10, value % 10];
  // Bíst yakkimíko: only the last number takes the ending.
  if (value > 100) return undefined;
  if (value > 20 && unit) return numerals[tens] ? [`${numerals[tens]} ${unit === 1 ? "yakkimíko" : ordinals[unit]}`, false] : undefined;
  const base = numerals[value];
  return base ? [`${base}${/[^aeiouáíú]{2}$/.test(base) ? "a" : ""}míko`, false] : undefined;
}
/** Sí o noh, "thirty and nine". */
export function numberOf(value: number): string | undefined {
  const [tens, unit] = [Math.floor(value / 10) * 10, value % 10];
  if (Object.hasOwn(numerals, value)) return numerals[value];
  return value < 100 && value > 20 && numerals[tens] ? `${numerals[tens]} o ${numerals[unit]}` : undefined;
}
