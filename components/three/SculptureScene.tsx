"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { clamp, damp, type DeviceTier } from "@/lib/utils";

/** CustomEvent name the section fires for keyboard rotation impulses. */
export const SCULPTURE_IMPULSE_EVENT = "sculpture-impulse";

export interface SculptureImpulse {
  vx: number;
  vy: number;
}

interface SculptureSceneProps {
  labels: string[];
  tier: DeviceTier;
  reduced: boolean;
}

/**
 * "Technology sculpture": a faceted core inside wireframe orbits with
 * concept labels pinned to a fibonacci sphere. Drag (or arrow keys via
 * the section's CustomEvents) to rotate; labels fade as they pass
 * behind the object.
 */
export default function SculptureScene({ labels, tier, reduced }: SculptureSceneProps) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<Array<THREE.Mesh | null>>([]);
  const labelDivs = useRef<Array<HTMLDivElement | null>>([]);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);

  const dragging = useRef(false);
  const acc = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const keyboard = useRef({ vx: 0, vy: 0 });
  const idleFor = useRef(10);

  const anchors = useMemo(() => {
    const n = labels.length;
    return labels.map((_, i) => {
      const y = 1 - (i + 0.5) * (2 / n);
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const phi = i * Math.PI * (3 - Math.sqrt(5));
      return new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r).multiplyScalar(2.3);
    });
  }, [labels]);

  const spokes = useMemo(() => {
    const positions = new Float32Array(anchors.length * 6);
    anchors.forEach((a, i) => {
      positions.set([0, 0, 0, a.x, a.y, a.z], i * 6);
    });
    return positions;
  }, [anchors]);

  // Keyboard impulses arrive as CustomEvents from the section wrapper
  useEffect(() => {
    const root = gl.domElement.closest("[data-sculpture-root]");
    if (!root) return;
    const onImpulse = (e: Event) => {
      const d = (e as CustomEvent<SculptureImpulse>).detail;
      keyboard.current.vx += d.vx;
      keyboard.current.vy += d.vy;
      idleFor.current = 0;
      invalidate();
    };
    root.addEventListener(SCULPTURE_IMPULSE_EVENT, onImpulse);
    return () => root.removeEventListener(SCULPTURE_IMPULSE_EVENT, onImpulse);
  }, [gl, invalidate]);

  // Pointer drag on the canvas element itself
  useEffect(() => {
    const el = gl.domElement;
    let lastX = 0;
    let lastY = 0;

    const down = (e: PointerEvent) => {
      dragging.current = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      acc.current.x += e.clientX - lastX;
      acc.current.y += e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      idleFor.current = 0;
      invalidate();
    };
    const up = (e: PointerEvent) => {
      dragging.current = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [gl, invalidate]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);

    // Consume accumulated drag deltas 1:1, remember them as inertia
    if (dragging.current) {
      const dx = acc.current.x * 0.0052;
      const dy = acc.current.y * 0.0052;
      g.rotation.y += dx;
      g.rotation.x += dy;
      if (!reduced) {
        velocity.current.x = dx;
        velocity.current.y = dy;
      }
    } else {
      idleFor.current += dt;
      if (!reduced) {
        g.rotation.y += velocity.current.x;
        g.rotation.x += velocity.current.y;
        const decay = Math.pow(0.93, dt * 60);
        velocity.current.x *= decay;
        velocity.current.y *= decay;

        // Gentle auto-rotation returns after a pause
        const auto = clamp((idleFor.current - 1.2) / 1.6, 0, 1);
        g.rotation.y += dt * 0.14 * auto;
      }
    }
    acc.current.x = 0;
    acc.current.y = 0;

    // Keyboard impulses (decayed each frame)
    const kb = keyboard.current;
    if (Math.abs(kb.vx) > 0.001 || Math.abs(kb.vy) > 0.001) {
      g.rotation.y += kb.vx * dt;
      g.rotation.x += kb.vy * dt;
      const kd = Math.pow(0.9, dt * 60);
      kb.vx *= kd;
      kb.vy *= kd;
      idleFor.current = 0;
      invalidate();
    }

    g.rotation.x = clamp(g.rotation.x, -1.0, 1.0);

    if (!reduced) {
      rings.current.forEach((ring, i) => {
        if (!ring) return;
        ring.rotation.z += dt * (0.04 + i * 0.025) * (i % 2 ? -1 : 1);
        ring.rotation.x = damp(ring.rotation.x, Math.sin(i * 2.1) * 0.4, 0.4, dt);
      });
    }

    // Depth-based label fading
    g.updateMatrixWorld();
    const v = new THREE.Vector3();
    anchors.forEach((a, i) => {
      const div = labelDivs.current[i];
      if (!div) return;
      v.copy(a).applyMatrix4(g.matrixWorld);
      const facing = clamp((v.z / 2.3 + 1) / 2, 0, 1);
      const o = 0.14 + 0.86 * facing * facing;
      div.style.opacity = o.toFixed(3);
    });
  });

  const facetColor = "#161b23";

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.6} color="#bff3e8" />
      <directionalLight position={[-5, -3, -4]} intensity={1.3} color="#8b87f7" />

      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.05, tier === "low" ? 0 : 1]} />
          <meshStandardMaterial
            color={facetColor}
            metalness={0.5}
            roughness={0.42}
            flatShading
          />
        </mesh>
        <mesh scale={1.015}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial wireframe transparent opacity={0.12} color="#5eead4" depthWrite={false} />
        </mesh>

        {[1.6, 2.0, 2.4].map((radius, i) => (
          <mesh
            key={radius}
            ref={(el) => {
              rings.current[i] = el;
            }}
            rotation={[0.5 + i * 0.6, i * 0.9, 0]}
          >
            <torusGeometry args={[radius, 0.006, 6, 128]} />
            <meshBasicMaterial
              transparent
              opacity={i === 1 ? 0.28 : 0.16}
              color={i === 1 ? "#3d968a" : "#3a4250"}
              depthWrite={false}
            />
          </mesh>
        ))}

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[spokes, 3]} />
          </bufferGeometry>
          <lineBasicMaterial transparent opacity={0.16} color="#5b6472" />
        </lineSegments>

        {anchors.map((a, i) => (
          <group key={labels[i]} position={a}>
            <mesh>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshBasicMaterial color="#5eead4" />
            </mesh>
            <Html center distanceFactor={5.5} zIndexRange={[30, 0]} wrapperClass="pointer-events-none">
              <div
                ref={(el) => {
                  labelDivs.current[i] = el;
                }}
                className="pointer-events-none select-none whitespace-nowrap rounded-full border border-line-bright bg-void/85 px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-fg"
              >
                {labels[i]}
              </div>
            </Html>
          </group>
        ))}
      </group>
    </>
  );
}
