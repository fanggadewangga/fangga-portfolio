import { ImageResponse } from "next/og";
import { CASE_STUDY_SLUGS, getCaseStudyBySlug } from "@/data/case-studies";

export const alt = "Project Case Study — Fa'iq Arya Dewangga (Fangga)";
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

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export default function ProjectOpenGraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const study = getCaseStudyBySlug(params.slug);
  const title = study?.title ?? "Project Case Study";
  const subtitle =
    study?.subtitle ??
    "Software & Mobile Engineering Case Study by Fa'iq Arya Dewangga";
  const badge = study?.marketTag ?? "CASE STUDY";
  const metaLine = study
    ? `${study.role} · ${study.organization} · ${study.period}`
    : "Fa'iq Arya Dewangga (Fangga)";
  const stack = study?.stack.slice(0, 4) ?? [];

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
        }}
      >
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
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#18181b",
            }}
          >
            FA&apos;IQ ARYA DEWANGGA &middot; CASE STUDY {study?.index ?? ""}
          </span>
          <span style={{ fontSize: 18, color: "#52525b" }}>fangga.my.id</span>
        </div>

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
                backgroundColor: "#fa500f",
                color: "#ffffff",
                padding: "6px 14px",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.08em",
                borderRadius: 4,
              }}
            >
              {badge}
            </span>
            <span style={{ fontSize: 18, color: "#71717a" }}>
              {study?.category ?? "Engineering"}
            </span>
          </div>

          <div
            style={{
              fontSize: 66,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: "#18181b",
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: 27,
              lineHeight: 1.4,
              color: "#3f3f46",
              maxWidth: 980,
            }}
          >
            {subtitle}
          </div>

          <div style={{ fontSize: 20, color: "#52525b", marginTop: 4 }}>
            {metaLine}
          </div>

          {stack.length > 0 && (
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              {stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    border: "1px solid #d4d3cb",
                    backgroundColor: "#ffffff",
                    padding: "8px 16px",
                    fontSize: 17,
                    color: "#27272a",
                    borderRadius: 4,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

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
