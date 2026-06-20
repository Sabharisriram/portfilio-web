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
          background: "#0d0d0f",
          borderRadius: "6px",
        }}
      >
        <span
          style={{
            color: "#f59e0b",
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
