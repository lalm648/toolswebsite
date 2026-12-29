/*
  Turns everyday English into plainer English before it is translated: "he got tired" into
  "he became tired", "out of the house" into "from the house", "I am afraid of him" into
  "I fear him". It knows nothing of Brahui, and only says the same thing in fewer kinds of words.
*/
export type PlainWords = { isDescribing: (word: string) => boolean; isVerb: (word: string) => boolean; isPlace: (word: string) => boolean };

/** Towns, countries and common names, as they are written in Urdu script. */
export const NAMES: Record<string, string> = {
  quetta: "کوئٹہ", balochistan: "بلوچستان", pakistan: "پاکستان", karachi: "کراچی", lahore: "لاہور", islamabad: "اسلام آباد", peshawar: "پشاور", multan: "ملتان", hyderabad: "حیدرآباد", mastung: "مستنگ", khuzdar: "خضدار", nushki: "نوشکی",
  sibi: "سبی", gwadar: "گوادر", turbat: "تربت", chaman: "چمن", panjgur: "پنجگور", kharan: "خاران", sindh: "سندھ", punjab: "پنجاب", iran: "ایران", afghanistan: "افغانستان", kabul: "کابل", kandahar: "قندھار", india: "انڈیا", mecca: "مکہ", medina: "مدینہ", dubai: "دبئی", qatar: "قطر", doha: "دوحہ", london: "لندن", america: "امریکہ",
  ali: "علی", ahmed: "احمد", ahmad: "احمد", muhammad: "محمد", hassan: "حسن", hussain: "حسین", omar: "عمر", usman: "عثمان", bilal: "بلال", yusuf: "یوسف", ibrahim: "ابراہیم", ismail: "اسماعیل", salim: "سلیم", karim: "کریم", rahim: "رحیم", akbar: "اکبر", nasir: "ناصر",
  fatima: "فاطمہ", aisha: "عائشہ", maryam: "مریم", zainab: "زینب", sara: "سارہ",
};

const BE: Record<string, [now: string, not: string]> = { am: ["", "do not"], are: ["", "do not"], is: ["s", "does not"], was: ["ed", "did not"], were: ["ed", "did not"] };
const GET: Record<string, string> = { get: "become", gets: "becomes", got: "became", getting: "becoming", gotten: "become" };
const AFRAID = /^(afraid|scared|frightened|terrified)$/;
const ONE_WORD: Record<string, string> = { upon: "on", amongst: "among", amid: "among", amidst: "among", toward: "towards", whilst: "while", "ain't": "is not", wanna: "want to", gonna: "going to", folks: "people" };
const NOT = /^(not|never|nobody|nothing)$/;

/** Several words that are one, longest first. "#" marks a key of our own. */
const TOGETHER: Array<[RegExp, string]> = ([
  ["in order to", "to"], ["out of", "from"], ["because of", "#because-of"], ["due to", "#because-of"], ["for the sake of", "for"], ["on account of", "#because-of"], ["next to", "#beside"], ["by the side of", "#beside"], ["close to", "near"], ["near to", "near"],
  ["on the top of", "on top of"], ["at the top of", "on top of"], ["(?:with|to|from|among) (?:each other|one another)", "#among-us"], ["(?:among|between) (?:themselves|ourselves|yourselves)", "#among-us"], ["as far as", "until"],
  ["at all", ""], ["as well as", "and"], ["as well", "also"], ["one another", "each other"], ["a few", "some"], ["the few", "some"], ["a couple of", "two"], ["a bit", "a little"], ["a lot", "many"], ["let us", "#letus"], ["let 's", "#letus"], ["no longer", "not now"], ["no more", "not now"],
  ["right now", "now"], ["just now", "now"], ["these days", "nowadays"], ["at the moment", "now"], ["at this time", "now"], ["all of a sudden", "suddenly"], ["at first", "at first"], ["at last", "finally"], ["in the end", "finally"], ["all the time", "always"], ["all day long", "all day"], ["of course", "certainly"],
  ["no one", "nobody"], ["not anyone", "nobody"], ["by day", "#by-day"], ["by night", "#by-night"], ["at night", "#by-night"], ["during the night", "#by-night"], ["in the night", "#by-night"], ["beside", "#beside"], ["ever since", "since"], ["need to", "have to"], ["needs to", "has to"], ["needed to", "had to"], ["ought to", "should"], ["would rather", "would like to"],
] as Array<[string, string]>).map(([from, to]) => [new RegExp(`(?<=^| )${from}(?= |$)`, "g"), to]);

export function plainEnglish(words: string[], { isDescribing, isVerb, isPlace }: PlainWords): string[] {
  // "He came out of the house" keeps its "out"; "out of joy" is only "from joy".
  let text = words.map((word) => ONE_WORD[word] ?? word).join(" ").replace(/\b(come|comes|came|coming|go|goes|went|going|gone|get|gets|got|take|takes|took|pull|pulled) out of\b/g, "$1 out from");
  for (const [pattern, to] of TOGETHER) text = text.replace(pattern, to);
  const said = text.replace(/ +/g, " ").trim().split(" ");
  const none = said.some((word) => NOT.test(word));
  const out: string[] = [];
  for (let at = 0; at < said.length; at++) {
    const word = said[at];
    const next = said[at + 1] ?? "";
    const not = Object.hasOwn(BE, word) && next === "not" ? 1 : 0;
    const after = said[at + 1 + not] ?? "";
    /* "I am afraid of him": I fear from him. "Was" is the past: I feared. */
    if (Object.hasOwn(BE, word) && AFRAID.test(after)) {
      out.push(...(not ? [...BE[word][1].split(" "), "fear"] : [`fear${BE[word][0]}`]));
      at += 1 + not;
      if (said[at + 1] === "of") { out.push("from"); at++; }
      continue;
    }
    // "He is able to read": he can read.
    if (Object.hasOwn(BE, word) && after === "able" && said[at + 2 + not] === "to") {
      out.push(/^w/.test(word) ? "could" : "can", ...(not ? ["not"] : []));
      at += 2 + not; continue;
    }
    // "I am going to eat bread" is about later, not about walking.
    if (/^(am|is|are)$/.test(word) && after === "going" && said[at + 2 + not] === "to" && isVerb(said[at + 3 + not] ?? "") && !isPlace(said[at + 3 + not])) {
      out.push("will", ...(not ? ["not"] : []));
      at += 2 + not; continue;
    }
    if (Object.hasOwn(GET, word) && (isDescribing(next) || (/^(very|so|too)$/.test(next) && isDescribing(said[at + 2] ?? "")))) { out.push(GET[word]); continue; }
    // "Either tea or water": yá cá yá dír, "or tea or water".
    if (word === "either" && said.indexOf("or", at) !== -1) { out.push("or"); continue; }
    // "It is too late", but "we too prepared a meal".
    if (word === "too" && /^(is|are|am|was|were|be|become|becomes|became|not|get|got)$/.test(said[at - 1] ?? "") && (isDescribing(next) || /^(late|early|much|many|far)$/.test(next))) { out.push("very"); continue; }
    if (word === "few" && next) { out.push("some"); continue; }
    if (word === "any" && next && !/^(of|more)$/.test(next)) { out.push(none ? "no" : "some"); continue; }
    if (word === "anything" && none) { out.push("nothing"); continue; }
    if (/^(anyone|anybody)$/.test(word) && none) { out.push("nobody"); continue; }
    // "Over the wall", but "it is over".
    if (word === "over" && /^(the|a|an|my|your|his|her|our|their|this|that|me|him|us|them)$/.test(next)) { out.push("above"); continue; }
    if (word === "through" && next) { out.push("from"); continue; }
    if (word === "by" && next) { out.push(/^(the|a|an|my|your|his|her|our|their|this|that)$/.test(next) && isPlace(said[at + 2] ?? "") ? "#beside" : "by"); continue; }
    out.push(word);
  }
  return out.filter(Boolean);
}

/**
 * Kinds of question and sentence that Brahui puts together from the same pieces in another
 * order: "who is this for" is "for whom is this". `isOneVerb` keeps "what are you looking for".
 */
export function plainOrder(text: string, isOneVerb: (word: string, with_: string) => boolean): string {
  const HELPER = "(?:is|are|am|was|were|do|does|did|will|can|could|should|has|have|had)";
  const asked = text.match(new RegExp(`^(who|whom|what|(?:which|what) (?!is\\b|are\\b|was\\b|were\\b|do\\b|does\\b|did\\b|will\\b|can\\b|has\\b|have\\b|had\\b)[a-z]+) (${HELPER} .+) (with|for|from|to|by)$`));
  let out = asked && !isOneVerb(asked[2].split(" ").pop()!, asked[3]) ? `${asked[3]} ${asked[1] === "who" ? "whom" : asked[1]} ${asked[2]}` : text;
  // "Who did you see": the one asked about is not the one who sees.
  out = out.replace(/^who (?=(?:did|do|does|will|can|could|should|have|has|had) (?:i|you|he|she|it|we|they|the|my|your|his|her|our|their)\b)/, "whom ");
  out = out.replace(/\b(am|is|are) (?:obliged|required|forced) to\b/g, (_, be) => (be === "is" ? "has to" : "have to")).replace(/\b(?:was|were) (?:obliged|required|forced) to\b/g, "had to");
  // "Lest he come": navá o bare, "may he not come". The paper's word for it is navá too.
  out = out.replace(/\blest (i|you|he|she|it|we|they|(?:the|my|your|his|her|our|their) [a-z]+) (?:should |might |may )?/g, "$1 may ");
  out = out.replace(/\b(?:do|does) not exist\b/g, "#exist not").replace(/(?<=[a-z] )exists?\b/g, "#exist");
  out = out.replace(/\bat (my|your|his|her|our|their) place\b/g, "#at|$1").replace(/\bto (my|your|his|her|our|their) place\b/g, (_, whose: string) => `to ${({ my: "me", your: "you", his: "him", her: "him", our: "us", their: "them" } as Record<string, string>)[whose]}`);
  out = out.replace(/\b(one|two|three|each|each one|every one|everyone) of (them|us|you|these|those)\b/g, (_, many: string, whom: string) => `from ${/^th.se$/.test(whom) ? "them" : whom} #of|${/^e/.test(many) ? "every" : many}`);
  // "O tigress": ē rastar in the paper, which is the ae the dictionary has.
  out = out.replace(/^o (?=[a-z])/, "#o ").replace(/^oh (?=[a-z])/, "hey ");
  // "It is up to you" and "looked up to him" are not about how far.
  return out.replace(/\bup to (?!(?:me|you|him|her|us|them)\b)/g, "until ");
}

/** Everyday English words the dictionary lacks. With a capital at the start of a sentence they are still not names. */
export const NOT_A_NAME = new Set((
  "a able accident according across add afraid airport almost along already amount ant any anywhere appear approach april art as at available avoid ball banana bank basket " +
  "bee beef behave believe bell belong belt bill bless block board boat born breathe brush build building bus by calm can careful cart celebrate certain cheat check cheek " +
  "cheese choose church coal coat coffee computer consider continue cost cotton could cousin cream cross cucumber custom danger dead debt defeat demand deny depend devil " +
  "discover discuss divide doing dont doubt dr duck during eagle earn earthquake east either elbow elephant engine even event ever examine excuse expect experience explain " +
  "fact fair fat feather feed feel fence few flag flood flour fog fold for fork freedom freeze funny furniture garlic generous get greedy habit have having hawk heal heel " +
  "hell hire history hmm honey hunt im imagine important in insult into ive jacket jealous job join juice keep kneel ladder lake lame lead least lemon lend liar lid lift " +
  "lightning lizard lonely loose madam magic map may measure melon member metal might mill million mix most mr mrs muscle must naked nearly nephew nervous nest net niece " +
  "north nurse of off offer orange ought oven over owl pack paint past patient pearl pencil pick picture pig pilot pit plate please plough poet polite population practice " +
  "president prevent princess private prize produce proper protect prove pumpkin punish purpose quality queen quietly radio raise raw receive refuse remain remove repair " +
  "repeat rest ripe roast rotten rough row rude scale scorpion secret seem sentence serious servant serve set shall sharp shave ship shoot should shut since sleeve slip " +
  "somebody somewhere soup south space special spend split stairs steel sting stove strange straw succeed sugar sunlight sunset sure surprise surround swear swim tank tease " +
  "television than the thin thirty thread threaten through thumb thunder ticket tiger to toilet tomato tool touch tower toy tradition train translate treat turtle ugly " +
  "umbrella unite used useful valley vein victory violin vomit vote warn wave weigh west wine wipe wire wool worm worship would wrist youre zero"
).split(" "));
