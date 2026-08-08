"use client";

import { useGSAP } from "@gsap/react";
import { gsap, MOTION_OK, EASE, REVEAL } from "@/lib/animations";

/**
 * Global, attribute-driven scroll reveals. Mounted once at page level.
 *
 *  data-reveal            → element rises + fades in when scrolled into view
 *  data-reveal-delay="…"  → optional stagger offset in seconds
 *  data-reveal-group      → container whose [data-reveal-child] children stagger
 *  data-split             → words inside (.split-word) slide up out of masks
 *
 * Everything is wrapped in gsap.matchMedia — reduced-motion users see
 * the final layout with no animation at all.
 */
export default function ScrollReveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: REVEAL.y,
          autoAlpha: 0,
          duration: REVEAL.duration,
          ease: EASE.out,
          delay: parseFloat(el.dataset.revealDelay ?? "0"),
          scrollTrigger: { trigger: el, start: REVEAL.start, once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-reveal-child]");
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: EASE.out,
          stagger: REVEAL.stagger,
          scrollTrigger: { trigger: group, start: REVEAL.start, once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".split-word");
        if (!words.length) return;
        gsap.from(words, {
          yPercent: 115,
          duration: 1.05,
          ease: EASE.outHard,
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    });
  });

  return null;
}
