"use client";

import { useLayoutEffect, useRef } from "react";

/* Where the shape stood on the page before this one. */
let last: { left: number; width: number } | undefined;

/* The white shape behind the chosen place in the menu. Each page has a menu of its own, so the shape sets off from where the last one stood. */
export default function BrahuiSlide() {
  const shape = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const here = shape.current?.parentElement;
    const menu = here?.parentElement;
    if (!here || !menu) return;
    menu.scrollLeft = here.offsetLeft - (menu.clientWidth - here.offsetWidth) / 2;
    const now = { left: here.offsetLeft, width: here.offsetWidth };
    if (last && last.left !== now.left && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shape.current!.animate([{ left: `${last.left - now.left}px`, width: `${last.width}px`, right: "auto" }, { left: 0, width: `${now.width}px`, right: "auto" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    last = now;
  }, []);
  return <i ref={shape} aria-hidden="true" />;
}
