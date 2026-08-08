import type { ReactNode } from "react";
import { Section, SectionHeading } from "@/components/ui/Section";
import AgentVisualizer from "./AgentVisualizer";
import TokenVisualizer from "./TokenVisualizer";
import NeuralNetwork from "./NeuralNetwork";
import PromptSimulator from "./PromptSimulator";

function Panel({
  title,
  tag,
  children,
}: {
  title: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal
      className="flex flex-col overflow-clip rounded-2xl border border-line bg-panel/50 transition-colors duration-500 hover:border-line-bright"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h3 className="text-sm font-medium tracking-tight text-fg">{title}</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
          {tag}
        </span>
      </div>
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
}

export default function Playground() {
  return (
    <Section id="playground" labelledBy="playground-heading">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Experiments"
          title="AI Playground"
          headingId="playground-heading"
          intro="Small, self-contained experiments that make the invisible machinery visible — agents, tokens, networks. Everything runs in your browser; nothing calls an API."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title="Agent Visualizer" tag="reasoning loop">
            <AgentVisualizer />
          </Panel>
          <Panel title="Prompt → Response" tag="simulated">
            <PromptSimulator />
          </Panel>
          <Panel title="Token Visualizer" tag="toy tokenizer">
            <TokenVisualizer />
          </Panel>
          <Panel title="Neural Network" tag="signal flow">
            <NeuralNetwork />
          </Panel>
        </div>
      </div>
    </Section>
  );
}
