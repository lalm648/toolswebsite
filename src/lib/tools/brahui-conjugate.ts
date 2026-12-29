/*
  The endings of the Brahui verb, from Denys Bray, The Brahui Language, Part I
  (Calcutta, 1909), §§184–247. Every form follows from three parts:

  - the base with its vowel, xan-i-, kun-e-: I see, I may see
  - the past stem, which is also "he did": xaná, kuńg, kare, bass-
  - the base as "not" takes it: xam-p-, ka-pp-, ba-f-

  Where the texts of today end a form differently from Bray, the texts are followed:
  tammásus "he had fallen", where he has -asas, and karo "he will do" beside his -oe. tests/brahui-conjugate.test.mjs measures
  the rules against every form on record.
*/
export type VerbParts = {
  /** xani, kune, and for a base in a long vowel cá. */
  present?: string;
  /** What "will" is built on: xan, kar. */
  future?: string;
  /** The past stem, with an ending vowel or without: xaná, bass. */
  past?: string;
  /** "Do not" without its -a: xamp, kapp, baf. */
  not?: string;
  /** "Did not" without its -av: xant, katt, bat. */
  never?: string;
  imperative?: string;
};
const WHO = ["1SG", "2SG", "3SG", "1PL", "2PL", "3PL"];
const each = (tense: string, forms: string[]) => WHO.map((who, at) => [`${tense}.${who}`, forms[at]] as const);
const add = (stem: string, endings: string) => endings.split(" ").map((ending) => stem + (ending === "-" ? "" : ending));

export function conjugate({ present, future, past, not, never, imperative }: VerbParts): Record<string, string> {
  const out: Array<readonly [string, string]> = [];
  if (present) {
    out.push(...each("PRS", add(present, `va sa ${/á$/.test(present) ? "ik" : "k"} na re ra`)));
    const third = /[ie]$/.test(present) ? `${present.slice(0, -1)}e` : `${present}e`;
    out.push(...each("SBJV", add(present, "v s - n re r").map((form, at) => (at === 2 ? third : form))));
  }
  if (imperative) {
    /* To several people: tixbo, himbo, halbo. After a doubled letter the texts keep the a
       (cikkabo, paŧŧabo), where Bray has cikkibo. */
    out.push(["IMP", imperative], ["IMP.PL", `${imperative.replace(/ļ$/, "l").replace(/n$/, "m")}bo`]);
  }
  // Happening now. Bray has -isa; the owner says -sá, and the texts mostly -isá.
  if (present) out.push(["CVB", /á$/.test(present) ? `${present}isá` : `${present.slice(0, -1)}isá`]);
  if (future) out.push(...each("FUT", add(future, "oŧ os o on ore or")), ["GRDV", `${future}oí`], ["DOER", `${future}ok`]);
  // "Would have": Bray §208. His 3SG is -osas; the texts have -osus nine times and -osas twice.
  if (future) out.push(...each("PCOND", add(future, "osuŧ osus osus osun osure osur")));
  if (past) {
    const open = /[áe]$/.test(past);
    const he = past;
    // bas "he came", bassuŧ "I came": an s after a short vowel is doubled before the ending.
    if (/(^|[^aeiouáíú])[aiu]s$|[áa]is$/.test(past)) past += "s";
    out.push(...each("PST", add(past, open ? "ŧ s - n re r" : "uŧ us - un ure ur").map((form, at) => (at === 2 ? he : form))));
    out.push(...each("IPF", add(past, open ? "ŧa sa ka na re ra" : "uŧa usa aka una ure ura")));
    out.push(...each("PRF", add(past, open ? "nuŧ nus ne nun nure no" : "unuŧ unus une unun unure uno")));
    out.push(...each("PLPF", add(past, open ? "suŧ sus sus sun sure sur" : "usuŧ usus usus usun usure usur")));
  }
  if (not) {
    out.push(...each("NEG.PRS", add(not, "ara esa ak ana ere asa")), ["NEG.IMP", `${not}a`], ["NEG.IMP.PL", `${not}abo`]);
    out.push(...each("NEG.PCOND", add(not, "arosuŧ arosus arosus arosun arosure arosur")));
    out.push(...each("NEG.SBJV", add(not, "ar es - an ere as").map((form, at) => (at === 2 ? form.replace(/pp$/, "p") : form))));
    out.push(...each("NEG.FUT", add(not, "aroŧ aros aroe aron arore aror")));
  }
  if (never) {
    out.push(...each("NEG.PST", add(never, "avaŧ aves av avan avere avas")));
    out.push(...each("NEG.IPF", add(never, "avaŧa avesa avaka avana avere avasa")));
    out.push(...each("NEG.PRF", add(never, "anuŧ anus ane anun anure ano")));
    out.push(...each("NEG.PLPF", add(never, "avesuŧ avesus avesus avesun avesure avesur")));
  }
  return Object.fromEntries(out);
}

/* Read back from a form that is known, so that one form of a tense gives the rest. */
const ENDING: Array<[tense: RegExp, part: keyof VerbParts, endings: Record<string, RegExp>]> = [
  [/^PRS$/, "present", { "1SG": /va$/, "2SG": /sa$/, "3SG": /k$/, "1PL": /na$/, "2PL": /re$/, "3PL": /ra$/ }],
  [/^SBJV$/, "present", { "1SG": /v$/, "2SG": /s$/, "1PL": /n$/, "2PL": /re$/, "3PL": /r$/ }],
  [/^FUT$/, "future", { "1SG": /oŧ$/, "2SG": /os$/, "3SG": /oe?$/, "1PL": /on$/, "2PL": /ore$/, "3PL": /or$/ }],
  [/^PST$/, "past", { "3SG": /$/, "1SG": /u?ŧ$/, "2SG": /u?s$/, "1PL": /u?n$/, "3PL": /u?r$/ }],
  [/^IPF$/, "past", { "1SG": /u?ŧa$/, "3SG": /a?ka$/, "3PL": /u?ra$/, "1PL": /u?na$/ }],
  [/^PRF$/, "past", { "3SG": /u?ne$/, "1SG": /u?nuŧ$/, "3PL": /u?no$/, "2SG": /u?nus$/ }],
  [/^NEG\.PRS$/, "not", { "1SG": /ara$/, "2SG": /es{1,2}a$/, "3SG": /ak$/, "1PL": /ana$/, "3PL": /as{1,2}a$/ }],
  [/^NEG\.IMP$/, "not", { "": /a$/ }],
  [/^NEG\.SBJV$/, "not", { "1SG": /ar$/, "2SG": /es$/, "3SG": /$/, "3PL": /as$/ }],
  [/^NEG\.PST$/, "never", { "1SG": /avaŧ$/, "2SG": /aves$/, "3SG": /a[vo]$/, "3PL": /avas$/ }],
  [/^NEG\.IPF$/, "never", { "3SG": /ava?ka$|aoka$/ }],
  [/^NEG\.PRF$/, "never", { "3SG": /ane$/, "1SG": /anuŧ$/, "3PL": /ano$/ }],
];
export function partsOf(forms: Record<string, string>): VerbParts {
  const parts: VerbParts = {};
  for (const [tense, part, endings] of ENDING) for (const [who, ending] of Object.entries(endings)) {
    const known = Object.keys(forms).find((tag) => tense.test(tag.replace(/\.?([123](SG|PL))$/, "")) && (tag.match(/[123](SG|PL)$/)?.[0] ?? "") === who);
    if (parts[part] || !known || !ending.test(forms[known])) continue;
    let stem = forms[known].replace(ending, "");
    if (part === "past") stem = stem.replace(/ss$/, "s");
    // hur- before p and t: huppa, huttavaŧ.
    if (part === "not") stem = stem.replace(/np$/, "mp");
    if (part === "present" && !/[ieá]$/.test(stem)) continue;
    if (part === "past" && who !== "3SG" && !/[áe]$/.test(stem) && !/[a-zńşģ]$/.test(stem)) continue;
    parts[part] = stem;
  }
  // "Did not" and "do not" share a base: xamp-, xant-; kapp-, katt-; baf-, bat-.
  if (parts.not && !parts.never) parts.never = parts.not.replace(/pp$/, "tt").replace(/mp$/, "nt").replace(/[pf]$/, "t");
  if (parts.never && !parts.not && /tt$|[^t]t$/.test(parts.never)) parts.not = /^(ba|ma|ti)t$/.test(parts.never) ? parts.never.replace(/t$/, "f") : parts.never.replace(/tt$/, "pp").replace(/nt$/, "mp").replace(/([^p])t$/, "$1p");
  return parts;
}
