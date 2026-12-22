import { ImageResponse } from "next/og";
import { totalContributions } from "@/data/journey";

export const alt = "Sello Selepe — Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 80px",
          background:
            "radial-gradient(ellipse 70% 60% at 92% -10%, rgba(127,182,204,0.30), transparent 62%), radial-gradient(ellipse 120% 90% at 50% 45%, #06090d 55%, #000 100%)",
          color: "#e8eef3",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#7fb6cc", letterSpacing: 1 }}>
          {"<TebogoYungMercykay/>"}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Software Developer
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a9b8c5" }}>
            Full-stack · SmartKing Agriculture · CrystalForge Technologies
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#e2a678" }}>
            {`#4 most active on GitHub in South Africa, 2024 · ${totalContributions.toLocaleString("en-US")} contributions`}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 14, color: "#a9b8c5" }}>SELLO SELEPE</div>
      </div>
    ),
    size
  );
}
