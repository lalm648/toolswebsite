"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_STORAGE_KEY, readChoice, saveChoice, type ConsentChoice } from "./consent-choice.ts";

export { CONSENT_STORAGE_KEY };
export type ConsentState = ConsentChoice | "unset";

export function getConsentState(): ConsentState {
  return typeof window === "undefined" ? "unset" : readChoice(window);
}

function change(state: ConsentState) {
  if (typeof window === "undefined") {
    return;
  }

  saveChoice(window, state);
  window.dispatchEvent(new CustomEvent("toolswebsite:consent-change", { detail: { state } }));
}

export const setConsentState = (state: ConsentChoice) => change(state);

export const resetConsentState = () => change("unset");

export function hasTrackingConsent() {
  return getConsentState() === "accepted";
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleConsentChange() {
    onStoreChange();
  }

  window.addEventListener("toolswebsite:consent-change", handleConsentChange);

  return () => {
    window.removeEventListener("toolswebsite:consent-change", handleConsentChange);
  };
}

export function useConsentState() {
  return useSyncExternalStore(subscribe, getConsentState, (): ConsentState => "unset");
}
