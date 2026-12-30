/*
  Where the answer to the privacy box is kept. The box is in the HTML the server sends, so it is on screen
  before the page's scripts have loaded. Until 30 December 2026 its buttons did nothing until then, it came
  back for a moment on every page after an answer, and where the browser could not save (storage full or
  blocked) it never went away. So the answer is marked on <html>, which hides the box at once (globals.css),
  and CONSENT_SCRIPT does that in the HTML itself, without waiting for anything.
*/
export const CONSENT_STORAGE_KEY = "toolswebsite-cookie-consent";

export type ConsentChoice = "accepted" | "declined";
type Page = { document: { cookie: string; documentElement: { dataset: Record<string, string | undefined> } }; localStorage: Pick<Storage, "getItem" | "setItem" | "removeItem"> };

// Both functions are also written into the HTML as they are, so they use nothing from outside but the key they are given.

export function readChoice(page: Page, key: string = "toolswebsite-cookie-consent"): ConsentChoice | "unset" {
  const known = (value?: string | null): ConsentChoice | undefined => (value === "accepted" || value === "declined" ? value : undefined);
  const marked = known(page.document.documentElement.dataset.consent);
  if (marked) return marked;
  let kept;
  try { kept = known(page.localStorage.getItem(key)); } catch { /* Storage is blocked. */ }
  if (kept) return kept;
  try { return known(page.document.cookie.split("; ").find((one) => one.startsWith(key + "="))?.slice(key.length + 1)) ?? "unset"; } catch { return "unset"; }
}

export function saveChoice(page: Page, choice: ConsentChoice | "unset", key: string = "toolswebsite-cookie-consent"): void {
  const mark = page.document.documentElement.dataset;
  if (choice === "unset") delete mark.consent;
  else mark.consent = choice;
  let saved = false;
  try {
    if (choice === "unset") page.localStorage.removeItem(key);
    else page.localStorage.setItem(key, choice);
    saved = true;
  } catch { /* Full or blocked: a cookie keeps it. */ }
  try {
    if (choice === "unset") page.document.cookie = key + "=; path=/; max-age=0; samesite=lax";
    else if (!saved) page.document.cookie = key + "=" + choice + "; path=/; max-age=31536000; samesite=lax";
  } catch { /* No cookies either: the mark lasts until the page is left. */ }
}

/** Runs in the HTML before the page is drawn: hides the box if it was answered, and makes its buttons work at once. */
export const CONSENT_SCRIPT = `(function () {
  try {
    var key = "${CONSENT_STORAGE_KEY}", read = ${readChoice}, save = ${saveChoice}, was = read(window, key);
    if (was !== "unset") document.documentElement.dataset.consent = was;
    document.addEventListener("click", function (event) {
      var button = event.target instanceof Element && event.target.closest("[data-consent-choice]");
      if (button) save(window, button.dataset.consentChoice, key);
    }, true);
  } catch (error) {}
})();`;
