import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sabhari Sriram — AI Engineer";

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
          background: "#070b14",
          backgroundImage:
            "linear-gradient(rgba(148,180,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,180,255,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#4ade80",
            }}
          />
          <span style={{ color: "#94a2bd", fontSize: "24px" }}>
            AI Engineer at Neural Defend
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#e9edf6",
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            AI systems that survive
          </span>
          <span
            style={{
              color: "#e9edf6",
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            contact with production.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{ color: "#7dd6ff", fontSize: "28px", fontWeight: 600 }}
          >
            Sabhari Sriram
          </span>
          <span style={{ color: "#5b6880", fontSize: "22px" }}>
            LLMs · RAG · MLOps · Observability
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
