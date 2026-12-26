/*
  Grammar the owner, a Brahui speaker, settled on the studio's "Please check" page
  (26 December 2026). It outranks the source texts.

  They typed by ear, so each form stands beside exactly what they typed. It is spelled
  the way the texts spell the same verb: "koneva" is kuneva beside kunek and kunera.
  An answer that could be read two ways is not here; docs/brahui-checklist.md lists those.
*/

/** English word → the Brahui word to offer first. */
export const preferredWords: Record<string, string> = { and: "o", he: "o", she: "o", they: "o-fk", food: "iraģ", giant: "deb", fever: "iļ", door: "darváza", work: "kárem", "to work": "kárem kann-ińg", "to speak": "hít kann-ińg" };

/** Verbs the glossary has only as a noun: "I love you" is í neton mehr keva, and "I work"
    is í kárem keva. The owner: kár is not Brahui, it is kárem. */
export const addedVerbs: Array<[latin: string, gloss: string]> = [["mehr kann-ińg", "to love"], ["kárem kann-ińg", "to work"]];

/** A meaning the glossary does not give: they drink with kaş kannińg. */
export const addedMeanings: Array<[headword: string, meaning: string]> = [["kaş kannińg", "drink"]];

/** The owner: nok is the crescent too, ہلال. The dictionary's hilál is
    another word: halal, and slaughtering an animal so that it is. */
export const ownerNouns: Array<[headword: string, meaning: string, urdu: string]> = [["nok", "crescent", "ہلال"], ["nok", "new moon", "نیا چاند"], ["hilál", "halal", "حلال"], ["hilál", "slaughtering", "ذبح"], ["hilál kannińg", "to slaughter", "ذبح کرنا,حلال کرنا"]];

export const ownerForms: Array<[headword: string, meaning: string, tag: string, form: string, typed: string]> = [
  ["xanińg", "to see", "PRS.1SG", "xan-iva", "i xaniva or only xaniva"],
  ["kunińg", "to eat", "PRS.1SG", "kun-eva", "i koneva or koneva"],
  ["kunińg", "to eat", "PST.1SG", "kuńg-uŧ", "kungot"],
  ["kaş kannińg", "to drink", "PRS.1SG", "kaş ke-va", "kash keva or i also adding in beg"],
  ["kaş kannińg", "to drink", "PST.1SG", "kaş kar-eŧ", "kash karet"],
  ["cáińg", "to know", "PRS.3SG", "cá-ik", "O cike,or tike"],
  ["cáińg", "to know", "PRS.3PL", "cá-ra", "Ofk caara"],
  ["cáińg", "to know", "PST.1SG", "cáis-uŧ", "I cisot"],
  ["xuáińg", "to want", "PRS.3PL", "xuá-hera", "xuahera"],
  ["binińg", "to hear", "PRS.1SG", "bin-eva", "I beneva"],
  ["binińg", "to hear", "PRS.3SG", "bin-ek", "O binek"],
  ["binińg", "to hear", "PRS.3PL", "bin-era", "Ofk benera"],
  ["xácińg", "to sleep", "PRS.1SG", "xác-iva", "i xáciva"],
  ["xácińg", "to sleep", "PRS.3PL", "xác-ira", "O xácira"],
  ["xácińg", "to sleep", "PST.1SG", "xác-áŧ", "i xácaat"],
  ["túlińg", "to sit", "PRS.1SG", "túl-iva", "i tooliva"],
  ["xuánińg", "to read", "PRS.1SG", "xuán-iva", "I xuániva"],
  ["xuánińg", "to read", "PRS.3SG", "xuán-ik", "O xuánik"],
  ["xuánińg", "to read", "PRS.3PL", "xuán-ira", "Ofk xuánira"],
  ["likkińg", "to write", "PRS.3SG", "likk-ik", "O likkik"],
  ["likkińg", "to write", "PRS.3PL", "likk-ira", "Ofk likkira"],
  /* Typed differently, then asked about. The owner accepted the first three and asked for
     all to be matched with the sources, which is where the spelling of the last comes from:
     xuáiss-aka "he wanted" in the texts, and خواہسٹہ "I wanted" in written Brahui. */
  ["kaş kannińg", "to drink", "PRS.3SG", "kaş ke-k", "kash kare, or O kash kare"],
  ["kaş kannińg", "to drink", "PRS.3PL", "kaş ke-ra", "of kash karer, adding r in end"],
  ["binińg", "to hear", "PST.1SG", "bińg-uŧ", "i bingsot"],
  ["xuáińg", "to want", "PST.1SG", "xuáiss-uŧ", "xuávae sot"],
  /* What is happening now: "with sound sa is present continuous". They wrote "kar sae" and
     accepted barsá e. The -ińg form is the verb in general: kunińg, binińg, hinińg. */
  ["kannińg", "to do", "CVB", "kar-sá", "phir kar sae"],
  ["bannińg", "to come", "CVB", "bar-sá", "phir kar sae"],
  // From the everyday phrases, the same day.
  ["malińg", "to open", "IMP", "mal", "darwaza or darga e mall"],
  ["hoģińg", "to cry", "NEG.IMP", "hoģ-ipa", "hoghipa"],
  ["mannińg", "to become", "NEG.PST.1SG", "ma-tavaŧ", "i po matawt"],
  ["millińg", "to meet", "PRS.1PL", "mill-ina", "pagga millina"],
  ["xuáifińg", "to call", "IMP", "xuáif", "daksar e xuahif"],
  // Chosen between two forms the texts both use.
  ["mannińg", "to become", "FUT.3SG", "mar-oe", "maroe"],
];

/*
  Forms the owner's answer left open, settled from the sources at their request.

  kunińg is "eat" and "drink" at once: the texts gloss kuńg, kun-os, kun-ev and kun-on as
  drink, so kunek and kunera serve for both. kaş kannińg never means drink there ("set
  out; stretch"); it is the owner's word, and is offered after them.
  túlik is تولک, "sits", in written Brahui, beside túlira "they sit" in the texts.
*/
export const sourceForms: Array<[headword: string, meaning: string, tag: string, form: string]> = [
  ["kunińg", "to drink", "PRS.3SG", "kun-ek"],
  ["kunińg", "to drink", "PRS.3PL", "kun-era"],
  ["kunińg", "to drink", "PRS.1SG", "kun-eva"],
  ["kunińg", "to drink", "PST.1SG", "kuńg-uŧ"],
  ["túlińg", "to sit", "PRS.3SG", "túl-ik"],
];

/** Asked on 26 December, the owner kept these before the forms from the sources. */
export const firstForms = ["kaş ke-va", "kaş kar-eŧ"];
