"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, MOTION_OK } from "@/lib/animations";
import { Section, SectionHeading } from "@/components/ui/Section";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

export default function Experience() {
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(progressRef.current, {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: railRef.current,
            start: "top 72%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: railRef },
  );

  return (
    <Section id="experience" labelledBy="experience-heading">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Experience"
          title="The path so far"
          headingId="experience-heading"
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div data-reveal className="lg:sticky lg:top-28">
              <p className="max-w-xs text-sm leading-7 text-muted">
                A condensed history — the shift from building interfaces to
                building intelligence into them. Every entry lives in one data
                file, ready to be swapped for the real thing.
              </p>
              <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-faint">
                {"// data/experience.ts"}
              </p>
            </div>
          </div>

          <div ref={railRef} className="relative lg:col-span-8">
            <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
            <div
              ref={progressRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent/60 to-accent/10"
            />

            <ol className="space-y-16">
              {experience.map((entry, i) => (
                <li key={entry.id} data-reveal className="relative pl-10 md:pl-12">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 border-void",
                      i === 0 ? "bg-accent" : "bg-line-bright",
                    )}
                  />
                  <p className="font-mono text-xs tracking-[0.18em] text-accent">
                    {entry.period}
                  </p>
                  <h3 className="mt-2.5 font-display text-xl font-medium tracking-tight text-fg md:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{entry.org}</p>
                  <p className="mt-4 max-w-xl text-[15px] leading-7 text-body">
                    {entry.summary}
                  </p>
                  <ul className="mt-4 max-w-xl space-y-2.5">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-muted">
                        <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-line-bright" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {entry.impact && (
                    <p className="mt-4 font-mono text-xs tracking-wide text-accent">
                      ▲ {entry.impact}
                    </p>
                  )}
                  <ul className="mt-5 flex max-w-xl flex-wrap gap-2">
                    {entry.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
