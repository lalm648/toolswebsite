"use client";

import { useId, useRef } from "react";

/* The search box of the Brahui pages. */
export default function BrahuiField({ label, placeholder, value, onType, onFocus }: { label: string; placeholder: string; value: string; onType: (value: string) => void; onFocus?: () => void }) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-2 rounded-[var(--radius-lg)] border-2 border-[var(--outline-strong)] bg-[var(--surface-card)] pl-4 pr-2 focus-within:border-[var(--accent-700)]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 fill-none stroke-[var(--muted-foreground)] stroke-2 [stroke-linecap:round]"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 20 20" /></svg>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input id={id} ref={field} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={80} dir="auto" value={value} placeholder={placeholder}
        onFocus={onFocus} onChange={(event) => onType(event.target.value)}
        className="h-12 min-w-0 flex-1 border-0 bg-transparent text-lg text-[var(--ink-900)] placeholder:text-[var(--muted-foreground)] outline-none!" />
      {value ? <button type="button" onClick={() => { onType(""); field.current?.focus(); }} aria-label="Clear the search" className="size-11 shrink-0 rounded-full text-2xl leading-none text-[var(--muted-foreground)] hover:bg-[var(--accent-50)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]">×</button> : null}
    </div>
  );
}
