/*
  The name of a sentence's sound file. A sentence is filed under the way it is shown: without
  the book's joining marks and without the stop at its end, so the dictionary app, the word
  pages and the translator find the same file. public/brahui/index.html has the same rule.
*/
export const asSaid = (text: string) =>
  text.replace(/[-=]/g, "").replace(/\.(?=[^\s.”’)])/g, " ").replace(/\s+/g, " ").trim().replace(/[.?!]+$/, "");

/** FNV-1a, as audioKey() in the app has it. */
export function soundKey(text: string): string {
  let hash = 0x811c9dc5;
  for (let at = 0; at < text.length; at++) {
    hash = Math.imul(hash ^ text.charCodeAt(at), 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}
