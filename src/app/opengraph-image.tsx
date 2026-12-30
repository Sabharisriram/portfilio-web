import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sabhari Sriram, AI Engineer. AI systems that survive contact with production.";

const INK = "#0b1020";

export default async function OpengraphImage() {
  const fontDir = join(process.cwd(), "src", "fonts");
  const [bold, medium] = await Promise.all([
    readFile(join(fontDir, "archivo-800.ttf")),
    readFile(join(fontDir, "archivo-500.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f6f8",
          backgroundImage:
            "linear-gradient(rgba(31,59,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(31,59,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "64px 72px",
          fontFamily: "Archivo",
          color: INK,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "92px", fontWeight: 800, letterSpacing: "-4px", lineHeight: 1 }}>
            AI systems that
          </span>
          <span style={{ fontSize: "92px", fontWeight: 800, letterSpacing: "-4px", lineHeight: 1 }}>
            survive contact
          </span>
          <span style={{ fontSize: "92px", fontWeight: 800, letterSpacing: "-4px", lineHeight: 1 }}>
            with production.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: `4px solid ${INK}`,
            paddingTop: "22px",
            justifyContent: "space-between",
          }}
        >
          {[
            ["Author", "Sabhari Sriram"],
            ["Role", "AI Engineer, Neural Defend"],
            ["Works on", "LLM systems, RAG, MLOps"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "20px", fontWeight: 500, color: "#5d667b" }}>{k}</span>
              <span style={{ fontSize: "28px", fontWeight: 800, marginTop: "4px" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: bold, weight: 800, style: "normal" },
        { name: "Archivo", data: medium, weight: 500, style: "normal" },
      ],
    }
  );
}
