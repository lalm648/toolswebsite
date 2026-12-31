import { easyLetters } from "@/lib/tools/brahui-easy";

/* A play button. BrahuiRowSounds, once on the page, fetches its sound and plays it. */
export default function BrahuiSound({ audio, word, small = false }: { audio: string; word: string; small?: boolean }) {
  const label = `Listen to ${easyLetters(word)}`;
  return small ? <button type="button" data-say={audio} aria-label={label} title="Listen" className="shrink-0" /> : (
    <button type="button" data-say={audio} aria-label={label} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent-700)] px-6 text-lg font-semibold text-[var(--surface-card)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]">
      <span aria-hidden="true" className="brahui-say" />Listen
    </button>
  );
}
