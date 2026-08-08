/**
 * ── EDIT ME ──────────────────────────────────────────────────────────
 * Projects rendered in the Projects section. These four are realistic
 * placeholders — replace titles, copy, tech and links with your own.
 * `visual` picks a procedural preview: "agent" | "workflow" | "rag" |
 * "productivity". Swap in real screenshots later by extending
 * ProjectVisual.tsx if you prefer images.
 * ─────────────────────────────────────────────────────────────────────
 */

export type ProjectVisualKind = "agent" | "workflow" | "rag" | "productivity";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  github: string; // ← replace with real repo URLs
  demo: string; //   ← replace with real demo URLs
  visual: ProjectVisualKind;
  year: string;
}

export const projects: Project[] = [
  {
    id: "research-agent",
    index: "01",
    title: "Autonomous AI Research Agent",
    tagline: "An agent that plans, searches, reads, and writes cited research briefs.",
    description:
      "A planner–executor agent that decomposes a research question, runs tool calls for web search and document reading, and synthesizes findings into a structured, citation-backed report.",
    problem:
      "Deep research means hours of tab-juggling, skimming, and manual note-taking — and the sources rarely survive into the final document.",
    solution:
      "A plan → search → read → synthesize loop with tool use, working memory, and structured output. Every claim keeps a pointer back to its source.",
    tech: ["Python", "LangChain", "OpenAI", "FastAPI", "Next.js"],
    github: "https://github.com/your-username/research-agent",
    demo: "https://your-demo-url.example.com",
    visual: "agent",
    year: "2025",
  },
  {
    id: "multi-agent-platform",
    index: "02",
    title: "Multi-Agent Workflow Platform",
    tagline: "Specialized agents collaborating on shared state — with humans in the loop.",
    description:
      "An orchestration layer where researcher, writer, and reviewer agents pass typed artifacts through a shared state machine, with approval gates and full run traces.",
    problem:
      "Single-prompt LLM calls fall apart on multi-step workflows that need review, retries, and clean hand-offs between specialized roles.",
    solution:
      "Role-scoped agents communicating through a typed state store. Every transition is observable, replayable, and interruptible by a human reviewer.",
    tech: ["TypeScript", "Next.js", "CrewAI", "Anthropic", "PostgreSQL"],
    github: "https://github.com/your-username/multi-agent-platform",
    demo: "https://your-demo-url.example.com",
    visual: "workflow",
    year: "2025",
  },
  {
    id: "rag-assistant",
    index: "03",
    title: "RAG Knowledge Assistant",
    tagline: "Chat over private documents with retrieval that shows its work.",
    description:
      "A retrieval-augmented assistant over private document collections — hybrid search, reranking, and streaming answers with inline citations and a visible retrieval trace.",
    problem:
      "Generic chatbots hallucinate confidently when asked about internal knowledge they were never trained on.",
    solution:
      "Chunked and embedded documents behind hybrid retrieval (dense + keyword) with reranking. Answers stream with citations you can click to verify.",
    tech: ["Python", "LlamaIndex", "Embeddings", "Vector DB", "React"],
    github: "https://github.com/your-username/rag-assistant",
    demo: "https://your-demo-url.example.com",
    visual: "rag",
    year: "2024",
  },
  {
    id: "productivity-system",
    index: "04",
    title: "AI-Powered Productivity System",
    tagline: "Automations that quietly turn unstructured input into organized work.",
    description:
      "A personal automation layer that classifies incoming items, extracts action points, and routes them into tasks, drafts, and daily plans a human approves.",
    problem:
      "Knowledge work drowns in unstructured input — messages, notes, and requests that all need manual triage before anything happens.",
    solution:
      "MCP-connected automations that classify, extract, and route. The system drafts; the human decides. Nothing ships without approval.",
    tech: ["TypeScript", "MCP", "Anthropic", "Node.js", "Automation"],
    github: "https://github.com/your-username/productivity-system",
    demo: "https://your-demo-url.example.com",
    visual: "productivity",
    year: "2024",
  },
];

/* ── Featured case study (the scroll-driven architecture section) ──── */

export interface PipelineNode {
  id: string;
  label: string;
  sub: string;
}

export const caseStudy = {
  eyebrow: "Featured Case Study",
  title: "Anatomy of a Research Agent",
  intro:
    "How Project 01 actually works — scroll through the pipeline, from a plain-language question to a cited, structured answer.",
  pipeline: [
    { id: "user", label: "User", sub: "A question in plain language" },
    { id: "llm", label: "LLM", sub: "Reasoning engine — plans and drafts" },
    { id: "agent", label: "Agent", sub: "The loop: decide → act → observe" },
    { id: "tools", label: "Tools", sub: "search() · read() · cite()" },
    { id: "memory", label: "Memory", sub: "Working state across steps" },
    { id: "knowledge", label: "Knowledge Base", sub: "Embedded sources · vector index" },
    { id: "action", label: "Action", sub: "A structured, cited report" },
  ] satisfies PipelineNode[],
  stages: [
    {
      k: "01 — Input",
      title: "One question in",
      body: "The user asks a single question. Everything below exists so the answer comes back grounded — not guessed.",
    },
    {
      k: "02 — The loop",
      title: "Reason, act, observe",
      body: "The LLM plans. The agent executes tool calls, writes results to memory, and checks them against retrieved knowledge before the next step.",
    },
    {
      k: "03 — Output",
      title: "A cited artifact out",
      body: "The final action isn't a chat bubble — it's a structured report with citations that survive copy-paste into real work.",
    },
  ],
};
