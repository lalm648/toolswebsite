/*
  Reads the verb out of a plain English sentence: which verb, who does it, and when.

  It only names the form that is wanted, such as "go PRS.1SG". Whether Brahui has that
  form on record is looked up elsewhere, and nothing here knows any Brahui. A verb whose
  subject is not clear is left out, so it stays in its dictionary form.
*/
export type VerbReading = {
  /** Where the verb stands, and how many words it covers ("does not go" is three). */
  at: number; size: number;
  base: string;
  /** The form wanted, then any other that says the same. */
  tags: string[];
  /** "Can go" is hinińg keva: the verb itself, then a form of kannińg. */
  can?: boolean;
  /** "Is coming", at this moment: barsá e. */
  now?: boolean;
  /** "Was coming": the texts' own form, and bannińgaŧí as beside it. */
  was?: boolean;
  /** "Started to go", "let him go", "keeps going", "was seen". */
  aspect?: "start" | "let" | "keep" | "passive" | "cause" | "ought";
  /** "Must go" is hinoí e: how the sentence is closed. */
  must?: "is" | "was" | "is not" | "was not";
  /** "May come", "might come": navá stands before it. */
  maybe?: boolean;
};
export type EnglishWords = {
  isVerb: (base: string) => boolean;
  isNoun: (word: string) => boolean;
  isPlural: (word: string) => boolean;
  /** Done to someone or something, so that it can be "was seen". */
  isDoneTo?: (base: string) => boolean;
  /** "Make it clean" is not making it do anything. */
  isDescribing?: (word: string) => boolean;
  /** A word with a meaning of its own, such as "tired" and "married". */
  isKnown?: (word: string) => boolean;
};

const table = (text: string) => text.split(" ").map((item) => {
  const [forms, base] = item.split(":");
  const [past, participle = past] = forms.split("/");
  return { past, participle, base };
});
const IRREGULAR = table(
  "went/gone:go came/come:come ate/eaten:eat drank/drunk:drink saw/seen:see said:say gave/given:give took/taken:take did/done:do made:make " +
  "sat:sit slept:sleep ran/run:run fell/fallen:fall brought:bring knew/known:know thought:think wrote/written:write heard:hear stood:stand " +
  "left:leave told:tell bought:buy sold:sell broke/broken:break wept:weep threw/thrown:throw became/become:become got:get found:find felt:feel " +
  "held:hold kept:keep lost:lose met:meet sent:send taught:teach caught:catch fought:fight forgot/forgotten:forget began/begun:begin built:build " +
  "flew/flown:fly grew/grown:grow hid/hidden:hide hung:hang stole/stolen:steal swam/swum:swim tore/torn:tear understood:understand won:win " +
  "wore/worn:wear woke/woken:wake sang/sung:sing shook/shaken:shake spoke/spoken:speak dug:dig bit/bitten:bite sought:seek drove/driven:drive " +
  "rode/ridden:ride struck:strike rose/risen:rise swept:sweep bent:bend spread:spread died:die tied:tie lay/lain:lie laid:lay led:lead bore/borne:bear lent:lend lit:light paid:pay drew/drawn:draw blew/blown:blow chose/chosen:choose froze/frozen:freeze stuck:stick fled:flee fed:feed spent:spend spat:spit shone:shine shot:shoot arose/arisen:arise awoke/awoken:awake bound:bind crept:creep dealt:deal leapt:leap swore/sworn:swear rang/rung:ring sank/sunk:sink burnt:burn learnt:learn dreamt:dream spun:spin fetched:fetch" +
  " beat/beaten:beat burst:burst shut:shut set:set hurt:hurt split:split shed:shed read:read cut:cut put:put hit:hit let:let",
);
/** saw → see, brought → bring. */
/** see → saw, seen. */
export const irregularForms: Record<string, [past: string, participle: string]> = Object.fromEntries(IRREGULAR.map((verb) => [verb.base, [verb.past, verb.participle]]));
export const irregularBase: Record<string, string> = Object.fromEntries(IRREGULAR.flatMap((verb) => [[verb.past, verb.base], [verb.participle, verb.base]]));
/* Past and present look alike in English: "I cut" is read as now, "he cut" can only be then. */
/* Of those that look the same in the past, these are said of something done: "I hit him". */
const DONE = new Set(["hit", "cut", "put", "shut", "hurt"]);
const SAME = new Set(IRREGULAR.filter((verb) => verb.past === verb.base).map((verb) => verb.base));

type Kind = "base" | "s" | "past" | "participle" | "ing";
function kindsOf(word: string, isVerb: (base: string) => boolean): Array<[Kind, string]> {
  const found: Array<[Kind, string]> = [];
  const add = (kind: Kind, base: string) => { if (isVerb(base) && !found.some(([k]) => k === kind)) found.push([kind, base]); };
  const undouble = (stem: string) => stem.replace(/([^aeiouls])\1$/, "$1");
  if (word === "does") add("s", "do");
  for (const verb of IRREGULAR) {
    if (verb.past === word) add("past", verb.base);
    if (verb.participle === word) add("participle", verb.base);
  }
  add("base", word);
  if (/ies$/.test(word)) add("s", word.replace(/ies$/, "y"));
  if (/[^s]s$/.test(word)) { add("s", word.slice(0, -1)); if (/(s|x|z|ch|sh|o)es$/.test(word)) add("s", word.slice(0, -2)); }
  if (/ed$/.test(word)) for (const base of [word.slice(0, -1), word.slice(0, -2), undouble(word.slice(0, -2)), word.replace(/ied$/, "y")]) { add("past", base); add("participle", base); }
  if (/ing$/.test(word)) for (const base of [word.slice(0, -3), `${word.slice(0, -3)}e`, undouble(word.slice(0, -3)), word.replace(/ying$/, "ie")]) add("ing", base);
  return found;
}

/** "Came", "comes", "eats": a form that says who or when, not "come" or "eaten". */
export const finiteVerb = (word: string, isVerb: (base: string) => boolean) => kindsOf(word, isVerb).some(([kind]) => kind === "past" || kind === "s");

const PRONOUN: Record<string, string> = { i: "1SG", you: "2SG", he: "3SG", she: "3SG", it: "3SG", who: "3SG", we: "1PL", they: "3PL", everyone: "3SG", everybody: "3SG", nobody: "3SG", someone: "3SG", somebody: "3SG", anyone: "3SG", anybody: "3SG", nothing: "3SG", something: "3SG" };
/* "Nobody came" is kas batav, "nobody did not come", as in Urdu; and so "he ate nothing". */
const NONE = new Set(["nobody", "nothing", "nowhere", "never"]);
const DETERMINER = new Set(["the", "a", "an", "my", "your", "his", "her", "its", "our", "their", "this", "that"]);
const ADVERB = new Set(["always", "also", "now", "often", "just", "really", "still", "already", "soon", "quickly", "slowly", "then", "again", "never", "finally", "suddenly", "immediately", "eventually", "recently", "sometimes", "usually", "only", "certainly", "probably", "actually", "together", "both", "all", "too", "even", "once", "first", "later", "maybe", "perhaps"]);
/* "Go, otherwise he will come": a command with nothing done to anyone. */
const GOES_ON = new Set(["so", "otherwise", "until", "because"]);
/* "I can go" and "I should go" are not "I go": each has a way of its own. */
const MODAL = new Set(["can", "could", "must", "should", "would", "may", "might"]);
const AUXILIARY = new Set(["can", "could", "must", "should", "would", "may", "might", "do", "does", "did", "will", "shall", "have", "has", "had", "am", "is", "are", "was", "were"]);
const WHOM = new Set(["me", "him", "her", "them", "us", "you", "it"]);
const PARTICLE = new Set(["up", "down", "out", "away", "off", "back", "in", "on", "over", "for", "at", "to", "after"]);
const SPLITS = new Set(["up", "down", "out", "away", "off", "back", "on"]);
const CLOSES = new Set(["and", "but", "or", "if", "because", "when", "that", "so", "then", "until", "otherwise"]);
/* Said twice in English and once in Brahui. */
const NEEDLESS: Record<string, string[]> = {
  sit: ["down"], fall: ["down", "over"], climb: ["up"], cry: ["out"], shout: ["out"], call: ["out"], hurry: ["up"], cut: ["off", "down", "up"], tear: ["off", "up"], eat: ["up"], drink: ["up"], write: ["down"],
  wash: ["up"], clean: ["up"], close: ["up"], open: ["up"], burn: ["down"], break: ["down", "off"], put: ["down"], tie: ["up"], lift: ["up"], send: ["off", "out"], look: ["at"], listen: ["to"], hang: ["up"], fill: ["up"], finish: ["up", "off"], pull: ["up"],
};
const SAYING = new Set(["know", "say", "think", "hear"]);
const OBJECT = new Set([...DETERMINER, "me", "him", "them", "us", "it", "here", "there", "home", "down", "at", "to", "with", "from", "into", "for", "out", "in", "up", "away", "back", "quickly", "slowly", "now", "again"]);

/** Contractions of "not", "will" and "have", spelled out so they can be read as words. */
export const expandContractions = (text: string) => text
  .replace(/\bcannot\b|\bcan't\b/g, "can not").replace(/\b(could|should|must|would)n't\b/g, "$1 not")
  .replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not")
  .replace(/\b(do|does|did|have|has|had|are|was|were)n't\b/g, "$1 not")
  .replace(/\b(i|you|he|she|it|we|they)'ll\b/g, "$1 will").replace(/\b(i|you|we|they)'ve\b/g, "$1 have");

export function readEnglishVerbs(tokens: string[], words: EnglishWords): VerbReading[] {
  const out: VerbReading[] = [];
  const kind = (at: number, wanted: Kind) => kindsOf(tokens[at] ?? "", words.isVerb).find(([k]) => k === wanted)?.[1];
  const person = (tag: string, who: string) => `${tag}.${who}`;
  const free = (at: number) => !out.some((verb) => at >= verb.at && at < verb.at + verb.size);

  /** The verb that follows an auxiliary, or null when it is not one we can name. */
  function afterAuxiliary(auxiliary: string, at: number, who: string, not: boolean): [string, string[], Partial<VerbReading>?] | null {
    /* "Should have read" is báyad xuánáka, and "would have read" xuánosus. */
    if (/^(should|would)$/.test(auxiliary) && tokens[at] === "have") {
      const done = kind(at + 1, "participle");
      if (!done) return null;
      const no = not ? "NEG." : "";
      return auxiliary === "should" ? [done, [`${no}IPF.${who}`], { aspect: "ought", size: 1 }] : [done, [`${no}PCOND.${who}`], { size: 1 }];
    }
    const root = MODAL.has(auxiliary) ? kind(at, "base") : undefined;
    if (MODAL.has(auxiliary)) {
      if (!root) return null;
      // "You must not go": may you not go.
      if (auxiliary === "must") return not ? [root, [`NEG.SBJV.${who}`]] : [root, ["GRDV"], { must: "is" }];
      if (/^(may|might)$/.test(auxiliary)) return [root, [`${not ? "NEG." : ""}SBJV.${who}`], { maybe: true }];
      if (auxiliary === "should") return [root, [`${not ? "NEG." : ""}SBJV.${who}`]];
      // "I would like tea" is only wanting it. Otherwise, what one would do is what one did.
      if (auxiliary === "would") return root === "like" && words.isVerb("want") ? ["want", [`${not ? "NEG." : ""}PRS.${who}`]] : [root, [`${not ? "NEG." : ""}IPF.${who}`, `${not ? "NEG." : ""}PCOND.${who}`]];
      // "Could" is what one used to be able to do; "could not" is what failed.
      const tense = auxiliary === "can" ? "PRS" : not ? "PST" : "IPF";
      return [root, [`${not ? "NEG." : ""}${tense}.${who}`], { can: true }];
    }
    const no = not ? "NEG." : "";
    const make = (base: string | undefined, ...tags: string[]): [string, string[], Partial<VerbReading>?] | null => base ? [base, tags.map((tag) => person(no + tag, who))] : null;
    if (auxiliary === "do" || auxiliary === "does") return make(kind(at, "base"), "PRS");
    if (auxiliary === "did") return make(kind(at, "base"), "PST");
    /* Where the published translation says "will", the texts have the present form 50
       times and the future 20: "I will go" is í káva. Both are offered, in that order. */
    if (auxiliary === "will" || auxiliary === "shall") return make(kind(at, "base"), "PRS", "FUT");
    /* "I have been waiting" is still going on, and "I had been waiting" was. */
    if (/^(have|has|had)$/.test(auxiliary) && tokens[at] === "been" && kind(at + 1, "ing")) {
      const long = make(kind(at + 1, "ing"), auxiliary === "had" ? "IPF" : "PRS")!;
      return [long[0], long[1], { size: 1, ...(not ? {} : auxiliary === "had" ? { was: true } : { now: true }) }];
    }
    if (auxiliary === "have" || auxiliary === "has") return make(kind(at, "participle"), "PRF");
    if (auxiliary === "had") return make(kind(at, "participle"), "PLPF");
    const seen = kind(at, "participle");
    if (seen && !kind(at, "ing") && words.isDoneTo?.(seen) && !words.isKnown?.(tokens[at])) {
      const passive = make(seen, /^w/.test(auxiliary) ? "PST" : "PRS");
      return passive && [passive[0], passive[1], { aspect: "passive" }];
    }
    if (auxiliary === "was" || auxiliary === "were") {
      const did = make(kind(at, "ing"), "IPF");
      return did && !not ? [did[0], did[1], { was: true }] : did;
    }
    const doing = make(kind(at, "ing"), "PRS");
    return doing && !not ? [doing[0], doing[1], { now: true }] : doing;
  }

  /** Reads on from the word after a subject. */
  function predicate(from: number, who: string): boolean {
    let at = from;
    while (ADVERB.has(tokens[at])) at++;
    const word = tokens[at];
    if (!word) return false;
    // "I used not to eat", "he did not use to go".
    const never = word === "used" && tokens[at + 1] === "not" && tokens[at + 2] === "to" ? 3 : word === "did" && tokens[at + 1] === "not" && /^used?$/.test(tokens[at + 2] ?? "") && tokens[at + 3] === "to" ? 4 : 0;
    if (never) {
      const base = kind(at + never, "base");
      if (base) out.push({ at, size: never + 1, base, tags: [person("NEG.IPF", who)] });
      return Boolean(base);
    }
    if (word === "used" && tokens[at + 1] === "to") {
      const base = kind(at + 2, "base");
      if (base) out.push({ at, size: 3, base, tags: [person("IPF", who)] });
      return Boolean(base);
    }
    /* "Have to go", "had to go", "do not have to go". */
    const before = /^(do|does|did)$/.test(word) && tokens[at + 1] === "not" ? 2 : 0;
    if (/^(have|has|had)$/.test(tokens[at + before]) && tokens[at + before + 1] === "to") {
      const base = kind(at + before + 2, "base");
      if (!base) return false;
      const past = word === "did" || tokens[at + before] === "had";
      out.push({ at, size: before + 3, base, tags: ["GRDV"], must: `${past ? "was" : "is"}${before ? " not" : ""}` as VerbReading["must"] });
      return true;
    }
    if (AUXILIARY.has(word)) {
      const not = tokens[at + 1] === "not";
      let verb = at + (not ? 2 : 1);
      while (ADVERB.has(tokens[verb])) verb++;
      const found = afterAuxiliary(word, verb, who, not);
      if (found) {
        // "If he had come" is the same form as "he would have come".
        const since = tokens.lastIndexOf("if", at);
        if (word === "had" && since !== -1 && !out.some((item) => item.base && item.at > since)) found[1] = [`${not ? "NEG." : ""}PCOND.${who}`];
        out.push({ at, base: found[0], tags: found[1], ...found[2], size: verb - at + 1 + (found[2]?.size ?? 0) });
        return true;
      }
      // "I do" and "he did" are the verb itself; "is", "has" and "will" alone are not ours.
      if (!/^d/.test(word) || not) return false;
    }
    const third = who === "3SG";
    const past = kind(at, "past");
    const now = kind(at, third ? "s" : "base");
    const [base, tag] = past && (third || !SAME.has(past)) ? [past, "PST"] : [now, "PRS"];
    /* "Keep" has no word of its own here, only what is kept up. */
    const keeps = /^(keep|keeps|kept)$/.test(word) ? kind(at + 1, "ing") : undefined;
    if (keeps) { out.push({ at, size: 2, base: keeps, tags: [person(word === "kept" ? "PST" : "PRS", who)], aspect: "keep" }); return true; }
    if (!base) return false;
    /* "Started to read", "began reading". */
    if (/^(start|begin)$/.test(base)) {
      const long = tokens[at + 1] === "to";
      const inner = long ? kind(at + 2, "base") : kind(at + 1, "ing");
      if (inner) { out.push({ at, size: long ? 3 : 2, base: inner, tags: [person(tag, who)], aspect: "start" }); return true; }
    }
    out.push({ at, size: 1, base, tags: tag === "PRS" && DONE.has(word) && who !== "3SG" ? [person("PST", who), person("PRS", who)] : [person(tag, who)] });
    return true;
  }

  /** "Never", "nobody" or "nothing" in the same part of the sentence. */
  function saysNone(verb: VerbReading, all: VerbReading[]): boolean {
    let [from, to] = [verb.at, verb.at + verb.size];
    while (from > 0 && !CLOSES.has(tokens[from - 1])) from--;
    while (to < tokens.length && !CLOSES.has(tokens[to]) && !all.some((other) => other.base && other !== verb && other.at === to)) to++;
    return tokens.slice(from, to).some((word) => NONE.has(word));
  }
  /** What two English verbs say and Brahui says with one, wherever the first was found. */
  function finish(out: VerbReading[]): VerbReading[] {
    /* "Come out", "take off his shoes", "take his shoes off": the second word belongs to the
       verb. "Fall down" says no more than "fall". */
    for (const verb of [...out]) {
      if (!verb.base) continue;
      const next = verb.at + verb.size;
      const with_ = (at: number) => PARTICLE.has(tokens[at]) && words.isVerb(`${verb.base} ${tokens[at]}`) ? `${verb.base} ${tokens[at]}` : undefined;
      const beside = with_(next);
      if (beside) { verb.base = beside; verb.size++; continue; }
      if (NEEDLESS[verb.base]?.includes(tokens[next])) { verb.size++; continue; }
      for (let at = next + 1; at < Math.min(next + 5, tokens.length); at++) {
        if (CLOSES.has(tokens[at]) || out.some((other) => other !== verb && at >= other.at && at < other.at + other.size)) break;
        const apart = SPLITS.has(tokens[at]) && (at + 1 === tokens.length || CLOSES.has(tokens[at + 1])) ? with_(at) : undefined;
        if (apart) { verb.base = apart; out.push({ at, size: 1, base: "", tags: [] }); break; }
      }
    }
    /* "I made him laugh" is one verb, maxfeŧ. "Laugh" itself then has nothing left to say. */
    for (const verb of [...out]) {
      if (verb.base !== "make" && verb.base !== "let") continue;
      const whom = verb.at + verb.size;
      const named = DETERMINER.has(tokens[whom]) && words.isNoun(tokens[whom + 1] ?? "");
      if (!named && !WHOM.has(tokens[whom]) && !words.isNoun(tokens[whom] ?? "")) continue;
      const next = whom + (named ? 2 : 1);
      if (!tokens[next]) continue;
      if (verb.base === "let") {
        const inner = kind(next, "base");
        if (!inner) continue;
        verb.base = inner;
        verb.aspect = "let";
      } else if (words.isVerb(`make someone ${tokens[next]}`)) verb.base = `make someone ${tokens[next]}`;
      else if (kind(next, "base") && !words.isDescribing?.(tokens[next])) { verb.base = kind(next, "base")!; verb.aspect = "cause"; }
      else continue;
      for (let at = out.length - 1; at >= 0; at--) if (out[at] !== verb && out[at].at >= whom && out[at].at <= next) out.splice(at, 1);
      out.push({ at: next, size: 1, base: "", tags: [] });
    }
    /* "I read the letter but he did not come": read is past beside another past. */
    if (out.some((verb) => /^(NEG\.)?(PST|IPF|PLPF)\./.test(verb.tags[0] ?? ""))) for (const verb of out) {
      if (SAME.has(tokens[verb.at]) && verb.size === 1 && /^PRS\.(1SG|2SG|1PL|2PL|3PL)$/.test(verb.tags[0] ?? "")) verb.tags = verb.tags.map((tag) => tag.replace("PRS", "PST"));
    }
    /* "He came here every day", "she always cooked": bassaka, bisáka, what one used to do. */
    if (/\b(always|often|usually|sometimes|every (day|night|morning|evening|week|month|year|time))\b/.test(tokens.join(" "))) for (const verb of out) if (verb.base && verb.size === 1) verb.tags = verb.tags.map((tag) => tag.replace(/^PST\./, "IPF."));
    // "He never comes" is asul and then "does not come": o asul bafak.
    for (const verb of out) if (verb.base && !/IMP/.test(verb.tags[0]) && saysNone(verb, out)) verb.tags = verb.tags.map((tag) => (tag.startsWith("NEG.") ? tag : `NEG.${tag}`));
    return out.sort((a, b) => a.at - b.at);
  }

  if (tokens.length < 2) return out;

  /* "Go and bring water": two commands. */
  if (/^(go|come|sit|wait|eat|drink|run|get|stand|stop|look|listen|rest|sleep|work)$/.test(tokens[0]) && tokens[1] === "and" && kind(2, "base") && tokens.length > 2 && (tokens.length > 3 || !words.isNoun(tokens[2]))) out.push({ at: 0, size: 1, base: tokens[0], tags: ["IMP"] });

  /* "Come here, all of you": the command has a form for several people, babo. */
  const crowd = tokens.findIndex((word, at) => word === "all" && tokens[at + 1] === "of" && tokens[at + 2] === "you");
  if (crowd > 0) {
    const inner = readEnglishVerbs([...tokens.slice(0, crowd), ...tokens.slice(crowd + 3)].concat("here"), words);
    if (/IMP$/.test(inner[0]?.tags[0] ?? "")) return [...inner.map((verb) => ({ ...verb, tags: verb.tags.map((tag) => (/IMP$/.test(tag) ? `${tag}.PL` : tag)) })), { at: crowd, size: 3, base: "", tags: [] }];
  }

  /* "Don't go", "come here", "give me water". Alone, a verb is only being looked up. */
  if (tokens[0] === "do" && tokens[1] === "not") {
    const base = kind(2, "base");
    if (base) return finish([{ at: 0, size: 3, base, tags: ["NEG.IMP"] }]);
  }
  // "Let us go" is "we may go": kán.
  const together = tokens.indexOf("#letus");
  if (together !== -1) {
    const not = tokens[together + 1] === "not";
    const base = kind(together + (not ? 2 : 1), "base");
    if (base) out.push({ at: together, size: not ? 3 : 2, base, tags: [`${not ? "NEG." : ""}SBJV.1PL`] });
  }
  const command = kind(0, "base");
  if (command && !AUXILIARY.has(tokens[0]) && (OBJECT.has(tokens[1]) || (GOES_ON.has(tokens[1]) && !words.isNoun(tokens[0])) || (words.isNoun(tokens[1]) && !words.isNoun(tokens[0])))) out.push({ at: 0, size: 1, base: command, tags: ["IMP"] });

  for (let at = 0; at < tokens.length; at++) {
    if (!free(at)) continue;
    const word = tokens[at];
    const before = tokens[at - 1];

    /* A question puts the helper first: "do you see", "is the king coming". */
    if (AUXILIARY.has(word)) {
      // "Why don't you come" is "why do not you come" once it is spelled out.
      const early = tokens[at + 1] === "not" ? 1 : 0;
      const first = at + 1 + early;
      const named = DETERMINER.has(tokens[first]) && words.isNoun(tokens[first + 1] ?? "");
      const end = named ? first + 1 : first;
      // "May God help you" is a wish, and has no navá. "Does Ahmed come": a name asks for no "the".
      const lone = !named && !PRONOUN[tokens[end] ?? ""] && words.isNoun(tokens[end] ?? "") && kindsOf(tokens[end + 1] ?? "", words.isVerb).length > 0;
      const who = lone ? "3SG" : named ? (words.isPlural(tokens[end]) ? "3PL" : "3SG") : PRONOUN[tokens[end] ?? ""];
      const late = tokens[end + 1] === "not" ? 1 : 0;
      const verb = end + 1 + late;
      const found = who && tokens[end] !== "who" ? afterAuxiliary(word, verb, who, Boolean(early || late)) : null;
      if (found) {
        if (word === "may" && at === 0) delete found[2]?.maybe;
        out.push({ at, size: 1 + early, base: "", tags: [] }, { at: end + 1, base: found[0], tags: found[1], ...found[2], size: verb - end + (found[2]?.size ?? 0) });
        continue;
      }
    }

    let who = PRONOUN[word] ?? (word === "both" && AUXILIARY.has(tokens[at + 1] ?? "") ? "3PL" : "");
    let next = at + 1;
    if (who) {
      // In "I saw you go", you is the one seen. I, he and they can only be subjects.
      if (at > 0 && ["you", "it"].includes(word) && !AUXILIARY.has(tokens[next] ?? "") && out.some((verb) => verb.base && verb.at + verb.size === at)) continue;
      if (word === "you" && tokens[next] === "all") { who = "2PL"; next++; }
    } else if (words.isNoun(word) || words.isPlural(word)) {
      const verbs = kindsOf(tokens[next] ?? "", words.isVerb).map(([k]) => k);
      const helped = AUXILIARY.has(tokens[next] ?? "");
      // "Which road did he take": he takes it, not the road.
      if (tokens.slice(0, at).some((token) => /^(which|what|whose|how)$/.test(token)) && /^(do|does|did)$/.test(tokens[next] ?? "") && (/^(i|you|he|she|it|we|they)$/.test(tokens[next + 1] ?? "") || DETERMINER.has(tokens[next + 1]))) continue;
      /* "The king and his brother came": two people, unless a verb already stands before
         the "and", which then joins two sentences. */
      const and = tokens.lastIndexOf("and", at);
      const pair = and > 0 && !out.some((verb) => verb.base && verb.at < and);
      if (pair && tokens.slice(0, at).some((token) => ["i", "you", "we"].includes(token))) continue;
      if (words.isPlural(word) || (pair && (helped || verbs.length))) who = "3PL";
      else if (helped || verbs.includes("s") || verbs.includes("past")) who = "3SG";
      else continue;
      // One verb to a clause: "he saw the king's work" has only the first.
      const start = Math.max(-1, ...["that", "because", "but", "if", "when", "and"].map((link) => tokens.lastIndexOf(link, at)));
      // But "I know the king came" is two sentences with the "that" left out.
      const earlier = out.filter((verb) => verb.base && verb.at > start);
      if (earlier.length > 1 || (earlier.length && !(SAYING.has(earlier[0].base) && !helped))) continue;
    } else if (word === "and") {
      /* "He came and ate": the same person, the same time. */
      const last = out[out.length - 1];
      // "Take the horse and go" is two commands.
      if (last?.base && last.tags[0] === "IMP") {
        const next = kind(at + 1, "base");
        if (next) out.push({ at: at + 1, size: 1, base: next, tags: ["IMP"] });
        continue;
      }
      if (!last?.base || !/^(PST|PRS)\./.test(last.tags[0])) continue;
      const [tag, same] = last.tags[0].split(".");
      const base = kind(at + 1, tag === "PST" ? "past" : same === "3SG" ? "s" : "base");
      if (base) out.push({ at: at + 1, size: 1, base, tags: [last.tags[0]] });
      continue;
    } else continue;

    // "He and I go": two people, and which form that takes is not ours to guess.
    if (before === "and" && at > 1 && !out.some((verb) => verb.base && verb.at < at)) continue;
    if (predicate(next, who)) at = next - 1;
  }
  return finish(out);
}
