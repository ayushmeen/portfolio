const STEPS = ["User", "Agent", "Tools", "Knowledge", "Action"];

/**
 * The agentic loop, drawn as a quiet circuit. Node borders pulse in
 * sequence and a signal travels along each connector (pure CSS, so it
 * costs nothing and dies gracefully under prefers-reduced-motion).
 */
export default function WorkflowDiagram() {
  return (
    <figure aria-label={`AI workflow: ${STEPS.join(", then ")}`} className="w-full">
      {/* Horizontal — md and up */}
      <svg
        viewBox="0 0 660 96"
        className="hidden w-full md:block"
        fill="none"
        aria-hidden="true"
      >
        {STEPS.map((step, i) => {
          const x = 8 + i * 136;
          return (
            <g key={step}>
              <rect
                x={x}
                y={30}
                width={104}
                height={36}
                rx={9}
                className="wf-node"
                style={{ animationDelay: `${i * 1.4}s` }}
                fill="var(--color-panel)"
                strokeWidth="1"
              />
              <text
                x={x + 52}
                y={52.5}
                textAnchor="middle"
                fill="var(--color-fg)"
                fontSize="12.5"
                fontFamily="var(--font-mono)"
                letterSpacing="0.08em"
              >
                {step.toUpperCase()}
              </text>
              {i < STEPS.length - 1 && (
                <g>
                  <line
                    x1={x + 108}
                    y1={48}
                    x2={x + 132}
                    y2={48}
                    stroke="var(--color-line-bright)"
                    strokeWidth="1"
                  />
                  <line
                    x1={x + 108}
                    y1={48}
                    x2={x + 132}
                    y2={48}
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    pathLength={120}
                    strokeDasharray="14 106"
                    className="animate-flow"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                </g>
              )}
            </g>
          );
        })}
        {/* Feedback return line: Action → User */}
        <path
          d="M 606 66 C 606 88, 60 88, 60 66"
          stroke="var(--color-line)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <text
          x={330}
          y={91}
          textAnchor="middle"
          fill="var(--color-faint)"
          fontSize="9"
          fontFamily="var(--font-mono)"
          letterSpacing="0.22em"
        >
          FEEDBACK
        </text>
      </svg>

      {/* Vertical — below md */}
      <svg
        viewBox="0 0 240 330"
        className="mx-auto w-full max-w-[240px] md:hidden"
        fill="none"
        aria-hidden="true"
      >
        {STEPS.map((step, i) => {
          const y = 6 + i * 66;
          return (
            <g key={step}>
              <rect
                x={58}
                y={y}
                width={124}
                height={36}
                rx={9}
                className="wf-node"
                style={{ animationDelay: `${i * 1.4}s` }}
                fill="var(--color-panel)"
                strokeWidth="1"
              />
              <text
                x={120}
                y={y + 22.5}
                textAnchor="middle"
                fill="var(--color-fg)"
                fontSize="12.5"
                fontFamily="var(--font-mono)"
                letterSpacing="0.08em"
              >
                {step.toUpperCase()}
              </text>
              {i < STEPS.length - 1 && (
                <>
                  <line
                    x1={120}
                    y1={y + 40}
                    x2={120}
                    y2={y + 62}
                    stroke="var(--color-line-bright)"
                    strokeWidth="1"
                  />
                  <line
                    x1={120}
                    y1={y + 40}
                    x2={120}
                    y2={y + 62}
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    pathLength={120}
                    strokeDasharray="14 106"
                    className="animate-flow"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="sr-only">
        Diagram of an agentic loop: a user request flows through an agent,
        which uses tools and knowledge to take an action, feeding results back
        to the user.
      </figcaption>
    </figure>
  );
}
