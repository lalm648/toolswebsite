/* Translations a visitor keeps, and links to one. Nothing here leaves the browser. */
import type { Direction } from "./brahui-translate";

export type Kept = { text: string; from: Direction; latin: string; script: string; star: boolean };

const RECENT = 20;

/** The list with this one first. `toggle` turns its star on or off; without it a star stays as it is. */
export function addSaved(list: Kept[], item: Kept, toggle = false): Kept[] {
  const before = list.find((other) => other.text === item.text && other.from === item.from);
  const star = toggle ? !before?.star : before?.star ?? false;
  const rest = list.filter((other) => other !== before);
  let recent = star ? 0 : 1;
  return [{ ...item, star }, ...rest].filter((other, index) => index === 0 || other.star || ++recent <= RECENT);
}

/* The text goes after the #, which a browser never sends to a server. */
export function sharedLink(href: string, { from, text }: { from: Direction; text: string }): string {
  return `${href.split("#")[0]}#${from}=${encodeURIComponent(text)}`;
}
export function readShared(hash: string): { from: Direction; text: string } | null {
  const found = hash.match(/^#(en|ur|brh)=(.+)$/);
  if (!found) return null;
  try {
    return { from: found[1] as Direction, text: decodeURIComponent(found[2]).slice(0, 400) };
  } catch {
    return null;
  }
}
