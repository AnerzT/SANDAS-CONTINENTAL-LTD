import { ImageResponse } from "next/og";

import { site } from "@content/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0B1724",
        color: "#F1F5F9",
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#4FC194",
          fontSize: 24,
          letterSpacing: 4,
        }}
      >
        ENERGY &amp; INDUSTRIAL TECHNOLOGY
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          lineHeight: 1.1,
        }}
      >
        <span>{site.wordmark.firstLine}</span>
        <span>{site.wordmark.secondLine}</span>
      </div>
      <div style={{ display: "flex", color: "#94A3B8", fontSize: 24 }}>
        {new URL(site.website).hostname}
      </div>
    </div>,
    size,
  );
}
