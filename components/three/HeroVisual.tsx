"use client";

import SceneCanvas from "./SceneCanvas";
import HeroScene from "./HeroScene";
import StaticOrb from "./StaticOrb";
import { useDeviceTier, useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * The hero's 3D layer — bundled separately (dynamic import in Hero)
 * so three.js never blocks first paint.
 */
export default function HeroVisual() {
  const tier = useDeviceTier();
  const reduced = usePrefersReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");

  return (
    <SceneCanvas
      fallback={<StaticOrb />}
      className="absolute inset-0"
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      dpr={tier === "low" ? [1, 1.5] : [1, 2]}
      antialias={tier !== "low"}
    >
      <HeroScene
        tier={tier}
        reduced={reduced}
        offsetX={wide ? 1.3 : 0}
        baseScale={wide ? 1 : 0.6}
      />
    </SceneCanvas>
  );
}
