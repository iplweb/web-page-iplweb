import { ImageResponse } from "next/og"

// Link preview image (Open Graph, 1200×630).
export const alt = "iplweb – oprogramowanie dla uczelni, bibliotek i szpitali"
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
            Oprogramowanie dla uczelni, bibliotek i szpitali
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#4b5563", lineHeight: 1.35 }}>
            Bibliografia Publikacji Pracowników · repozytoria DSpace · Python i Django · AI w medycynie
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#1e3a8a" }}>
          <span>iplweb.pl</span>
          <span style={{ color: "#4b5563" }}>IPL Michał Pasternak</span>
        </div>
      </div>
    ),
    size,
  )
}
