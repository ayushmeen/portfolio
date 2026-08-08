"use client";

import {
  Component,
  Suspense,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { supportsWebGL } from "@/lib/utils";
import { useOnScreen, usePrefersReducedMotion } from "@/lib/hooks";

const staticSubscribe = () => () => {};

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface SceneCanvasProps {
  children: ReactNode;
  /** Static visual shown when WebGL is unavailable or the scene crashes. */
  fallback: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  /** Enable pointer events on the canvas (off by default so text stays selectable). */
  interactive?: boolean;
  /** Accessible description; omitted → the canvas is decorative (aria-hidden). */
  label?: string;
  dpr?: [number, number];
  antialias?: boolean;
}

/**
 * Shared R3F canvas shell:
 *  - detects WebGL and renders a designed static fallback if missing
 *  - catches scene crashes with an error boundary (never a broken canvas)
 *  - pauses the render loop when scrolled off screen
 *  - renders a single static frame for reduced-motion users
 */
export default function SceneCanvas({
  children,
  fallback,
  className,
  camera = { position: [0, 0, 6], fov: 45 },
  interactive = false,
  label,
  dpr = [1, 2],
  antialias = true,
}: SceneCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  // null during SSR/first paint → fallback shows until the client probe runs
  const webgl = useSyncExternalStore<boolean | null>(
    staticSubscribe,
    supportsWebGL,
    () => null,
  );
  const onScreen = useOnScreen(wrapRef, "200px");
  const reduced = usePrefersReducedMotion();

  const frameloop = reduced ? "demand" : onScreen ? "always" : "never";

  return (
    <div
      ref={wrapRef}
      className={className}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true as const })}
    >
      {webgl === false && fallback}
      {webgl === true && (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            camera={camera}
            dpr={dpr}
            frameloop={frameloop}
            gl={{
              antialias,
              alpha: true,
              powerPreference: "high-performance",
            }}
            style={{ pointerEvents: interactive ? "auto" : "none" }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
