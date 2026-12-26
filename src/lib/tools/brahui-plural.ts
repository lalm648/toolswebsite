/*
  More than one: hullí, hullík. The rules are Agha Nasir Khan Ahmadzai's (Brahui Grammar,
  pp. 56–67), by the last letter of the word:

  - a short -a takes -ģák: lummaģák
  - á í ú e o ļ ŕ ş take -k: urák, maşk; so do f x l m n r in a short word: xank, xalk.
    In a longer one he allows both, and the texts have -ák: vakílák, haválák
  - the other letters take -ák: kitábák, draxták, kucakák
  - four women of the family change ŕ to n: masiŕ, masink. Nat "foot" is nakk, pan "leaf" pannák.

  The texts are asked first; tests/brahui-plural.test.mjs measures the rules against them.
  After a number the word stays as it is: dah masiŕ, "ten girls".
*/
const OWN: Record<string, string> = { "masiŕ": "masink", "íŕ": "ínk", "balģuŕ": "balģunk", "malxuŕ": "malxunk", nat: "nakk", pan: "pannák" };

export function pluralOf(latin: string, doubled = false): string {
  if (Object.hasOwn(OWN, latin)) return OWN[latin];
  const last = latin.slice(-1);
  if (last === "a") return `${latin}ģák`;
  if (doubled && !/[áíúeou]/.test(last)) return `${latin}${last}ák`;
  if (/[áíúeouļŕş]/.test(last)) return `${latin}k`;
  // Vakíl, havál: a longer word from outside takes -ák, a short one of Brahui's own -k.
  if (/[xlmnrf]/.test(last) && (latin.match(/[aeiouáíú]+/g) ?? []).length < 2) return `${latin}k`;
  return `${latin}ák`;
}
