import { DICTIONARY_HOME, type DictionaryRow } from "../data/brahui-address.ts";
import { easyLetters } from "./brahui-easy.ts";

const safe = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function rowMarkup([latin, script, kind, meaning, urdu, , audio, at]: DictionaryRow): string {
  const place = at.startsWith("#") ? "" : at;
  const easy = safe(easyLetters(latin));
  const word = `<b lang="brh">${easy}</b>`;
  return `<li${place ? "" : ` id="${safe(at.slice(1))}"`}>${audio ? `<button type="button" data-say="${audio}" aria-label="Listen to ${easy}"></button>` : "<i></i>"}`
    + `<p>${place ? `<a href="${DICTIONARY_HOME}/${place}">${word}</a>` : word}${kind ? ` <small>${kind}</small>` : ""}<span>${safe(meaning)}</span></p>`
    + `<p dir="rtl"><span lang="brh-Arab">${safe(script)}</span>${urdu ? `<small lang="ur">${safe(urdu)}</small>` : ""}</p></li>`;
}
