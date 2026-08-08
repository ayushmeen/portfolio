/**
 * Designed static fallback for 3D scenes — shown while the scene chunk
 * loads, when WebGL is unavailable, or if a scene crashes. Pure SVG/CSS,
 * so the page never looks broken.
 */
export default function StaticOrb({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative h-full w-full"} aria-hidden="true">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 400 400"
          className="h-[min(70vmin,520px)] w-[min(70vmin,520px)] opacity-80"
          fill="none"
        >
          <defs>
            <radialGradient id="orb-glow" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="rgba(94,234,212,0.16)" />
              <stop offset="55%" stopColor="rgba(139,135,247,0.05)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="190" fill="url(#orb-glow)" />
          <circle cx="200" cy="200" r="96" stroke="rgba(94,234,212,0.35)" strokeWidth="1" />
          <ellipse cx="200" cy="200" rx="150" ry="52" stroke="rgba(255,255,255,0.10)" strokeWidth="1" transform="rotate(-18 200 200)" />
          <ellipse cx="200" cy="200" rx="168" ry="40" stroke="rgba(255,255,255,0.06)" strokeWidth="1" transform="rotate(24 200 200)" />
          <circle cx="200" cy="200" r="60" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="2 6" />
          {[
            [318, 142], [96, 236], [268, 306], [130, 108], [330, 246],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2" fill={i % 2 ? "rgba(94,234,212,0.7)" : "rgba(255,255,255,0.4)"} />
          ))}
        </svg>
      </div>
    </div>
  );
}
