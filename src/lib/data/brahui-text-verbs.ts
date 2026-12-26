/*
  Verbs made of a word and kannińg "do", tinińg "give", mannińg "become" and the like, which
  the glossary lists only as the word: nác is "dance", and the texts say nác karera.
  Each is in "Brahui Texts" at least twice with this meaning, but for the ones marked with
  where else they come from. tests/brahui-text-verbs.test.mjs counts them.
*/
export const textVerbs: Array<[latin: string, gloss: string, elsewhere?: string]> = [
  ["bál kann-ińg", "to fly"], ["suár mann-ińg", "to ride; to mount"], ["safá kann-ińg", "to clean"], ["bişxinda kann-ińg", "to smile"],
  ["barám kann-ińg", "to marry"], ["valdí tin-ińg", "to answer; to reply"], ["badal mann-ińg", "to change"], ["pand kann-ińg", "to travel"],
  ["intizár kann-ińg", "to wait"], ["muc mann-ińg", "to gather"], ["jańg kann-ińg", "to fight"], ["dikka tin-ińg", "to push"],
  ["duá kann-ińg", "to pray"], ["pur kann-ińg", "to fill"], ["nác kann-ińg", "to dance"], ["kaşída kann-ińg", "to embroider"],
  ["guází kann-ińg", "to play"], ["kabúl kann-ińg", "to accept"], ["julav kann-ińg", "to attack"], ["hisáb kann-ińg", "to count"],
  ["vám hall-ińg", "to borrow"], ["kumak kann-ińg", "to help; to support"], ["cáp xall-ińg", "to clap"], ["buk hall-ińg", "to kiss"],
  ["carp kann-ińg", "to anoint"], ["faesila kann-ińg", "to decide"], ["salám kann-ińg", "to greet"], ["hukum tin-ińg", "to order"],
  ["mokal tin-ińg", "to permit; to allow"], ["ganok mann-ińg", "to go mad"], ["avdem mann-ińg", "to disappear"], ["kam mann-ińg", "to decrease"],
  ["numáz kann-ińg", "to pray"], ["mubárakbádí tin-ińg", "to congratulate"], ["hakkal kann-ińg", "to shout"], ["puden kann-ińg", "to cool"], ["xaráb kann-ińg", "to spoil"], ["ájo kann-ińg", "to free"], ["tavár kann-ińg", "to call"], ["biná kann-ińg", "to start"],
  ["hilál kann-ińg", "to slaughter", "the owner; Brahui Texts, once: gađđe hilál kar taŕ"],
  ["tuf kann-ińg", "to spit", "Brahui Texts, once: tuf tuf kareka"],
  ["şukur kaşş-ińg", "to thank", "Brahui Texts, once; and Barjasteh Delforooz 2020: šukr kaššing"],
  ["gand kann-ińg", "to smell", "Barjasteh Delforooz 2020: gand kanning"],
];

/** A meaning the glossary leaves out: which verb, the meaning, and where it is said. */
export const moreMeanings: Array<[headword: string, meaning: string, from: string]> = [
  ["xallińg", "to hit", "the texts: strike, 63 times"],
  ["hunnińg", "to look", "the texts gloss hurá as looked, and hur as look!"],
  ["xanińg", "to find", "the texts gloss xanás as you found"],
  ["hallińg", "to catch", "the texts gloss halk as caught"],
  ["carreńging", "to walk", "the paper on -ińg: چل"],
  ["haŕsińg", "to turn", "Bray §265"],
  ["haŕseńging", "to turn", "the texts: píhun haŕseńgár, they turned white"],
  ["biŧińg", "to throw", "Bray §265"],
  ["benińg", "to wear", "Bray §265"],
  ["tonińg", "to keep", "the texts gloss torenus as you have kept"],
  ["cʰikkińg", "to blow", "the texts: taho cʰikká, the wind blew"],
  ["ŧúhińg", "to wake", "the glossary has to wake up"],
];
