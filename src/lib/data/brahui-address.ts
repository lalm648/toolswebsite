/* A row of the dictionary, and where it is found. Apart from brahui-browse.ts, which only runs at build. */

/** The last is the address of its own page, or "#" and its place on its letter's page. */
export type DictionaryRow = [latin: string, script: string, kind: string, meaning: string, urdu: string, uses: number, audio: string, at: string];

export const DICTIONARY_HOME = "/tools/dictionary/brahui-dictionary";

/** a to z: what the word begins with once its marks are off. ŧ is under t, and đ under d. */
export const letterOf = (latin: string) => latin.toLowerCase().replace(/ŧ/g, "t").replace(/đ/g, "d").normalize("NFD").match(/[a-z]/)?.[0] ?? "a";
/** How that letter is written in the easy spelling: x is kh, c is ch and v is w. */
export const letterName = (letter: string) => ({ x: "Kh", c: "Ch", v: "W" })[letter] ?? letter.toUpperCase();
export const rowAddress = ([latin, , , , , , , at]: DictionaryRow) => `${DICTIONARY_HOME}/${at.startsWith("#") ? `letter/${letterOf(latin)}${at}` : at}`;
