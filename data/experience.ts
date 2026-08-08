/**
 * ── EDIT ME ──────────────────────────────────────────────────────────
 * Experience timeline data. These entries are intentionally generic
 * placeholders (no invented companies or statistics). Replace `org`,
 * dates, points and `impact` with your real history. `impact` is
 * optional — leave it as null until you have a measurable outcome.
 * ─────────────────────────────────────────────────────────────────────
 */

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  points: string[];
  tech: string[];
  /** A single measurable outcome, e.g. "Cut triage time by 60%". */
  impact: string | null;
}

export const experience: ExperienceEntry[] = [
  {
    id: "current",
    role: "AI Engineer",
    org: "Independent", // ← replace with your company
    period: "2025 — Present",
    summary:
      "Building AI-powered workflows, agent systems, automation pipelines, and intelligent applications.",
    points: [
      "Designed and shipped agentic systems: planning loops, tool use, and human-approval gates.",
      "Built RAG pipelines end-to-end — chunking, embeddings, hybrid retrieval, reranking, evaluation.",
      "Developed the product layer: fast, accessible interfaces around LLM systems.",
    ],
    tech: ["Python", "TypeScript", "LangChain", "Anthropic", "OpenAI", "Next.js"],
    impact: null, // ← e.g. "Automated N hours/week of manual research"
  },
  {
    id: "freelance",
    role: "AI Developer",
    org: "Freelance", // ← replace with client / company names
    period: "2024 — 2025",
    summary:
      "Delivered LLM-powered features and automations for client products.",
    points: [
      "Integrated LLM APIs into existing products: summarization, extraction, classification.",
      "Prototyped and validated AI features quickly, then hardened the winners for production.",
      "Set up prompt evaluation and regression checks so quality didn't drift silently.",
    ],
    tech: ["Python", "OpenAI", "FastAPI", "React", "PostgreSQL"],
    impact: null,
  },
  {
    id: "foundation",
    role: "Frontend Developer",
    org: "Early work", // ← replace
    period: "2023 — 2024",
    summary:
      "Built modern web applications — the foundation the AI work now stands on.",
    points: [
      "Shipped responsive, accessible interfaces with React, Next.js, and TypeScript.",
      "Learned the discipline of performance budgets, semantic markup, and clean component architecture.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    impact: null,
  },
];
