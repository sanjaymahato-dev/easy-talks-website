import { ImageResponse } from "next/og";
import { company } from "@/data/site";

export const alt = "Easy Talks – Public Speaking & Leadership Development Institute, Nepal";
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
          background: "#0B1B33",
          color: "#FFFFFF",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#B4C0D4" }}>
          <div style={{ width: 48, height: 4, background: "#D7262E" }} />
          {company.brandLine}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, fontWeight: 700 }}>
          <span>Your Voice. Your Confidence.</span>
          <span style={{ color: "#D7262E" }}>Your Leadership.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#B4C0D4" }}>
          Public Speaking · Leadership Development · Kathmandu · Pokhara · Online
        </div>
      </div>
    ),
    size,
  );
}