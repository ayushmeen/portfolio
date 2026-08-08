"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { getDeviceTier, type DeviceTier } from "./utils";

export function useMediaQuery(query: string, initial = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => initial,
  );
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export const useIsTouch = () => useMediaQuery("(pointer: coarse)");

const staticSubscribe = () => () => {};

/** Coarse device heuristic, evaluated on the client ("high" during SSR). */
export function useDeviceTier(): DeviceTier {
  return useSyncExternalStore(staticSubscribe, getDeviceTier, () => "high");
}

/**
 * True once the element approaches the viewport (then stays true).
 * Used to lazily mount heavy subtrees (3D scenes, canvases).
 */
export function useNearViewport<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "600px",
) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setNear(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, ref, rootMargin]);
  return near;
}

/** Continuously tracks whether the element is on screen — used to pause render loops. */
export function useOnScreen<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "120px",
) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return visible;
}
