"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";

type CursorMode = "default" | "interactive";

/**
 * Minimal custom cursor: a dot, a trailing ring, and a contextual
 * label bubble driven by [data-cursor-label] attributes.
 * Only active on fine pointers with motion allowed.
 */
export default function CustomCursor() {
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduced = usePrefersReducedMotion();
  const enabled = finePointer && !reduced;

  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("custom-cursor-on");
    return () => document.body.classList.remove("custom-cursor-on");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const bubble = labelRef.current!;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });
    const labX = gsap.quickTo(bubble, "x", { duration: 0.35, ease: "power3.out" });
    const labY = gsap.quickTo(bubble, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setHidden(false);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      labX(e.clientX + 20);
      labY(e.clientY + 24);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || !(target instanceof Element)) return;
      const labelled = target.closest("[data-cursor-label]");
      setLabel(labelled?.getAttribute("data-cursor-label") || null);
      const interactive =
        labelled ||
        target.closest("a, button, [role='button'], summary, input, textarea, select, label");
      setMode(interactive ? "interactive" : "default");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    window.addEventListener("blur", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className={cn("transition-opacity duration-300", hidden && "opacity-0")}>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[130] will-change-transform">
        <div
          className={cn(
            "h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg mix-blend-difference transition-transform duration-300",
            mode === "interactive" && "scale-[1.8]",
            pressed && "scale-75",
          )}
        />
      </div>
      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[129] will-change-transform">
        <div
          className={cn(
            "h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/40 mix-blend-difference transition-all duration-300 ease-out",
            mode === "interactive" && !label && "scale-[1.45] border-fg/70",
            label && "scale-50 opacity-0",
            pressed && "scale-90",
          )}
        />
      </div>
      <div ref={labelRef} className="pointer-events-none fixed left-0 top-0 z-[131] will-change-transform">
        <div
          className={cn(
            "origin-top-left whitespace-nowrap rounded-full bg-fg px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-void transition-all duration-200",
            label ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        >
          {label}
        </div>
      </div>
    </div>
  );
}
