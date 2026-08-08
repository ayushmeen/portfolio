"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { markSiteReady } from "@/lib/ready";
import { stopScroll, startScroll } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/utils";
import { site } from "@/data/site";

/**
 * Short premium loading sequence: wordmark rises, a hairline fills,
 * the curtain lifts. Hard-capped under ~2.5s, skipped almost entirely
 * for reduced-motion users, hidden without JavaScript.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      stopScroll();

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        startScroll();
        markSiteReady();
        ScrollTrigger.refresh();
        setDone(true);
      };

      // Absolute safety net — the site must never stay hidden.
      const failsafe = window.setTimeout(finish, 3000);

      if (prefersReducedMotion()) {
        const t = window.setTimeout(finish, 250);
        return () => {
          window.clearTimeout(t);
          window.clearTimeout(failsafe);
        };
      }

      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: finish,
      });

      tl.from(".preloader-letter", {
        yPercent: 120,
        duration: 0.7,
        stagger: 0.055,
        delay: 0.15,
      })
        .fromTo(
          ".preloader-bar",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: "power2.inOut" },
          "-=0.35",
        )
        .to(".preloader-inner", {
          autoAlpha: 0,
          y: -24,
          duration: 0.4,
          ease: "power2.in",
          delay: 0.1,
        })
        // Fire the hero intro as the curtain starts to lift
        .call(() => markSiteReady())
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut",
        });

      return () => window.clearTimeout(failsafe);
    },
    { scope: rootRef },
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      id="preloader"
      aria-hidden="true"
      className="fixed inset-0 z-[150] flex items-center justify-center bg-void"
    >
      <noscript>
        <style>{`#preloader{display:none}`}</style>
      </noscript>
      <div className="preloader-inner flex flex-col items-center gap-6">
        <div className="overflow-clip">
          <div className="flex">
            {site.wordmark.split("").map((letter, i) => (
              <span
                key={i}
                className="preloader-letter inline-block font-display text-2xl font-medium tracking-[0.5em] text-fg"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
        <div className="h-px w-44 overflow-clip bg-line">
          <div className="preloader-bar h-full w-full origin-left bg-accent" />
        </div>
      </div>
    </div>
  );
}
