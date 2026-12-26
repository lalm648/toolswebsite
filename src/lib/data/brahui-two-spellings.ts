/*
  Xalk is two words said alike. The owner, 26 December 2026: with the small kaf, خلک, it is
  "struck"; with the qaf, خلق, it is the home, the village, the people of it. In Latin
  letters both stay xalk. The app has the same rule for its own pages: data-s on the row,
  and exUr() for the sentences.
*/
const MEANS_HOME = /^(family|village)\b/;
/** The home-and-village word, however it ends: خَلکَنَا is خَلقَنَا. */
export const withQaf = (script: string) => script.replace(/خَلک/g, "خَلق");
/** A sentence, where the book's own word-by-word notes say which of the two each one is. */
export function sentenceScript(brahui: string, gloss: string, script: string): string {
  /* A dot joins words the book counts as one, xalk.o.dar "family.and.house", and the script
     writes them apart. */
  const words = brahui.split(/\s+/);
  const parts = words.map((word) => word.split(/\.(?=[^\s.”’)])/));
  const glosses = gloss.split(/\s+/).flatMap((one, at) => (parts[at] ?? []).map(() => one));
  const written = script.split(" ");
  const all = parts.flat();
  if (words.length !== gloss.split(/\s+/).length || all.length !== written.length) return script;
  return written.map((word, at) => (/^[“‘(]*xalk/i.test(all[at]) && MEANS_HOME.test(glosses[at]) ? withQaf(word) : word)).join(" ");
}
export const isHome = (latin: string, meaning: string) => /^xalk/.test(latin) && MEANS_HOME.test(meaning);
