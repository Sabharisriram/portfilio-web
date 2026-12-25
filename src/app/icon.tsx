import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070b14",
          border: "1px solid rgba(125,214,255,0.35)",
          borderRadius: "6px",
        }}
      >
        <span
          style={{
            color: "#7dd6ff",
            fontSize: "15px",
            fontWeight: 700,
            fontFamily: "monospace",
            letterSpacing: "-0.5px",
          }}
        >
          SS
        </span>
      </div>
    ),
    { ...size }
  );
}
