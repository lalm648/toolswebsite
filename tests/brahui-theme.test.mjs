import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const site = read("src/components/tool/brahui.css");
const app = read("public/brahui/index.html");

test("the learning app has the colours of the site's Brahui pages, light and dark", () => {
  const value = (css, name) => [...css.matchAll(new RegExp(`^\\s*${name}: ?([^;]+);`, "gm"))].map((found) => found[1].replace(/#fff$/, "#ffffff").replace(/, /g, ",").replace(/0\./g, "."));
  for (const [mine, theirs] of [["--b-page", "--bg"], ["--surface-card", "--surface"], ["--surface-panel", "--bg-2"], ["--ink-900", "--ink"], ["--muted-foreground", "--ink-3"], ["--accent-700", "--accent-strong"], ["--accent-50", "--accent-soft"], ["--b-brand", "--accent"], ["--b-brand-top", "--top"], ["--b-brand-end", "--top-end"], ["--b-sound-tint", "--sound-tint"], ["--b-sound-ink", "--sound-ink"], ["--b-sound", "--sound"], ["--b-shadow", "--shadow"], ["--b-raised", "--shadow-lg"]]) {
    assert.ok(value(site, mine).length, mine);
    assert.deepEqual(value(app, theirs), value(site, mine), `${mine} and ${theirs}`);
  }
});
