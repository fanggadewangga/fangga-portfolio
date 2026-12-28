"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RESUME_URL } from "@/data/portfolio";
import { PixelChevron, PixelFMark } from "@/components/layout/PixelMotifs";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Open Source", href: "#open-source" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteNavbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 h-12 w-full bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]">
      <div className="h-full w-full flex items-stretch justify-between">
        {/* Brand cell */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2.5 px-4 sm:px-6 whitespace-nowrap shrink-0 border-r border-[var(--border-hairline)] hover:bg-[var(--surface-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
        >
          <PixelFMark size={18} />
          <span className="font-display font-medium tracking-[0.04em] text-sm text-[var(--ink-primary)]">
            FANGGA
          </span>
        </a>

        {/* Desktop nav cells */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-stretch mr-auto"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center px-4 lg:px-5 whitespace-nowrap shrink-0 text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] border-r border-[var(--border-hairline)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop right action cells */}
        <div className="hidden lg:flex items-stretch">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 lg:px-5 whitespace-nowrap shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] border-l border-[var(--border-hairline)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 lg:px-6 whitespace-nowrap shrink-0 text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Get in touch</span>
            <PixelChevron direction="right" size={10} />
          </a>
        </div>

        {/* Mobile hamburger toggle (high-contrast adaptive ink in Light & Dark) */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="lg:hidden flex items-center justify-center w-12 h-full border-l border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
        >
          {open ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile hairline drawer */}
      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden absolute top-full left-0 right-0 w-full bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center justify-between px-5 py-3.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
            >
              <span>{item.label}</span>
              <PixelChevron
                direction="right"
                size={9}
                className="text-[var(--ink-muted)]"
              />
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex items-center justify-between px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Resume</span>
            <PixelChevron
              direction="right"
              size={9}
              className="text-[var(--ink-muted)]"
            />
          </a>
          <a
            href="#contact"
            onClick={closeMenu}
            className="flex items-center justify-between px-5 py-3.5 text-sm font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Get in touch</span>
            <PixelChevron direction="right" size={10} />
          </a>
        </nav>
      )}
    </header>
  );
}

export default SiteNavbar;
