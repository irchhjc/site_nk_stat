import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "linear-gradient(135deg, #051b45 0%, #082C6C 55%, #1a4499 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: -1,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg, #e0bb52, #9c7717)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              color: "#1a1200",
            }}
          >
            NK
          </div>
          NK STAT CONSULTING
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 800, marginTop: 48, maxWidth: 900, lineHeight: 1.15 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 28, color: "#c7d3f0", maxWidth: 820 }}>
          Data Science · Intelligence Artificielle · Business Intelligence · Statistiques
        </div>
      </div>
    ),
    { ...size }
  );
}
