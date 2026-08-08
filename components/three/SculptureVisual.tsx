"use client";

import SceneCanvas from "./SceneCanvas";
import SculptureScene from "./SculptureScene";
import StaticOrb from "./StaticOrb";
import { useDeviceTier, usePrefersReducedMotion } from "@/lib/hooks";

interface SculptureVisualProps {
  labels: string[];
}

export default function SculptureVisual({ labels }: SculptureVisualProps) {
  const tier = useDeviceTier();
  const reduced = usePrefersReducedMotion();

  return (
    <SceneCanvas
      interactive
      fallback={<StaticOrb />}
      className="absolute inset-0 touch-pan-y"
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      dpr={tier === "low" ? [1, 1.5] : [1, 2]}
      antialias={tier !== "low"}
    >
      <SculptureScene labels={labels} tier={tier} reduced={reduced} />
    </SceneCanvas>
  );
}
