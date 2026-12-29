/*
  Verb forms from a paper the owner handed over on 26 December 2026:

  Abdul Qayyum Sosan Brahui, "براہوئی گرامر ٹی اسم مصدر نا لسانیاتی او تحقیقی مطالعہ ئس"
  (the verbal noun in Brahui grammar), Al-Burz 11, 2019, pp. 1–13.

  It is printed in Urdu script. Each form stands beside the letters as printed, and
  tests/brahui-verb-paper.test.mjs checks that our spelling comes out as those letters.
  The paper fills gaps only: a form the texts or the owner already gave stays as it is.

  Its rules, for a reader of this file:
  - The verb in general ends in -ińg. Without it, what is left is the command: max "laugh!".
  - "Do not" is -pa, or -fa for bannińg, mannińg and tinińg: huppa, topa, bafa, mafa, tifa.
  - To make someone do it, -f- goes in before -ińg: maxxińg, maxfińg.
  - bannińg/barińg, mannińg/marińg, dannińg/darińg, kannińg/karińg, hunnińg/hurińg,
    pánińg/párińg, tonińg/torińg are one verb said two ways, so ba and bar are both "come!".

  The paper gives no meanings. Bray's list has some of them: بیڑنگ milk, بارّنگ become dry,
  بوخّنگ bellow, سیرّنگ recoil, چڑنگ be annoyed, برنگ crumble. Still unknown, and left out:
  پھیرنگ، تورنگ، کیلنگ، تڑنگ، پورّنگ، پلنگ.
*/

/** Verbs the dictionary does not have. */
export const paperVerbs: Array<[latin: string, gloss: string, printed: string, page: number]> = [
  ["dudeńg-ing", "to run", "ددینگنگ", 6],
  ["şapeńg-ing", "to wither", "شپینگنگ", 6],
  ["maxf-ińg", "to make someone laugh", "مخفنگ", 13],
  ["ciŕf-ińg", "to annoy", "چڑفنگ", 13],
  ["burf-ińg", "to crumble something", "برفنگ", 13],
];

export const paperForms: Array<[headword: string, meaning: string, tag: string, form: string, printed: string, page: number]> = [
  // Do not.
  ["bannińg", "to come", "NEG.IMP", "ba-fa", "بفہ", 7],
  ["dannińg", "to take", "NEG.IMP", "da-ppa", "دپہ", 7],
  ["hunnińg", "to see", "NEG.IMP", "hu-ppa", "ہپہ", 7],
  ["tonińg", "to hold", "NEG.IMP", "to-pa", "توپہ", 7],
  // Will, and will not.
  ["dannińg", "to take", "FUT.3SG", "dar-o", "درو", 9],
  ["hunnińg", "to see", "FUT.3SG", "hur-o", "ہرو", 9],
  ["pánińg", "to say", "FUT.3SG", "pár-o", "پارو", 9],
  ["tonińg", "to hold", "FUT.3SG", "tor-o", "تورو", 9],
  ["dannińg", "to take", "NEG.FUT.3SG", "da-ppar-o", "دپرو", 9],
  ["hunnińg", "to see", "NEG.FUT.3SG", "hu-ppar-o", "ہپرو", 9],
  ["pánińg", "to say", "NEG.FUT.3SG", "pá-par-o", "پاپرو", 9],
  ["tonińg", "to hold", "NEG.FUT.3SG", "to-par-o", "توپرو", 9],
  // Commands made by taking -ińg away.
  ["maxxińg", "to laugh", "IMP", "max", "مخ", 1],
  ["básińg", "to be hot", "IMP", "bás", "باس", 4],
  ["loŕińg", "to sweep away", "IMP", "loŕ", "لوڑ", 4],
  ["kúrińg", "to roll", "IMP", "kúr", "کور", 4],
  ["ŧalińg", "to move away", "IMP", "ŧal", "ٹل", 4],
  ["guđđińg", "to cut", "IMP", "guđđ-a", "گڈہ", 4],
  ["carreńging", "to walk around", "IMP", "carreńg", "چرینگ", 6],
  ["dudeńg-ing", "to run", "IMP", "dudeńg", "ددینگ", 6],
  ["aŕeńging", "to be stuck", "IMP", "aŕeńg", "اڑینگ", 6],
  ["raseńging", "to arrive", "IMP", "raseńg", "رسینگ", 6],
  ["tuseńging", "to be fainted", "IMP", "tuseńg", "تسینگ", 6],
  ["şapeńg-ing", "to wither", "IMP", "şapeńg", "شپینگ", 6],
  // Fearing and standing.
  ["xulińg", "to fear", "IMP", "xul", "خل", 5],
  ["xulińg", "to fear", "PRS.2SG", "xul-isa", "خلسہ", 5],
  ["xulińg", "to fear", "PRS.3SG", "xul-ik", "خلک", 5],
  ["xulińg", "to fear", "PST.2SG", "xulís-us", "خلیسس", 5],
  ["salińg", "to stand", "PRS.2SG", "sal-isa", "سلسہ", 5],
  ["salińg", "to stand", "PRS.3SG", "sal-ik", "سلک", 5],
  // Bringing: "I was bringing", "I had brought".
  ["hatińg", "to bring", "IPF.1SG", "hesuŧ-a", "ہیسٹہ", 10],
  ["hatińg", "to bring", "PLPF.1SG", "hesus-uŧ", "ہیسسٹ", 10],
  // Running, from the sentences about Bijár.
  ["dudeńg-ing", "to run", "PST.3SG", "dudeńg-á", "ددینگا", 11],
  ["dudeńg-ing", "to run", "PRF.3SG", "dudeńg-áne", "ددینگانے", 11],
  ["dudeńg-ing", "to run", "PLPF.3SG", "dudeńg-ásus", "ددینگاسس", 11],
  ["dudeńg-ing", "to run", "PRS.3SG", "dudeńg-ik", "ددینگک", 11],
  ["dudeńg-ing", "to run", "FUT.3SG", "dudeńg-o", "ددینگو", 11],
  ["dudeńg-ing", "to run", "NEG.PRS.3SG", "dudeńg-pak", "ددینگپک", 11],
  // Making someone do it.
  ["maxf-ińg", "to make someone laugh", "PST.1SG", "maxf-eŧ", "مخفیٹ", 13],
  ["ciŕf-ińg", "to annoy", "PST.1PL", "ciŕf-en", "چڑفین", 13],
  ["burf-ińg", "to crumble something", "PST.3SG", "burf-e", "برفے", 13],
  ["xulífińg", "to scare", "PST.3SG", "xulíf-e", "خلیفے", 13],
];
