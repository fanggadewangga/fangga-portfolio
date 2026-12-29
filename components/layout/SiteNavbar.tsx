"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { PixelChevron, PixelFMark } from "@/components/layout/PixelMotifs";

const NAV_ITEMS = [
  { label: "Work", href: "#formal-work" },
  { label: "Freelance", href: "#freelance" },
  { label: "Personal", href: "#personal-works" },
  { label: "Stack", href: "#tech-stack" },
  { label: "Education", href: "#education" },
] as const;

export function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sticky-rail-top",
      visible ? "3rem" : "0rem"
    );
  }, [visible]);

  useEffect(() => {
    const updateProgressDom = () => {
      rafId.current = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${nextProgress})`;
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (rafId.current === null && typeof window.requestAnimationFrame === "function") {
        rafId.current = window.requestAnimationFrame(updateProgressDom);
      } else if (typeof window.requestAnimationFrame !== "function") {
        updateProgressDom();
      }

      const nextScrolled = currentY > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (open || currentY <= 64) {
        setVisible((prev) => (prev ? prev : true));
      } else if (delta > 8 && currentY > 96) {
        setVisible((prev) => (prev ? false : prev));
      } else if (delta < -6) {
        setVisible((prev) => (prev ? prev : true));
      }

      lastScrollY.current = currentY;
    };

    updateProgressDom();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current !== null && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setVisible(true);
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
    <header
      data-nav-visible={visible ? "true" : "false"}
      data-nav-scrolled={scrolled ? "true" : "false"}
      onFocus={() => setVisible(true)}
      className={`sticky top-0 z-50 h-12 w-full bg-[var(--surface-secondary)] border-b transition-[transform,opacity,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled
          ? "border-[var(--border-secondary)]"
          : "border-[var(--border-hairline)]"
      } ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="h-full w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] flex items-stretch justify-between">
        {/* Brand cell */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2.5 px-4 sm:px-6 whitespace-nowrap shrink-0 border-r border-[var(--border-hairline)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
        >
          <PixelFMark size={18} />
          <span className="font-display font-medium tracking-[0.04em] text-sm text-[var(--ink-primary)]">
            FANGGA
          </span>
        </a>

        {/* Desktop nav cells (md+ — 4 short links fit comfortably at 768px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-stretch mr-auto"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center px-4 lg:px-5 whitespace-nowrap shrink-0 text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] border-r border-[var(--border-hairline)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop right CTA cell */}
        <div className="hidden md:flex items-stretch">
          <a
            href="#contact"
            className="group flex items-center gap-2 px-5 lg:px-6 whitespace-nowrap shrink-0 text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Get in touch</span>
            <PixelChevron
              direction="right"
              size={10}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </a>
        </div>

        {/* Mobile hamburger toggle (high-contrast adaptive ink in Light & Dark) */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden flex items-center justify-center w-12 h-full border-l border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
        >
          {open ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Subtle Mistral warm orange scroll-progress hairline (rAF ref-driven, zero React re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden"
      >
        <div
          ref={progressRef}
          data-testid="navbar-scroll-progress"
          className="h-full w-full origin-left bg-[var(--accent-orange)] transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Mobile hairline drawer with smooth visibility transition */}
      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="nav-drawer-reveal md:hidden absolute top-full left-0 right-0 w-full bg-[var(--surface-secondary)] border-b border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center justify-between min-h-[44px] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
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
            href="#contact"
            onClick={closeMenu}
            className="flex items-center justify-between min-h-[44px] px-5 py-3 text-sm font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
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
