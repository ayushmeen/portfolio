"use client";

import { useEffect, useRef } from "react";
import { useOnScreen, usePrefersReducedMotion } from "@/lib/hooks";

const LAYERS = [4, 6, 6, 3];
const ACCENT = "94, 234, 212";
const WHITE = "236, 238, 240";

interface Pulse {
  path: number[]; // node index per layer
  t: number; // 0..LAYERS.length-1 progress
}

/**
 * Canvas 2D neural net: signals travel layer to layer; nodes near the
 * pointer light up. Static single draw under reduced motion, paused
 * when off screen or the tab is hidden.
 */
export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(wrapRef, "60px");
  const reduced = usePrefersReducedMotion();
  const runningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const mouse = { x: -999, y: -999 };
    const pulses: Pulse[] = [];
    let lastSpawn = 0;
    let last = performance.now();

    const nodePos = (layer: number, index: number) => {
      const count = LAYERS[layer];
      const x = (width / (LAYERS.length + 1)) * (layer + 1);
      const y = (height / (count + 1)) * (index + 1);
      return { x, y };
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const spawn = () => {
      const path = LAYERS.map((count) => Math.floor(Math.random() * count));
      pulses.push({ path, t: 0 });
      if (pulses.length > 7) pulses.shift();
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);

      // Edges
      for (let l = 0; l < LAYERS.length - 1; l++) {
        for (let a = 0; a < LAYERS[l]; a++) {
          for (let b = 0; b < LAYERS[l + 1]; b++) {
            const p1 = nodePos(l, a);
            const p2 = nodePos(l + 1, b);
            const nearMouse =
              Math.hypot(mouse.x - p1.x, mouse.y - p1.y) < 46 ||
              Math.hypot(mouse.x - p2.x, mouse.y - p2.y) < 46;
            ctx.strokeStyle = `rgba(${WHITE}, ${nearMouse ? 0.14 : 0.045})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Pulses (finite-guarded so a single bad frame can never kill the loop)
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        pulse.t += dt * 1.5;
        if (!Number.isFinite(pulse.t) || pulse.t >= LAYERS.length - 1) {
          pulses.splice(i, 1);
          continue;
        }
        const seg = Math.max(0, Math.min(Math.floor(pulse.t), LAYERS.length - 2));
        const frac = Math.min(Math.max(pulse.t - seg, 0), 1);
        const from = nodePos(seg, pulse.path[seg] ?? 0);
        const to = nodePos(seg + 1, pulse.path[seg + 1] ?? 0);
        const x = from.x + (to.x - from.x) * frac;
        const y = from.y + (to.y - from.y) * frac;
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          pulses.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${ACCENT}, 0.28)`;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(x, y);
        ctx.stroke();

        const glow = ctx.createRadialGradient(x, y, 0, x, y, 7);
        glow.addColorStop(0, `rgba(${ACCENT}, 0.9)`);
        glow.addColorStop(1, `rgba(${ACCENT}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      for (let l = 0; l < LAYERS.length; l++) {
        for (let n = 0; n < LAYERS[l]; n++) {
          const { x, y } = nodePos(l, n);
          const d = Math.hypot(mouse.x - x, mouse.y - y);
          const hot = d < 46;
          ctx.fillStyle = hot
            ? `rgba(${ACCENT}, 0.95)`
            : `rgba(${WHITE}, ${l === 0 || l === LAYERS.length - 1 ? 0.5 : 0.28})`;
          ctx.beginPath();
          ctx.arc(x, y, hot ? 4 : 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05) || 0;
      last = now;
      if (now - lastSpawn > 620) {
        spawn();
        lastSpawn = now;
      }
      draw(dt);
    };

    const start = () => {
      if (runningRef.current || reduced) return;
      runningRef.current = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      runningRef.current = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (onScreen) start();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    if (onScreen && !reduced) start();
    else draw(0);

    return () => {
      stop();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [onScreen, reduced]);

  return (
    <div ref={wrapRef} className="relative h-full min-h-[210px] w-full">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        role="img"
        aria-label="Animated neural network visualization: signals travel between layers of nodes"
      />
      <span className="pointer-events-none absolute bottom-2 right-2 font-mono text-[10px] tracking-[0.18em] text-faint">
        4 · 6 · 6 · 3
      </span>
    </div>
  );
}
