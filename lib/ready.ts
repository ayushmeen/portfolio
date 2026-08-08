"use client";

/**
 * Tiny pub/sub for the "preloader finished" moment, so the hero
 * intro can start exactly when the overlay lifts — even if the
 * listener attaches after the event fired.
 */

let ready = false;

export function markSiteReady() {
  if (ready) return;
  ready = true;
  // Dispatch async so listeners never run inside the caller's GSAP
  // context (which would hijack selector scoping for new tweens).
  queueMicrotask(() => window.dispatchEvent(new CustomEvent("site:ready")));
}

export function onSiteReady(cb: () => void): () => void {
  if (ready) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("site:ready", handler, { once: true });
  return () => window.removeEventListener("site:ready", handler);
}

export const isSiteReady = () => ready;
