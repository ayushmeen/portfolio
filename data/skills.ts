/**
 * ── EDIT ME ──────────────────────────────────────────────────────────
 * Skill groups rendered in the Skills section. Add / remove freely —
 * the layout adapts. Keep labels short; they render as technical tags.
 * ─────────────────────────────────────────────────────────────────────
 */

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  note: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    index: "A",
    title: "AI / Machine Learning",
    note: "Designing systems around models — not just calling them.",
    skills: [
      "Generative AI",
      "LLMs",
      "AI Agents",
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "Vector Databases",
      "AI Automation",
    ],
  },
  {
    id: "dev",
    index: "B",
    title: "Development",
    note: "The engineering that makes AI usable in production.",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "REST APIs",
      "Git",
      "Docker",
    ],
  },
  {
    id: "tools",
    index: "C",
    title: "AI Frameworks & Tools",
    note: "The current toolchain. It evolves — so does this list.",
    skills: [
      "OpenAI",
      "Anthropic",
      "LangChain",
      "LlamaIndex",
      "CrewAI",
      "MCP",
      "Hugging Face",
    ],
  },
];
