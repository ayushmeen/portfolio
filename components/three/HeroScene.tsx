"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { coreVertexShader, coreFragmentShader } from "./shaders";
import { onSiteReady, isSiteReady } from "@/lib/ready";
import { clamp, damp, type DeviceTier } from "@/lib/utils";

interface HeroSceneProps {
  tier: DeviceTier;
  reduced: boolean;
  /** Push the composition right on wide screens so text keeps clear space. */
  offsetX: number;
  /** Overall composition scale — smaller on narrow viewports. */
  baseScale?: number;
}

/** Soft round sprite so particles render as glows, not squares. */
function useDotTexture() {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(255,255,255,0.6)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);
  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

/** Deterministic PRNG — render-pure and stable across re-renders. */
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), t | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function useShellPositions(count: number, rMin: number, rMax: number) {
  return useMemo(() => {
    const rand = mulberry32(count * 7919 + Math.round(rMin * 97 + rMax * 31));
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Uniform direction, radius biased toward the outer shell
      const u = rand() * 2 - 1;
      const theta = rand() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const r = rMin + (rMax - rMin) * Math.cbrt(rand());
      positions[i * 3] = s * Math.cos(theta) * r;
      positions[i * 3 + 1] = u * r;
      positions[i * 3 + 2] = s * Math.sin(theta) * r;
    }
    return positions;
  }, [count, rMin, rMax]);
}

/** Uniform access lives outside the component so per-frame mutation is plainly imperative. */
function uniformsOf(mat: THREE.ShaderMaterial | null) {
  return mat && mat.uniforms.uTime ? mat.uniforms : null;
}

export default function HeroScene({
  tier,
  reduced,
  offsetX,
  baseScale = 1,
}: HeroSceneProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const dustNeutral = useRef<THREE.Points>(null);
  const dustAccent = useRef<THREE.Points>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const introStart = useRef<number | null>(null);

  const low = tier === "low";
  const detail = low ? 4 : 5;
  const neutralCount = low ? 260 : 850;
  const accentCount = low ? 90 : 280;

  const dotTexture = useDotTexture();
  const neutralPositions = useShellPositions(neutralCount, 2.1, 3.6);
  const accentPositions = useShellPositions(accentCount, 1.9, 3.2);

  // Uniforms live on the material and are only touched via refs in
  // effects/useFrame — never during render.
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    const mat = materialRef.current;
    if (!mat || mat.uniforms.uTime) return;
    mat.uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.17 },
      uIntensity: { value: reduced ? 1 : 0 },
      uBase: { value: new THREE.Color("#0b0e13") },
      uColorA: { value: new THREE.Color("#5eead4") },
      uColorB: { value: new THREE.Color("#8b87f7") },
    };
    invalidate();
  }, [reduced, invalidate]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    const off = onSiteReady(() => {
      introStart.current = performance.now();
    });
    if (isSiteReady()) introStart.current = performance.now();
    return () => {
      window.removeEventListener("mousemove", onMove);
      off();
    };
  }, [reduced]);

  useFrame((state, delta) => {
    const u = uniformsOf(materialRef.current);
    if (!u) return;
    const t = state.clock.elapsedTime;
    u.uTime.value = reduced ? 12 : t;

    const g = group.current;
    if (!g) return;
    g.position.x = offsetX;

    if (reduced) {
      u.uIntensity.value = 1;
      g.scale.setScalar(baseScale);
      return;
    }

    // Intro ramp once the preloader lifts
    const target = introStart.current !== null ? 1 : 0;
    u.uIntensity.value = damp(u.uIntensity.value, target, 2.4, delta);
    const s = (0.85 + 0.11 * u.uIntensity.value) * baseScale;
    g.scale.setScalar(s);

    // Continuous slow motion
    if (core.current) core.current.rotation.y += delta * 0.1;
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.04;
      shell.current.rotation.x += delta * 0.016;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.05;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.035;
    if (dustNeutral.current) dustNeutral.current.rotation.y += delta * 0.012;
    if (dustAccent.current) dustAccent.current.rotation.y -= delta * 0.02;

    // Mouse parallax — gentle tilt toward the cursor
    const px = pointer.current.x;
    const py = pointer.current.y;
    g.rotation.y = damp(g.rotation.y, px * 0.22, 3, delta);
    g.rotation.x = damp(g.rotation.x, py * 0.16, 3, delta);

    // Scroll reaction — the core drifts up and unwinds as the hero leaves
    const scroll = clamp(window.scrollY / window.innerHeight, 0, 1);
    g.position.y = scroll * 1.5;
    g.rotation.z = scroll * -0.25;
  });

  return (
    <group ref={group} position={[offsetX, 0, 0]}>
      <Float
        speed={reduced ? 0 : 1.1}
        rotationIntensity={reduced ? 0 : 0.18}
        floatIntensity={reduced ? 0 : 0.55}
      >
        <mesh ref={core}>
          <icosahedronGeometry args={[1.35, detail]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={coreVertexShader}
            fragmentShader={coreFragmentShader}
          />
        </mesh>
      </Float>

      <mesh ref={shell} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[2.0, 1]} />
        <meshBasicMaterial
          wireframe
          transparent
          opacity={0.06}
          color="#93a3b8"
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ringA} rotation={[1.35, 0, 0.2]}>
        <torusGeometry args={[2.55, 0.005, 8, 160]} />
        <meshBasicMaterial transparent opacity={0.35} color="#2c3442" depthWrite={false} />
      </mesh>
      <mesh ref={ringB} rotation={[1.8, -0.35, 0]}>
        <torusGeometry args={[2.95, 0.004, 8, 160]} />
        <meshBasicMaterial transparent opacity={0.22} color="#5eead4" depthWrite={false} />
      </mesh>

      {dotTexture && (
        <>
          <points ref={dustNeutral}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[neutralPositions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              size={0.035}
              map={dotTexture}
              transparent
              opacity={0.35}
              color="#aebacb"
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>
          <points ref={dustAccent}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[accentPositions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              size={0.045}
              map={dotTexture}
              transparent
              opacity={0.55}
              color="#5eead4"
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>
        </>
      )}
    </group>
  );
}
