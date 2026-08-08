"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  User,
  Sparkles,
  Bot,
  Wrench,
  Database,
  BookOpen,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { gsap } from "@/lib/animations";
import { caseStudy } from "@/data/projects";

const nodeIcons: Record<string, LucideIcon> = {
  user: User,
  llm: Sparkles,
  agent: Bot,
  tools: Wrench,
  memory: Database,
  knowledge: BookOpen,
  action: Zap,
};

const outputs = ["Structured brief", "Inline citations", "Full run trace"];

/**
 * Immersive scroll case study. On desktop the panel pins (CSS sticky)
 * while a scrubbed GSAP timeline assembles the architecture node by
 * node and crossfades the narrative captions. On mobile / reduced
 * motion it renders as a fully static, readable diagram.
 */
export default function FeaturedCaseStudy() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const nodes = gsap.utils.toArray<HTMLElement>(".cs-node");
          const conns = gsap.utils.toArray<HTMLElement>(".cs-conn");
          const caps = gsap.utils.toArray<HTMLElement>(".cs-caption");

          gsap.set(nodes, { autoAlpha: 0, x: -18 });
          gsap.set(conns, { scaleY: 0 });
          gsap.set(caps, { autoAlpha: 0, y: 14 });
          gsap.set(".cs-outcome", { autoAlpha: 0, y: 14 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.7,
            },
          });

          nodes.forEach((node, i) => {
            const at = 0.4 + i * 1.15;
            if (i > 0) tl.to(conns[i - 1], { scaleY: 1, duration: 0.5 }, at - 0.45);
            tl.to(node, { autoAlpha: 1, x: 0, duration: 0.6 }, at);
          });

          tl.to(caps[0], { autoAlpha: 1, y: 0, duration: 0.5 }, 0.3)
            .to(caps[0], { autoAlpha: 0, y: -10, duration: 0.4 }, 3.0)
            .to(caps[1], { autoAlpha: 1, y: 0, duration: 0.5 }, 3.4)
            .to(caps[1], { autoAlpha: 0, y: -10, duration: 0.4 }, 6.6)
            .to(caps[2], { autoAlpha: 1, y: 0, duration: 0.5 }, 7.0)
            .to(".cs-outcome", { autoAlpha: 1, y: 0, duration: 0.6 }, 8.4)
            .to(
              nodes[nodes.length - 1],
              { borderColor: "rgba(94,234,212,0.55)", duration: 0.4 },
              8.6,
            )
            .to({}, { duration: 0.8 });
        },
      );
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className="relative mt-32 md:mt-44 lg:h-[280vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-clip">
        <div className="container-x w-full">
          <div className="rounded-3xl border border-line bg-panel/40 px-6 py-14 md:px-12 md:py-16 lg:py-14">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              {/* Narrative */}
              <div>
                <p data-reveal className="eyebrow text-accent/90">
                  {caseStudy.eyebrow}
                </p>
                <h3
                  data-reveal
                  className="mt-4 font-display text-3xl font-medium tracking-tight text-fg md:text-4xl"
                >
                  {caseStudy.title}
                </h3>
                <p data-reveal className="mt-4 max-w-md text-[15px] leading-7 text-body">
                  {caseStudy.intro}
                </p>

                <div className="relative mt-12 lg:h-40">
                  {caseStudy.stages.map((stage) => (
                    <div key={stage.k} className="cs-caption mb-10 lg:absolute lg:inset-0 lg:mb-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-accent">
                        {stage.k}
                      </p>
                      <h4 className="mt-2.5 text-lg font-medium tracking-tight text-fg">
                        {stage.title}
                      </h4>
                      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{stage.body}</p>
                    </div>
                  ))}
                </div>

                <div className="cs-outcome border-t border-line pt-6 lg:mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-faint">
                    Output
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {outputs.map((o) => (
                      <li
                        key={o}
                        className="inline-flex items-center rounded-full border border-line px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-body"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Architecture */}
              <ol
                aria-label="System architecture, from input to output"
                className="w-full max-w-sm justify-self-center lg:justify-self-end"
              >
                {caseStudy.pipeline.map((node, i) => {
                  const Icon = nodeIcons[node.id] ?? Sparkles;
                  return (
                    <li key={node.id}>
                      {i > 0 && (
                        <div
                          aria-hidden="true"
                          className="cs-conn ml-[38px] h-5 w-px origin-top bg-gradient-to-b from-accent/40 to-line-bright"
                        />
                      )}
                      <div className="cs-node flex items-center gap-4 rounded-xl border border-line bg-elevated/70 px-4 py-2.5">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-bright bg-panel text-accent"
                        >
                          <Icon size={15} strokeWidth={1.75} />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-fg">{node.label}</span>
                          <span className="mt-0.5 block font-mono text-[10px] tracking-wide text-faint">
                            {node.sub}
                          </span>
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
