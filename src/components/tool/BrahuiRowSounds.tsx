"use client";

/*
  The sound of every play button on a Brahui page: an empty <button data-say="clip">.

  Only the sounds of the words on the screen are fetched, once the page has loaded and stands still, so a tap
  is heard at once and a list of hundreds costs nothing until it is scrolled to. "Read the words on the screen"
  plays them one after another.
*/
import { useEffect, useRef, useState } from "react";
import { clipAddress } from "@/lib/tools/brahui-sound";

const KEEP = 160;
/** Said by a player as it starts, so that two never speak together. */
export const SOUND_STARTS = "brahui-sound";

export default function BrahuiRowSounds() {
  const [failed, setFailed] = useState(false);
  const [reading, setReading] = useState(false);
  const [several, setSeveral] = useState(false);
  const read = useRef<() => void>(() => {});

  useEffect(() => {
    const shown = new Set<HTMLElement>();
    const ready = new Map<string, string>();
    const asked = new Set<string>();
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const player = new Audio();
    let turn = 0;
    let marked: HTMLElement | null = null;
    let quiet: ReturnType<typeof setTimeout> | undefined;

    const fetchShown = () => {
      if (saving || document.readyState !== "complete") return;
      for (const button of shown) {
        const key = button.dataset.say!;
        if (asked.has(key)) continue;
        asked.add(key);
        fetch(clipAddress(key)).then((answer) => (answer.ok ? answer.blob() : Promise.reject(new Error(String(answer.status))))).then((sound) => {
          ready.set(key, URL.createObjectURL(sound));
          if (ready.size > KEEP) { const [old, address] = ready.entries().next().value!; URL.revokeObjectURL(address); ready.delete(old); asked.delete(old); }
        }).catch(() => asked.delete(key));
      }
    };
    const settle = () => { clearTimeout(quiet); quiet = setTimeout(() => { setSeveral(shown.size > 2); fetchShown(); }, 250); };
    const seen = new IntersectionObserver((changes) => {
      for (const { target, isIntersecting } of changes) if (isIntersecting) shown.add(target as HTMLElement); else shown.delete(target as HTMLElement);
      settle();
    }, { threshold: 0.6 });
    const watched = new Set<HTMLElement>();
    const watch = () => {
      for (const button of watched) if (!button.isConnected) { seen.unobserve(button); watched.delete(button); shown.delete(button); }
      for (const button of document.querySelectorAll<HTMLElement>("button[data-say]")) if (!watched.has(button)) { watched.add(button); seen.observe(button); }
      settle();
    };
    let waiting = 0;
    const changed = new MutationObserver(() => { cancelAnimationFrame(waiting); waiting = requestAnimationFrame(watch); });

    const mark = (button: HTMLElement | null) => { marked?.removeAttribute("data-playing"); button?.setAttribute("data-playing", ""); marked = button; };
    const stop = () => { turn++; player.pause(); mark(null); setReading(false); };
    /** Resolves when the sound is over, and with false when it did not play. */
    const say = (button: HTMLElement) => new Promise<boolean>((done) => {
      mark(button);
      const key = button.dataset.say!;
      player.onended = () => done(true);
      player.onpause = () => { if (!player.ended) done(true); };
      player.onerror = () => done(false);
      player.src = ready.get(key) ?? clipAddress(key);
      player.play().catch((error: DOMException) => done(error.name === "AbortError"));
    });
    const press = async (event: MouseEvent) => {
      const button = event.target instanceof Element ? event.target.closest<HTMLElement>("button[data-say]") : null;
      if (!button) return;
      stop();
      document.dispatchEvent(new CustomEvent(SOUND_STARTS, { detail: player }));
      const mine = turn;
      setFailed(false);
      const well = await say(button);
      if (mine !== turn) return;
      mark(null);
      if (!well) setFailed(true);
    };
    read.current = async () => {
      if (marked && player.dataset.reading) { delete player.dataset.reading; stop(); return; }
      stop();
      document.dispatchEvent(new CustomEvent(SOUND_STARTS, { detail: player }));
      const mine = turn;
      setFailed(false);
      setReading(true);
      player.dataset.reading = "yes";
      const list = [...document.querySelectorAll<HTMLElement>("button[data-say]")].filter((button) => shown.has(button));
      for (const button of list) {
        const well = await say(button);
        if (mine !== turn) return;
        if (!well) { setFailed(true); break; }
        await new Promise((next) => setTimeout(next, 350));
        if (mine !== turn) return;
      }
      delete player.dataset.reading;
      mark(null);
      setReading(false);
    };
    const other = (event: Event) => { if ((event as CustomEvent).detail !== player) { delete player.dataset.reading; stop(); } };

    watch();
    changed.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("load", settle);
    document.addEventListener("click", press);
    document.addEventListener(SOUND_STARTS, other);
    return () => {
      turn++;
      player.pause();
      clearTimeout(quiet);
      cancelAnimationFrame(waiting);
      seen.disconnect();
      changed.disconnect();
      window.removeEventListener("load", settle);
      document.removeEventListener("click", press);
      document.removeEventListener(SOUND_STARTS, other);
      ready.forEach((address) => URL.revokeObjectURL(address));
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-40 flex flex-col items-end gap-2">
      <p role="status" className="mx-auto max-w-md rounded-[var(--radius-md)] bg-[var(--surface-inverse)] px-4 py-3 text-center text-base text-[var(--background)] empty:hidden">{failed ? "That sound did not play. Please try again." : ""}</p>
      {several || reading ? (
        <button type="button" onClick={() => read.current()} className="pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent-700)] px-5 text-base font-semibold text-[var(--surface-card)] shadow-[var(--shadow-lift)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]">
          <span aria-hidden="true" className={reading ? "brahui-stop" : "brahui-say"} />{reading ? "Stop" : "Read all on screen"}
        </button>
      ) : null}
    </div>
  );
}
