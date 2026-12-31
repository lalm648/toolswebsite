"use client";

/*
  The dictionary's search box, on the dictionary, its letters and its word pages. The words are fetched when
  someone goes to the box, or when the page has nothing else to do, so they never hold the page up.
*/
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps, type FormEvent } from "react";
import { DICTIONARY_HOME, rowAddress, type DictionaryRow } from "@/lib/data/brahui-address";
import { easyLetters } from "@/lib/tools/brahui-easy";
import { createLookup } from "@/lib/tools/brahui-lookup";
import { sharedLink } from "@/lib/tools/brahui-kept";

type Look = ReturnType<typeof createLookup>;
let words: Promise<Look> | undefined;
const getWords = () => (words ??= fetch(`${DICTIONARY_HOME}/words.json`).then((answer) => {
  if (!answer.ok) throw new Error(String(answer.status));
  return answer.json() as Promise<DictionaryRow[]>;
}).then(createLookup).catch((error) => { words = undefined; throw error; }));

/* The last words opened, in this browser only. */
type Seen = [latin: string, meaning: string, href: string];
const SEEN = "webutilia-brahui-words";
let inMemory = "";
const listeners = new Set<() => void>();
const readSeen = () => { try { return localStorage.getItem(SEEN) ?? inMemory; } catch { return inMemory; } };
const parseSeen = (text: string): Seen[] => { try { const list = JSON.parse(text || "[]"); return Array.isArray(list) ? list : []; } catch { return []; } };
const remember = (row: DictionaryRow) => {
  const href = rowAddress(row);
  inMemory = JSON.stringify([[row[0], row[3].split(", ")[0], href], ...parseSeen(readSeen()).filter((item) => item[2] !== href)].slice(0, 8));
  try { localStorage.setItem(SEEN, inMemory); } catch { /* Kept until the page is left. */ }
  listeners.forEach((tell) => tell());
};
const subscribe = (tell: () => void) => { listeners.add(tell); return () => { listeners.delete(tell); }; };

/* A word without a page of its own is a row on its letter's page. The browser itself must open that address, or the row is neither scrolled to nor marked. */
function Open({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  return href.includes("#") ? <a href={href} {...rest} /> : <Link prefetch={false} href={href} {...rest} />;
}

const EXAMPLES = ["water", "to eat", "پانی", "baadshaa"];
const chip = "inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 text-base text-[var(--ink-900)] transition-colors hover:border-[var(--accent-500)] hover:text-[var(--accent-700)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]";

export default function BrahuiLookup({ main = false }: { main?: boolean }) {
  const [text, setText] = useState("");
  const [look, setLook] = useState<Look>();
  const [failed, setFailed] = useState(false);
  const [most, setMost] = useState(12);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const seenText = useSyncExternalStore(subscribe, readSeen, () => "");
  const seen = useMemo(() => parseSeen(seenText), [seenText]);

  const load = () => { getWords().then((ready) => { setLook(() => ready); setFailed(false); }, () => setFailed(true)); };
  const type = (value: string) => {
    setText(value);
    setMost(12);
    load();
    // So that the back button comes back to what was found.
    if (main) window.history.replaceState(window.history.state, "", value.trim() ? `?q=${encodeURIComponent(value.trim())}` : window.location.pathname);
  };

  useEffect(() => {
    if (!main) return;
    const asked = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- The address is only known in the browser.
    if (asked) { setText(asked.slice(0, 80)); load(); return; }
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const wait = setTimeout(load, 2500);
    return () => clearTimeout(wait);
  }, [main]);

  const found = useMemo(() => (look && text.trim() ? look(text, 60) : []), [look, text]);
  const go = (event: FormEvent) => { event.preventDefault(); list.current?.querySelector("a")?.focus(); };

  return (
    <search className="block">
      <form onSubmit={go} className={`flex items-center gap-2 rounded-[var(--radius-lg)] border-2 border-[var(--outline-strong)] bg-[var(--surface-card)] pl-4 pr-2 focus-within:border-[var(--accent-700)] ${main ? "shadow-[var(--shadow-lift)]" : ""}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 fill-none stroke-[var(--muted-foreground)] stroke-2 [stroke-linecap:round]"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20" /></svg>
        <label htmlFor={id} className="sr-only">Search the Brahui dictionary</label>
        <input id={id} ref={field} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={80} dir="auto" value={text} placeholder="English, اردو or Brahui"
          onFocus={load} onChange={(event) => type(event.target.value)}
          className={`min-w-0 flex-1 border-0 bg-transparent text-[var(--ink-900)] placeholder:text-[var(--muted-foreground)] outline-none! ${main ? "h-14 text-xl" : "h-12 text-lg"}`} />
        {text ? <button type="button" onClick={() => { type(""); field.current?.focus(); }} aria-label="Clear the search" className="size-11 shrink-0 rounded-full text-2xl leading-none text-[var(--muted-foreground)] hover:bg-[var(--accent-50)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]">×</button> : null}
      </form>

      <div aria-live="polite">
        {!text.trim() ? null : failed ? (
          <p className="mt-3 text-base text-[var(--ink-900)]">The words did not load. <button type="button" onClick={load} className="font-semibold text-[var(--accent-700)] underline underline-offset-2">Try again</button></p>
        ) : !look ? <p className="mt-3 text-base text-[var(--muted-foreground)]">Looking…</p> : found.length ? null : (
          <p className="mt-3 text-base leading-7 text-[var(--ink-900)]">
            <b dir="auto">{text.trim()}</b> is not in the dictionary yet. Try a simpler word, or <a className="font-semibold text-[var(--accent-700)] underline underline-offset-2" href={sharedLink("/tools/dictionary/brahui-translator", { from: /[\u0600-\u06ff]/.test(text) ? "ur" : "en", text: text.trim() })}>ask the translator</a>.
          </p>
        )}
      </div>

      {found.length ? (
        <div className="mt-3 rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] px-3 sm:px-5">
          <ul ref={list} aria-label="Words found" className="brahui-rows brahui-rows-shown">
            {found.slice(0, most).map((row) => {
              const [latin, script, kind, meaning, urdu, , audio, at] = row;
              return (
                <li key={at}>
                  {audio ? <button type="button" data-say={audio} aria-label={`Listen to ${easyLetters(latin)}`} /> : <i />}
                  <p><Open href={rowAddress(row)} onClick={() => remember(row)}><b lang="brh">{easyLetters(latin)}</b></Open>{kind ? <> <small>{kind}</small></> : null}<span>{meaning}</span></p>
                  <p dir="rtl"><span lang="brh-Arab">{script}</span>{urdu ? <small lang="ur">{urdu}</small> : null}</p>
                </li>
              );
            })}
          </ul>
          {found.length > most ? <button type="button" onClick={() => setMost(60)} className="min-h-12 w-full border-t border-[var(--outline-soft)] text-base font-semibold text-[var(--accent-700)]">Show more words</button> : null}
        </div>
      ) : null}

      {main && !text ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-[var(--muted-foreground)]">{seen.length ? "Opened before" : "Try"}</span>
          {seen.length
            ? seen.map(([latin, meaning, href]) => <Open key={href} href={href} className={chip}><b lang="brh" className="font-semibold">{easyLetters(latin)}</b><span className="text-[var(--muted-foreground)]">{meaning}</span></Open>)
            : EXAMPLES.map((example) => <button key={example} type="button" dir="auto" onClick={() => type(example)} className={chip}>{example}</button>)}
        </div>
      ) : null}
    </search>
  );
}
