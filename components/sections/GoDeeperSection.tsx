import React from "react";
import { ArrowUpRight } from "lucide-react";
import { GO_DEEPER_ITEMS } from "@/data/portfolio";
import { RevealBand, RevealItem } from "@/components/motion/MistralMotion";

export function GoDeeperSection() {
  return (
    <section
      id="open-source"
      className="bg-[var(--surface-invert)] text-[var(--ink-invert)] border-b border-[var(--border-invert)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-invert)]">
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-yellow)]">
            OPEN SOURCE &amp; RECOGNITION
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[44px] leading-[1.1] text-[var(--ink-invert)] max-w-3xl">
            Go deeper into the engineering craft.
          </h2>
        </RevealBand>
      </div>

      {/* 3-Column 1px-Divided Inverted Band */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-invert)]">
        {GO_DEEPER_ITEMS.map((item, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const ctaLabel =
            item.kind === "oss"
              ? "View on GitHub"
              : item.linkLabel ?? "View on GitHub";

          return (
            <RevealItem
              key={item.id}
              delay={idx * 0.08}
              className="flex"
            >
              <article
                data-testid="go-deeper-col"
                className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 rounded-none w-full hover:bg-[#1a1a2c] transition-colors"
              >
                {/* Top: Metadata, Title & Description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
                    />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
                      {indexLabel} · {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-medium tracking-[-0.01em] text-2xl text-[var(--ink-invert)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#e4e4e7]">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--ink-invert-muted)]">
                    {item.description}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#d4d4d8]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 w-1.5 h-1.5 shrink-0 bg-[var(--accent-yellow)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Code Snippet (Volta / Kameleoon) */}
                  {item.codeSnippet && (
                    <div className="pt-1">
                      <div
                        data-testid="code-snippet-frame"
                        className="bg-[#0d0d17] border border-[var(--border-invert)] rounded-none overflow-hidden"
                      >
                        <div className="px-3.5 py-2 border-b border-[var(--border-invert)] flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[#e4e4e7]">
                            {item.codeSnippet.filename}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-yellow)]">
                            {item.codeSnippet.language}
                          </span>
                        </div>
                        <pre className="p-4 font-mono text-[11px] leading-relaxed text-[#e4e4e7] whitespace-pre-wrap break-words">
                          <code className="whitespace-pre-wrap break-words">
                            {item.codeSnippet.code}
                          </code>
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* Captioned Award Photo (Google HackFest) */}
                  {item.imageUrl && (
                    <figure className="group pt-1 rounded-none">
                      <div className="border border-[var(--border-invert)] rounded-none bg-[#0d0d17]">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d17]">
                          <img
                            src={item.imageUrl}
                            alt={item.imageCaption ?? item.title}
                            className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                        </div>
                        {item.imageCaption && (
                          <figcaption className="px-3.5 py-2.5 border-t border-[var(--border-invert)] font-mono text-[11px] leading-snug text-[var(--ink-invert-muted)]">
                            {item.imageCaption}
                          </figcaption>
                        )}
                      </div>
                    </figure>
                  )}
                </div>

                {/* Bottom: Stack Tags & Explicit GitHub CTA */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-[4px] bg-[#1e1e30] border border-[var(--border-invert)] font-mono text-[11px] text-[#e4e4e7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {item.url && (
                    <div className="pt-4 border-t border-[var(--border-invert)]">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-full items-center justify-between gap-2 text-sm font-medium text-[var(--ink-invert)] hover:text-[var(--accent-yellow)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                      >
                        <span className="flex flex-col">
                          <span>{ctaLabel}</span>
                          {item.kind === "oss" && item.linkLabel && (
                            <span className="font-mono text-[11px] font-normal text-[var(--ink-invert-muted)] group-hover:text-[#e4e4e7]">
                              {item.linkLabel}
                            </span>
                          )}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            </RevealItem>
          );
        })}
      </div>
    </section>
  );
}

export default GoDeeperSection;
