import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import SplitWords from "@/components/animations/SplitWords";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}

export function Section({ id, className, children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("section-pad relative scroll-mt-20", className)}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  headingId: string;
  intro?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  headingId,
  intro,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <p className="eyebrow" data-reveal>
        <span className="text-accent">{index}</span>
        <span className="mx-3 inline-block h-px w-8 translate-y-[-3px] bg-line-bright align-middle" />
        {label}
      </p>
      <h2
        id={headingId}
        className="mt-5 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-fg"
      >
        <SplitWords text={title} />
      </h2>
      {intro ? (
        <p data-reveal className="mt-6 max-w-xl text-[15px] leading-7 text-body">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
