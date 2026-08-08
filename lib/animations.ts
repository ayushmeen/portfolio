"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** gsap.matchMedia condition — decorative motion only runs when this matches. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export const EASE = {
  out: "power3.out",
  outHard: "power4.out",
  inOut: "power2.inOut",
} as const;

/** Default ScrollTrigger reveal config. */
export const REVEAL = {
  start: "top 85%",
  y: 28,
  duration: 0.9,
  stagger: 0.08,
} as const;

export { gsap, ScrollTrigger };
