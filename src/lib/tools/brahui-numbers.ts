/*
  Numbers in English and Urdu text, as one word each: "thirty nine" and 39 are #num|39, and
  "twenty first", 21st and اکیسواں are #ord|21. It knows no Brahui. Numbers the dictionary
  has a line for, "nine" and "third", are left as they are.
*/
const list = (text: string, from: number, step = 1) => text.split(" ").map((word, index) => [word, from + index * step] as const);
const UNITS = new Map(list("one two three four five six seven eight nine", 1));
const TENS = new Map(list("twenty thirty forty fifty sixty seventy eighty ninety", 20, 10));
const NTH_UNITS = new Map(list("first second third fourth fifth sixth seventh eighth ninth", 1));
const NTH = new Map([...list("fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth", 4), ...list("twentieth thirtieth fortieth fiftieth sixtieth seventieth eightieth ninetieth hundredth", 20, 10)]);
const URDU = new Map(list("ایک دو تین چار پانچ چھ سات آٹھ نو دس گیارہ بارہ تیرہ چودہ پندرہ سولہ سترہ اٹھارہ انیس بیس اکیس بائیس تئیس چوبیس پچیس چھبیس ستائیس اٹھائیس انتیس تیس اکتیس بتیس تینتیس چونتیس پینتیس چھتیس سینتیس اڑتیس انتالیس چالیس " +
  "اکتالیس بیالیس تینتالیس چوالیس پینتالیس چھیالیس سینتالیس اڑتالیس انچاس پچاس اکاون باون ترپن چون پچپن چھپن ستاون اٹھاون انسٹھ ساٹھ اکسٹھ باسٹھ تریسٹھ چونسٹھ پینسٹھ چھیاسٹھ سڑسٹھ اڑسٹھ انہتر ستر " +
  "اکہتر بہتر تہتر چوہتر پچھتر چھہتر ستتر اٹھہتر اناسی اسی اکیاسی بیاسی تراسی چوراسی پچاسی چھیاسی ستاسی اٹھاسی نواسی نوے اکیانوے بانوے ترانوے چورانوے پچانوے چھیانوے ستانوے اٹھانوے ننانوے سو", 1));
/* These are also "better" (بہتر), "but, square" (چون) and "this very" (اسی), and are far more often that. */
for (const word of ["بہتر", "چون", "اسی"]) URDU.delete(word);

const inRange = (value: number) => value >= 1 && value <= 100;
export function readNumbers(words: string[], direction: "en" | "ur"): string[] {
  const out: string[] = [];
  const said = direction === "en" ? words.flatMap((word) => {
    const parts = word.split("-");
    return parts.length === 2 && TENS.has(parts[0]) && (UNITS.has(parts[1]) || NTH_UNITS.has(parts[1])) ? parts : [word];
  }) : words;
  for (let at = 0; at < said.length; at++) {
    const word = said[at];
    const digits = word.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).match(/^(\d{1,3})(st|nd|rd|th|واں|ویں)?$/);
    if (digits && inRange(Number(digits[1]))) { out.push(`#${digits[2] ? "ord" : "num"}|${Number(digits[1])}`); continue; }
    if (direction === "en") {
      const next = said[at + 1] ?? "";
      if (TENS.has(word) && UNITS.has(next)) { out.push(`#num|${TENS.get(word)! + UNITS.get(next)!}`); at++; continue; }
      if (TENS.has(word) && NTH_UNITS.has(next)) { out.push(`#ord|${TENS.get(word)! + NTH_UNITS.get(next)!}`); at++; continue; }
      // "Third" and "eighth" are in the dictionary. Of the rest only the ending is said.
      out.push(NTH.has(word) ? `#ord|${NTH.get(word)}` : word);
      continue;
    }
    const nth = word === "چوتھا" || word === "چوتھی" || word === "چوتھے" ? 4 : /^چھٹ[اےی]$/.test(word) ? 6 : /(واں|ویں)$/.test(word) ? URDU.get(word.replace(/(واں|ویں)$/, "")) ?? (/^نو(اں|یں)$/.test(word) ? 9 : undefined) : /^نو(اں|یں)$/.test(word) ? 9 : undefined;
    const value = URDU.get(word);
    out.push(nth ? `#ord|${nth}` : value && value > 20 && value % 10 ? `#num|${value}` : word);
  }
  return out;
}
