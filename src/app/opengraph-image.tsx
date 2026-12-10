import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card for every page. */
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
          background: "#fbfbfc",
          backgroundImage: "radial-gradient(rgba(28,25,23,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#1c1917",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 44, height: 44, gap: 4 }}>
            <div style={{ width: 20, height: 20, border: "3px solid #1c1917" }} />
            <div style={{ width: 20, height: 20, background: "#0a2bff" }} />
            <div style={{ width: 20, height: 20, border: "3px solid #1c1917" }} />
            <div style={{ width: 20, height: 20, border: "3px solid #1c1917" }} />
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em" }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
          <div style={{ display: "flex" }}>Web, mobile and AI.</div>
          <div style={{ display: "flex", color: "#0a2bff" }}>Built to ship.</div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "#44403c" }}>
          For startups · Flexible engagements · First build in 14 days
        </div>
      </div>
    ),
    size,
  );
}
