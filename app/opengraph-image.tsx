import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070809",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#eceef0",
              fontSize: 26,
              letterSpacing: 10,
            }}
          >
            {site.wordmark}
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#5eead4" }} />
          </div>
          <div style={{ color: "#7d838d", fontSize: 20, letterSpacing: 6 }}>PORTFOLIO 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#eceef0",
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.02,
            }}
          >
            GEN AI
          </div>
          <div
            style={{
              color: "#4e545e",
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1.02,
            }}
          >
            ENGINEER
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ color: "#a9aeb6", fontSize: 24 }}>
            Intelligent systems · AI agents · useful experiences
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: 8, background: "#5eead4" }} />
            <div style={{ color: "#5eead4", fontSize: 18, letterSpacing: 3 }}>
              AVAILABLE FOR AI OPPORTUNITIES
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
