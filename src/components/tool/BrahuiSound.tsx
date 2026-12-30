"use client";

import { clipAddress } from "@/lib/tools/brahui-sound";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/* The clip is fetched only when it is asked for. */
export default function BrahuiSound({ audio, word, small = false }: { audio: string; word: string; small?: boolean }) {
  const clip = useRef<HTMLAudioElement | null>(null);
  const [failed, setFailed] = useState(false);

  const play = () => {
    setFailed(false);
    clip.current ??= new Audio(clipAddress(audio));
    clip.current.currentTime = 0;
    clip.current.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  };

  return (
    <div>
      {small ? (
        <button type="button" onClick={play} aria-label={`Listen to ${word}`} title="Listen" className="inline-flex size-11 items-center justify-center rounded-full text-[var(--accent-700)] hover:bg-[var(--accent-50)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring-soft)]">
          <span aria-hidden="true" className="brahui-say" />
        </button>
      ) : (
        <Button type="button" onClick={play} aria-label={`Listen to ${word}`}>
          <span aria-hidden="true" className="brahui-say mr-2" />Listen
        </Button>
      )}
      <p role="status" className="text-sm text-[var(--muted-foreground)] empty:hidden">{failed ? "The sound could not be played. Please try again." : ""}</p>
    </div>
  );
}
