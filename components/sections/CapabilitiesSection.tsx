import React from "react";
import { CAPABILITY_GROUPS } from "@/data/portfolio";
import { RevealBand, RevealItem } from "@/components/motion/MistralMotion";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            04 · ENGINEERING CAPABILITIES
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Full-lifecycle mobile engineering from architecture to release.
          </h2>
        </RevealBand>
      </div>

      {/* 3-Column 1px Architectural Hairline Grid */}
      <div
        data-testid="capabilities-grid"
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]"
      >
        {CAPABILITY_GROUPS.map((group, groupIdx) => (
          <RevealItem
            key={group.id}
            delay={groupIdx * 0.08}
            data-testid="capability-column"
            className="flex flex-col bg-[var(--surface-primary)]"
          >
            {/* Column Header */}
            <div className="px-6 sm:px-10 py-8 flex-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
                />
                <span className="font-mono text-xs tracking-widest text-[var(--ink-muted)]">
                  {group.index}
                </span>
              </div>

              <h3 className="mt-4 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                {group.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
                {group.description}
              </p>
            </div>

            {/* 1px-Separated Capability Item Rows */}
            <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] bg-[var(--surface-cream)]">
              {group.items.map((item, idx) => (
                <li
                  key={item}
                  className="px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4 text-sm text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors"
                >
                  <span className="font-normal">{item}</span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                    {group.index}.{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </div>
    </section>
  );
}

export default CapabilitiesSection;
