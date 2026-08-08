import { Section, SectionHeading } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Capabilities"
          title="What I work with"
          headingId="skills-heading"
          intro="Grouped by how I actually use them — models and methods, the engineering around them, and the current toolchain."
        />

        <div>
          {skillGroups.map((group) => (
            <div
              key={group.id}
              data-reveal-group
              className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14"
            >
              <div className="md:col-span-4">
                <p className="eyebrow">
                  <span className="text-accent">{group.index}</span>
                  <span className="mx-2 text-faint">/</span>
                  {group.id === "ai" ? "models" : group.id === "dev" ? "engineering" : "toolchain"}
                </p>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-fg md:text-2xl">
                  {group.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted">{group.note}</p>
              </div>

              <ul className="flex flex-wrap content-start items-start gap-2.5 md:col-span-8">
                {group.skills.map((skill) => (
                  <li key={skill} data-reveal-child>
                    <span className="inline-flex items-center rounded-full border border-line px-4 py-2 text-sm text-body transition-colors duration-300 hover:border-accent/40 hover:bg-accent-soft hover:text-fg">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="border-t border-line" />
        </div>

        <p data-reveal className="mt-8 font-mono text-[11px] tracking-[0.14em] text-faint">
          {"// Editable in "}
          <span className="text-muted">data/skills.ts</span>
          {" — the layout adapts."}
        </p>
      </div>
    </Section>
  );
}
