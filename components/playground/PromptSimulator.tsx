"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CornerDownLeft } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const PRESETS = [
  {
    q: "What do you actually build?",
    a: "Agentic systems around LLMs — planning loops, tool use, retrieval, and the interfaces that make them usable. The experiments on this page are miniatures of that work.",
  },
  {
    q: "Explain RAG in one line.",
    a: "Retrieve the right context first, then let the model answer with receipts — grounded, cited, checkable.",
  },
  {
    q: "Why agents instead of one big prompt?",
    a: "Real work is multi-step: decide, act, observe, correct. Agents make each step observable and recoverable, instead of hoping one giant completion gets everything right.",
  },
];

const FALLBACK =
  "This panel is a simulation — no API calls leave your browser. The production versions of these systems are one message away: scroll to the contact section.";

interface Turn {
  role: "user" | "ai";
  text: string;
  done: boolean;
}

export default function PromptSimulator() {
  const reduced = usePrefersReducedMotion();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => window.clearInterval(timer.current), []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, busy]);

  const ask = (question: string, answer: string) => {
    if (busy) return;
    setBusy(true);
    setTurns((t) => [...t.slice(-4), { role: "user", text: question, done: true }]);

    window.setTimeout(() => {
      if (reduced) {
        setTurns((t) => [...t, { role: "ai", text: answer, done: true }]);
        setBusy(false);
        return;
      }
      setTurns((t) => [...t, { role: "ai", text: "", done: false }]);
      let i = 0;
      timer.current = window.setInterval(() => {
        i = Math.min(i + 3, answer.length);
        const done = i >= answer.length;
        setTurns((t) => {
          const copy = [...t];
          copy[copy.length - 1] = { role: "ai", text: answer.slice(0, i), done };
          return copy;
        });
        if (done) {
          window.clearInterval(timer.current);
          setBusy(false);
        }
      }, 24);
    }, 550);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;
    setInput("");
    const preset = PRESETS.find((p) => p.q.toLowerCase() === q.toLowerCase());
    ask(q, preset?.a ?? FALLBACK);
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <div
        ref={scrollRef}
        className="min-h-[150px] flex-1 space-y-3 overflow-y-auto rounded-xl border border-line bg-void/70 p-4"
        aria-live="polite"
      >
        {turns.length === 0 && (
          <p className="font-mono text-[11px] leading-6 text-faint">
            Pick a prompt below — the response is canned, the interaction is real.
          </p>
        )}
        {turns.map((turn, i) => (
          <div key={i} className={cn("flex", turn.role === "user" && "justify-end")}>
            <p
              className={cn(
                "max-w-[90%] rounded-lg px-3 py-2 text-[13px] leading-6",
                turn.role === "user"
                  ? "bg-elevated text-fg"
                  : "border border-line text-body",
              )}
            >
              {turn.text}
              {!turn.done && (
                <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-caret bg-accent" />
              )}
            </p>
          </div>
        ))}
        {busy && turns[turns.length - 1]?.role === "user" && (
          <p className="font-mono text-[11px] text-faint">
            thinking
            <span className="animate-caret">…</span>
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.q}
            type="button"
            disabled={busy}
            onClick={() => ask(p.q, p.a)}
            className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-line-bright hover:text-fg disabled:opacity-40"
          >
            {p.q}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <label htmlFor="sim-prompt" className="sr-only">
          Ask the simulated assistant
        </label>
        <input
          id="sim-prompt"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Or type your own…"
          maxLength={120}
          className="h-9 flex-1 rounded-full border border-line bg-void/70 px-4 text-[13px] text-fg placeholder:text-faint focus:border-line-bright focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send prompt"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-body transition-colors hover:border-accent/50 hover:text-accent disabled:opacity-40"
        >
          <CornerDownLeft size={13} />
        </button>
      </form>
    </div>
  );
}
