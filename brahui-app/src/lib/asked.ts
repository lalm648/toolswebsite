/* Hands a text to the Translate screen from another one. */
import type { Direction } from "@site/tools/brahui-translate.ts";
type Asked = { text: string; from: Direction };
let waiting: Asked | null = null;
let hear: ((asked: Asked) => void) | null = null;
export const ask = (asked: Asked) => { if (hear) hear(asked); else waiting = asked; };
export const onAsked = (listener: (asked: Asked) => void) => {
  hear = listener;
  if (waiting) { listener(waiting); waiting = null; }
  return () => { hear = null; };
};
