/*
  Grammar the owner, a Brahui speaker, settled on the studio's "Please check" page
  (26 December 2026). It outranks the source texts.

  They typed by ear, so each form stands beside exactly what they typed. It is spelled
  the way the texts spell the same verb: "koneva" is kuneva beside kunek and kunera.
  An answer that could be read two ways is not here; docs/brahui-checklist.md lists those.
*/

/** English word → the Brahui word to offer first. */
export const preferredWords: Record<string, string> = { and: "o", he: "o", she: "o", they: "o-fk", food: "iraģ", giant: "deb", fever: "iļ", door: "darváza", work: "kárem", "to work": "kárem kann-ińg", "to speak": "hít kann-ińg",
  // The 96 grammar questions, 26 December 2026. Where the owner said "all are right" there is no line here.
  or: "yá", but: "vale", if: "aga", because: "antae ki", then: "guŕá", otherwise: "na to", neither: "na", nor: "na", until: "tán ki", therefore: "handá xátirán", like: "bár", "as if": "bár", only: "bíra",
  maybe: "navá", perhaps: "navá", who: "der", how: "amar", above: "zíá", below: "keraģán", "in front": "moná", near: "xuŕk", without: "bedis", before: "must", after: "pad", never: "asul", sometimes: "vaxtvaxt",
  again: "valdá", quickly: "zú", suddenly: "nágumán", very: "báz", "well done": "şábáş", about: "báravaŧ", instead: "jágaģá",
  // Bray, 1909: his words for these, before "every-place" and "late afternoon".
  everywhere: "hastín", still: "anná", tonight: "begái", "day after tomorrow": "palme", "to fear": "xul-ińg", "in the evening": "şáme", rain: "pʰir", "to think": "soc-ińg", "to arrive": "sar mann-ińg", "to cut": "taŕ-ińg", cut: "taŕ-ińg",
};

/** Meanings the dictionary's own line does not give, from the same answers. A word with no
    line of its own gets one here; the dictionary itself is not touched. */
export const ownerWords: Array<[latin: string, pos: string, meanings: string, urdu: string]> = [
  ["pʰir", "n.", "rain", "بارش"],
  ["handá xátirán", "adv.", "therefore; for this reason; that is why", "اس لیے"],
  ["keraģán", "postp.", "under; below; beneath; underneath", "نیچے"], ["zíá", "postp.", "on; above; on top of", "اوپر"], ["moná", "postp.", "in front", "سامنے"], ["padí", "postp.", "behind", "پیچھے"],
  ["niyámaŧí", "postp.", "between; in the middle of", "بیچ میں"], ["báravaŧ", "postp.", "about; regarding", "بارے میں"], ["jágaģá", "postp.", "instead of; instead", "جگہ"], ["bár", "postp.", "like; as if", "جیسے"],
  ["bedis", "postp.", "without", "بغیر"], ["peşan", "postp.", "outside", "باہر"], ["tahŧí", "postp.", "inside", "اندر"], ["tenaŧ", "pron.", "self", "خود"], ["na", "conj.", "neither; nor", "نہ"],
  ["na to", "conj.", "or else", "ورنہ"], ["dáskán", "adv.", "until now; so far", "اب تک"], ["zú", "adv.", "soon", "جلد"], ["báz", "adv.", "very", "بہت"], ["kam", "adv.", "less; a little", "کم"],
  ["harkas", "pron.", "everyone; everybody", "ہر کوئی"], ["kas", "pron.", "anyone; nobody", "کوئی"], ["madán", "adv.", "slowly", "آہستہ"], ["hará", "pron.", "which", "کون سا"], ["gon", "adv.", "together", "ساتھ"],
  ["aŕe", "itj.", "hey; wow", "ارے"], ["ae", "itj.", "hey", "اے"], ["oho", "itj.", "wow", "اوہو"], ["uff", "itj.", "ouch; alas", "اف"], ["abboe", "itj.", "ouch; alas", "ہائے"],
];

/** Verbs the glossary has only as a noun: "I love you" is í neton mehr keva, and "I work"
    is í kárem keva. The owner: kár is not Brahui, it is kárem. */
export const addedVerbs: Array<[latin: string, gloss: string]> = [["mehr kann-ińg", "to love"], ["kárem kann-ińg", "to work"],
  // From the verbs page, typed "hurefing", "dharefing" and "bash karfing"; spelled as the dictionary's own binifińg and karifińg.
  ["hurif-ińg", "to make someone look"], ["darif-ińg", "to make someone take away"], ["baş karif-ińg", "to make someone get up"]];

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

/*
  Forms no text has, made with the regular endings and then read by the owner on the verbs
  page, 26 December 2026. They called every one of them right, 237 forms out of 237 with those
  the texts and they themself had already given. This only changes what is said about a form; which
  verb comes first stays as it was.
*/
const CONFIRMED: Array<[headword: string, forms: string]> = [
  ["kunińg", "NEG.IMP kumpa; PRF.1SG kuńgunuŧ; PLPF.1SG kuńgusuŧ; IPF.1SG kuńguŧa; PCOND.1SG kunosuŧ; NEG.PRS.1SG kumpara; NEG.PST.1SG kuntavaŧ; GRDV kunoí"],
  ["binińg", "IMP.PL bimbo; NEG.IMP bimpa; PLPF.1SG bińgusuŧ; IPF.1SG bińguŧa; SBJV.1SG binev; PCOND.1SG binosuŧ; NEG.PRS.1SG bimpara; NEG.PST.1SG bintavaŧ; GRDV binoí; DOER binok"],
  ["hunnińg", "PRS.1SG huriva; PRF.1SG huránuŧ; PLPF.1SG hurásuŧ; IPF.1SG huráŧa; PCOND.1SG hurosuŧ; NEG.PRS.1SG hurpara; GRDV huroí; DOER hurok"],
  ["bannińg", "DOER barok"],
  ["laggińg", "IMP lagga; NEG.IMP laggipa; PRS.1SG laggiva; PST.1SG laggáŧ; PRF.1SG laggánuŧ; PLPF.1SG laggásuŧ; IPF.1SG laggáŧa; SBJV.1SG laggiv; PCOND.1SG laggosuŧ; NEG.PRS.1SG laggipara; NEG.PST.1SG laggitavaŧ; GRDV laggoí; DOER laggok"],
  ["dannińg", "PRF.1SG darenuŧ; PLPF.1SG daresuŧ; IPF.1SG dareŧa; PCOND.1SG darosuŧ; NEG.PRS.1SG dappara; NEG.PST.1SG dattavaŧ; GRDV daroí; DOER darok"],
  ["xácińg", "IMP xác; IMP.PL xácbo; NEG.IMP xácpa; PRF.1SG xácánuŧ; PLPF.1SG xácásuŧ; IPF.1SG xácáŧa; SBJV.1SG xáciv; PCOND.1SG xácosuŧ; NEG.PST.1SG xáctavaŧ; GRDV xácoí; DOER xácok"],
  ["baş mannińg", "PLPF.1SG baş massusuŧ; NEG.PST.1SG baş matavaŧ; DOER baş marok"],
  ["maxxińg", "IMP.PL maxbo; NEG.IMP maxxipa; PRS.1SG maxxiva; PRF.1SG maxxánuŧ; PLPF.1SG maxxásuŧ; IPF.1SG maxxáŧa; SBJV.1SG maxxiv; PCOND.1SG maxxosuŧ; NEG.PRS.1SG maxxipara; NEG.PST.1SG maxxitavaŧ; GRDV maxxoí; DOER maxxok"],
  ["hatińg", "NEG.IMP hatpa; PCOND.1SG hatosuŧ; NEG.PRS.1SG hatpara; NEG.PST.1SG hattavaŧ; GRDV hatoí; DOER hatok"],
  ["kannińg", "PCOND.1SG karosuŧ; DOER karok"],
];
export const confirmedForms = CONFIRMED.flatMap(([, forms]) => forms.split("; ").map((form) => form.slice(form.indexOf(" ") + 1)));
