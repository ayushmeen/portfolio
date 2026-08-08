"use client";

import type Lenis from "lenis";
import { prefersReducedMotion } from "./utils";

/**
 * Module-level handle to the Lenis instance so any component
 * (navbar, buttons) can trigger smooth anchor scrolls.
 */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (instance && !prefersReducedMotion()) {
    instance.scrollTo(target, { offset: -72, duration: 1.4 });
  } else {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }
}

export function stopScroll() {
  instance?.stop();
  document.documentElement.classList.add("scroll-locked");
}

export function startScroll() {
  instance?.start();
  document.documentElement.classList.remove("scroll-locked");
}
