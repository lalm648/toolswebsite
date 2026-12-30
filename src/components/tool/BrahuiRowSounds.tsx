"use client";

import { useEffect, useState } from "react";
import { clipAddress } from "@/lib/tools/brahui-sound";

/* One listener for every play button in the rows, however many there are. */
export default function BrahuiRowSounds() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let clip: HTMLAudioElement | undefined;
    const press = (event: MouseEvent) => {
      const button = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-say]") : null;
      if (!button) return;
      clip?.pause();
      clip = new Audio(clipAddress(button.dataset.say!));
      setFailed(false);
      clip.play().catch((error: DOMException) => { if (error.name !== "AbortError") setFailed(true); });
    };
    document.addEventListener("click", press);
    return () => { document.removeEventListener("click", press); clip?.pause(); };
  }, []);
  return <p role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-[var(--radius-md)] bg-[var(--surface-inverse)] px-4 py-3 text-center text-base text-[var(--background)] empty:hidden">{failed ? "That sound did not play. Please try again." : ""}</p>;
}
