/*
  Reads the verb out of a plain Urdu sentence: which verb, who does it, and when.

  Like brahui-verbs.ts, it knows no Brahui. It names an infinitive and a form, such as
  "جانا PRS.1SG", and leaves alone whatever it cannot read with certainty. The words
  arrive with their spelling already evened out by urduKey().
*/
export type UrduVerbReading = {
  at: number; size: number;
  /** The infinitive, as the word list has it: جانا, or کام کرنا. */
  infinitive: string;
  tags: string[];
  can?: boolean;
  now?: boolean;
  was?: boolean;
  must?: "is" | "was" | "is not" | "was not";
};
export type UrduSentence = {
  verbs: UrduVerbReading[];
  /** Words that say who, where the same word can mean something else: میں "I", not "in". */
  subjects: number[];
  /** وہ when it is several people. */
  they: number[];
  /** مجھے in "مجھے جانا چاہیے", which is "I" in Brahui. */
  should: number[];
  /** کیا that only turns a sentence into a question. */
  silent: number[];
};
type Words = { isVerb: (infinitive: string) => boolean; isNoun: (word: string) => boolean };

type Shape = "now" | "done" | "will" | "command" | "stem";
/* Who a future ending points to, before the subject is looked at. */
type Read = { infinitive: string; shape: Shape; many?: boolean; who?: string };

const IRREGULAR: Record<string, [infinitive: string, shape: Shape, many?: boolean]> = {
  گیا: ["جانا", "done"], گئی: ["جانا", "done"], گئے: ["جانا", "done", true], گئیں: ["جانا", "done", true],
  کیا: ["کرنا", "done"], کی: ["کرنا", "done"], کیے: ["کرنا", "done", true],
  دیا: ["دینا", "done"], دی: ["دینا", "done"], دیے: ["دینا", "done", true], دو: ["دینا", "command"], دے: ["دینا", "stem"],
  لیا: ["لینا", "done"], لی: ["لینا", "done"], لو: ["لینا", "command"], لے: ["لینا", "stem"],
  پیا: ["پینا", "done"], پی: ["پینا", "done"], ہوا: ["ہونا", "done"], ہوئی: ["ہونا", "done"], ہوئے: ["ہونا", "done", true],
  کیجیے: ["کرنا", "command"], دیجیے: ["دینا", "command"], لیجیے: ["لینا", "command"],
};
const ENDINGS: Array<[ending: string, shape: Shape, many?: boolean]> = [
  ["تا", "now"], ["تی", "now"], ["تے", "now", true], ["تیں", "now", true],
  ["یا", "done"], ["ئی", "done"], ["ئے", "done", true], ["ئیں", "done", true], ["ا", "done"], ["ی", "done"], ["ے", "done", true], ["یں", "done", true],
  ["ئیے", "command"], ["یے", "command"], ["ؤ", "command"], ["و", "command"], ["", "stem"],
];
const FUTURE: Array<[ending: string, who: string]> = [["ؤں", "1SG"], ["وں", "1SG"], ["ئیں", "MANY"], ["یں", "MANY"], ["ئے", "3SG"], ["ے", "3SG"], ["ؤ", "2SG"], ["و", "2SG"]];
/* دوں، لوں: the two short verbs lose their vowel. */
const SHORT: Record<string, [infinitive: string, who: string]> = Object.fromEntries((["دینا", "لینا"] as const).flatMap((verb) =>
  FUTURE.map(([ending, who]) => [verb[0] + ending, [verb, who] as [string, string]])));

const PRONOUN: Record<string, string> = { میں: "1SG", ہم: "1PL", تم: "2SG", آپ: "2SG", تو: "2SG", وہ: "3", یہ: "3", اس: "3SG", انہوں: "3PL", کون: "3SG", تملوگ: "2PL" };
const NOT = new Set(["نہیں", "نہ", "مت"]);
const LINK = new Set(["اس_لیے", "اور", "کہ", "لیکن", "مگر", "اگر", "جب", "پھر", "کیونکہ", "یا", "تو"]);
/* A pronoun straight after a verb opens the next sentence. */
const STARTS = new Set(["میں", "ہم", "تم", "وہ", "انہوں", "تملوگ"]);
const IS: Record<string, string> = { ہوں: "1SG", ہو: "2SG", ہے: "3SG", ہیں: "MANY" };
const WAS: Record<string, string> = { تھا: "ONE", تھی: "ONE", تھے: "MANY", تھیں: "MANY" };
/* آیا ہوتا، "would have come". */
const UNREAL: Record<string, string> = { ہوتا: "ONE", ہوتی: "ONE", ہوتے: "MANY", ہوتیں: "MANY" };
const GOING = new Set(["رہا", "رہی", "رہے"]);
/* سکتا ہوں، سکا، سکوں گا */
const ABLE: Record<string, Shape> = { سکتا: "now", سکتی: "now", سکتے: "now", سکا: "done", سکی: "done", سکے: "done", سکوں: "will", سکو: "will", سکیں: "will" };
/* مجھے جانا چاہیے: the one who should is marked, and is the doer in Brahui. */
const TO_WHOM: Record<string, string> = { مجھے: "1SG", تمہیں: "2SG", تجھے: "2SG", اسے: "3SG", ہمیں: "1PL", انہیں: "3PL" };
const FINISHED = new Set(["چکا", "چکی", "چکے"]);
const WILL = new Set(["گا", "گی", "گے"]);
/* مر گیا، کھا لیا، کر دیا: the second verb only rounds off the first. */
const HELPER = new Set(["جانا", "دینا", "لینا"]);

/* آنا is the one verb with a single letter for a stem. */
const isStem = (stem: string) => stem.length > 1 || stem === "آ";

export function readUrduVerbs(tokens: string[], { isVerb, isNoun }: Words): UrduSentence {
  const out: UrduSentence = { verbs: [], subjects: [], they: [], should: [], silent: [] };
  if (tokens.length < 2) return out;

  function shapes(at: number): Read[] {
    const word = tokens[at] ?? "";
    const found: Read[] = [];
    if (Object.hasOwn(IRREGULAR, word)) {
      const [infinitive, shape, many] = IRREGULAR[word];
      found.push({ infinitive, shape, many });
    }
    for (const [ending, shape, many] of ENDINGS) {
      const stem = ending ? word.slice(0, -ending.length) : word;
      if (word.endsWith(ending) && isStem(stem)) found.push({ infinitive: `${stem}نا`, shape, many });
    }
    /* جاؤں گا, and جاؤنگا written as one. */
    const joined = word.match(/^(.+?)(ن?)(گا|گی|گے)$/);
    const future = WILL.has(tokens[at + 1]) ? word : joined ? joined[1] + (joined[2] ? "ں" : "") : "";
    if (future) {
      if (Object.hasOwn(SHORT, future)) found.unshift({ infinitive: SHORT[future][0], shape: "will", who: SHORT[future][1] });
      for (const [ending, who] of FUTURE) if (future.endsWith(ending) && isStem(future.slice(0, -ending.length))) found.unshift({ infinitive: `${future.slice(0, -ending.length)}نا`, shape: "will", who });
    }
    return found.filter((read) => isVerb(read.infinitive));
  }

  let from = 0;
  let doer = "";
  for (let at = 0; at < tokens.length; at++) {
    if (LINK.has(tokens[at]) && !(tokens[at] === "تو" && at === 0)) { from = at + 1; continue; }

    /* Who: the first pronoun of this part, or the noun before نے, or the first noun. */
    const part = tokens.slice(from, at);
    const pronoun = part.findIndex((word, index) => Object.hasOwn(PRONOUN, word) && (index === 0 || part[index - 1] === "کیا" || part[index + 1] === "نے")
      && !["کا", "کی", "کے", "کو", "سے"].includes(part[index + 1]));
    const marked = part.indexOf("نے");
    const several = marked > 0 && /وں$/.test(part[marked - 1]);
    let who: string = pronoun !== -1 ? (PRONOUN[part[pronoun]] === "3" && part[pronoun + 1] === "نے" ? "3SG" : PRONOUN[part[pronoun]]) : marked > 0 ? (several ? "3PL" : "3SG") : part.some(isNoun) ? "3" : "";
    /* "He came and sat": the same one. */
    if (!who && doer && tokens[from - 1] === "اور") who = doer;

    /** The person, once the verb has said whether it is one or several. */
    const person = (hint: string): string => {
      if (["1SG", "2SG", "3SG", "2PL", "1PL", "3PL"].includes(who)) return who;
      const many = hint === "MANY";
      if (who === "3") return many ? "3PL" : "3SG";
      return ["1SG", "2SG", "3SG"].includes(hint) ? hint : "";
    };

    /* An infinitive with چاہیے, ہے or پڑے گا after it. */
    if (isVerb(tokens[at]) && at > from) {
      const marked = tokens.slice(from, at).findIndex((word) => Object.hasOwn(TO_WHOM, word));
      const named = tokens.slice(from, at).indexOf("کو");
      const not = NOT.has(tokens[at + 1]) || NOT.has(tokens[at - 1]);
      let end = at + 1 + (NOT.has(tokens[at + 1]) ? 1 : 0);
      const start = NOT.has(tokens[at - 1]) ? at - 1 : at;
      if (marked !== -1 || named > 0) {
        if (/^چاہی(ے|ئے)$/.test(tokens[end])) {
          out.verbs.push({ at: start, size: end + 1 - start, infinitive: tokens[at], tags: [`${not ? "NEG." : ""}SBJV.${marked !== -1 ? TO_WHOM[tokens[from + marked]] : "3SG"}`] });
          out.should.push(marked !== -1 ? from + marked : from + named);
          at = end; continue;
        }
        const forced = /^پڑ(ا|ی|ے|تا|تی|تے)$/.test(tokens[end]);
        const past = (forced && /^پڑ[ای]$/.test(tokens[end])) || Object.hasOwn(WAS, tokens[end + (forced ? 1 : 0)] ?? "");
        if (forced) end++;
        if (Object.hasOwn(IS, tokens[end] ?? "") || Object.hasOwn(WAS, tokens[end] ?? "") || WILL.has(tokens[end] ?? "")) end++;
        else if (!forced) { /* only an infinitive */ end = -1; }
        if (end !== -1) {
          out.verbs.push({ at: start, size: end - start, infinitive: tokens[at], tags: ["GRDV"], must: `${past ? "was" : "is"}${not ? " not" : ""}` as UrduVerbReading["must"] });
          at = end - 1; continue;
        }
      }
    }

    for (const read of shapes(at)) {
      let { infinitive } = read;
      let end = at + 1;
      let shape: Shape = read.shape;
      let many = read.many;
      let tense = "";
      let hint = read.who ?? "";
      let can = false;
      if (shape === "stem") {
        const second = tokens[end];
        if (GOING.has(second)) { tense = "going"; end++; }
        else if (Object.hasOwn(ABLE, second ?? "")) {
          shape = WILL.has(tokens[end + 1]) ? "will" : ABLE[second];
          hint = { سکوں: "1SG", سکو: "2SG", سکیں: "MANY", سکے: "3SG" }[second] ?? "";
          many = second === "سکے"; can = true; end++;
        }
        else if (FINISHED.has(second)) { tense = "done"; many = second === "چکے"; end++; }
        else {
          const helper = shapes(end).find((next) => HELPER.has(next.infinitive) && next.shape !== "stem");
          if (!helper || (infinitive === "لینا" && helper.infinitive === "جانا")) continue;
          shape = helper.shape; many = helper.many; hint = helper.who ?? ""; end++;
        }
      }
      if (shape === "will") { tense = "will"; if (WILL.has(tokens[end])) end++; }
      else if (shape === "now") tense = "now";
      else if (shape === "done") tense = "done";
      else if (shape === "command") tense = "command";

      const last = tokens[end];
      const closes = (index: number) => index >= tokens.length || LINK.has(tokens[index]) || STARTS.has(tokens[index]);
      let not = NOT.has(tokens[at - 1]);
      let tags: string[] = [];
      if (tense === "command") {
        if (!closes(end) || ["1SG", "1PL", "3PL"].includes(who)) continue;
        tags = ["IMP"];
      } else if (tense === "will") tags = ["PRS", "FUT"];
      else if (last && Object.hasOwn(IS, last)) { tags = [tense === "done" ? "PRF" : "PRS"]; hint = IS[last]; end++; }
      else if (tense === "done" && last && Object.hasOwn(UNREAL, last) && closes(end + 1)) { tags = ["PCOND"]; hint = UNREAL[last]; end++; }
      else if (last && Object.hasOwn(WAS, last)) { tags = [tense === "done" ? "PLPF" : "IPF"]; hint = WAS[last]; end++; }
      else {
        if (NOT.has(last)) { not = true; end++; }
        if (!closes(end)) continue;
        hint = many ? "MANY" : "ONE";
        // "جاتا" alone is not a sentence; "نہیں جاتا" is.
        // "اگر وہ آئے": if he comes, not "if they came". One letter pattern, two meanings.
        if (tense === "done" && many && part.includes("وہ") && (tokens[from - 1] === "اگر" || part[0] === "اگر")) { tags = ["SBJV"]; hint = "ONE"; }
        else if (tense === "done") tags = ["PST"];
        else if (not) tags = ["PRS"];
        else continue;
      }
      /* In "یہ میری بولی ہے" nobody spoke: it is "my language". And کیا is "what" unless
         نے has said that somebody did something. */
      if (tense === "done" && read.shape === "done" && marked < 0 && !isVerb(`${tokens[at - 1]} ${infinitive}`) && (isNoun(tokens[at]) || isVerb(tokens[at]) || tokens[at] === "کیا" || tokens[at - 1]?.includes("@"))) continue;

      if (tense !== "command") {
        const found = person(hint);
        if (!found) continue;
        doer = found;
        tags = tags.map((tag) => `${tag}.${found}`);
      }
      if (not) tags = tags.map((tag) => `NEG.${tag}`);

      /* کام نہیں کرتا: the noun belongs to the verb, and نہیں stands between them. */
      let start = NOT.has(tokens[at - 1]) ? at - 1 : at;
      const whole = `${tokens[start - 1]} ${infinitive}`;
      if (start > from && isVerb(whole)) { infinitive = whole; start--; }

      out.verbs.push({ at: start, size: end - start, infinitive, tags, ...(can ? { can } : {}), ...(tense === "going" && tags[0].startsWith("PRS") ? { now: true } : {}), ...(tense === "going" && tags[0].startsWith("IPF") ? { was: true } : {}) });
      // In "یہ گھوڑا لو", یہ points at the horse and does nothing itself.
      if (pronoun !== -1 && !(tense === "command" && who !== "2SG")) {
        out.subjects.push(from + pronoun);
        if (part[pronoun] === "وہ" && tags[0].endsWith("3PL")) out.they.push(from + pronoun);
        if (tokens[from] === "کیا" && pronoun === 1) out.silent.push(from);
      }
      at = end - 1;
      if (STARTS.has(tokens[end])) from = end;
      break;
    }
  }
  return out;
}
