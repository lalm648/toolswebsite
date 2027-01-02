/* A dictionary row with the Tamil word in it. One string, for the reasons given in BrahuiRows. */
import type { TamilRow } from "../data/brahui-tamil.ts";
import { easyLetters } from "./brahui-easy.ts";

export const tamilRowsClass = "brahui-rows brahui-rows-tamil";

const safe = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function tamilRowMarkup({ latin, script, english, urdu, tamil, sound, audio }: TamilRow): string {
  const easy = safe(easyLetters(latin));
  return `<li>${audio ? `<button type="button" data-say="${audio}" aria-label="Listen to ${easy}"></button>` : "<i></i>"}`
    + `<p><b lang="brh" data-b="${safe(latin)}">${easy}</b><span>${safe(english)}</span><em><span lang="ta">${tamil}</span> ${sound}</em></p>`
    + `<p dir="rtl"><span lang="brh-Arab">${safe(script)}</span>${urdu ? `<small lang="ur">${safe(urdu)}</small>` : ""}</p></li>`;
}
