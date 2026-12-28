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
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14">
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
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-3 items-start divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]"
      >
        {CAPABILITY_GROUPS.map((group, groupIdx) => (
          <RevealItem
            key={group.id}
            delay={groupIdx * 0.08}
            data-testid="capability-column"
            className="flex flex-col bg-[var(--surface-primary)]"
          >
            {/* Compact Column Header */}
            <div className="px-6 sm:px-10 py-6">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
                />
                <span className="font-mono text-xs tracking-widest text-[var(--ink-muted)]">
                  {group.index}
                </span>
              </div>

              <h3 className="mt-3 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                {group.title}
              </h3>
            </div>

            {/* 1px-Separated Static Capability Item Rows */}
            <ul className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] bg-[var(--surface-secondary)]">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="px-6 sm:px-10 py-3 text-sm text-[var(--ink-primary)]"
                >
                  <span className="font-normal">{item}</span>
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
