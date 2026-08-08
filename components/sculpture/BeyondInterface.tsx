"use client";

import { useRef, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { Section, SectionHeading } from "@/components/ui/Section";
import StaticOrb from "@/components/three/StaticOrb";
import {
  SCULPTURE_IMPULSE_EVENT,
  type SculptureImpulse,
} from "@/components/three/SculptureScene";
import { useNearViewport } from "@/lib/hooks";

const SculptureVisual = dynamic(
  () => import("@/components/three/SculptureVisual"),
  { ssr: false, loading: () => <StaticOrb className="absolute inset-0 opacity-70" /> },
);

const LABELS = ["AI", "AGENTS", "RAG", "AUTOMATION", "SYSTEMS"];

const KEY_IMPULSES: Record<string, SculptureImpulse> = {
  ArrowLeft: { vx: -2.4, vy: 0 },
  ArrowRight: { vx: 2.4, vy: 0 },
  ArrowUp: { vx: 0, vy: -2.4 },
  ArrowDown: { vx: 0, vy: 2.4 },
};

/**
 * "Beyond the Interface" — an interactive technology sculpture.
 * The 3D chunk only loads once the section approaches the viewport.
 * Keyboard rotation reaches the scene via CustomEvents on the wrapper.
 */
export default function BeyondInterface() {
  const mountRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(mountRef, "700px");

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const impulse = KEY_IMPULSES[e.key];
    if (!impulse) return;
    e.preventDefault();
    mountRef.current?.dispatchEvent(
      new CustomEvent<SculptureImpulse>(SCULPTURE_IMPULSE_EVENT, { detail: impulse }),
    );
  };

  return (
    <Section id="beyond" labelledBy="beyond-heading" className="pb-0">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Interactive"
          title="Beyond the Interface"
          headingId="beyond-heading"
          intro="AI systems are my subject; the interface is my medium. Take the sculpture for a spin — the concepts orbit with it."
        />
      </div>

      <div className="container-x pb-24 md:pb-32" data-reveal>
        <div
          ref={mountRef}
          tabIndex={0}
          role="application"
          aria-label="Interactive 3D sculpture. Use arrow keys to rotate."
          aria-describedby="beyond-hint"
          onKeyDown={onKeyDown}
          data-cursor-label="Drag"
          data-sculpture-root
          className="group relative h-[68vh] min-h-[440px] overflow-clip rounded-2xl border border-line bg-panel/50 outline-offset-4"
        >
          <div
            aria-hidden="true"
            className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_30%,transparent_75%)]"
          />
          {near && <SculptureVisual labels={LABELS} />}

          <div
            id="beyond-hint"
            className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
              Drag to rotate
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-faint md:inline">
              ← ↑ ↓ → keys work too
            </span>
          </div>

          {/* Corner ticks — a small drafting-table detail */}
          <span aria-hidden className="absolute left-4 top-4 h-2.5 w-2.5 border-l border-t border-line-bright" />
          <span aria-hidden className="absolute right-4 top-4 h-2.5 w-2.5 border-r border-t border-line-bright" />
          <span aria-hidden className="absolute bottom-4 left-4 h-2.5 w-2.5 border-b border-l border-line-bright" />
          <span aria-hidden className="absolute bottom-4 right-4 h-2.5 w-2.5 border-b border-r border-line-bright" />
        </div>
      </div>
    </Section>
  );
}
