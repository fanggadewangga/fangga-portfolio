"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { DraftingArc } from "@/components/layout/PixelMotifs";
import { WarmSunsetHairline } from "@/components/sections/AppVisualFrame";
import { MistralHeadlineReveal } from "@/components/motion/MistralMotion";

type StringIconKind = "phone" | "cube" | "window" | "spark" | "terminal";

export interface StringNodeItem {
  id: string;
  label: string;
  row: 0 | 1 | 2 | 3;
  highlighted?: boolean;
  icon?: StringIconKind;
  leftDot: boolean;
  rightDot: boolean;
}

export const STRING_NODES: readonly StringNodeItem[] = [
  // Row 0
  {
    id: "product-architecture",
    label: "Product architecture",
    row: 0,
    leftDot: true,
    rightDot: true,
  },
  {
    id: "native-mobile-apps",
    label: "Native mobile apps",
    row: 0,
    highlighted: true,
    icon: "phone",
    leftDot: false,
    rightDot: true,
  },
  {
    id: "api-integration",
    label: "API integration",
    row: 0,
    leftDot: true,
    rightDot: true,
  },
  // Row 1
  {
    id: "kotlin-kmp",
    label: "Kotlin & KMP",
    row: 1,
    highlighted: true,
    icon: "cube",
    leftDot: true,
    rightDot: false,
  },
  {
    id: "production-ui-systems",
    label: "Production UI systems",
    row: 1,
    highlighted: true,
    icon: "window",
    leftDot: true,
    rightDot: true,
  },
  {
    id: "quality-standards",
    label: "Quality standards",
    row: 1,
    leftDot: false,
    rightDot: true,
  },
  // Row 2
  {
    id: "offline-first-sync",
    label: "Offline-first sync",
    row: 2,
    leftDot: true,
    rightDot: true,
  },
  {
    id: "flutter-web",
    label: "Flutter & Web",
    row: 2,
    highlighted: true,
    icon: "spark",
    leftDot: true,
    rightDot: false,
  },
  {
    id: "clean-codebases",
    label: "Clean codebases",
    row: 2,
    highlighted: true,
    icon: "terminal",
    leftDot: true,
    rightDot: true,
  },
  // Row 3
  {
    id: "store-releases",
    label: "Store releases",
    row: 3,
    leftDot: true,
    rightDot: false,
  },
  {
    id: "engineering-practices",
    label: "Engineering practices",
    row: 3,
    leftDot: true,
    rightDot: true,
  },
  {
    id: "design-tradeoffs",
    label: "Design tradeoffs",
    row: 3,
    leftDot: false,
    rightDot: true,
  },
] as const;

interface StringLineSpec {
  id: string;
  cardIndex: number;
  side: "left" | "right";
  edgeYRatio: number;
}

const LEFT_EDGE_Y_RATIOS = [0.14, 0.23, 0.32, 0.5, 0.49, 0.49, 0.68, 0.77, 0.86];
const RIGHT_EDGE_Y_RATIOS = [0.14, 0.23, 0.39, 0.5, 0.5, 0.49, 0.68, 0.77, 0.86];

export const STRING_LINES: readonly StringLineSpec[] = (() => {
  const lines: StringLineSpec[] = [];
  let leftIdx = 0;
  let rightIdx = 0;

  STRING_NODES.forEach((node, cardIndex) => {
    if (node.leftDot) {
      lines.push({
        id: `left-${node.id}`,
        cardIndex,
        side: "left",
        edgeYRatio: LEFT_EDGE_Y_RATIOS[leftIdx] ?? 0.5,
      });
      leftIdx += 1;
    }
  });

  STRING_NODES.forEach((node, cardIndex) => {
    if (node.rightDot) {
      lines.push({
        id: `right-${node.id}`,
        cardIndex,
        side: "right",
        edgeYRatio: RIGHT_EDGE_Y_RATIOS[rightIdx] ?? 0.5,
      });
      rightIdx += 1;
    }
  });

  return lines;
})();

/** Original 16×16 integer-grid pixel icons inspired by Mistral's editorial craft */
function StringPixelIcon({ kind }: { kind: StringIconKind }) {
  switch (kind) {
    case "phone":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="block w-6 h-6 lg:w-7 lg:h-7 shrink-0 pointer-events-none"
        >
          <rect x="4" y="1" width="8" height="14" fill="#18181b" />
          <rect x="5" y="2" width="6" height="10" fill="#fa500f" />
          <rect x="6" y="3" width="4" height="3" fill="#ffaf01" />
          <rect x="6" y="7" width="4" height="2" fill="#fff4d2" />
          <rect x="6" y="10" width="2" height="1" fill="#ff8204" className="pixel-blink-step" />
          <rect x="7" y="13" width="2" height="1" fill="#fafaf4" />
        </svg>
      );
    case "cube":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="block w-6 h-6 lg:w-7 lg:h-7 shrink-0 pointer-events-none"
        >
          <rect x="2" y="3" width="5" height="2" fill="#ff8204" />
          <rect x="1" y="5" width="14" height="9" fill="#ffaf01" />
          <rect x="1" y="7" width="14" height="7" fill="#fa500f" />
          <rect x="3" y="9" width="4" height="3" fill="#fff4d2" />
          <rect x="9" y="9" width="4" height="3" fill="#ffaf01" />
          <rect x="1" y="13" width="14" height="1" fill="#c4001d" />
        </svg>
      );
    case "window":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="block w-6 h-6 lg:w-7 lg:h-7 shrink-0 pointer-events-none"
        >
          <rect x="2" y="2" width="12" height="12" fill="#18181b" />
          <rect x="3" y="3" width="10" height="2" fill="#fa500f" />
          <rect x="4" y="3" width="1" height="1" fill="#ffaf01" />
          <rect x="6" y="3" width="1" height="1" fill="#fafaf4" />
          <rect x="3" y="5" width="10" height="8" fill="#fafaf4" />
          <rect x="4" y="6" width="4" height="3" fill="#ffaf01" />
          <rect x="9" y="6" width="3" height="3" fill="#3b82f6" />
          <rect x="4" y="10" width="8" height="2" fill="#ff8204" />
        </svg>
      );
    case "spark":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="block w-6 h-6 lg:w-7 lg:h-7 shrink-0 pointer-events-none"
        >
          <rect x="6" y="2" width="4" height="4" fill="#ffaf01" />
          <rect x="7" y="3" width="2" height="2" fill="#fff4d2" />
          <rect x="7" y="6" width="2" height="8" fill="#fa500f" />
          <rect x="9" y="9" width="3" height="2" fill="#ff8204" />
          <rect x="9" y="12" width="2" height="2" fill="#ffaf01" />
          <rect x="4" y="3" width="2" height="2" fill="#ff8204" />
          <rect x="10" y="3" width="2" height="2" fill="#ff8204" />
        </svg>
      );
    case "terminal":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="block w-6 h-6 lg:w-7 lg:h-7 shrink-0 pointer-events-none"
        >
          <rect x="1" y="2" width="14" height="12" fill="#151524" />
          <rect x="2" y="3" width="12" height="2" fill="#ff8204" />
          <rect x="3" y="3" width="2" height="1" fill="#ffaf01" />
          <rect x="3" y="7" width="2" height="1" fill="#ffaf01" />
          <rect x="5" y="8" width="2" height="1" fill="#ffaf01" />
          <rect x="3" y="9" width="2" height="1" fill="#ffaf01" />
          <rect x="8" y="9" width="4" height="1" fill="#fa500f" className="pixel-blink-step" />
          <rect x="3" y="11" width="6" height="1" fill="#e4e4e7" />
        </svg>
      );
  }
}

interface CardPhysicsState {
  baseX: number;
  baseY: number;
  width: number;
  height: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  dragging: boolean;
}

const DESKTOP_BREAKPOINT = 768;
const STAGE_HEIGHT = 600;
const ROW_START_Y = 178;
const ROW_PITCH = 74;
const CARD_STAGGER_MS = 62;
const POP_DURATION_MS = 620;
const SLIDE_DELAY_MS = 32;
const SLIDE_DURATION_MS = 560;
const LINE_STAGGER_MS = 22;
const LINE_DURATION_MS = 460;

function easeOutBack(t: number, overshoot = 1.75): number {
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function softElasticPull(rawDelta: number, maxPull = 108): number {
  return maxPull * Math.tanh(rawDelta / (maxPull * 2.1));
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isStaticTestEnv(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof IntersectionObserver === "undefined"
  );
}

export function StringsShowcaseSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const articleRefs = useRef<Array<HTMLElement | null>>([]);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);

  const physicsRef = useRef<CardPhysicsState[]>(
    STRING_NODES.map(() => ({
      baseX: 0,
      baseY: 0,
      width: 0,
      height: 50,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      dragging: false,
    }))
  );

  const stageSizeRef = useRef<{ width: number; height: number }>({
    width: 1280,
    height: STAGE_HEIGHT,
  });

  const dragMetaRef = useRef<{
    cardIndex: number;
    pointerId: number;
    startClientX: number;
    startClientY: number;
  } | null>(null);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const triggeredAtRef = useRef<number | null>(null);
  const isDesktopRef = useRef<boolean>(false);

  const [hasEntered, setHasEntered] = useState<boolean>(() =>
    isStaticTestEnv()
  );
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  /** Update a single card's DOM transform and its attached SVG lines directly */
  const applyVisualFrame = useCallback(
    (now: number, immediateSettled = false) => {
      const desktop = isDesktopRef.current;
      const stageWidth = stageSizeRef.current.width;
      const stageHeight = stageSizeRef.current.height;
      const triggeredAt = triggeredAtRef.current;
      const states = physicsRef.current;
      const reduced = immediateSettled || prefersReducedMotion();

      let needsMoreFrames = false;

      // 1. Update cards & inner masked slide
      for (let i = 0; i < STRING_NODES.length; i += 1) {
        const el = articleRefs.current[i];
        const slideEl = slideRefs.current[i];
        const st = states[i];
        if (!el) continue;

        let scale = 1;
        let slidePercent = 0;
        let cardOpacity = 1;

        if (!reduced) {
          if (triggeredAt === null) {
            scale = 0;
            slidePercent = 100;
            cardOpacity = 0;
          } else {
            const elapsed = now - triggeredAt - i * CARD_STAGGER_MS;
            if (elapsed <= 0) {
              scale = 0;
              slidePercent = 100;
              cardOpacity = 0;
              needsMoreFrames = true;
            } else {
              const popT = Math.min(1, elapsed / POP_DURATION_MS);
              scale = popT >= 1 ? 1 : easeOutBack(popT, 1.75);
              cardOpacity = Math.min(1, popT * 4);

              const slideElapsed = Math.max(0, elapsed - SLIDE_DELAY_MS);
              const slideT = Math.min(1, slideElapsed / SLIDE_DURATION_MS);
              slidePercent =
                slideT >= 1 ? 0 : (1 - easeOutCubic(slideT)) * 100;

              if (popT < 1 || slideT < 1) {
                needsMoreFrames = true;
              }
            }
          }
        }

        if (desktop) {
          const tx = st.baseX + st.dx;
          const ty = st.baseY + st.dy;
          el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`;
          el.style.opacity = cardOpacity.toFixed(3);
        } else {
          el.style.transform =
            scale === 1 ? "" : `scale(${scale.toFixed(4)})`;
          el.style.opacity = cardOpacity.toFixed(3);
        }

        if (slideEl) {
          slideEl.style.transform =
            slidePercent <= 0.05
              ? "translate3d(0px, 0px, 0px)"
              : `translate3d(0%, ${slidePercent.toFixed(2)}%, 0px)`;
        }
      }

      // 2. Update all 18 SVG strings on desktop
      if (desktop) {
        for (let l = 0; l < STRING_LINES.length; l += 1) {
          const lineEl = lineRefs.current[l];
          if (!lineEl) continue;

          const spec = STRING_LINES[l];
          const st = states[spec.cardIndex];
          const x1 = spec.side === "left" ? 0 : stageWidth;
          const y1 = spec.edgeYRatio * stageHeight;

          const cardX = st.baseX + st.dx;
          const cardY = st.baseY + st.dy;
          const x2 = spec.side === "left" ? cardX : cardX + st.width;
          const y2 = cardY + st.height / 2;

          let drawProgress = 1;
          if (!reduced) {
            if (triggeredAt === null) {
              drawProgress = 0;
            } else {
              const lineElapsed = now - triggeredAt - l * LINE_STAGGER_MS;
              if (lineElapsed <= 0) {
                drawProgress = 0;
                needsMoreFrames = true;
              } else {
                const t = Math.min(1, lineElapsed / LINE_DURATION_MS);
                drawProgress = easeOutCubic(t);
                if (t < 1) needsMoreFrames = true;
              }
            }
          }

          const curX2 = x1 + (x2 - x1) * drawProgress;
          const curY2 = y1 + (y2 - y1) * drawProgress;

          lineEl.setAttribute("x1", x1.toFixed(1));
          lineEl.setAttribute("y1", y1.toFixed(1));
          lineEl.setAttribute("x2", curX2.toFixed(1));
          lineEl.setAttribute("y2", curY2.toFixed(1));
          lineEl.style.opacity = drawProgress > 0.01 ? "1" : "0";
        }
      }

      return needsMoreFrames;
    },
    []
  );

  /** Start or continue the 60fps RAF loop (auto-stops when all springs & entrances settle) */
  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = (now: number) => {
      const prev = lastFrameRef.current ?? now;
      const dt = Math.min(0.032, Math.max(0.001, (now - prev) / 1000));
      lastFrameRef.current = now;

      let springActive = false;
      const states = physicsRef.current;

      // Damped Hooke spring physics for released cards
      const stiffness = 230;
      const damping = 15;

      for (let i = 0; i < states.length; i += 1) {
        const st = states[i];
        if (st.dragging) {
          springActive = true;
          continue;
        }
        if (
          Math.abs(st.dx) > 0.08 ||
          Math.abs(st.dy) > 0.08 ||
          Math.abs(st.vx) > 0.08 ||
          Math.abs(st.vy) > 0.08
        ) {
          const ax = -stiffness * st.dx - damping * st.vx;
          const ay = -stiffness * st.dy - damping * st.vy;
          st.vx += ax * dt;
          st.vy += ay * dt;
          st.dx += st.vx * dt;
          st.dy += st.vy * dt;
          springActive = true;
        } else if (st.dx !== 0 || st.dy !== 0) {
          st.dx = 0;
          st.dy = 0;
          st.vx = 0;
          st.vy = 0;
        }
      }

      const entranceActive = applyVisualFrame(now);

      if (springActive || entranceActive) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        lastFrameRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyVisualFrame]);

  /** Compute centered 4-row desktop card layout & update stage dimensions */
  const computeLayout = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof window === "undefined") return;

    const desktop = window.innerWidth >= DESKTOP_BREAKPOINT;
    isDesktopRef.current = desktop;
    setIsDesktop(desktop);

    const rect = stageEl.getBoundingClientRect();
    const stageWidth = rect.width || window.innerWidth;
    const stageHeight = desktop ? STAGE_HEIGHT : rect.height || STAGE_HEIGHT;
    stageSizeRef.current = { width: stageWidth, height: stageHeight };

    if (!desktop) {
      applyVisualFrame(performance.now(), isStaticTestEnv());
      return;
    }

    const states = physicsRef.current;
    // Measure natural card widths & heights
    for (let i = 0; i < STRING_NODES.length; i += 1) {
      const el = articleRefs.current[i];
      if (!el) continue;
      states[i].width = el.offsetWidth || 180;
      states[i].height = el.offsetHeight || 50;
    }

    const colGap = Math.max(18, Math.min(38, Math.round(stageWidth * 0.026)));

    for (let row = 0; row < 4; row += 1) {
      const rowIndices: number[] = [];
      for (let i = 0; i < STRING_NODES.length; i += 1) {
        if (STRING_NODES[i].row === row) rowIndices.push(i);
      }

      const rowWidths = rowIndices.map((idx) => states[idx].width);
      const totalRowWidth =
        rowWidths.reduce((sum, w) => sum + w, 0) +
        colGap * Math.max(0, rowIndices.length - 1);

      let cursorX = Math.max(16, (stageWidth - totalRowWidth) / 2);
      const y = ROW_START_Y + row * ROW_PITCH;

      rowIndices.forEach((idx, pos) => {
        states[idx].baseX = cursorX;
        states[idx].baseY = y;
        cursorX += rowWidths[pos] + colGap;
      });
    }

    applyVisualFrame(performance.now(), isStaticTestEnv());
  }, [applyVisualFrame]);

  // Measure layout + listen to ResizeObserver / viewport changes
  useEffect(() => {
    computeLayout();

    const stageEl = stageRef.current;
    let observer: ResizeObserver | null = null;
    if (stageEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        computeLayout();
      });
      observer.observe(stageEl);
    }

    const handleResize = () => computeLayout();
    window.addEventListener("resize", handleResize);

    // Re-measure once web fonts finish loading so card widths are exact
    if (document.fonts && typeof document.fonts.ready?.then === "function") {
      document.fonts.ready.then(() => computeLayout());
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [computeLayout]);

  // One-shot IntersectionObserver entrance trigger (matches Mistral's exact once-only entrance)
  useEffect(() => {
    if (isStaticTestEnv() || prefersReducedMotion()) {
      triggeredAtRef.current = 0;
      setHasEntered(true);
      applyVisualFrame(performance.now(), true);
      return;
    }

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (triggeredAtRef.current === null) {
              triggeredAtRef.current = performance.now();
              setHasEntered(true);
              computeLayout();
              startLoop();
            }
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.24 }
    );

    io.observe(stageEl);
    return () => {
      io.disconnect();
    };
  }, [applyVisualFrame, computeLayout, startLoop]);

  // Clean up RAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLElement>,
    cardIndex: number
  ) => {
    if (!isDesktopRef.current || prefersReducedMotion()) return;
    if (event.button !== 0 && event.pointerType === "mouse") return;

    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.style.zIndex = "30";

    const st = physicsRef.current[cardIndex];
    st.dragging = true;
    st.vx = 0;
    st.vy = 0;

    dragMetaRef.current = {
      cardIndex,
      pointerId: event.pointerId,
      startClientX: event.clientX - st.dx,
      startClientY: event.clientY - st.dy,
    };

    startLoop();
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLElement>,
    cardIndex: number
  ) => {
    const drag = dragMetaRef.current;
    if (!drag || drag.cardIndex !== cardIndex || drag.pointerId !== event.pointerId) {
      return;
    }

    const rawDx = event.clientX - drag.startClientX;
    const rawDy = event.clientY - drag.startClientY;

    const st = physicsRef.current[cardIndex];
    st.dx = softElasticPull(rawDx);
    st.dy = softElasticPull(rawDy);
    startLoop();
  };

  const endDrag = (
    event: React.PointerEvent<HTMLElement>,
    cardIndex: number
  ) => {
    const drag = dragMetaRef.current;
    if (!drag || drag.cardIndex !== cardIndex || drag.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.zIndex = "";

    physicsRef.current[cardIndex].dragging = false;
    dragMetaRef.current = null;
    startLoop();
  };

  return (
    <section
      id="engineering-strings"
      data-testid="strings-showcase-section"
      aria-labelledby="strings-showcase-heading"
      className="relative overflow-hidden bg-[var(--surface-secondary)] border-b border-[var(--border-hairline)] lg:min-h-[100svh] flex flex-col justify-center pt-16 sm:pt-20 md:pt-24 pb-10 md:pb-8"
    >
      {/* Mistral architectural corner drafting arcs */}
      <DraftingArc
        corner="top-left"
        size={140}
        className="hidden lg:block pointer-events-none select-none absolute top-0 left-0 opacity-75"
      />
      <DraftingArc
        corner="bottom-right"
        size={140}
        className="hidden lg:block pointer-events-none select-none absolute bottom-0 right-0 opacity-75"
      />

      {/* Centered stage container keeping headline locked at exact Mistral spacing above the 4 card rows */}
      <div className="relative w-full">
        {/* Static centered Mistral-style display headline */}
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center md:pointer-events-none md:absolute md:top-6 md:left-1/2 md:-translate-x-1/2 md:w-full">
          <h2
            id="strings-showcase-heading"
            className="font-display font-medium tracking-[-0.015em] text-[30px] sm:text-[42px] md:text-[50px] lg:text-[54px] leading-[1.08] text-[var(--ink-primary)]"
          >
            <MistralHeadlineReveal text="One engineer across every product layer." />
          </h2>
          <div className="md:hidden mx-auto mt-4 w-20 overflow-hidden">
            <WarmSunsetHairline />
          </div>
        </div>

      {/* Interactive 4-row tethered string stage (desktop absolute physics, mobile wrap stack) */}
      <div
        ref={stageRef}
        data-testid="strings-stage"
        data-entered={hasEntered ? "true" : "false"}
        className="relative flex flex-wrap justify-center items-center gap-3 px-4 pt-8 pb-4 select-none md:block md:w-full md:h-[600px] md:p-0"
      >
        {/* 18 SVG tether strings connecting left & right stage edges to card anchor dots */}
        <svg
          data-testid="strings-svg"
          data-strings=""
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
        >
          {STRING_LINES.map((line, index) => (
            <line
              key={line.id}
              ref={(el) => {
                lineRefs.current[index] = el;
              }}
              data-testid="string-line"
              strokeWidth={1}
              strokeLinecap="round"
              x1={0}
              y1={0}
              x2={0}
              y2={0}
              style={{ stroke: "var(--border-secondary)" }}
            />
          ))}
        </svg>

        {/* 12 Draggable Tethered Cards (5 highlighted with pixel icons, 7 muted editorial tags) */}
        {STRING_NODES.map((node, index) => (
          <article
            key={node.id}
            ref={(el) => {
              articleRefs.current[index] = el;
            }}
            data-testid="string-article"
            data-string-article=""
            data-highlighted={node.highlighted ? "true" : "false"}
            onPointerDown={(e) => handlePointerDown(e, index)}
            onPointerMove={(e) => handlePointerMove(e, index)}
            onPointerUp={(e) => endDrag(e, index)}
            onPointerCancel={(e) => endDrag(e, index)}
            className={`relative select-none border border-[var(--border-hairline)] px-3.5 py-2 md:px-4 md:py-2 md:absolute md:top-0 md:left-0 md:cursor-grab md:active:cursor-grabbing md:touch-none ${
              node.highlighted
                ? "bg-[var(--surface-primary)] text-[var(--ink-primary)] z-10"
                : "bg-[var(--surface-secondary)] text-[var(--ink-muted)] z-[5]"
            }`}
          >
            {/* Overflow-hidden mask for Mistral's vertical content slide-up reveal */}
            <div data-string-body="" className="overflow-hidden">
              <div
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                data-string-slide=""
                className="flex items-center gap-2 whitespace-nowrap"
              >
                {node.icon && <StringPixelIcon kind={node.icon} />}
                <p className="font-display font-medium text-[15px] sm:text-[17px] md:text-[18px] lg:text-[22px] leading-[1.35] text-current">
                  {node.label}
                </p>
              </div>
            </div>

            {/* Signature 4x4px Mistral square anchor dots synced 1-to-1 with attached strings */}
            {node.leftDot && (
              <div
                data-string-dot="left"
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[var(--ink-primary)]"
              />
            )}
            {node.rightDot && (
              <div
                data-string-dot="right"
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[var(--ink-primary)]"
              />
            )}
          </article>
        ))}

        {/* Subtle desktop interaction hint */}
        {isDesktop && (
          <p
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]"
          >
            DRAG ANY NODE
          </p>
        )}
      </div>
      </div>
    </section>
  );
}

export default StringsShowcaseSection;
