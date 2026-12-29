import { ImageResponse } from "next/og";

export const alt =
  "Fa'iq Arya Dewangga (Fangga) — Software & Mobile Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const FOOTER_MOSAIC_SEGMENTS = [
  { color: "#151524", flex: 3 },
  { color: "#ffaf01", flex: 2 },
  { color: "#fa500f", flex: 2 },
  { color: "#2a9afb", flex: 1.5 },
  { color: "#10b981", flex: 1 },
  { color: "#151524", flex: 4 },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fafaf4",
          color: "#18181b",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #d4d3cb",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 56px",
            borderBottom: "1px solid #e4e3dc",
            backgroundColor: "#f2f1e8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 24,
                height: 24,
                backgroundColor: "#fa500f",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              F
            </div>
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              FANGGA
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#52525b",
              letterSpacing: "0.06em",
            }}
          >
            fangga.my.id
          </span>
        </div>

        {/* Center Hero Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "44px 56px",
            gap: 20,
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                backgroundColor: "#ffaf01",
                color: "#18181b",
                padding: "6px 14px",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.08em",
                borderRadius: 4,
              }}
            >
              SOFTWARE &amp; MOBILE ENGINEER
            </span>
            <span style={{ fontSize: 18, color: "#71717a" }}>
              INDONESIA &middot; JAPAN MARKETS
            </span>
          </div>

          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "#18181b",
            }}
          >
            Fa&apos;iq Arya Dewangga
          </div>

          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#3f3f46",
              maxWidth: 980,
            }}
          >
            Building production Android, Kotlin Multiplatform, Flutter, iOS &amp;
            Next.js products at BRI, Fata Organa Solusi &amp; Techie Labs.
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            {[
              "QLola Mobile",
              "Kachimen",
              "KokoroSensor",
              "MuslimPath",
              "Volta KMP",
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  border: "1px solid #d4d3cb",
                  backgroundColor: "#ffffff",
                  padding: "8px 16px",
                  fontSize: 17,
                  color: "#27272a",
                  borderRadius: 4,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Segmented Architectural Mosaic Bottom Bar */}
        <div style={{ display: "flex", width: "100%", height: 22 }}>
          {FOOTER_MOSAIC_SEGMENTS.map((seg, idx) => (
            <div
              key={`${seg.color}-${idx}`}
              style={{ flex: seg.flex, height: "100%", backgroundColor: seg.color }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
