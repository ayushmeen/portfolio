"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Token {
  text: string;
  id: number;
}

/** Deterministic toy hash so token ids and "probabilities" are stable. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Playful approximation of BPE: words split at pseudo-subword boundaries. */
function tokenize(text: string): Token[] {
  const out: Token[] = [];
  for (const word of text.split(/(\s+)/)) {
    if (!word || /^\s+$/.test(word)) continue;
    if (word.length <= 5) {
      out.push({ text: word, id: hash(word) % 50257 });
    } else {
      const cut = Math.ceil(word.length / 2) > 4 ? 4 : Math.ceil(word.length / 2);
      const parts = [word.slice(0, cut), word.slice(cut)];
      parts.forEach((p, i) =>
        out.push({ text: i === 0 ? p : `·${p}`, id: hash(p + i) % 50257 }),
      );
    }
  }
  return out.slice(0, 48);
}

const TINTS = [
  "border-line-bright text-body",
  "border-accent/35 text-body",
  "border-violet/35 text-body",
  "border-line text-muted",
];

export default function TokenVisualizer() {
  const [text, setText] = useState("Attention is all you need — agents just add tools.");
  const [selected, setSelected] = useState<number | null>(0);
  const tokens = useMemo(() => tokenize(text), [text]);

  const sel = selected !== null ? tokens[selected] : undefined;
  const alts = useMemo(() => {
    if (!sel) return [];
    const base = hash(sel.text);
    const words = ["the", "model", "agent", "context", "tool", "human", "data", "loop"];
    return [0, 1, 2].map((i) => ({
      text: words[(base + i * 7) % words.length],
      p: ((base >> (i * 4)) % 14) / 100 + 0.02,
    }));
  }, [sel]);

  return (
    <div className="flex h-full flex-col gap-4">
      <div>
        <label
          htmlFor="token-input"
          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-faint"
        >
          Input text
        </label>
        <textarea
          id="token-input"
          value={text}
          maxLength={160}
          rows={2}
          onChange={(e) => {
            setText(e.target.value);
            setSelected(null);
          }}
          className="w-full resize-none rounded-xl border border-line bg-void/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-faint focus:border-line-bright focus:outline-none"
          placeholder="Type something to tokenize…"
        />
      </div>

      <div className="min-h-[84px] flex-1">
        <div className="flex flex-wrap gap-1.5" aria-label="Tokens">
          {tokens.map((token, i) => (
            <motion.button
              key={`${token.id}-${i}`}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.015, 0.4) }}
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
              aria-label={`Token ${token.text}, id ${token.id}`}
              className={cn(
                "rounded-md border px-1.5 py-0.5 font-mono text-[11px] transition-colors",
                TINTS[token.id % TINTS.length],
                selected === i && "border-accent bg-accent-soft text-fg",
              )}
            >
              {token.text}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-void/70 px-4 py-3">
        {sel ? (
          <p className="font-mono text-[11px] leading-5 text-muted">
            <span className="text-accent">#{sel.id}</span> “{sel.text.replace("·", "")}” · next-token sim:{" "}
            {alts.map((a, i) => (
              <span key={a.text}>
                {i > 0 && " · "}
                <span className="text-body">{a.text}</span>{" "}
                <span className="text-faint">{a.p.toFixed(2)}</span>
              </span>
            ))}
          </p>
        ) : (
          <p className="font-mono text-[11px] leading-5 text-faint">
            Select a token to inspect it.
          </p>
        )}
      </div>

      <p className="flex justify-between font-mono text-[10px] tracking-[0.16em] text-faint">
        <span>≈ {tokens.length} TOKENS · {text.length} CHARS</span>
        <span>SIMULATED — REAL BPE DIFFERS</span>
      </p>
    </div>
  );
}
