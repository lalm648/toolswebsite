import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { CONSENT_SCRIPT, CONSENT_STORAGE_KEY, readChoice, saveChoice } from "../src/lib/consent-choice.ts";

function page(storage = "works", cookies = true) {
  const kept = new Map();
  const jar = new Map();
  const refuse = () => { throw new Error("no storage"); };
  const localStorage = {
    getItem: (key) => (storage === "blocked" ? refuse() : kept.get(key) ?? null),
    setItem: (key, value) => (storage === "works" ? kept.set(key, value) : refuse()),
    removeItem: (key) => (storage === "blocked" ? refuse() : kept.delete(key)),
  };
  const open = () => ({
    localStorage,
    document: {
      documentElement: { dataset: {} },
      get cookie() { return [...jar].map((pair) => pair.join("=")).join("; "); },
      set cookie(line) {
        if (!cookies) return;
        const [pair, ...rest] = line.split("; ");
        const [key, value] = pair.split("=");
        if (rest.includes("max-age=0")) jar.delete(key);
        else jar.set(key, value);
      },
    },
  });
  return { open, kept, jar };
}

for (const storage of ["works", "full", "blocked"]) {
  test(`the privacy box stays away after an answer when storage is ${storage}`, () => {
    const { open } = page(storage);
    const first = open();
    assert.equal(readChoice(first), "unset");
    saveChoice(first, "declined");
    assert.equal(readChoice(first), "declined");
    assert.equal(readChoice(open()), "declined", "on the next page too");
    const settings = open();
    saveChoice(settings, "unset");
    assert.equal(readChoice(settings), "unset");
    assert.equal(readChoice(open()), "unset", "Cookie settings asks again");
  });
}

test("with neither storage nor cookies the answer lasts until the page is left", () => {
  const { open } = page("blocked", false);
  const only = open();
  saveChoice(only, "accepted");
  assert.equal(readChoice(only), "accepted");
});

test("a cookie is set only when storage cannot keep the answer", () => {
  const { open, jar } = page();
  saveChoice(open(), "accepted");
  assert.equal(jar.size, 0);
});

test("the script in the HTML answers a press by itself, with no other script loaded", () => {
  const { open, kept } = page();
  class Element {
    constructor(choice) { this.dataset = { consentChoice: choice }; }
    closest(selector) { return selector === "[data-consent-choice]" && this.dataset.consentChoice ? this : null; }
  }
  const visit = () => {
    const window = open();
    let press;
    window.document.addEventListener = (type, act) => { if (type === "click") press = act; };
    vm.runInNewContext(CONSENT_SCRIPT, { window, document: window.document, Element });
    return { mark: () => window.document.documentElement.dataset.consent, press };
  };
  const first = visit();
  assert.equal(first.mark(), undefined);
  first.press({ target: new Element() });
  assert.equal(first.mark(), undefined, "any other button leaves it");
  first.press({ target: new Element("accepted") });
  assert.equal(first.mark(), "accepted");
  assert.equal(kept.get(CONSENT_STORAGE_KEY), "accepted");
  assert.equal(visit().mark(), "accepted", "hidden from the start on the next page");
});

test("the box, its buttons and the style that hides it carry the same marks", () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const box = read("src/components/CookieConsent.tsx");
  assert.match(box, /data-consent-box/);
  assert.match(box, /data-consent-choice="accepted"/);
  assert.match(box, /data-consent-choice="declined"/);
  assert.match(read("src/app/globals.css"), /html\[data-consent\] \[data-consent-box\] \{\s*display: none/);
  assert.match(read("src/app/layout.tsx"), /__html: CONSENT_SCRIPT/);
});
