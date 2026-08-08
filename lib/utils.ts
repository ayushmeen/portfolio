/** Tiny className joiner — avoids a clsx dependency. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Frame-rate independent damping factor. */
export const damp = (current: number, target: number, lambda: number, dt: number) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));

/** WebGL capability check — probed once, cached (also keeps snapshots stable). */
let webglSupport: boolean | null = null;
export function supportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (webglSupport === null) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl")),
      );
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

export type DeviceTier = "low" | "high";

/**
 * Coarse device heuristic used to scale 3D complexity.
 * "low" → fewer particles, lower geometry detail, capped DPR.
 */
export function getDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "high";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 820;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowMemory = nav.deviceMemory !== undefined && nav.deviceMemory <= 4;
  const lowCores =
    navigator.hardwareConcurrency !== undefined &&
    navigator.hardwareConcurrency <= 4;
  return coarse || narrow || lowMemory || lowCores ? "low" : "high";
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
