/*
  Brahui in plain English letters, for people who read English, or Urdu and Hindi in English letters, so that they
  say it right without hearing it: khaachis, tugh, kane khwash e. Long sounds are aa, ee and oo. The site shows this
  first (the owner, 31 December 2026). What is stored, searched and spoken stays in the letters of the source texts, and
  public/brahui/index.html has the same two functions (tests/brahui-easy.test.mjs compares them).
*/
type Sound = { easy: string; say: string; vowel?: true };

const CONSONANTS: Record<string, string> = { x: "kh", ģ: "gh", ş: "sh", ź: "zh", c: "ch", v: "w", ŧ: "t", đ: "d", ŕ: "r", ń: "n", ļ: "lh" };
const VOWELS: Record<string, string> = { a: "a", á: "aa", i: "i", í: "ee", u: "u", ú: "oo", e: "ay", o: "oh", ae: "aey", ao: "ow" };
const isVowel = (letter = "") => letter in VOWELS;

function sounds(word: string): Sound[] {
  const letters = [...word];
  const out: Sound[] = [];
  for (let at = 0; at < letters.length; at++) {
    const letter = letters[at], next = letters[at + 1] ?? "", before = out[out.length - 1];
    if (letter === "x" && next === "u" && /[aá]/.test(letters[at + 2] ?? "")) { out.push({ easy: "khw", say: "khw" }); at++; continue; }
    if (isVowel(letter)) {
      // Two vowels together are joined as they are said: juán is juwaan, xaltiá is khaltiyaa.
      const joint = !before?.vowel || !/[aáeo]/.test(letter) ? "" : /[uú]/.test(letters[at - 1]) ? "w" : /[ií]/.test(letters[at - 1]) ? "y" : "";
      if (joint) out.push({ easy: joint, say: joint });
      // beímán is be-eemaan: three in a row cannot be read.
      else if (before?.vowel && VOWELS[letter][0] === before.easy.at(-1)) out.push({ easy: "-", say: "" });
      const pair = letter + next;
      if (next && pair in VOWELS) { out.push({ easy: pair, say: VOWELS[pair], vowel: true }); at++; continue; }
      out.push({ easy: /[eo]/.test(letter) ? letter : VOWELS[letter], say: VOWELS[letter], vowel: true });
      continue;
    }
    const breath = next === "ʰ" ? "h" : "";
    if (breath) at++;
    const plain = CONSONANTS[letter] ?? letter;
    // x and ģ are kh and gh, so a k or g with a breath after it is set apart where the sound is spelled out.
    const say = breath && /[kg]/.test(letter) ? `${plain}'h` : plain + breath;
    const easy = plain + breath;
    // Held longer: cc is cch and şş is ssh, as people write them.
    if (letter === letters[at + 1] && !breath) out.push({ easy: plain[0], say });
    // The owner writes illh and mellh for the Brahui l.
    else out.push({ easy: letter === "ļ" && isVowel(letters[at - 1]) ? "llh" : easy, say });
  }
  return out;
}

const eachWord = (text: string, spell: (word: string) => string) =>
  text.normalize("NFC").toLowerCase().replace(/ₐ/g, "a").replace(/[-=ʼ]/g, "").replace(/\.(?=[^\s.”’)])/g, " ").replace(/[a-záíúşŧđŕģļźńʰ]+/g, (word) => spell(word));

/** Where the owner says a word otherwise than its spelling reads: "aag ri", "mach chee". */
const asHeard = (text: string) => text.normalize("NFD").replace(/\u0303/g, "").normalize("NFC").replace(/(?<!\S)(agŕí|macci)(?![^\s.,?!])/g, (word) => ({ agŕí: "ágŕí", macci: "maccí" })[word]!);

/** xácis is khaachis, tuģ is tugh. */
export const easyLetters = (text: string) => eachWord(asHeard(text), (word) => sounds(word).map(({ easy }) => easy).join(""));

/** How to say it, in parts: xácis is khaa-chis, guđđíko is gud-dee-koh. */
export const sayLetters = (text: string) => eachWord(asHeard(text), (word) => {
  const list = sounds(word);
  const vowels = list.flatMap((sound, at) => (sound.vowel ? [at] : []));
  // One consonant begins the next part. Of two or more, the first closes the part before.
  const breaks = new Set(vowels.slice(1).map((at, index) => { const from = vowels[index] + 1; return at - from > 1 ? from + 1 : from; }));
  // A double at the end is one sound.
  return list.map(({ say }, at) => (breaks.has(at) ? "-" : "") + (at === list.length - 1 && at > 0 && !list[at].vowel && list[at - 1].say === say ? "" : say)).join("");
});

/** An English note with Brahui words in it, told by their letters: "you, should, from xácińg". */
export const easyNote = (note: string) => note.replace(/[a-záíúşŧđŕģļźńʰ-]*[áíúşŧđŕģļźńʰ][a-záíúşŧđŕģļźńʰ-]*/g, (word) => easyLetters(word));
