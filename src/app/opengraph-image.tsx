import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sabhari Sriram — AI/ML Engineer";

export default function OGImage() {
  const tags = ["FastAPI", "LLMs", "RAG", "MLOps", "Docker"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0d0d0f",
          padding: "0 88px",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Top amber accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "#f59e0b",
          }}
        />

        {/* SS badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "52px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "48px",
              height: "48px",
              background: "rgba(245,158,11,0.12)",
              border: "1px solid rgba(245,158,11,0.3)",
              borderRadius: "8px",
              color: "#f59e0b",
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            SS
          </div>
          <span
            style={{
              color: "#5a5a6a",
              fontSize: "13px",
              fontFamily: "monospace",
              letterSpacing: "0.18em",
              textTransform: "uppercase" as const,
            }}
          >
            sabharisriram · ai/ml engineer
          </span>
        </div>

        {/* Name */}
        <div
          style={{
            color: "#f0f0f5",
            fontSize: "76px",
            fontWeight: 700,
            letterSpacing: "-3px",
            lineHeight: 1.05,
            marginBottom: "22px",
          }}
        >
          Sabhari Sriram
        </div>

        {/* Tagline */}
        <div
          style={{
            color: "#f59e0b",
            fontSize: "26px",
            fontWeight: 600,
            letterSpacing: "-0.3px",
            lineHeight: 1.35,
            maxWidth: "880px",
            marginBottom: "28px",
          }}
        >
          AI/ML Engineer building production-grade LLM systems and MLOps platforms
        </div>

        {/* Subtext */}
        <div
          style={{
            color: "#8a8a99",
            fontSize: "19px",
            lineHeight: 1.65,
            maxWidth: "700px",
          }}
        >
          ML systems that don't just work in notebooks — they run in production,
          with monitoring, rollback, and observability built in.
        </div>

        {/* Tech tags — bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "72px",
            right: "88px",
            display: "flex",
            gap: "10px",
          }}
        >
          {tags.map((t) => (
            <div
              key={t}
              style={{
                padding: "6px 14px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "4px",
                color: "#8a8a99",
                fontSize: "13px",
                fontFamily: "monospace",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
