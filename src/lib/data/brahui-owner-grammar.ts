/*
  Grammar the owner, a Brahui speaker, settled on the studio's "Please check" page
  (26 December 2026). It outranks the source texts.

  They typed by ear, so each form stands beside exactly what they typed. It is spelled
  the way the texts spell the same verb: "koneva" is kuneva beside kunek and kunera.
  An answer that could be read two ways is not here; docs/brahui-checklist.md lists those.
*/

/** English word → the Brahui word to offer first. */
export const preferredWords: Record<string, string> = { and: "o", he: "o", she: "o", they: "o-fk", food: "iraģ", giant: "deb", fever: "iļ", door: "darváza", work: "kárem", mind: "ust", "to work": "kárem kann-ińg", "to speak": "hít kann-ińg",
  // The 96 grammar questions, 26 December 2026. Where the owner said "all are right" there is no line here.
  or: "yá", but: "vale", if: "aga", because: "antae ki", then: "guŕá", otherwise: "na to", neither: "na", nor: "na", until: "tán ki", therefore: "handá xátirán", like: "bár", "as if": "bár", only: "bíra",
  maybe: "navá", perhaps: "navá", who: "der", how: "amar", above: "zíá", below: "keraģán", "in front": "moná", near: "xuŕk", without: "bedis", before: "must", after: "pad", never: "asul", sometimes: "vaxtvaxt",
  again: "valdá", quickly: "zú", suddenly: "nágumán", very: "báz", "well done": "şábáş", about: "báravaŧ", instead: "jágaģá",
  // Bray, 1909: his words for these, before "every-place" and "late afternoon".
  everywhere: "hastín", still: "anná", tonight: "begái", "day after tomorrow": "palme", "to fear": "xul-ińg", "in the evening": "şáme", rain: "pʰir", "to think": "soc-ińg", "to arrive": "sar mann-ińg", "to cut": "taŕ-ińg", cut: "taŕ-ińg",
  mouth: "bá", "to sell": "bahá kann-ińg",
  // The texts, counted 26 December 2026: xaráb 13 times for "bad" and lunđ once; xuája is "sir", báva-lumma is mostly "parents";
  // teeth, clouds and days haŕseńgár, "turned", by themselves.
  bad: "xaráb", sir: "xuája", "to turn": "haŕseńg-ing",
  // xalk, "struck", 63 times; laggińg is to be hit. Bandaģák hakkal karer, men shouted.
  friends: "sańgatták", "to hit": "xall-ińg", "to shout": "hakkal kann-ińg",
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
  // 30 December 2026: "urdu is urdu".
  ["urdú", "", "Urdu", "اردو"],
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
export const ownerNouns: Array<[headword: string, meaning: string, urdu: string]> = [["nok", "crescent", "ہلال"], ["nok", "new moon", "نیا چاند"], ["hilál", "halal", "حلال"], ["hilál", "slaughtering", "ذبح"], ["hilál kannińg", "to slaughter", "ذبح کرنا,حلال کرنا"],
  // 30 December 2026: "aata is nuth with pesh". The glossary has it as dough, and Bray's nutí is "of flour".
  ["nut", "flour", "آٹا"]];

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

/** The same eleven verbs with you, he, we and they. The owner read that page too and said it is
    right, the same day: 251 forms that no text has. */
const CONFIRMED_PERSONS: Array<[headword: string, forms: string]> = [
  ["kunińg", "PRS.1PL kunena; PRS.2PL kunere; PST.2SG kuńgus; PST.1PL kuńgun; PST.2PL kuńgure; PRF.2SG kuńgunus; PRF.1PL kuńgunun; PRF.2PL kuńgunure; PRF.3PL kuńguno; PLPF.2SG kuńgusus; PLPF.3SG kuńgusus; PLPF.1PL kuńgusun; PLPF.2PL kuńgusure; PLPF.3PL kuńgusur; IPF.2SG kuńgusa; IPF.1PL kuńguna; IPF.2PL kuńgure; NEG.PRS.2SG kumpesa; NEG.PRS.3SG kumpak; NEG.PRS.1PL kumpana; NEG.PRS.2PL kumpere; NEG.PRS.3PL kumpasa; NEG.PST.2SG kuntaves; NEG.PST.3SG kuntav; NEG.PST.1PL kuntavan; NEG.PST.2PL kuntavere; NEG.PST.3PL kuntavas"],
  ["binińg", "PRS.1PL binena; PRS.2PL binere; PST.1PL bińgun; PST.3PL bińgur; PRF.2SG bińgunus; PRF.3SG bińgune; PRF.1PL bińgunun; PRF.2PL bińgunure; PLPF.2SG bińgusus; PLPF.3SG bińgusus; PLPF.1PL bińgusun; PLPF.2PL bińgusure; PLPF.3PL bińgusur; IPF.2SG bińgusa; IPF.1PL bińguna; IPF.2PL bińgure; IPF.3PL bińgura; NEG.PRS.2SG bimpesa; NEG.PRS.3SG bimpak; NEG.PRS.1PL bimpana; NEG.PRS.2PL bimpere; NEG.PRS.3PL bimpasa; NEG.PST.2SG bintaves; NEG.PST.1PL bintavan; NEG.PST.2PL bintavere; NEG.PST.3PL bintavas"],
  ["hunnińg", "PRS.1PL hurina; PST.2SG hurás; PST.1PL hurán; PST.2PL huráre; PRF.2SG huránus; PRF.3SG huráne; PRF.1PL huránun; PRF.2PL huránure; PRF.3PL huráno; PLPF.2SG hurásus; PLPF.3SG hurásus; PLPF.1PL hurásun; PLPF.2PL hurásure; PLPF.3PL hurásur; IPF.2SG hurása; IPF.1PL hurána; IPF.2PL huráre; NEG.PRS.2SG hurpesa; NEG.PRS.1PL hurpana; NEG.PRS.2PL hurpere; NEG.PRS.3PL hurpasa; NEG.PST.2SG hurtaves; NEG.PST.1PL hurtavan; NEG.PST.2PL hurtavere; NEG.PST.3PL hurtavas"],
  ["bannińg", "PST.2PL bassure; PRF.1PL bassunun; PRF.2PL bassunure; PRF.3PL bassuno; PLPF.2SG bassusus; PLPF.1PL bassusun; PLPF.2PL bassusure; IPF.2SG bassusa; IPF.1PL bassuna; IPF.2PL bassure; NEG.PRS.2SG bafesa; NEG.PRS.1PL bafana; NEG.PRS.2PL bafere; NEG.PRS.3PL bafasa; NEG.PST.2SG bataves; NEG.PST.1PL batavan; NEG.PST.2PL batavere; NEG.PST.3PL batavas"],
  ["laggińg", "PRS.2SG laggisa; PRS.1PL laggina; PRS.2PL laggire; PST.2SG laggás; PST.1PL laggán; PST.2PL laggáre; PRF.2SG laggánus; PRF.1PL laggánun; PRF.2PL laggánure; PRF.3PL laggáno; PLPF.2SG laggásus; PLPF.3SG laggásus; PLPF.1PL laggásun; PLPF.2PL laggásure; PLPF.3PL laggásur; IPF.2SG laggása; IPF.1PL laggána; IPF.2PL laggáre; IPF.3PL laggára; NEG.PRS.2SG laggipesa; NEG.PRS.3SG laggipak; NEG.PRS.1PL laggipana; NEG.PRS.2PL laggipere; NEG.PRS.3PL laggipasa; NEG.PST.2SG laggitaves; NEG.PST.3SG laggitav; NEG.PST.1PL laggitavan; NEG.PST.2PL laggitavere; NEG.PST.3PL laggitavas"],
  ["dannińg", "PRS.2SG desa; PRS.1PL dena; PRS.2PL dere; PST.1PL daren; PST.2PL darere; PRF.2SG darenus; PRF.1PL darenun; PRF.2PL darenure; PLPF.2SG daresus; PLPF.1PL daresun; PLPF.2PL daresure; IPF.2SG daresa; IPF.1PL darena; IPF.2PL darere; NEG.PRS.2SG dappesa; NEG.PRS.3SG dappak; NEG.PRS.1PL dappana; NEG.PRS.2PL dappere; NEG.PRS.3PL dappasa; NEG.PST.2SG dattaves; NEG.PST.3SG dattav; NEG.PST.1PL dattavan; NEG.PST.2PL dattavere; NEG.PST.3PL dattavas"],
  ["xácińg", "PRS.2SG xácisa; PRS.1PL xácina; PRS.2PL xácire; PST.1PL xácán; PST.2PL xácáre; PRF.2SG xácánus; PRF.1PL xácánun; PLPF.2SG xácásus; PLPF.3SG xácásus; PLPF.1PL xácásun; PLPF.2PL xácásure; PLPF.3PL xácásur; IPF.2SG xácása; IPF.2PL xácáre; IPF.3PL xácára; NEG.PRS.2SG xácpesa; NEG.PRS.3SG xácpak; NEG.PRS.1PL xácpana; NEG.PRS.2PL xácpere; NEG.PRS.3PL xácpasa; NEG.PST.2SG xáctaves; NEG.PST.3SG xáctav; NEG.PST.1PL xáctavan; NEG.PST.2PL xáctavere; NEG.PST.3PL xáctavas"],
  ["baş mannińg", "PST.1PL baş massun; PST.2PL baş massure; PRF.1PL baş massunun; PRF.2PL baş massunure; PLPF.2SG baş massusus; PLPF.1PL baş massusun; PLPF.2PL baş massusure; IPF.1PL baş massuna; IPF.2PL baş massure; IPF.3PL baş massura; NEG.PRS.2SG baş mafesa; NEG.PRS.1PL baş mafana; NEG.PRS.2PL baş mafere; NEG.PST.2SG baş mataves; NEG.PST.1PL baş matavan; NEG.PST.2PL baş matavere; NEG.PST.3PL baş matavas"],
  ["maxxińg", "PRS.2SG maxxisa; PRS.3SG maxxik; PRS.1PL maxxina; PRS.2PL maxxire; PST.1PL maxxán; PST.2PL maxxáre; PRF.2SG maxxánus; PRF.3SG maxxáne; PRF.1PL maxxánun; PRF.2PL maxxánure; PRF.3PL maxxáno; PLPF.2SG maxxásus; PLPF.3SG maxxásus; PLPF.1PL maxxásun; PLPF.2PL maxxásure; PLPF.3PL maxxásur; IPF.2SG maxxása; IPF.3SG maxxáka; IPF.1PL maxxána; IPF.2PL maxxáre; IPF.3PL maxxára; NEG.PRS.2SG maxxipesa; NEG.PRS.3SG maxxipak; NEG.PRS.1PL maxxipana; NEG.PRS.2PL maxxipere; NEG.PRS.3PL maxxipasa; NEG.PST.2SG maxxitaves; NEG.PST.3SG maxxitav; NEG.PST.1PL maxxitavan; NEG.PST.2PL maxxitavere; NEG.PST.3PL maxxitavas"],
  ["hatińg", "PRS.2PL hatere; PRS.3PL hatera; PST.1PL hesun; PST.2PL hesure; PRF.1PL hesunun; PRF.2PL hesunure; PRF.3PL hesuno; PLPF.2SG hesusus; PLPF.3SG hesusus; PLPF.1PL hesusun; PLPF.2PL hesusure; PLPF.3PL hesusur; IPF.2SG hesusa; IPF.1PL hesuna; IPF.2PL hesure; NEG.PRS.1PL hatpana; NEG.PRS.2PL hatpere; NEG.PRS.3PL hatpasa; NEG.PST.1PL hattavan; NEG.PST.2PL hattavere; NEG.PST.3PL hattavas"],
  ["kannińg", "PST.2PL karere; PLPF.2SG karesus; PLPF.1PL karesun; PLPF.2PL karesure; IPF.2PL karere; NEG.PRS.2PL kappere; NEG.PST.1PL kattavan; NEG.PST.2PL kattavere"],
];
export const confirmedForms = [...CONFIRMED, ...CONFIRMED_PERSONS].flatMap(([, forms]) => forms.split("; ").map((form) => form.slice(form.indexOf(" ") + 1)));
