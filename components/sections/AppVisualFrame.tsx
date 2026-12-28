import React from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Lock,
  Radio,
  ShieldCheck,
  Video,
} from "lucide-react";
import type { ShippedApp, SchematicModule } from "@/types";

export interface AppVisualFrameProps {
  app: ShippedApp;
}

const LAYER_LABEL_MAP: Record<SchematicModule["layer"], string> = {
  client: "CLIENT",
  security: "SECURITY",
  platform: "PLATFORM",
  delivery: "DELIVERY",
};

/**
 * Stepped Mistral-inspired warm pixel-mosaic corner tiles (#ffaf01 -> #e51300).
 */
function PixelCornerMosaic({ position }: { position: "top-right" | "bottom-left" }) {
  const posClass =
    position === "top-right" ? "top-0 right-0" : "bottom-0 left-0 rotate-180";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${posClass} grid grid-cols-3 grid-rows-3 w-9 h-9`}
    >
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#ffaf01" }} />
      <span style={{ backgroundColor: "#ff8204" }} />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#fa500f" }} />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#e51300" }} />
    </div>
  );
}

function MuslimPathScreen() {
  return (
    <div className="space-y-3 text-left">
      {/* Next Prayer Countdown Card */}
      <div className="p-3 rounded-[6px] bg-[#132f28] border border-[#234d42]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#a7f3d0]">
          <span>NEXT PRAYER</span>
          <span>IN 01H 18M</span>
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="font-display text-lg font-medium text-[#fafaf4]">
            Maghrib
          </span>
          <span className="font-mono text-base font-medium text-[#fec63a]">
            17:42
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-5 gap-1 text-center font-mono text-[9px]">
          {[
            { name: "FJR", time: "04:22", active: false },
            { name: "DHR", time: "11:48", active: false },
            { name: "ASR", time: "15:06", active: false },
            { name: "MGH", time: "17:42", active: true },
            { name: "ISH", time: "18:54", active: false },
          ].map((slot) => (
            <div
              key={slot.name}
              className={`py-1 rounded-[4px] ${
                slot.active
                  ? "bg-[#ffaf01] text-[#18181b] font-medium"
                  : "bg-[#0b1f1a] text-[#d4d4d8]"
              }`}
            >
              <div>{slot.name}</div>
              <div className="text-[8px]">{slot.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Qibla Compass + Surah Quick Card */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-2.5 rounded-[6px] bg-[#18181b] border border-[#27272b] flex flex-col items-center justify-center">
          <div className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#a1a1aa] mb-1.5">
            <Compass className="w-3 h-3 text-[#ffaf01]" aria-hidden="true" />
            <span>QIBLA</span>
          </div>
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="19"
              stroke="#3f3f46"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <polygon points="22,6 26,22 22,19 18,22" fill="#fa500f" />
            <polygon points="22,38 26,22 22,25 18,22" fill="#71717a" />
            <circle cx="22" cy="22" r="2.5" fill="#fafaf4" />
          </svg>
          <span className="mt-1 font-mono text-[10px] text-[#fafaf4]">
            294° WNW
          </span>
        </div>

        <div className="p-2.5 rounded-[6px] bg-[#18181b] border border-[#27272b] flex flex-col justify-between">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#fec63a]">
              OFFLINE AUDIO
            </span>
            <p className="mt-1 text-xs font-medium text-[#fafaf4]">
              Al-Kahf · 18
            </p>
            <p className="font-mono text-[9px] text-[#a1a1aa]">
              114 Surahs Cached
            </p>
          </div>
          {/* Minimalist audio waveform */}
          <div
            className="mt-2 flex items-end gap-0.5 h-4"
            aria-hidden="true"
          >
            {[40, 75, 55, 100, 65, 85, 45, 70, 90, 50].map((h, i) => (
              <span
                key={i}
                className={`flex-1 bg-[#ff8204] ${
                  i % 2 === 0 ? "pixel-pulse-step" : "pixel-pulse-step-delay"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

function KachimenScreen() {
  const bars = [
    { label: "Expression Score", value: "92%", pct: 92, color: "#ffaf01" },
    { label: "Voice Clarity", value: "95%", pct: 95, color: "#ff8204" },
    { label: "Tone Steadiness", value: "88%", pct: 88, color: "#fa500f" },
  ];

  return (
    <div className="space-y-3 text-left">
      {/* AI Interview Video Frame */}
      <div className="relative p-3 rounded-[6px] bg-[#111827] border border-[#273449]">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider">
          <span className="inline-flex items-center gap-1.5 text-[#fafaf4]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 bg-[#fa500f] pixel-blink-step"
            />
            <Video className="w-3 h-3 text-[#fa500f]" aria-hidden="true" />
            REC · 01:24
          </span>
          <span className="text-[#fec63a]">JP-HR AI</span>
        </div>

        {/* Crisp viewfinder frame */}
        <div className="mt-2.5 h-20 rounded-[4px] bg-[#0b101b] border border-[#1f2937] relative flex items-center justify-center">
          <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-[#fa500f]" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-[#fa500f]" />
          <span className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-[#fa500f]" />
          <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-[#fa500f]" />

          <svg
            width="52"
            height="52"
            viewBox="0 0 52 52"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="26" cy="19" r="9" stroke="#a1a1aa" strokeWidth="1.5" />
            <path
              d="M11 44C12.5 36.5 18.5 32 26 32C33.5 32 39.5 36.5 41 44"
              stroke="#a1a1aa"
              strokeWidth="1.5"
            />
            <rect x="22" y="17" width="2" height="2" fill="#ffaf01" />
            <rect x="28" y="17" width="2" height="2" fill="#ffaf01" />
            <path d="M22 23Q26 26 30 23" stroke="#ff8204" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      {/* Emotion & Voice Meter Bars */}
      <div className="p-2.5 rounded-[6px] bg-[#18181b] border border-[#27272b] space-y-2">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-center justify-between font-mono text-[9px] text-[#e4e4e7]">
              <span>{bar.label}</span>
              <span className="text-[#fafaf4]">{bar.value}</span>
            </div>
            <div className="mt-1 h-1.5 w-full bg-[#27272b] overflow-hidden">
              <div
                className="h-full relative"
                style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 bottom-0 w-1 bg-[#fafaf4] pixel-pulse-step"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KokoroSensorScreen() {
  const valence = [
    { label: "AU12 · Engagement", pct: 86, color: "#ffaf01" },
    { label: "AU06 · Calm Focus", pct: 78, color: "#ff8204" },
    { label: "AU04 · Micro-Tension", pct: 18, color: "#fa500f" },
  ];

  return (
    <div className="space-y-3 text-left">
      {/* FACS Facial Landmark Telemetry Grid */}
      <div className="p-3 rounded-[6px] bg-[#151524] border border-[#31313a]">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#e4e4e7]">
          <span className="inline-flex items-center gap-1">
            <Radio className="w-3 h-3 text-[#ff8204] pixel-pulse-step" aria-hidden="true" />
            FACS 30 FPS
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#ffaf01]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 bg-[#ffaf01] pixel-blink-step"
            />
            <span>LIVE STREAM</span>
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-center py-2 bg-[#101013] rounded-[4px] border border-[#27272b]">
          <svg
            width="108"
            height="68"
            viewBox="0 0 108 68"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle pulsing FACS boundary ring */}
            <circle
              cx="54"
              cy="34"
              r="30"
              stroke="#fa500f"
              strokeWidth="0.75"
              strokeDasharray="3 3"
              className="arc-vertex-pulse"
            />
            {/* Subtle mesh lines */}
            <path
              d="M54 8 L76 20 L80 42 L66 58 L42 58 L28 42 L32 20 Z"
              stroke="#52525b"
              strokeWidth="1"
            />
            <path
              d="M32 20 L54 28 L76 20 M28 42 L54 38 L80 42 M54 8 L54 58"
              stroke="#3f3f46"
              strokeWidth="1"
            />
            {/* Landmark nodes */}
            {[
              [54, 8],
              [32, 20],
              [76, 20],
              [42, 26],
              [66, 26],
              [54, 28],
              [54, 38],
              [28, 42],
              [80, 42],
              [44, 48],
              [64, 48],
              [42, 58],
              [66, 58],
            ].map(([cx, cy], idx) => (
              <rect
                key={idx}
                x={cx - 1.5}
                y={cy - 1.5}
                width="3"
                height="3"
                fill={idx % 3 === 0 ? "#fa500f" : "#ffaf01"}
                className={
                  idx % 3 === 0
                    ? "pixel-pulse-step"
                    : idx % 3 === 1
                    ? "pixel-pulse-step-delay"
                    : undefined
                }
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Live Emotion Valence Bars */}
      <div className="p-2.5 rounded-[6px] bg-[#18181b] border border-[#27272b] space-y-2">
        {valence.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between font-mono text-[9px] text-[#e4e4e7]">
              <span>{item.label}</span>
              <span>{item.pct}%</span>
            </div>
            <div className="mt-1 h-1.5 w-full bg-[#27272b]">
              <div
                className="h-full"
                style={{ width: `${item.pct}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QlolaScreen() {
  return (
    <div className="space-y-3 text-left">
      {/* 6-Digit TOTP Countdown Token */}
      <div className="p-3 rounded-[6px] bg-[#0b223f] border border-[#1d3f6b]">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#bfdbfe]">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#ffaf01]" aria-hidden="true" />
            TOTP SOFT TOKEN
          </span>
          <span className="inline-flex items-center gap-1 text-[#fec63a]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 bg-[#fec63a] pixel-blink-step"
            />
            <span>24s</span>
          </span>
        </div>
        <div className="mt-2 font-mono text-xl font-medium tracking-[0.22em] text-[#fafaf4]">
          482 917
        </div>
        <div className="mt-2 h-1 w-full bg-[#173257]">
          <div className="h-full w-4/5 bg-[#fa500f]" />
        </div>
      </div>

      {/* Corporate Mobile Approval Queue */}
      <div className="p-2.5 rounded-[6px] bg-[#18181b] border border-[#27272b] space-y-2">
        <div className="font-mono text-[9px] uppercase tracking-wider text-[#a1a1aa]">
          APPROVAL QUEUE · 2 ITEMS
        </div>
        <div className="p-2 rounded-[4px] bg-[#101013] border border-[#27272b] flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-[#fafaf4]">
              Payroll Batch #409
            </p>
            <p className="font-mono text-[9px] text-[#a1a1aa]">
              Treasury · Dual-Sign
            </p>
          </div>
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[#ffaf01] text-[#18181b] font-mono text-[9px] font-medium">
            APPROVE
          </span>
        </div>
        <div className="p-2 rounded-[4px] bg-[#101013] border border-[#27272b] flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium text-[#fafaf4]">
              Vendor Wire #882
            </p>
            <p className="font-mono text-[9px] text-[#a1a1aa]">
              FX Settlement
            </p>
          </div>
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[#27272b] text-[#e4e4e7] font-mono text-[9px]">
            SIGNED
          </span>
        </div>
      </div>
    </div>
  );
}

function DeviceVisual({ app }: { app: ShippedApp }) {
  const spec = app.deviceSpec;
  if (!spec) return null;

  return (
    <div
      data-testid="device-frame"
      className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-secondary)] p-5 sm:p-7"
      style={{
        backgroundImage:
          "radial-gradient(var(--border-secondary) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <PixelCornerMosaic position="top-right" />
      <PixelCornerMosaic position="bottom-left" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Minimalist Mobile Device Preview Frame */}
        <div className="md:col-span-6 flex justify-center">
          <div className="w-full max-w-[268px] rounded-[22px] bg-[#101013] border-2 border-[#31313a] p-3 text-[#fafaf4]">
            {/* Device top bezel & status bar */}
            <div className="flex items-center justify-between px-1 pb-2.5 mb-2.5 border-b border-[#27272b]">
              <span className="font-mono text-[9px] text-[#a1a1aa]">09:41</span>
              <span
                aria-hidden="true"
                className="w-12 h-1.5 rounded-full bg-[#27272b]"
              />
              <span className="font-mono text-[9px] text-[#a1a1aa]">5G</span>
            </div>

            {/* Screen Header */}
            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-[4px] bg-[#27272b] font-mono text-[9px] uppercase tracking-wider text-[#fec63a]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 shrink-0 bg-[#ffaf01] pixel-blink-step"
                />
                <span>{spec.statusBadge}</span>
              </span>
              <p className="mt-1.5 font-display text-sm font-medium text-[#fafaf4]">
                {spec.screenTitle}
              </p>
            </div>

            {/* Tailored App-Specific UI Preview */}
            {app.id === "muslimpath" && <MuslimPathScreen />}
            {app.id === "kachimen" && <KachimenScreen />}
            {app.id === "kokorosensor" && <KokoroSensorScreen />}
            {app.id === "qlola" && <QlolaScreen />}

            {/* Bottom home gesture indicator */}
            <div className="mt-3 pt-1 flex justify-center" aria-hidden="true">
              <span className="w-16 h-1 rounded-full bg-[#3f3f46]" />
            </div>
          </div>
        </div>

        {/* Technical Telemetry & Capability Readout */}
        <div className="md:col-span-6 space-y-4">
          <div className="border border-[var(--border-hairline)] bg-[var(--surface-primary)]">
            <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] bg-[var(--surface-cream)] font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
              PRODUCTION TELEMETRY
            </div>
            <div className="divide-y divide-[var(--border-hairline)]">
              {spec.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {metric.label}
                  </span>
                  <span className="font-mono text-xs font-medium text-[var(--ink-primary)] text-right">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-3.5">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] mb-2.5">
              SHIPPED CAPABILITIES
            </div>
            <ul className="space-y-2">
              {spec.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                >
                  <Check
                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--accent-orange)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function SchematicVisual({ app }: { app: ShippedApp }) {
  const spec = app.schematicSpec;
  if (!spec) return null;

  return (
    <div
      data-testid="schematic-frame"
      className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-secondary)] p-5 sm:p-7"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <PixelCornerMosaic position="top-right" />

      <div className="relative z-10 space-y-5">
        {/* NDA Header Banner */}
        <div className="border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[var(--surface-tertiary)] border border-[var(--border-secondary)] font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--ink-primary)]">
              <Lock className="w-3 h-3 text-[var(--accent-orange)]" aria-hidden="true" />
              <span>RESTRICTED ENTERPRISE APP · ARCHITECTURE OVERVIEW</span>
            </div>
            <h4 className="font-display text-base sm:text-lg font-medium text-[var(--ink-primary)]">
              {spec.architectureTitle}
            </h4>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] shrink-0">
            {spec.classification}
          </span>
        </div>

        {/* Architectural Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {spec.modules.map((mod, idx) => (
            <div
              key={mod.name}
              className="border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-secondary)]">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)]"
                  />
                  <span>
                    0{idx + 1} · {LAYER_LABEL_MAP[mod.layer]}
                  </span>
                </span>
              </div>
              <p className="font-mono text-xs font-medium text-[var(--ink-primary)]">
                {mod.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {mod.role}
              </p>
            </div>
          ))}
        </div>

        {/* Connected Data Flow Steps */}
        <div className="border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] mb-3">
            REQUEST &amp; STATE DATA FLOW
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {spec.dataFlow.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-secondary)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-primary)]">
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)] ${
                      idx % 2 === 0 ? "pixel-pulse-step" : "pixel-pulse-step-delay"
                    }`}
                  />
                  <span>{step}</span>
                </span>
                {idx < spec.dataFlow.length - 1 && (
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[var(--accent-orange)] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Constraints */}
        <div className="border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)] mb-2.5">
            SECURITY &amp; RELEASE CONSTRAINTS
          </div>
          <ul className="space-y-1.5">
            {spec.constraints.map((constraint) => (
              <li
                key={constraint}
                className="flex items-start gap-2 font-mono text-[11px] text-[var(--ink-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)]"
                />
                <span>{constraint}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AppVisualFrame({ app }: AppVisualFrameProps) {
  if (app.visualMode === "schematic") {
    return <SchematicVisual app={app} />;
  }
  return <DeviceVisual app={app} />;
}

export default AppVisualFrame;
