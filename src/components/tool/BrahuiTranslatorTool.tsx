"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import BrahuiOtherLanguages from "@/components/tool/BrahuiOtherLanguages";
import CopyButton from "@/components/tool/CopyButton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  createTranslator,
  isArabicScript,
  type Direction,
  type Match, type WordResult,
  type TranslatorData,
} from "@/lib/tools/brahui-translate";

const WORDS_URL = "/tools/dictionary/brahui-translator/words.json";

const directions: Array<{ id: Direction; label: string; field: string; placeholder: string; examples: string[] }> = [
  { id: "en", label: "English to Brahui", field: "English", placeholder: "Type a word or a short sentence", examples: ["water", "my brother", "where is your house"] },
  { id: "ur", label: "Urdu to Brahui", field: "Urdu", placeholder: "اردو لفظ یا جملہ لکھیں", examples: ["پانی", "میرا بھائی", "آپ کا نام کیا ہے"] },
  { id: "brh", label: "Brahui to English and Urdu", field: "Brahui", placeholder: "Type Brahui in Latin or Urdu letters", examples: ["dír", "kaná ílum", "خلق"] },
];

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
  const toBrahui = direction !== "brh";
  const several = (result?.words.length ?? 0) > 1;
  const long = (result?.words.length ?? 0) > 12;

  /* A sentence is shown only when every word in it was found. With gaps it would be
     Urdu and Brahui mixed on one line, which reads like a translation and is not one. */
  const sentences: Array<{ words: number; known: Match[]; mark: string; other?: WordResult["other"] }> = [];
  result?.words.forEach((word, index) => {
    if (index === 0 || result.words[index - 1].stop !== undefined) sentences.push({ words: 0, known: [], mark: "", other: word.other });
    const now = sentences[sentences.length - 1];
    now.words++;
    if (picks[index]) now.known.push(picks[index]!);
    if (word.stop) now.mark = word.stop;
  });
  const lines = sentences.map(({ words, known, mark, other }) => {
    const whole = words === known.length;
    const script = whole && toBrahui && known.every((pick) => pick.script);
    return {
      words, known: known.length, mark, other: whole ? other : undefined,
      latin: whole ? known.map((pick) => (toBrahui ? pick.latin : pick.english.split(/[;,]/)[0])).join(" ") + mark : "",
      script: script ? known.map((pick) => pick.script).join(" ") + (mark === "?" ? "؟" : mark ? "۔" : "") : "",
    };
  });
  const complete = lines.filter((item) => item.latin);
  const hasForm = several && found.some((pick) => pick.verb === "attested");
  const hasRule = several && toBrahui && found.some((pick) => pick.verb === "rule");
  const plainVerbs = several && toBrahui ? [...new Set(found.filter((pick) => pick.verb === "dictionary").map((pick) => pick.latin))] : [];
  const copy = complete.map((item) => [item.latin, item.script].filter(Boolean).join("\n")).join("\n");

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--outline-soft)] bg-[var(--surface-card)] shadow-[var(--shadow-soft)]">
      <div role="group" aria-label="Translation direction" className="flex flex-wrap gap-2 border-b border-[var(--outline-soft)] bg-[var(--surface-panel)] p-3 sm:px-5">
        {directions.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === direction}
            onClick={() => { setDirection(item.id); setText(""); setChosen({}); }}
            className="min-h-11 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-raised)] px-3.5 text-sm font-semibold text-[var(--ink-900)] transition-colors hover:border-[var(--accent-300)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)] aria-pressed:border-[var(--accent-500)] aria-pressed:bg-[var(--accent-50)] aria-pressed:text-[var(--accent-700)]"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="p-4 sm:p-5">
          <div className="flex min-h-10 items-center justify-between gap-3">
            <label htmlFor={fieldId} className="text-sm font-semibold text-[var(--ink-900)]">{current.field}</label>
            {text ? <Button type="button" size="sm" variant="ghost" onClick={() => type("")}>Clear</Button> : null}
          </div>
          <Textarea
            id={fieldId}
            value={text}
            maxLength={400}
            dir="auto"
            lang={direction === "en" ? "en" : direction === "ur" ? "ur" : "brh"}
            placeholder={current.placeholder}
            onChange={(event) => type(event.target.value)}
            className="mt-1 min-h-32 text-lg leading-8"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
            <span>Try</span>
            {current.examples.map((example) => (
              <button
                key={example}
                type="button"
                dir="auto"
                onClick={() => { setText(example); setChosen({}); }}
                className="min-h-10 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] px-3 text-[var(--ink-900)] hover:border-[var(--accent-300)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--outline-soft)] bg-[var(--surface-panel)] p-4 sm:p-5 lg:border-l lg:border-t-0">
          <div className="flex min-h-10 items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-[var(--ink-900)]">{toBrahui ? "Brahui" : "English and Urdu"}</h2>
            {copy ? <CopyButton value={copy} label="Copy" /> : null}
          </div>
          <div aria-live="polite">
            {load.state === "failed" ? (
              <div className="space-y-3 text-sm text-[var(--ink-900)]">
                <p>The word list did not load. Check your connection and try again.</p>
                <Button type="button" size="sm" variant="secondary" onClick={() => { setLoad({ state: "loading" }); setAttempt((n) => n + 1); }}>Try again</Button>
              </div>
            ) : !text.trim() ? (
              <p className="text-base leading-7 text-[var(--muted-foreground)]">The translation appears here as you type.</p>
            ) : !result ? (
              <p className="text-base text-[var(--muted-foreground)]">Loading the word list…</p>
            ) : (
              <>
                {!found.length ? (
                  <p className="text-base leading-7 text-[var(--ink-900)]">No match yet. Try a simpler word, or its singular form.</p>
                ) : (
                  <div className="space-y-4">
                    {lines.map((item, index) => item.latin ? (
                      <div key={index}>
                        <p lang={toBrahui ? "brh" : "en"} className="break-words text-2xl font-semibold leading-9 text-[var(--ink-900)]">{item.latin}</p>
                        {item.script ? <p lang="brh" dir="rtl" className="mt-1 break-words text-2xl leading-10 text-[var(--ink-900)]">{item.script}</p> : null}
                        {item.other ? (
                          <div className="mt-3 border-t border-[var(--outline-soft)] pt-3">
                            <p className="text-sm text-[var(--muted-foreground)]">Or, {item.other.note.charAt(0).toLowerCase() + item.other.note.slice(1)}</p>
                            <p lang="brh" className="break-words text-lg font-semibold leading-8 text-[var(--ink-900)]">{item.other.latin}{item.mark}</p>
                            <p lang="brh" dir="rtl" className="break-words text-xl leading-9 text-[var(--ink-900)]">{item.other.script}{item.mark === "?" ? "؟" : item.mark ? "۔" : ""}</p>
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <p key={index} className="text-base leading-7 text-[var(--ink-900)]">
                        {lines.length > 1 ? `Sentence ${index + 1}: ` : ""}no translation, because only {item.known} of {item.words} words are in the dictionary.
                      </p>
                    ))}
                    {several && complete.length ? (
                      <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                        {toBrahui
                          ? `Ownership and “is” are placed as Brahui does it. ${hasForm ? "Verb forms come from Brahui texts and a Brahui speaker. " : ""}${hasRule ? "Some verb forms are made with Brahui’s regular endings, because we have not found them in a text yet; open the word to see which. " : ""}${plainVerbs.length ? `${plainVerbs.join(" and ")} ${plainVerbs.length > 1 ? "are" : "is"} in the dictionary form, because the form needed here is not known yet. ` : ""}${direction === "ur" ? "Words keep their Urdu order" : "The verb goes last, and other words mostly keep their English order"}, so ask a speaker before you rely on a sentence.`
                          : "This is word by word. Word order is not changed."}
                      </p>
                    ) : null}
                    {result.missing.length ? (
                      <p className="text-sm leading-6 text-[var(--ink-900)]">Not in the dictionary: <span dir="auto">{result.missing.join(isArabicScript(result.missing.join("")) ? "، " : ", ")}</span></p>
                    ) : null}
                  </div>
                )}
              </>
            )}
            {soundError ? <p className="mt-2 text-sm text-[var(--ink-900)]">That recording did not play. Check your connection and try again.</p> : null}
          </div>
        </div>
      </div>

      {result && found.length ? (
        <div className="space-y-6 border-t border-[var(--outline-soft)] p-4 sm:p-5">
          <ul className="space-y-5">
            {result.words.map((word, index) => word.matches.length ? (
              <li key={`${index}-${word.source}`}>
                {several ? <p dir="auto" className="mb-2 text-sm font-semibold text-[var(--muted-foreground)]">{word.source}</p> : null}
                <ul className="grid gap-2 sm:grid-cols-2">
                  {word.matches.slice(0, long ? 1 : several ? 4 : 6).map((match, option) => (
                    <li key={`${match.id}-${match.latin}-${option}`} className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--outline-soft)] bg-[var(--surface-raised)] p-3">
                      <div className="min-w-0 flex-1">
                        <p lang="brh" className="flex flex-wrap items-baseline gap-x-3 text-lg font-semibold text-[var(--ink-900)]">
                          <span>{match.latin}</span><span dir="rtl" className="text-xl font-normal">{match.script}</span>
                        </p>
                        <p className="text-sm leading-6 text-[var(--ink-900)]">
                          {match.english}{match.urdu ? <> · <span lang="ur" dir="rtl">{match.urdu}</span></> : null}
                        </p>
                        {match.note || match.borrowedFrom ? (
                          <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                            {[match.note, match.borrowedFrom && `Borrowed from ${match.borrowedFrom}`].filter(Boolean).join(". ")}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        {match.audio ? <Button type="button" size="sm" variant="secondary" onClick={() => play(match.audio)} aria-label={`Play ${match.latin}`}>Play</Button> : null}
                        {several && !long && word.matches.length > 1 ? (
                          <Button type="button" size="sm" variant="ghost" aria-pressed={(chosen[index] ?? 0) === option} disabled={(chosen[index] ?? 0) === option} onClick={() => setChosen((now) => ({ ...now, [index]: option }))} aria-label={`Use ${match.latin} for ${word.source}`}>
                            {(chosen[index] ?? 0) === option ? "In use" : "Use"}
                          </Button>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            ) : null)}
          </ul>
          {result.words.length === 1 ? <BrahuiOtherLanguages matches={result.words[0].matches} /> : null}
          {result.phrases.length ? (
            <section aria-label="Published sentences">
              <h2 className="text-base font-semibold text-[var(--ink-900)]">In real sentences</h2>
              <ul className="mt-2 divide-y divide-[var(--outline-soft)]">
                {result.phrases.map(([english, latin, script]) => (
                  <li key={latin} className="py-3 text-base leading-7 text-[var(--ink-900)]">
                    <p lang="brh" className="font-semibold">{latin}</p>
                    <p lang="brh" dir="rtl" className="text-lg leading-9">{script}</p>
                    <p className="text-[var(--muted-foreground)]">{english}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
