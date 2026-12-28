"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/* The clip is fetched only when it is asked for. */
export default function BrahuiSound({ audio, voice, word }: { audio: string; voice?: string; word: string }) {
  const clip = useRef<HTMLAudioElement | null>(null);
  const [failed, setFailed] = useState(false);

  const play = (path: string) => {
    setFailed(false);
    clip.current?.pause();
    clip.current = new Audio(`/brahui/${path}.m4a`);
    clip.current.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {voice ? <Button type="button" onClick={() => play(`voice/${voice}`)} aria-label={`Hear a speaker say ${word}`}><span aria-hidden="true" className="mr-2">▶</span>Real speaker</Button> : null}
        {audio ? <Button type="button" variant={voice ? "secondary" : undefined} onClick={() => play(`audio/${audio}`)} aria-label={`Listen to ${word} in a computer voice`}><span aria-hidden="true" className="mr-2">▶</span>{voice ? "Computer voice" : "Listen"}</Button> : null}
      </div>
      <p role="status" className="text-sm text-[var(--muted-foreground)]">{failed ? "The sound could not be played. Please try again." : ""}</p>
    </div>
  );
}
