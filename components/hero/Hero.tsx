"use client";

import { useRef, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, MOTION_OK, EASE } from "@/lib/animations";
import { onSiteReady } from "@/lib/ready";
import { scrollToId } from "@/lib/lenis";
import { site } from "@/data/site";
import MagneticButton from "@/components/ui/MagneticButton";
import StaticOrb from "@/components/three/StaticOrb";

const HeroVisual = dynamic(() => import("@/components/three/HeroVisual"), {
  ssr: false,
  loading: () => <StaticOrb className="absolute inset-0 opacity-60" />,
});

const marqueeItems = [
  "Generative AI",
  "AI Agents",
  "RAG Systems",
  "LLM Applications",
  "Automation",
  "Python",
  "TypeScript",
  "Next.js",
  "Three.js",
  "LangChain",
  "MCP",
];

function MarqueeRow({ hidden }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {marqueeItems.map((item) => (
        <span
          key={item}
          className="flex items-center font-mono text-[11px] uppercase tracking-[0.22em] text-faint"
        >
          <span className="px-6">{item}</span>
          <span className="h-[3px] w-[3px] rounded-full bg-line-bright" />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Resolve targets to element arrays now — the intro plays later,
        // possibly outside this GSAP context, so strings aren't safe.
        const q = gsap.utils.selector(sectionRef);
        const lines = q(".hero-line");
        const fades = q("[data-hero-fade]");

        gsap.set(lines, { yPercent: 115 });
        gsap.set(fades, { autoAlpha: 0, y: 26 });

        let tl: gsap.core.Timeline | undefined;
        const off = onSiteReady(() => {
          tl = gsap
            .timeline({ defaults: { ease: EASE.outHard } })
            .to(lines, { yPercent: 0, duration: 1.15, stagger: 0.1, delay: 0.05 })
            .to(
              fades,
              { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 },
              "-=0.72",
            );
        });

        // Content drifts up slightly as the hero scrolls away
        gsap.to(q(".hero-content"), {
          yPercent: -10,
          autoAlpha: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom 25%",
            scrub: true,
          },
        });

        return () => {
          off();
          tl?.kill();
        };
      });
    },
    { scope: sectionRef },
  );

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-clip"
    >
      {/* Backdrop: faint grid + a single restrained glow behind the core */}
      <div
        aria-hidden="true"
        className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 38% at 66% 44%, rgba(94,234,212,0.055), transparent 62%)",
        }}
      />

      {/* 3D layer — decorative, never blocks text interaction */}
      <div className="absolute inset-0 max-lg:opacity-55">
        <HeroVisual />
      </div>

      {/* Content */}
      <div className="hero-content container-x relative z-10 flex flex-1 flex-col justify-center pb-16 pt-28">
        <p data-hero-fade className="eyebrow flex items-center gap-3">
          <span className="inline-block h-px w-10 bg-accent/70" />
          Portfolio 2026 — Generative &amp; Agentic AI
        </p>

        <h1 className="mt-7 font-display text-[clamp(3.3rem,11.5vw,8.75rem)] font-semibold leading-[0.93] tracking-[-0.03em] text-fg">
          <span className="sr-only">GEN AI ENGINEER</span>
          <span aria-hidden="true">
            <span className="-mb-[0.06em] block overflow-clip pb-[0.06em]">
              <span className="hero-line inline-block">GEN AI</span>
            </span>
            <span className="-mb-[0.1em] block overflow-clip pb-[0.1em]">
              <span className="hero-line hero-outline inline-block">ENGINEER</span>
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="mt-8 max-w-xl text-balance text-base leading-relaxed text-body md:text-lg"
        >
          {site.tagline}
        </p>
        <p data-hero-fade className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          {site.intro}
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="#projects" onClick={go("projects")}>
            View My Work
            <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost" onClick={go("contact")}>
            Let&apos;s Connect
          </MagneticButton>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-fade
        aria-hidden="true"
        className="absolute bottom-24 right-8 z-10 hidden flex-col items-center gap-4 lg:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.34em] text-faint [writing-mode:vertical-rl]">
          SCROLL
        </span>
        <span className="relative block h-14 w-px overflow-clip bg-line">
          <span className="animate-cue absolute left-0 top-0 h-4 w-px bg-accent" />
        </span>
      </div>

      {/* Stack ticker */}
      <div data-hero-fade className="relative z-10 border-t border-line/60 py-4">
        <div
          className="flex overflow-clip [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          aria-label="Technologies I work with"
        >
          <div className="flex animate-marquee">
            <MarqueeRow />
            <MarqueeRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
