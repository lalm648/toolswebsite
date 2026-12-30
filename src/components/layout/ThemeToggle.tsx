"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type ResolvedTheme = "light" | "dark";

function getResolvedTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return "light";
  }

  let stored: string | null = null;
  try { stored = window.localStorage.getItem("theme"); } catch { /* Storage is blocked. */ }

  if (stored === "light" || stored === "dark") {
    return stored;
  }

  // Matches the bootstrap script in layout.tsx: light unless explicitly chosen.
  return "light";
}

function applyTheme(theme: ResolvedTheme) {
  document.documentElement.dataset.theme = theme;
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ResolvedTheme>("light");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const nextTheme =
        document.documentElement.dataset.theme === "dark" ? "dark" : getResolvedTheme();
      setTheme(nextTheme);
      setMounted(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    applyTheme(theme);
    // Full or blocked storage used to throw here and take the whole page down.
    try { window.localStorage.setItem("theme", theme); } catch { /* The theme lasts until the page is left. */ }
  }, [mounted, theme]);

  /*
    A storage event fires on every same-origin document except the one that did the
    writing. The Brahui dictionary is a self-contained page framed by its tool page
    and it carries its own theme button, so without this the two controls disagreed:
    switching inside the app left the site around it in the old theme until a reload.
  */
  useEffect(() => {
    function followExternalChange(event: StorageEvent) {
      if (event.key !== "theme") return;
      if (event.newValue !== "light" && event.newValue !== "dark") return;
      setTheme(event.newValue);
    }

    window.addEventListener("storage", followExternalChange);
    return () => window.removeEventListener("storage", followExternalChange);
  }, []);

  if (!mounted) {
    return (
      <Button type="button" variant="secondary" size="sm" className={compact ? "h-11 w-11 p-0" : "min-w-24 gap-2"} aria-label="Theme toggle" disabled>
        <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4.5" />
          </svg>
        </span>
        <span className={compact ? "sr-only" : ""}>Theme</span>
      </Button>
    );
  }

  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={compact ? "h-11 w-11 p-0" : "min-w-24 gap-2"}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          {isDark ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2.5v2.5" />
              <path d="M12 19v2.5" />
              <path d="m4.9 4.9 1.8 1.8" />
              <path d="m17.3 17.3 1.8 1.8" />
              <path d="M2.5 12H5" />
              <path d="M19 12h2.5" />
              <path d="m4.9 19.1 1.8-1.8" />
              <path d="m17.3 6.7 1.8-1.8" />
            </>
          ) : (
            <path d="M21 13.2A8.5 8.5 0 1 1 10.8 3 6.8 6.8 0 0 0 21 13.2Z" />
          )}
        </svg>
      </span>
      <span className={compact ? "sr-only" : ""} suppressHydrationWarning>{isDark ? "Light" : "Dark"}</span>
    </Button>
  );
}
