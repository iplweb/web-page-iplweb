import { ImageResponse } from "next/og"

// Link preview image (Open Graph, 1200×630).
export const alt = "iplweb – software for universities, libraries and hospitals"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          background: "#ffffff",
          borderTop: "16px solid #1e3a8a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#111827", lineHeight: 1.1 }}>
            Software for universities, libraries and hospitals
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#4b5563", lineHeight: 1.35 }}>
            DSpace repositories · research bibliography (BPP) · Python and Django · AI in medicine
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#1e3a8a" }}>
          <span>iplweb.pl/en</span>
          <span style={{ color: "#4b5563" }}>IPL Michał Pasternak</span>
        </div>
      </div>
    ),
    size,
  )
}
