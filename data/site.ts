/**
 * ── EDIT ME ──────────────────────────────────────────────────────────
 * Central site configuration. Everything personal lives here:
 * name, role, bio, email, URLs, SEO copy. Components read from this
 * file — you should never need to touch component code to update it.
 * ─────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Ayush",
  wordmark: "AYUSH",
  role: "Gen AI Engineer",
  headline: ["GEN AI", "ENGINEER"],
  tagline:
    "I build intelligent systems, AI agents, and products that turn complex problems into useful experiences.",
  intro:
    "I'm Ayush — an engineer focused on generative and agentic AI. I design and ship LLM-powered systems: autonomous agents, retrieval pipelines, and the interfaces that make them feel effortless.",
  availability: "Available for AI Opportunities",
  email: "ayushmeena16789@gmail.com",

  /** Used for metadata, sitemap, robots and Open Graph. Replace with your deployed domain. */
  url: "https://ayush-portfolio.example.com",

  seo: {
    title: "Ayush — Gen AI Engineer",
    description:
      "Generative & Agentic AI engineer building intelligent systems: AI agents, RAG pipelines, LLM applications and the modern interfaces around them.",
    keywords: [
      "Gen AI Engineer",
      "Agentic AI",
      "AI Agents",
      "LLM",
      "RAG",
      "Generative AI",
      "Creative Developer",
      "Portfolio",
    ],
  },

  footer: {
    line: "AYUSH — GEN AI ENGINEER",
    copyright: "© 2026 Ayush",
    colophon: "Next.js · React Three Fiber · GSAP",
  },
} as const;
