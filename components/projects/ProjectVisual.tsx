import type { ProjectVisualKind } from "@/data/projects";

/**
 * Procedural line-art previews — one visual language across projects,
 * zero image weight. Swap for real screenshots by replacing the branch
 * for a given kind with an <Image>.
 */

const STROKE = "rgba(255,255,255,0.13)";
const ACCENT = "var(--color-accent)";
const ACCENT_DIM = "rgba(94,234,212,0.45)";
const MUTED = "var(--color-muted)";
const FAINT = "var(--color-faint)";
const PANEL = "var(--color-elevated)";
const MONO = "var(--font-mono)";

function Box({
  x,
  y,
  w,
  h,
  label,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill={PANEL}
        stroke={accent ? ACCENT_DIM : STROKE}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fontSize="11"
        fontFamily={MONO}
        letterSpacing="0.14em"
        fill={accent ? ACCENT : MUTED}
      >
        {label}
      </text>
    </g>
  );
}

function Flow({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} stroke={STROKE} strokeWidth="1" fill="none" />
      <path
        d={d}
        stroke={ACCENT}
        strokeWidth="1.4"
        fill="none"
        pathLength={120}
        strokeDasharray="12 108"
        className="animate-flow"
        style={{ animationDelay: `${delay}s` }}
      />
    </>
  );
}

function AgentVisual() {
  return (
    <>
      {/* Orbit */}
      <g className="animate-spin-slow" style={{ transformOrigin: "400px 250px" }}>
        <circle cx={400} cy={250} r={148} stroke={STROKE} strokeDasharray="2 7" fill="none" />
        <circle cx={400} cy={102} r={3} fill={ACCENT} />
        <circle cx={548} cy={250} r={2.5} fill={FAINT} />
        <circle cx={400} cy={398} r={2.5} fill={FAINT} />
      </g>

      <Flow d="M 400 172 L 400 118" delay={0} />
      <Flow d="M 478 250 L 574 250" delay={0.6} />
      <Flow d="M 400 328 L 400 382" delay={1.2} />
      <Flow d="M 322 250 L 226 250" delay={1.8} />

      {/* Core */}
      <circle cx={400} cy={250} r={78} fill={PANEL} stroke={STROKE} />
      <circle cx={400} cy={250} r={78} stroke={ACCENT_DIM} strokeDasharray="10 230" pathLength={240} className="animate-flow" fill="none" />
      <text x={400} y={246} textAnchor="middle" fontSize="13" fontFamily={MONO} letterSpacing="0.22em" fill="var(--color-fg)">
        AGENT
      </text>
      <text x={400} y={266} textAnchor="middle" fontSize="9" fontFamily={MONO} letterSpacing="0.18em" fill={FAINT}>
        PLAN · ACT · OBSERVE
      </text>

      <Box x={348} y={62} w={104} h={34} label="SEARCH" accent />
      <Box x={578} y={233} w={104} h={34} label="READ" />
      <Box x={348} y={404} w={104} h={34} label="CITE" />
      <Box x={118} y={233} w={104} h={34} label="MEMORY" />

      <text x={64} y={468} fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={FAINT}>
        PLANNER–EXECUTOR LOOP
      </text>
      <text x={640} y={72} fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={FAINT}>
        RUN 0042
      </text>
    </>
  );
}

function WorkflowVisual() {
  const lanes = [
    { y: 130, label: "RESEARCHER" },
    { y: 250, label: "WRITER" },
    { y: 370, label: "REVIEWER" },
  ];
  return (
    <>
      {lanes.map((lane) => (
        <g key={lane.label}>
          <line x1={70} y1={lane.y} x2={730} y2={lane.y} stroke={STROKE} strokeDasharray="1 6" />
          <text x={70} y={lane.y - 14} fontSize="10" fontFamily={MONO} letterSpacing="0.22em" fill={FAINT}>
            {lane.label}
          </text>
        </g>
      ))}

      <Flow d="M 262 130 L 330 130 C 370 130 370 250 410 250" delay={0.2} />
      <Flow d="M 490 250 C 530 250 530 370 570 370" delay={1.0} />
      <path d="M 610 370 C 700 370 700 130 262 130" stroke={STROKE} strokeWidth="1" strokeDasharray="3 6" fill="none" />

      <Box x={150} y={112} w={112} h={36} label="GATHER" accent />
      <Box x={410} y={232} w={80} h={36} label="DRAFT" />
      <Box x={570} y={352} w={96} h={36} label="REVIEW" />

      {/* Human approval gate */}
      <g>
        <rect x={506} y={296} width={26} height={26} rx={6} transform="rotate(45 519 309)" fill={PANEL} stroke={ACCENT_DIM} />
        <text x={548} y={306} fontSize="9" fontFamily={MONO} letterSpacing="0.16em" fill={ACCENT}>
          HUMAN
        </text>
        <text x={548} y={318} fontSize="9" fontFamily={MONO} letterSpacing="0.16em" fill={FAINT}>
          GATE
        </text>
      </g>

      {/* Shared state */}
      <rect x={560} y={54} width={170} height={44} rx={9} fill={PANEL} stroke={STROKE} />
      <text x={645} y={73} textAnchor="middle" fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={MUTED}>
        SHARED STATE
      </text>
      <text x={645} y={88} textAnchor="middle" fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill={FAINT}>
        typed · replayable
      </text>
      {[206, 250, 294].map((x, i) => (
        <line key={i} x1={560 + i * 60 + 30} y1={98} x2={560 + i * 60 + 30} y2={118} stroke={STROKE} strokeDasharray="2 4" />
      ))}

      <text x={64} y={468} fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={FAINT}>
        ORCHESTRATION TRACE
      </text>
    </>
  );
}

function RagVisual() {
  const dots: Array<[number, number, boolean]> = [];
  for (let col = 0; col < 6; col++) {
    for (let row = 0; row < 7; row++) {
      dots.push([320 + col * 26, 130 + row * 26, false]);
    }
  }
  const hot = new Set([9, 17, 24, 31]);
  return (
    <>
      {/* Source documents */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={84 + i * 10} y={120 + i * 54} width={116} height={66} rx={7} fill={PANEL} stroke={STROKE} />
          {[0, 1, 2].map((l) => (
            <line
              key={l}
              x1={98 + i * 10}
              y1={140 + i * 54 + l * 12}
              x2={98 + i * 10 + (l === 2 ? 48 : 80)}
              y2={140 + i * 54 + l * 12}
              stroke={FAINT}
              strokeWidth="1.5"
              opacity="0.5"
            />
          ))}
        </g>
      ))}
      <text x={84} y={100} fontSize="10" fontFamily={MONO} letterSpacing="0.22em" fill={FAINT}>
        DOCUMENTS
      </text>

      <Flow d="M 214 190 L 300 190" delay={0.4} />

      {/* Vector space */}
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={hot.has(i) ? 3.4 : 2}
          fill={hot.has(i) ? ACCENT : "rgba(255,255,255,0.22)"}
        />
      ))}
      <rect x={300} y={108} width={188} height={210} rx={10} stroke={STROKE} fill="none" strokeDasharray="3 6" />
      <text x={300} y={96} fontSize="10" fontFamily={MONO} letterSpacing="0.22em" fill={FAINT}>
        VECTOR INDEX
      </text>

      {/* Query + answer */}
      <Box x={96} y={382} w={110} h={36} label="QUERY" accent />
      <Flow d="M 206 400 C 280 400 300 340 330 320" delay={0} />
      <Flow d="M 488 214 L 574 214" delay={1.1} />

      <rect x={574} y={160} width={152} height={108} rx={9} fill={PANEL} stroke={ACCENT_DIM} />
      <text x={650} y={186} textAnchor="middle" fontSize="11" fontFamily={MONO} letterSpacing="0.18em" fill={ACCENT}>
        ANSWER
      </text>
      {[0, 1, 2].map((l) => (
        <line key={l} x1={592} y1={202 + l * 13} x2={592 + (l === 2 ? 60 : 104)} y2={202 + l * 13} stroke={MUTED} strokeWidth="1.5" opacity="0.45" />
      ))}
      <text x={592} y={256} fontSize="9" fontFamily={MONO} letterSpacing="0.1em" fill={FAINT}>
        [1] [2] [3] cited
      </text>

      <text x={64} y={468} fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={FAINT}>
        HYBRID RETRIEVAL · RERANKED
      </text>
    </>
  );
}

function ProductivityVisual() {
  return (
    <>
      {/* Inbox */}
      <rect x={84} y={96} width={150} height={214} rx={9} fill={PANEL} stroke={STROKE} />
      <text x={100} y={122} fontSize="10" fontFamily={MONO} letterSpacing="0.22em" fill={MUTED}>
        INBOX
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={98}
            y={136 + i * 40}
            width={122}
            height={30}
            rx={6}
            fill="none"
            stroke={i === 1 ? ACCENT_DIM : STROKE}
          />
          <circle cx={112} cy={151 + i * 40} r={3} fill={i === 1 ? ACCENT : FAINT} />
          <line x1={124} y1={151 + i * 40} x2={196} y2={151 + i * 40} stroke={FAINT} strokeWidth="1.5" opacity="0.5" />
        </g>
      ))}

      <Flow d="M 234 200 L 330 200 L 330 236" delay={0.2} />

      {/* Classifier */}
      <rect x={296} y={236} width={68} height={68} rx={12} transform="rotate(45 330 270)" fill={PANEL} stroke={ACCENT_DIM} />
      <text x={330} y={266} textAnchor="middle" fontSize="9.5" fontFamily={MONO} letterSpacing="0.14em" fill={ACCENT}>
        CLASSIFY
      </text>
      <text x={330} y={280} textAnchor="middle" fontSize="9" fontFamily={MONO} letterSpacing="0.1em" fill={FAINT}>
        + extract
      </text>

      <Flow d="M 378 270 C 460 270 470 132 560 132" delay={0.9} />
      <Flow d="M 378 270 L 560 270" delay={1.3} />
      <Flow d="M 378 270 C 460 270 470 404 560 404" delay={1.7} />

      <Box x={560} y={114} w={150} h={36} label="TASKS" />
      <Box x={560} y={252} w={150} h={36} label="DRAFTS" accent />
      <Box x={560} y={386} w={150} h={36} label="DAILY BRIEF" />

      {/* Approval note */}
      <text x={560} y={306} fontSize="9" fontFamily={MONO} letterSpacing="0.12em" fill={FAINT}>
        human approves · MCP connected
      </text>

      <text x={64} y={468} fontSize="10" fontFamily={MONO} letterSpacing="0.2em" fill={FAINT}>
        TRIAGE PIPELINE
      </text>
    </>
  );
}

export default function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {kind === "agent" && <AgentVisual />}
      {kind === "workflow" && <WorkflowVisual />}
      {kind === "rag" && <RagVisual />}
      {kind === "productivity" && <ProductivityVisual />}
    </svg>
  );
}
