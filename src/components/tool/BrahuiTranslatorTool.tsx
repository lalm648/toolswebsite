"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { SOUND_STARTS } from "@/components/tool/BrahuiRowSounds";
import BrahuiRowSounds from "@/components/tool/BrahuiRowSounds";
import BrahuiOtherLanguages from "@/components/tool/BrahuiOtherLanguages";
import { Button } from "@/components/ui/button";
import type { PhraseGroup } from "@/lib/data/brahui-topics";
import { easyLetters, easyNote } from "@/lib/tools/brahui-easy";
import { playSounds, type Playing } from "@/lib/tools/brahui-play";
import { asSaid, clipAddress, soundKey, typedInLetters, voiceAddress, voiceLetters } from "@/lib/tools/brahui-sound";
import { sentenceLines } from "@/lib/tools/brahui-sentences";
import { addSaved, readShared, sharedLink, type Kept } from "@/lib/tools/brahui-kept";
import {
  createTranslator,
  isArabicScript,
  type Direction,
  type Match,
  type TranslatorData,
} from "@/lib/tools/brahui-translate";

const WORDS_URL = "/tools/dictionary/brahui-translator/words.json";

const directions: Array<{ id: Direction; name: string; placeholder: string; examples: string[] }> = [
  { id: "en", name: "English", placeholder: "Type in English", examples: ["where is your house", "how are you", "I was not ill"] },
  { id: "ur", name: "Urdu", placeholder: "اردو میں لکھیں", examples: ["آپ کا نام کیا ہے", "میں گھر جا رہا ہوں", "ان کے لیے"] },
  { id: "brh", name: "Brahui", placeholder: "Type in Brahui", examples: ["kanaa eelum", "naa pin ant e", "نا ارا اراڑیک اے"] },
];
/* Letters that English and Urdu keyboards lack. */
const LETTERS = { latin: [..."áíúŧđŕģļşźń"], script: [..."ڷٹڈڑغخگچپژںے"] };

const ICONS = {
  swap: "M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4",
  clear: "M6 6l12 12M18 6 6 18",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  done: "m5 13 4 4L19 7",
  play: "M4 10v4h4l5 4V6l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11",
  star: "m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.500 9.700l5.900-.8z",
  share: "M12 15V4m-4 4 4-4 4 4M5 13v6h14v-6",
  keys: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8",
  text: "M5 6h14M12 6v13M9 19h6",
  book: "M5 4h13v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11",
};
const Icon = ({ name, filled = false }: { name: keyof typeof ICONS; filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-5 shrink-0 stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] ${filled ? "fill-current" : "fill-none"}`}><path d={ICONS[name]} /></svg>
);
const FOCUS = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]";
const ICON_BUTTON = `inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--accent-50)] hover:text-[var(--accent-700)] disabled:opacity-40 ${FOCUS}`;
const PILL = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-base font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--ink-900)] aria-pressed:bg-[var(--accent-50)] aria-pressed:text-[var(--accent-700)] ${FOCUS}`;
const CHIP = `min-h-11 rounded-full border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 text-base text-[var(--ink-900)] transition-colors hover:border-[var(--accent-500)] hover:text-[var(--accent-700)] aria-pressed:border-[var(--accent-500)] aria-pressed:bg-[var(--accent-50)] aria-pressed:text-[var(--accent-700)] ${FOCUS}`;
const CARD = "rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)]";

/** One line of the answer, large, with its own copy button. */
function Line({ text, lang, small = false }: { text: string; lang: string; small?: boolean }) {
  const [copied, setCopied] = useState(false);
  const rtl = isArabicScript(text);
  const size = rtl ? (small ? "text-xl leading-10" : "text-[1.75rem] leading-[2]") : small ? "text-lg font-semibold leading-8" : "text-2xl font-semibold leading-9";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* The text can still be selected by hand. */ }
  };
  return (
    <div className="flex items-start gap-2">
      <p lang={lang} dir={rtl ? "rtl" : "ltr"} className={`min-w-0 flex-1 break-words text-[var(--ink-900)] ${size}`}>{text}</p>
      <button type="button" onClick={copy} aria-label={copied ? "Copied" : "Copy"} title={copied ? "Copied" : "Copy"} className={ICON_BUTTON}><Icon name={copied ? "done" : "copy"} /></button>
    </div>
  );
}

/* Saved and recent translations live in this browser only. */
const KEPT = "webutilia-brahui";
const listeners = new Set<() => void>();
let inMemory = "";
const readKept = () => { try { return localStorage.getItem(KEPT) ?? inMemory; } catch { return inMemory; } };
const writeKept = (list: Kept[]) => {
  inMemory = JSON.stringify(list);
  try { localStorage.setItem(KEPT, inMemory); } catch { /* A private window: kept until the page closes. */ }
  listeners.forEach((tell) => tell());
};
const subscribe = (tell: () => void) => {
  listeners.add(tell);
  window.addEventListener("storage", tell);
  return () => { listeners.delete(tell); window.removeEventListener("storage", tell); };
};
const parseKept = (value: string): Kept[] => { try { const list = JSON.parse(value || "[]"); return Array.isArray(list) ? list : []; } catch { return []; } };

const spokenTexts = ({ silent, phrases, sayings }: TranslatorData) => {
  const none = new Set(silent);
  return new Set([...phrases.map(([, latin]) => latin), ...sayings.flatMap(([, , , brahui]) => brahui.map(([latin]) => latin))].map(asSaid).filter((said) => !none.has(soundKey(said))));
};
type Load = { state: "loading" } | { state: "failed" } | { state: "ready"; translate: ReturnType<typeof createTranslator>; sounds: Set<string> };
const SOUND_NOTES = { making: "Making the sound…", failed: "That sound did not play. Check your connection and try again." };

export default function BrahuiTranslatorTool({ heading, from = "en", phrases }: { heading: ReactNode; from?: Direction; phrases: PhraseGroup[] }) {
  const [direction, setDirection] = useState<Direction>(from);
  const [text, setText] = useState("");
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [opened, setOpened] = useState<number | null>(null);
  const [letters, setLetters] = useState(false);
  const [group, setGroup] = useState(0);
  const [shared, setShared] = useState(false);
  const [sound, setSound] = useState<"" | "making" | "failed">("");
  const [attempt, setAttempt] = useState(0);
  const [wanted, setWanted] = useState(false);
  const audio = useRef<Playing | null>(null);
  const field = useRef<HTMLTextAreaElement | null>(null);
  const fieldId = useId();
  const current = directions.find((item) => item.id === direction)!;
  const keptText = useSyncExternalStore(subscribe, readKept, () => "");
  const kept = useMemo(() => parseKept(keptText), [keptText]);

  /* The words are large, so the page is drawn first. They come when the box is used, or after a moment of quiet. */
  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData && !readShared(window.location.hash)) return;
    const wait = setTimeout(() => setWanted(true), readShared(window.location.hash) ? 0 : 1500);
    return () => clearTimeout(wait);
  }, []);

  useEffect(() => {
    if (!wanted) return;
    const stop = new AbortController();
    fetch(WORDS_URL, { signal: stop.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<TranslatorData>;
      })
      .then((data) => {
        setLoad({ state: "ready", translate: createTranslator(data), sounds: spokenTexts(data) });
        const link = readShared(window.location.hash);
        // Someone who began typing before the words arrived keeps what they typed.
        if (link && !field.current?.value) { setDirection(link.from); setText(link.text); }
      })
      .catch(() => {
        if (!stop.signal.aborted) setLoad({ state: "failed" });
      });
    return () => stop.abort();
  }, [attempt, wanted]);

  useEffect(() => () => audio.current?.stop(), []);

  const result = useMemo(
    () => (load.state === "ready" ? load.translate(text, direction) : null),
    [load, text, direction],
  );

  const show = (value: string, language: Direction) => {
    setWanted(true);
    setText(value);
    setDirection(language);
    setChosen({});
    setOpened(null);
  };
  const type = useCallback((value: string) => {
    setText(value);
    setChosen({});
    setOpened(null);
    /* Urdu typed into the English box can only be Urdu, and the reverse. Brahui is
       written in both scripts, so that box is left alone. */
    setDirection((now) => {
      if (now === "en" && isArabicScript(value)) return "ur";
      if (now === "ur" && /[a-z]/i.test(value) && !isArabicScript(value)) return "en";
      return now;
    });
  }, []);
  const insert = (letter: string) => {
    const box = field.current;
    const [start, end] = [box?.selectionStart ?? text.length, box?.selectionEnd ?? text.length];
    const next = text.slice(0, start) + letter + text.slice(end);
    if (next.length > 400) return;
    type(next);
    requestAnimationFrame(() => { box?.focus(); box?.setSelectionRange(start + letter.length, start + letter.length); });
  };

  const play = (addresses: string[]) => {
    audio.current?.stop();
    document.dispatchEvent(new Event(SOUND_STARTS));
    audio.current = playSounds(addresses, (state) => setSound(state === "failed" || (state === "making" && addresses.some((address) => address.startsWith("/api/"))) ? state : ""));
  };

  const picks = result?.words.map((word, index) => word.matches[chosen[index] ?? 0]) ?? [];
  const found = picks.filter((pick): pick is Match => Boolean(pick));
  // Brahui typed under "Urdu to Brahui" is read as Brahui.
  const toBrahui = (result?.read ?? direction) !== "brh";
  const several = (result?.words.length ?? 0) > 1;

  const lines = result ? sentenceLines(result, picks, toBrahui) : [];
  const complete = lines.filter((item) => item.latin);
  /* What the box would hold the other way round. A word-by-word reading is no sentence to turn. */
  const turned = lines.length && lines.every((item) => item.script && (toBrahui || !item.byWord || !several)) ? lines.map((item) => item.script).join(" ").slice(0, 400) : "";
  const turn = () => show(turned, toBrahui ? "brh" : turned ? "ur" : from === "brh" ? "en" : from);
  const hasForm = several && found.some((pick) => pick.verb === "attested");
  const hasRule = several && toBrahui && found.some((pick) => pick.verb === "rule");
  const plainVerbs = several && toBrahui ? [...new Set(found.filter((pick) => pick.verb === "dictionary").map((pick) => easyLetters(pick.latin)))] : [];

  /* What would be kept: only a text that came out whole. */
  const now = useMemo<Kept | null>(() => {
    if (!result || !lines.length || lines.some((item) => !item.latin)) return null;
    return { text: text.trim(), from: direction, latin: lines.map((item) => item.latin).join(" "), script: lines.map((item) => item.script).join(" ").trim(), star: false };
    // `lines` is made anew on every render from these three.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, chosen, text, direction]);
  const same = (item: Kept) => item.text === now?.text && item.from === now?.from;
  const starred = kept.some((item) => item.star && same(item));

  /* Recent: what stood still for two seconds, so half-typed words are not kept. */
  useEffect(() => {
    if (!now) return;
    const wait = setTimeout(() => writeKept(addSaved(parseKept(readKept()), now)), 2000);
    return () => clearTimeout(wait);
  }, [now]);

  const star = (item: Kept) => writeKept(addSaved(parseKept(readKept()), item, true));
  const share = async () => {
    const url = sharedLink(window.location.href, { from: direction, text: text.trim() });
    try {
      if (navigator.share) await navigator.share({ title: "Brahui translation", url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch { /* Closed without sharing. */ }
  };

  /** Where Brahui is heard: its sound file, or else the voice, which says any sentence. */
  const soundOf = (latin: string) => (load.state === "ready" && load.sounds.has(asSaid(latin)) ? clipAddress(soundKey(asSaid(latin))) : voiceLetters(latin) ? voiceAddress(latin) : "");
  const brahui = !now ? [] : !toBrahui ? [result ? typedInLetters(result.words, picks) : ""] : load.state === "ready" && load.sounds.has(asSaid(now.latin)) ? [now.latin] : lines.map((item) => item.latin);
  const sounds = !several && found[0]?.audio ? [clipAddress(found[0].audio)] : brahui.map(soundOf);
  const canHear = sounds.length > 0 && sounds.every(Boolean);
  const openWord = opened === null ? undefined : result?.words[opened];

  return (
    <div className="space-y-3">
      {heading}
          <div className={`${CARD} overflow-hidden shadow-[var(--shadow-lift)]`}>
            <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-1 border-b border-[var(--outline-soft)] px-2 py-1.5 md:grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)] md:px-3">
              <div role="group" aria-label="Translate from" className="flex">
                {directions.map((item) => (
                  <button key={item.id} type="button" aria-pressed={item.id === direction} onClick={() => { show(item.id === direction ? text : "", item.id); field.current?.focus(); }} className={`${PILL} px-3 sm:px-4`}>{item.name}</button>
                ))}
              </div>
              <button type="button" onClick={turn} aria-label="Swap languages" title="Swap languages" className={ICON_BUTTON}><Icon name="swap" /></button>
              <p className="hidden pl-4 text-base font-semibold text-[var(--accent-700)] md:block">{toBrahui ? "Brahui" : "Urdu and English"}</p>
            </div>

            <div className="grid md:min-h-[clamp(14rem,calc(100svh-32rem),20rem)] md:grid-cols-2">
              <div className="flex min-w-0 flex-col">
                <label htmlFor={fieldId} className="sr-only">{current.name} text</label>
                <textarea
                  id={fieldId}
                  ref={field}
                  value={text}
                  maxLength={400}
                  spellCheck={false}
                  dir={text ? (isArabicScript(text) ? "rtl" : "ltr") : direction === "ur" ? "rtl" : "ltr"}
                  lang={direction}
                  placeholder={current.placeholder}
                  onFocus={() => setWanted(true)}
                  onChange={(event) => type(event.target.value)}
                  className={`min-h-32 w-full flex-1 resize-none border-0 bg-transparent px-4 pb-1 pt-4 text-[var(--ink-900)] placeholder:text-[var(--muted-foreground)] [outline-offset:-3px]! md:px-6 md:pt-5 ${isArabicScript(text) || (!text && direction === "ur") ? "text-2xl leading-[2]" : "text-2xl leading-9"}`}
                />
                {text ? null : (
                  <div role="group" aria-label="Try one" className="flex flex-wrap gap-2 px-4 pb-2 md:px-6">
                    {current.examples.map((example) => <button key={example} type="button" dir="auto" onClick={() => show(example, direction)} className={CHIP}>{example}</button>)}
                  </div>
                )}
                {letters ? (
                  <div role="group" aria-label="Brahui letters" className="flex flex-wrap gap-1.5 border-t border-[var(--outline-soft)] px-3 py-2 md:px-5">
                    {[...LETTERS.latin, ...LETTERS.script].map((letter) => (
                      <button key={letter} type="button" onClick={() => insert(letter)} className={`size-11 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-panel)] text-xl text-[var(--ink-900)] hover:border-[var(--accent-500)] ${FOCUS}`}>{letter}</button>
                    ))}
                  </div>
                ) : null}
                <div className="flex min-h-12 items-center gap-1 px-2 pb-1 text-sm tabular-nums text-[var(--muted-foreground)] md:px-4">
                  <button type="button" aria-pressed={letters} onClick={() => setLetters(!letters)} className={`${PILL} px-3 text-sm`}><Icon name="keys" />Brahui letters</button>
                  <span className="ml-auto pr-2"><span className="sr-only">Letters used: </span>{text.length} / 400</span>
                  {text ? <button type="button" onClick={() => { type(""); field.current?.focus(); }} aria-label="Clear the text" title="Clear the text" className={ICON_BUTTON}><Icon name="clear" /></button> : null}
                </div>
              </div>

              <div className="flex min-h-40 min-w-0 flex-col border-t border-[var(--outline-soft)] bg-[var(--surface-panel)] md:border-l md:border-t-0">
                <h2 className="sr-only">{toBrahui ? "Brahui" : "Urdu and English"}</h2>
                <div aria-live="polite" className="flex-1 py-4 pl-4 pr-2 md:pl-6 md:pr-3 md:pt-5">
                  {load.state === "failed" ? (
                    <div className="space-y-3 text-base text-[var(--ink-900)]">
                      <p>The word list did not load. Check your connection and try again.</p>
                      <Button type="button" size="sm" variant="secondary" onClick={() => { setLoad({ state: "loading" }); setAttempt((n) => n + 1); }}>Try again</Button>
                    </div>
                  ) : !text.trim() ? (
                    <p className="text-2xl leading-9 text-[var(--muted-foreground)]">Translation</p>
                  ) : !result ? (
                    <p className="text-base text-[var(--muted-foreground)]">Loading the word list…</p>
                  ) : (
                    <div className="space-y-4">
                      {result.read ? <p className="inline-block rounded-[var(--radius-sm)] bg-[var(--accent-50)] px-3 py-1.5 text-sm font-medium text-[var(--accent-700)]">This is Brahui, so here it is in Urdu and English</p> : null}
                      {!found.length ? (
                        <p className="text-base leading-7 text-[var(--ink-900)]">No match yet. Try a simpler word, or its singular form.</p>
                      ) : lines.map((item, index) => (
                        <div key={index} className={index ? "border-t border-[var(--outline-soft)] pt-4" : ""}>
                          {item.latin ? (
                            <>
                              {item.script ? <Line text={item.script} lang={toBrahui ? "brh" : "ur"} /> : null}
                              <Line text={toBrahui ? easyLetters(item.latin) : item.latin} lang={toBrahui ? "brh" : "en"} />
                              {!toBrahui && item.byWord && several ? <p className="mt-2 inline-block rounded-[var(--radius-sm)] bg-[var(--warning-surface)] px-3 py-1.5 text-sm font-medium text-[var(--warning-foreground)]">Word by word, not a whole sentence yet</p> : null}
                              {item.other ? (
                                <div className="mt-3 border-l-[3px] border-[var(--outline-soft)] pl-4">
                                  <p className="text-sm text-[var(--muted-foreground)]">{easyNote(item.other.note)}</p>
                                  <Line small text={`${item.other.script}${item.mark === "?" ? "؟" : item.mark ? "۔" : ""}`} lang="brh" />
                                  <Line small text={`${easyLetters(item.other.latin)}${item.mark}`} lang="brh" />
                                </div>
                              ) : null}
                            </>
                          ) : (
                            <p className="text-base leading-7 text-[var(--ink-900)]">{lines.length > 1 ? `Sentence ${index + 1}: n` : "N"}o whole translation, because only {item.known} of {item.words} words are known.</p>
                          )}
                        </div>
                      ))}
                      {result.missing.length ? (
                        <p className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
                          Not in the dictionary:
                          {result.missing.map((word) => <b key={word} dir="auto" className="rounded-lg border border-dashed border-[var(--outline-strong)] px-2.5 py-0.5 text-base font-medium text-[var(--ink-900)]">{word}</b>)}
                        </p>
                      ) : null}
                    </div>
                  )}
                  {sound ? <p className="mt-2 text-sm text-[var(--ink-900)]">{SOUND_NOTES[sound]}</p> : null}
                </div>
                {now ? (
                  <div className="flex min-h-12 items-center gap-1 px-2 pb-1 md:px-4">
                    {canHear ? <button type="button" onClick={() => play(sounds)} className={`ml-1 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent-700)] px-5 text-base font-semibold text-[var(--surface-card)] hover:opacity-90 ${FOCUS}`}><span aria-hidden="true" className="brahui-say" />Listen</button> : null}
                    <span role="status" className="ml-auto text-sm text-[var(--accent-700)]">{shared ? "Link copied" : ""}</span>
                    <button type="button" aria-pressed={starred} onClick={() => star(now)} aria-label="Save this translation" title="Save this translation" className={`${ICON_BUTTON} aria-pressed:text-[var(--accent-700)]`}><Icon name="star" filled={starred} /></button>
                    <button type="button" onClick={share} aria-label="Share this translation" title="Share this translation" className={ICON_BUTTON}><Icon name="share" /></button>
                  </div>
                ) : null}
              </div>
            </div>

            {several && complete.length ? (
              <p className="border-t border-[var(--outline-soft)] px-4 py-2.5 text-sm leading-6 text-[var(--muted-foreground)] md:px-6">
                {toBrahui
                  ? `${hasForm ? "Verb forms come from Brahui texts and a Brahui speaker. " : ""}${hasRule ? "Some verb forms are made with Brahui’s regular endings, because we have not found them in a text yet; the words below say which. " : ""}${plainVerbs.length ? `${plainVerbs.join(" and ")} ${plainVerbs.length > 1 ? "are" : "is"} in the dictionary form, because the form needed here is not known yet. ` : ""}Ask a speaker before you rely on a sentence.`
                  : lines.some((item) => item.byWord) ? "This is word by word. Word order is not changed." : "Put together from the words and checked by turning it back into Brahui. Ask a speaker before you rely on it."}
              </p>
            ) : null}
          </div>

          {result && found.length ? (
            several ? (
              <section aria-labelledby={`${fieldId}-words`} className={`${CARD} p-4 md:px-6`}>
                <h2 id={`${fieldId}-words`} className="text-base font-semibold text-[var(--ink-900)]">Word by word</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.words.map((word, index) => picks[index] ? (
                    <button key={index} type="button" aria-expanded={opened === index} aria-pressed={opened === index} onClick={() => setOpened(opened === index ? null : index)} className={`${CHIP} rounded-[var(--radius-sm)] px-3 py-1.5 text-left`}>
                      <span dir="auto" className="block text-sm text-[var(--muted-foreground)]">{toBrahui ? word.source : picks[index]!.english.split(/[;,]/)[0]}</span>
                      <b lang="brh" className="block font-semibold">{easyLetters(picks[index]!.latin)}</b>
                    </button>
                  ) : null)}
                </div>
                {openWord && picks[opened!] ? (
                  <div className="mt-3 grid gap-4 border-t border-[var(--outline-soft)] pt-4 md:grid-cols-2 md:gap-8">
                    <div><Word match={picks[opened!]!} play={play} /></div>
                    {openWord.matches.length > 1 ? (
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--muted-foreground)]">Other meanings or words</h3>
                        <ul className="divide-y divide-[var(--outline-soft)]">
                          {openWord.matches.slice(0, 4).map((other, choice) => choice === (chosen[opened!] ?? 0) ? null : (
                            <li key={`${other.id}-${other.latin}-${choice}`} className="flex items-start gap-2 py-3">
                              <div className="min-w-0 flex-1"><Word match={other} play={play} /></div>
                              <Button type="button" size="sm" variant="secondary" onClick={() => setChosen((picked) => ({ ...picked, [opened!]: choice }))} aria-label={`Use ${easyLetters(other.latin)} for ${openWord.source}`}>Use</Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : <p className="mt-3 text-sm text-[var(--muted-foreground)]">Choose a word to hear it, or to pick another meaning.</p>}
              </section>
            ) : (
              <section aria-labelledby={`${fieldId}-words`} className={`${CARD} p-4 md:px-6`}>
                <h2 id={`${fieldId}-words`} className="text-base font-semibold text-[var(--ink-900)]">Meanings</h2>
                <ul className="grid gap-x-8 md:grid-cols-2">
                  {result.words[0].matches.slice(0, 6).map((match, index) => <li key={`${match.id}-${match.latin}-${index}`} className="border-t border-[var(--outline-soft)] py-3 first:border-t-0 md:[&:nth-child(2)]:border-t-0"><Word match={match} play={play} /></li>)}
                </ul>
                <BrahuiOtherLanguages matches={result.words[0].matches} />
              </section>
            )
          ) : null}

          {result && found.length && result.phrases.length ? (
            <details className={`${CARD} group`}>
              <summary className={`flex min-h-12 cursor-pointer items-center px-4 text-base font-semibold text-[var(--ink-900)] md:px-6 ${FOCUS}`}>Example sentences from Brahui texts ({result.phrases.length})</summary>
              <ul className="divide-y divide-[var(--outline-soft)] border-t border-[var(--outline-soft)]">
                {result.phrases.map(([english, latin, script]) => (
                  <li key={latin} className="px-4 py-3 text-base leading-7 md:px-6">
                    <p lang="brh" dir="rtl" className="text-xl leading-10 text-[var(--ink-900)]">{script}</p>
                    <p lang="brh" className="flex items-center gap-1 font-semibold text-[var(--ink-900)]">
                      {soundOf(latin) ? <button type="button" onClick={() => play([soundOf(latin)])} aria-label={`Listen to ${easyLetters(latin)}`} title="Listen" className={`${ICON_BUTTON} -ml-2.5`}><Icon name="play" /></button> : null}
                      {easyLetters(latin)}
                    </p>
                    <p className="text-[var(--muted-foreground)]">{english}</p>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
      {kept.length ? (
        <section aria-label="Saved and recent translations" className={`${CARD} px-4 py-2 md:px-6`}>
          {([["Saved", kept.filter((item) => item.star)], ["Recent", kept.filter((item) => !item.star).slice(0, 6)]] as const).map(([name, items]) => items.length ? (
            <section key={name} className="pb-3">
              <h2 className="pt-2 text-sm font-semibold text-[var(--muted-foreground)]">{name}</h2>
              <KeptList items={items} open={(item) => { show(item.text, item.from); window.scrollTo({ top: 0, behavior: "smooth" }); }} star={star} play={(latin) => play([soundOf(latin)])} />
            </section>
          ) : null)}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--outline-soft)] pt-3 text-sm text-[var(--muted-foreground)]">
            Kept in this browser only.
            {kept.some((item) => !item.star) ? <Button type="button" size="sm" variant="secondary" onClick={() => writeKept(kept.filter((item) => item.star))}>Clear recent</Button> : null}
          </div>
        </section>
      ) : null}

      <section aria-labelledby={`${fieldId}-phrases`} className={`${CARD} overflow-hidden`}>
        <h2 id={`${fieldId}-phrases`} className="px-4 pt-4 text-xl font-bold tracking-[-0.02em] text-[var(--ink-900)] sm:text-2xl md:px-6">Everyday phrases</h2>
        <div role="group" aria-label="Kind of phrase" className="flex gap-2 overflow-x-auto border-b border-[var(--outline-soft)] p-3 md:flex-wrap md:px-6">
          {phrases.map((item, index) => <button key={item.id} type="button" aria-pressed={index === group} onClick={() => setGroup(index)} className={`${CHIP} shrink-0`}>{item.title}</button>)}
        </div>
        {sound === "failed" ? <p role="status" className="px-4 pt-3 text-base text-[var(--ink-900)] md:px-6">{SOUND_NOTES.failed}</p> : null}
        <ul className="grid md:grid-cols-2">
          {phrases[group].rows.map((row) => (
            <li key={row.english} className="flex items-center border-b border-[var(--outline-soft)]">
              {row.audio ? <button type="button" data-say={row.audio} aria-label={`Listen to ${easyLetters(row.brahui[0][0])}`} title="Listen" className="ml-2 shrink-0 md:ml-4" /> : null}
              <button type="button" onClick={() => { show(row.typed, "en"); field.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] gap-x-4 px-4 py-3 text-left hover:bg-[var(--accent-50)] md:px-6 ${FOCUS}`}>
                <b lang="brh" className="text-lg font-semibold text-[var(--ink-900)]">{easyLetters(row.brahui[0][0])}</b>
                <span lang="brh" dir="rtl" className="text-xl leading-9 text-[var(--ink-900)]">{row.brahui[0][1]}</span>
                <span className="text-base text-[var(--muted-foreground)]">{row.english}</span>
                <span lang="ur" dir="rtl" className="text-base text-[var(--muted-foreground)]">{row.urdu}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <BrahuiRowSounds />
    </div>
  );
}

function KeptList({ items, open, star, play }: { items: Kept[]; open: (item: Kept) => void; star: (item: Kept) => void; play: (latin: string) => void }) {
  return (
    <ul className="divide-y divide-[var(--outline-soft)]">
      {items.map((item) => (
        <li key={`${item.from}-${item.text}`} className="flex items-center gap-2 py-1">
          <button type="button" onClick={() => open(item)} className={`min-h-11 min-w-0 flex-1 rounded-[var(--radius-sm)] py-1.5 text-left hover:text-[var(--accent-700)] ${FOCUS}`}>
            <span dir="auto" className="block truncate text-sm text-[var(--muted-foreground)]">{item.text}</span>
            <span className="block truncate text-base font-semibold">{item.from === "brh" ? item.latin : easyLetters(item.latin)}</span>
          </button>
          {item.from !== "brh" && voiceLetters(item.latin) ? <button type="button" onClick={() => play(item.latin)} aria-label={`Listen to ${easyLetters(item.latin)}`} title="Listen" className={ICON_BUTTON}><Icon name="play" /></button> : null}
          <button type="button" aria-pressed={item.star} onClick={() => star(item)} aria-label={item.star ? `Stop saving ${item.text}` : `Save ${item.text}`} className={`${ICON_BUTTON} aria-pressed:text-[var(--accent-700)]`}><Icon name="star" filled={item.star} /></button>
        </li>
      ))}
    </ul>
  );
}

function Word({ match, play }: { match: Match; play: (addresses: string[]) => void }) {
  const address = match.audio ? clipAddress(match.audio) : match.latin !== match.script && voiceLetters(match.latin) ? voiceAddress(match.latin) : "";
  return (
    <>
      <div className="flex items-center gap-2">
        {address ? <button type="button" onClick={() => play([address])} aria-label={`Listen to ${easyLetters(match.latin)}`} title="Listen" className={`${ICON_BUTTON} -my-1.5 -ml-2.5`}><Icon name="play" /></button> : null}
        {match.latin === match.script ? null : <b lang="brh" className="min-w-0 break-words text-lg font-semibold text-[var(--ink-900)]">{easyLetters(match.latin)}</b>}
        <span lang="brh" dir="rtl" className="ml-auto text-xl leading-9 text-[var(--ink-900)]">{match.script}</span>
      </div>
      <p className="break-words text-base leading-7 text-[var(--ink-900)]">{match.english}{match.urdu ? <> · <span lang="ur" dir="rtl">{match.urdu}</span></> : null}</p>
      {match.latin !== match.script && !/ /.test(match.latin) ? <Link prefetch={false} href={`/tools/dictionary/brahui-dictionary?q=${encodeURIComponent(easyLetters(match.latin))}`} className="inline-block py-1 text-sm font-semibold text-[var(--accent-700)] underline underline-offset-2">In the dictionary</Link> : null}
      {match.note || match.borrowedFrom ? <p className="text-sm leading-6 text-[var(--muted-foreground)]">{[match.note && easyNote(match.note), match.borrowedFrom && `Borrowed from ${match.borrowedFrom}`].filter(Boolean).join(". ")}</p> : null}
    </>
  );
}
