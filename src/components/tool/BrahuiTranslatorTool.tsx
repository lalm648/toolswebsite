"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import BrahuiOtherLanguages from "@/components/tool/BrahuiOtherLanguages";
import { Button } from "@/components/ui/button";
import { sentenceLines } from "@/lib/tools/brahui-sentences";
import {
  createTranslator,
  isArabicScript,
  type Direction,
  type Match,
  type TranslatorData,
} from "@/lib/tools/brahui-translate";

const WORDS_URL = "/tools/dictionary/brahui-translator/words.json";

const directions: Array<{ id: Direction; name: string; into: string; placeholder: string; examples: string[] }> = [
  { id: "en", name: "English", into: "Brahui", placeholder: "Type a word or a sentence", examples: ["where is your house", "who did you come with", "I was not ill"] },
  { id: "ur", name: "Urdu", into: "Brahui", placeholder: "اردو لفظ یا جملہ لکھیں", examples: ["آپ کا نام کیا ہے", "میں گھر جا رہا ہوں", "ان کے لیے"] },
  { id: "brh", name: "Brahui", into: "Urdu and English", placeholder: "Brahui, in Latin or Urdu letters", examples: ["kaná ílum", "ná pin ant e", "نا ارا اراڑیک اے"] },
];

const ICONS = {
  swap: "M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4",
  clear: "M6 6l12 12M18 6 6 18",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  done: "m5 13 4 4L19 7",
  play: "M4 10v4h4l5 4V6l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11",
};
const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"><path d={ICONS[name]} /></svg>
);
const FOCUS = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]";
const ICON_BUTTON = `inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-[var(--muted-foreground)] transition-colors hover:text-[var(--accent-700)] disabled:opacity-40 disabled:hover:text-[var(--muted-foreground)] ${FOCUS}`;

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

type Load = { state: "loading" } | { state: "failed" } | { state: "ready"; translate: ReturnType<typeof createTranslator> };

export default function BrahuiTranslatorTool() {
  const [direction, setDirection] = useState<Direction>("en");
  const [text, setText] = useState("");
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [soundError, setSoundError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const fieldId = useId();
  const current = directions.find((item) => item.id === direction)!;

  useEffect(() => {
    const stop = new AbortController();
    fetch(WORDS_URL, { signal: stop.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<TranslatorData>;
      })
      .then((data) => setLoad({ state: "ready", translate: createTranslator(data) }))
      .catch(() => {
        if (!stop.signal.aborted) setLoad({ state: "failed" });
      });
    return () => stop.abort();
  }, [attempt]);

  useEffect(() => () => audio.current?.pause(), []);

  const result = useMemo(
    () => (load.state === "ready" ? load.translate(text, direction) : null),
    [load, text, direction],
  );

  const type = useCallback((value: string) => {
    setText(value);
    setChosen({});
    /* Urdu typed into the English box can only be Urdu, and the reverse. Brahui is
       written in both scripts, so that box is left alone. */
    setDirection((now) => {
      if (now === "en" && isArabicScript(value)) return "ur";
      if (now === "ur" && /[a-z]/i.test(value) && !isArabicScript(value)) return "en";
      return now;
    });
  }, []);

  const play = (key: string) => {
    audio.current?.pause();
    setSoundError(false);
    const clip = new Audio(`/brahui/audio/${key}.m4a`);
    audio.current = clip;
    clip.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setSoundError(true);
    });
  };

  const picks = result?.words.map((word, index) => word.matches[chosen[index] ?? 0]) ?? [];
  const found = picks.filter((pick): pick is Match => Boolean(pick));
  // Brahui typed under "Urdu to Brahui" is read as Brahui.
  const toBrahui = (result?.read ?? direction) !== "brh";
  const several = (result?.words.length ?? 0) > 1;
  const long = (result?.words.length ?? 0) > 12;

  const lines = result ? sentenceLines(result, picks, toBrahui) : [];
  const complete = lines.filter((item) => item.latin);
  /* What the box would hold the other way round. A word-by-word reading is no sentence to turn. */
  const turned = lines.length && lines.every((item) => item.script && (toBrahui || !item.byWord || several === false)) ? lines.map((item) => item.script).join(" ").slice(0, 400) : "";
  const turn = () => { setDirection(toBrahui ? "brh" : "ur"); setText(turned); setChosen({}); };
  const hasForm = several && found.some((pick) => pick.verb === "attested");
  const hasRule = several && toBrahui && found.some((pick) => pick.verb === "rule");
  const plainVerbs = several && toBrahui ? [...new Set(found.filter((pick) => pick.verb === "dictionary").map((pick) => pick.latin))] : [];

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] shadow-[var(--shadow-soft)]">
        <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2 border-b border-[var(--outline-soft)] p-2 md:grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)] md:px-4 md:py-3">
          <div role="group" aria-label="Translate from" className="flex gap-1">
            {directions.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === direction}
                onClick={() => { setDirection(item.id); setText(""); setChosen({}); }}
                className={`min-h-11 rounded-[var(--radius-sm)] border-b-2 border-transparent px-3 text-base font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--ink-900)] sm:px-4 aria-pressed:border-[var(--accent-500)] aria-pressed:bg-[var(--accent-50)] aria-pressed:text-[var(--accent-700)] ${FOCUS}`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <button type="button" onClick={turn} disabled={!turned} aria-label="Turn the translation round" title="Turn the translation round" className={`${ICON_BUTTON} border border-[var(--outline-soft)]`}><Icon name="swap" /></button>
          <p className="hidden pl-3 text-base font-semibold text-[var(--ink-900)] md:block">{toBrahui ? "Brahui" : "Urdu and English"}</p>
        </div>

        <div className="grid md:grid-cols-2">
          <div className="flex flex-col md:min-h-72">
            <label htmlFor={fieldId} className="sr-only">{current.name} text</label>
            <textarea
              id={fieldId}
              value={text}
              maxLength={400}
              spellCheck={false}
              dir={text ? (isArabicScript(text) ? "rtl" : "ltr") : direction === "ur" ? "rtl" : "ltr"}
              lang={direction}
              placeholder={current.placeholder}
              onChange={(event) => type(event.target.value)}
              className={`min-h-32 w-full flex-1 resize-none border-0 bg-transparent px-4 pb-1 pt-4 text-[var(--ink-900)] placeholder:text-[var(--muted-foreground)] [outline-offset:-3px]!  md:px-6 md:pt-5 ${isArabicScript(text) || (!text && direction === "ur") ? "text-2xl leading-[2]" : "text-2xl leading-9"}`}
            />
            <div className="flex min-h-12 items-center justify-between pb-1 pl-4 pr-2 text-sm tabular-nums text-[var(--muted-foreground)] md:pl-6">
              <span>{text.length} of 400 letters</span>
              {text ? <button type="button" onClick={() => type("")} aria-label="Clear the text" title="Clear the text" className={ICON_BUTTON}><Icon name="clear" /></button> : null}
            </div>
          </div>

          <div className="min-h-44 border-t border-[var(--outline-soft)] bg-[var(--surface-panel)] py-4 pl-4 pr-2 md:border-l md:border-t-0 md:pl-6 md:pr-3">
            <h2 className="sr-only">{toBrahui ? "Brahui" : "Urdu and English"}</h2>
            <div aria-live="polite">
              {load.state === "failed" ? (
                <div className="space-y-3 text-base text-[var(--ink-900)]">
                  <p>The word list did not load. Check your connection and try again.</p>
                  <Button type="button" size="sm" variant="secondary" onClick={() => { setLoad({ state: "loading" }); setAttempt((n) => n + 1); }}>Try again</Button>
                </div>
              ) : !text.trim() ? (
                <>
                  <p className="text-base leading-7 text-[var(--muted-foreground)]">The translation appears here as you type. Or try one:</p>
                  <div className="mt-3 flex flex-col items-start gap-2">
                    {current.examples.map((example) => (
                      <button
                        key={example}
                        type="button"
                        dir="auto"
                        onClick={() => { setText(example); setChosen({}); }}
                        className={`min-h-11 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-card)] px-4 text-base text-[var(--ink-900)] transition-colors hover:border-[var(--accent-500)] hover:text-[var(--accent-700)] ${FOCUS}`}
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </>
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
                          <Line text={item.latin} lang={toBrahui ? "brh" : "en"} />
                          {!toBrahui && item.byWord && several ? <p className="mt-2 inline-block rounded-[var(--radius-sm)] bg-[var(--warning-surface)] px-3 py-1.5 text-sm font-medium text-[var(--warning-foreground)]">Word by word, not a whole sentence yet</p> : null}
                          {item.other ? (
                            <div className="mt-3 border-l-[3px] border-[var(--outline-soft)] pl-4">
                              <p className="text-sm text-[var(--muted-foreground)]">{item.other.note}</p>
                              <Line small text={`${item.other.script}${item.mark === "?" ? "؟" : item.mark ? "۔" : ""}`} lang="brh" />
                              <Line small text={`${item.other.latin}${item.mark}`} lang="brh" />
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
              {soundError ? <p className="mt-2 text-sm text-[var(--ink-900)]">That recording did not play. Check your connection and try again.</p> : null}
            </div>
          </div>
        </div>

        {several && complete.length ? (
          <p className="border-t border-[var(--outline-soft)] px-4 py-3 text-sm leading-6 text-[var(--muted-foreground)] md:px-6">
            {toBrahui
              ? `${hasForm ? "Verb forms come from Brahui texts and a Brahui speaker. " : ""}${hasRule ? "Some verb forms are made with Brahui’s regular endings, because we have not found them in a text yet; the words below say which. " : ""}${plainVerbs.length ? `${plainVerbs.join(" and ")} ${plainVerbs.length > 1 ? "are" : "is"} in the dictionary form, because the form needed here is not known yet. ` : ""}Ask a speaker before you rely on a sentence.`
              : lines.some((item) => item.byWord) ? "This is word by word. Word order is not changed." : "Put together from the words and checked by turning it back into Brahui. Ask a speaker before you rely on it."}
          </p>
        ) : null}
      </div>

      {result && found.length ? (
        <section aria-labelledby={`${fieldId}-words`}>
          <h2 id={`${fieldId}-words`} className="mb-3 text-lg font-bold text-[var(--ink-900)]">{several ? "Word by word" : "Meanings"}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {result.words.flatMap((word, index) => {
              const shown = word.matches.slice(0, several ? 4 : 6);
              const at = several ? chosen[index] ?? 0 : -1;
              // One word asked for shows every meaning as a card; in a sentence each word is a card.
              return (several ? shown.slice(at, at + 1) : shown).map((match, option) => (
                <li key={`${index}-${match.id}-${match.latin}-${option}`} className="flex min-w-0 flex-col gap-1 rounded-[var(--radius-md)] border border-[var(--outline-soft)] bg-[var(--surface-card)] p-4">
                  {several && toBrahui ? <p dir="auto" className="text-left text-sm text-[var(--muted-foreground)]">{word.source}</p> : null}
                  <Word match={match} play={play} />
                  {several && !long && shown.length > 1 ? (
                    <details className="mt-auto text-sm">
                      <summary className={`flex min-h-11 cursor-pointer items-center font-semibold text-[var(--accent-700)] ${FOCUS}`}>{shown.length - 1} other {shown.length > 2 ? "meanings or words" : "meaning or word"}</summary>
                      <ul>
                        {shown.map((other, choice) => choice === at ? null : (
                          <li key={`${other.id}-${other.latin}-${choice}`} className="flex items-start gap-2 border-t border-[var(--outline-soft)] py-3">
                            <div className="min-w-0 flex-1"><Word match={other} play={play} /></div>
                            <Button type="button" size="sm" variant="secondary" onClick={() => setChosen((now) => ({ ...now, [index]: choice }))} aria-label={`Use ${other.latin} for ${word.source}`}>Use</Button>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </li>
              ));
            })}
          </ul>
          {result.words.length === 1 ? <div className="mt-6"><BrahuiOtherLanguages matches={result.words[0].matches} /></div> : null}
        </section>
      ) : null}

      {result && found.length && result.phrases.length ? (
        <section aria-labelledby={`${fieldId}-texts`}>
          <h2 id={`${fieldId}-texts`} className="mb-3 text-lg font-bold text-[var(--ink-900)]">From Brahui texts</h2>
          <ul className="divide-y divide-[var(--outline-soft)] rounded-[var(--radius-md)] border border-[var(--outline-soft)] bg-[var(--surface-card)]">
            {result.phrases.map(([english, latin, script]) => (
              <li key={latin} className="px-4 py-4 text-base leading-7 md:px-6">
                <p lang="brh" dir="rtl" className="text-xl leading-10 text-[var(--ink-900)]">{script}</p>
                <p lang="brh" className="font-semibold text-[var(--ink-900)]">{latin}</p>
                <p className="text-[var(--muted-foreground)]">{english}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function Word({ match, play }: { match: Match; play: (key: string) => void }) {
  return (
    <>
      <div className="flex items-center gap-2">
        {match.audio ? <button type="button" onClick={() => play(match.audio)} aria-label={`Listen to ${match.latin}`} title="Listen" className={`${ICON_BUTTON} -my-1.5 -ml-2.5`}><Icon name="play" /></button> : null}
        {match.latin === match.script ? null : <b lang="brh" className="min-w-0 break-words text-lg font-semibold text-[var(--ink-900)]">{match.latin}</b>}
        <span lang="brh" dir="rtl" className="ml-auto text-xl leading-9 text-[var(--ink-900)]">{match.script}</span>
      </div>
      <p className="break-words text-base leading-7 text-[var(--ink-900)]">{match.english}{match.urdu ? <> · <span lang="ur" dir="rtl">{match.urdu}</span></> : null}</p>
      {match.note || match.borrowedFrom ? <p className="text-sm leading-6 text-[var(--muted-foreground)]">{[match.note, match.borrowedFrom && `Borrowed from ${match.borrowedFrom}`].filter(Boolean).join(". ")}</p> : null}
    </>
  );
}
