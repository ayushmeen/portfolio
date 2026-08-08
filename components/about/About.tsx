import { Section, SectionHeading } from "@/components/ui/Section";
import WorkflowDiagram from "./WorkflowDiagram";

const focusAreas = [
  "Generative AI",
  "Agentic AI",
  "AI Agents",
  "LLM Applications",
  "RAG Systems",
  "AI Automation",
  "Intelligent Workflows",
  "Frontend Experiences",
];

function Em({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-fg">{children}</span>;
}

export default function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="About"
          title="Building with Intelligence"
          headingId="about-heading"
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 text-[15px] leading-8 text-body lg:col-span-6">
            <p data-reveal>
              I work at the intersection of large language models and product
              engineering. My focus is <Em>agentic systems</Em> — software that
              can reason about a goal, choose the right tools, and execute
              multi-step work with guardrails that hold up in production.
            </p>
            <p data-reveal>
              That spans <Em>RAG pipelines</Em> grounded in real data,{" "}
              <Em>multi-agent orchestration</Em>, evaluation and observability,
              and <Em>automation</Em> that quietly removes manual work. I care
              about the unglamorous parts: retrieval quality, latency budgets,
              failure modes, and cost.
            </p>
            <p data-reveal>
              On the frontend, I build the layer people actually touch —{" "}
              <Em>fast, accessible interfaces</Em> that make complex AI systems
              feel simple.
            </p>

            <ul
              data-reveal-group
              className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-8 sm:grid-cols-2"
            >
              {focusAreas.map((area) => (
                <li
                  key={area}
                  data-reveal-child
                  className="flex items-center gap-2.5 text-sm text-muted"
                >
                  <span className="font-mono text-[10px] text-accent">+</span>
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <div className="relative rounded-2xl border border-line bg-panel/60 p-6 md:p-10 lg:sticky lg:top-28">
              <p className="eyebrow mb-8 flex items-center justify-between">
                <span>The loop I build around</span>
                <span className="text-faint">fig. 01</span>
              </p>
              <WorkflowDiagram />
              <p className="mt-8 border-t border-line pt-6 text-sm leading-6 text-muted">
                Every system I ship is a variation of this loop — the craft is
                in what happens at the arrows: routing, retrieval, validation,
                and knowing when to put a human in the path.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
