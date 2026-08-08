"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOnScreen, usePrefersReducedMotion } from "@/lib/hooks";

const STAGES = [
  { id: "THINK", log: "parsing objective · identifying constraints" },
  { id: "PLAN", log: "decomposed into 3 steps · selecting tools" },
  { id: "TOOL", log: 'call → search("vector db benchmarks")' },
  { id: "OBSERVE", log: "12 results · extracting relevant spans" },
  { id: "ACT", log: "writing summary → citing 4 sources" },
] as const;

interface LogLine {
  key: number;
  stage: string;
  text: string;
}

/** The agent reasoning loop, visualized: THINK → PLAN → TOOL → OBSERVE → ACT. */
export default function AgentVisualizer() {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(rootRef, "0px");

  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const stepRef = useRef(0);
  const counter = useRef(0);

  const shouldRun = playing && onScreen && !reduced;

  useEffect(() => {
    if (!shouldRun) return;
    const t = window.setInterval(() => {
      // Side effects live here, not inside a state updater (StrictMode-safe)
      stepRef.current = (stepRef.current + 1) % STAGES.length;
      counter.current += 1;
      const stage = STAGES[stepRef.current];
      const line = { key: counter.current, stage: stage.id, text: stage.log };
      setStep(stepRef.current);
      setLogs((old) => [...old, line].slice(-4));
    }, 1600);
    return () => window.clearInterval(t);
  }, [shouldRun]);

  const reset = () => {
    stepRef.current = 0;
    counter.current = 0;
    setStep(0);
    setLogs([]);
  };

  const lastKey = logs.length ? logs[logs.length - 1].key : 0;
  const loop = Math.floor(lastKey / STAGES.length) + 1;

  return (
    <div ref={rootRef} className="flex h-full flex-col gap-4">
      {/* Stage pills */}
      <div className="flex flex-wrap items-center gap-1.5" role="list" aria-label="Agent loop stages">
        {STAGES.map((stage, i) => (
          <div key={stage.id} role="listitem" className="flex items-center gap-1.5">
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] transition-all duration-300",
                i === step
                  ? "border-accent/60 bg-accent-soft text-accent"
                  : "border-line text-faint",
              )}
              aria-current={i === step ? "step" : undefined}
            >
              {stage.id}
            </span>
            {i < STAGES.length - 1 && (
              <ArrowRight size={10} className="text-faint" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {/* Trace */}
      <div
        className="min-h-[118px] flex-1 rounded-xl border border-line bg-void/70 p-4"
        aria-live="polite"
        aria-label="Simulated agent trace"
      >
        <AnimatePresence initial={false}>
          {logs.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-[11px] leading-6 text-faint"
            >
              {reduced ? "Press play to step through the loop." : "spinning up agent…"}
            </motion.p>
          )}
          {logs.map((line) => (
            <motion.p
              key={line.key}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[11px] leading-6 text-muted"
            >
              <span className="text-accent/80">{line.stage.toLowerCase().padEnd(8)}</span>
              {line.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause simulation" : "Play simulation"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-body transition-colors hover:border-line-bright hover:text-fg"
          >
            {playing ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset simulation"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-body transition-colors hover:border-line-bright hover:text-fg"
          >
            <RotateCcw size={12} />
          </button>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-faint">
          LOOP {String(loop).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
