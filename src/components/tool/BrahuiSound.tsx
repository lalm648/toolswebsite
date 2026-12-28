"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/* The clip is fetched only when it is asked for. */
export default function BrahuiSound({ audio, word }: { audio: string; word: string }) {
  const clip = useRef<HTMLAudioElement | null>(null);
  const [failed, setFailed] = useState(false);

  const play = () => {
    setFailed(false);
    clip.current ??= new Audio(`/brahui/audio/${audio}.m4a`);
    clip.current.currentTime = 0;
    clip.current.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  };

  return (
    <div>
      <Button type="button" onClick={play} aria-label={`Listen to ${word}`}>
        <span aria-hidden="true" className="mr-2">▶</span>Listen
      </Button>
      <p role="status" className="text-sm text-[var(--muted-foreground)]">{failed ? "The sound could not be played. Please try again." : ""}</p>
    </div>
  );
}
