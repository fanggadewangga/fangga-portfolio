"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  MistralSwapArrow,
  PixelChevron,
  PixelFMark,
} from "@/components/layout/PixelMotifs";
import { useOptionalTheme } from "@/components/theme/ThemeProvider";
import { RESUME_URL } from "@/data/portfolio";

interface SubmenuLinkItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
  iconPath?: string;
}

interface NestedFlyoutConfig {
  id: string;
  label: string;
  items: SubmenuLinkItem[];
}

interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  dropdownWidth?: number;
  children?: SubmenuLinkItem[];
  nestedFlyout?: NestedFlyoutConfig;
}

const NAV_ITEMS: readonly NavItemConfig[] = [
  {
    id: "work",
    label: "Work",
    href: "#formal-work",
    dropdownWidth: 308,
    children: [
      {
        id: "bri",
        label: "Bank Rakyat Indonesia",
        href: "#formal-card-bri",
        badge: "CURRENT",
      },
      {
        id: "fos",
        label: "Fata Organa Solusi",
        href: "#formal-card-fata-organa-solusi",
      },
      {
        id: "stealth",
        label: "Stealth Startup",
        href: "#formal-card-stealth",
      },
      {
        id: "otak-kanan",
        label: "PT Otak Kanan",
        href: "#formal-card-pt-otak-kanan",
      },
      {
        id: "lbb",
        label: "Little Brain Boosters",
        href: "#formal-card-little-brain-boosters",
      },
    ],
    nestedFlyout: {
      id: "shipped-apps",
      label: "Shipped Apps",
      items: [
        {
          id: "qlola",
          label: "QLola Mobile",
          href: "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
          external: true,
          iconPath: "/assets/store/qlola/icon.png",
        },
        {
          id: "kachimen",
          label: "Kachimen (KCM)",
          href: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
          external: true,
          iconPath: "/assets/store/kachimen/icon.png",
        },
        {
          id: "kokorosensor",
          label: "KokoroSensor",
          href: "https://play.google.com/store/apps/details?id=jp.rstaffing.kokorosensor",
          external: true,
          iconPath: "/assets/store/kokorosensor/icon.png",
        },
        {
          id: "opelab",
          label: "OpeLab (OPE職見Lab)",
          href: "https://play.google.com/store/apps/details?id=jp.co.cac.ope_shokken_lab",
          external: true,
          iconPath: "/assets/store/opelab/icon.png",
        },
      ],
    },
  },
  {
    id: "techie-labs",
    label: "Techie Labs",
    href: "#freelance",
    dropdownWidth: 268,
    children: [
      {
        id: "mindtain",
        label: "MinDTain",
        href: "https://mindtain.id",
        external: true,
        iconPath: "/assets/store/mindtain/logo.svg",
      },
      {
        id: "favorite-gadget",
        label: "Favorite Gadget",
        href: "#freelance",
        iconPath: "/assets/images/techie-labs.png",
      },
      {
        id: "bananalyze",
        label: "Bananalyze",
        href: "https://github.com/techie-labs/bananalyze-android",
        external: true,
        iconPath: "/assets/images/techie-labs.png",
      },
      {
        id: "e-wak",
        label: "E-Wak",
        href: "#freelance",
        iconPath: "/assets/images/techie-labs.png",
      },
      {
        id: "nifia",
        label: "Nifia",
        href: "/projects/nifia",
        badge: "ONGOING",
        iconPath: "/assets/store/nifia/logo.svg",
      },
    ],
  },
  {
    id: "personal",
    label: "Personal",
    href: "#personal-works",
    dropdownWidth: 268,
    children: [
      {
        id: "muslimpath",
        label: "MuslimPath",
        href: "/projects/muslimpath",
        iconPath: "/assets/store/muslimpath/icon.png",
      },
      {
        id: "isle",
        label: "Isle (SwiftUI + Rust)",
        href: "https://github.com/fanggadewangga/isle",
        external: true,
        iconPath: "/assets/store/isle/icon.png",
      },
      {
        id: "volta",
        label: "Volta (KMP)",
        href: "https://github.com/techie-labs/volta",
        external: true,
        iconPath: "/assets/store/volta/logo.svg",
      },
      {
        id: "kameleoon",
        label: "Kameleoon",
        href: "https://github.com/techie-labs/kameleoon",
        external: true,
        iconPath: "/assets/store/kameleoon/logo.svg",
      },
      {
        id: "archive",
        label: "Archived Builds",
        href: "#archive",
      },
    ],
  },
  {
    id: "stack",
    label: "Stack",
    href: "#tech-stack",
  },
  {
    id: "education",
    label: "Education",
    href: "#education",
  },
] as const;

const QUICK_CTA_LINKS = [
  {
    id: "resume",
    label: "Resume PDF",
    meta: "PDF · Resume",
    href: RESUME_URL,
    external: true,
  },
  {
    id: "email",
    label: "Email Fa'iq",
    meta: "faiqarya.dev@gmail.com",
    href: "mailto:faiqarya.dev@gmail.com",
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    meta: "@fanggadewangga",
    href: "https://github.com/fanggadewangga",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    meta: "faiqaryadewangga",
    href: "https://www.linkedin.com/in/faiqaryadewangga",
    external: true,
  },
] as const;

/** Crisp pixelated right arrow for Mistral's dual-arrow hover slide animation */
function PixelArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="6.25" width="8" height="1.5" fill="currentColor" />
      <rect x="7.5" y="3.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="9" y="5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="10.5" y="6.25" width="1.5" height="1.5" fill="currentColor" />
      <rect x="9" y="7.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="7.5" y="9" width="1.5" height="1.5" fill="currentColor" />
    </svg>
  );
}

/** Crisp integer-snapped 16x16 Mistral pixel Sun & Moon icons for navbar theme button */
function PixelSunIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="7" y="1" width="2" height="2" fill="currentColor" />
      <rect x="7" y="13" width="2" height="2" fill="currentColor" />
      <rect x="1" y="7" width="2" height="2" fill="currentColor" />
      <rect x="13" y="7" width="2" height="2" fill="currentColor" />
      <rect x="3" y="3" width="2" height="2" fill="currentColor" />
      <rect x="11" y="3" width="2" height="2" fill="currentColor" />
      <rect x="3" y="11" width="2" height="2" fill="currentColor" />
      <rect x="11" y="11" width="2" height="2" fill="currentColor" />
      <rect x="5" y="5" width="6" height="6" fill="currentColor" />
    </svg>
  );
}

function PixelMoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="6" y="2" width="4" height="2" fill="currentColor" />
      <rect x="4" y="4" width="3" height="2" fill="currentColor" />
      <rect x="3" y="6" width="3" height="4" fill="currentColor" />
      <rect x="4" y="10" width="3" height="2" fill="currentColor" />
      <rect x="6" y="12" width="6" height="2" fill="currentColor" />
      <rect x="10" y="10" width="3" height="2" fill="currentColor" />
      <rect x="11" y="4" width="2" height="2" fill="#ffaf01" />
    </svg>
  );
}

export function SiteNavbar() {
  const pathname = usePathname();
  const isSubpage = Boolean(pathname && pathname !== "/");
  const resolveHref = (href: string) =>
    isSubpage && href.startsWith("#") ? `/${href}` : href;

  const themeContext = useOptionalTheme();
  const [fallbackDark, setFallbackDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSubmenuId, setMobileSubmenuId] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Desktop morphing submenu state
  const [activeNavIndex, setActiveNavIndex] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<0 | 1 | -1>(0);
  const [dropdownLeft, setDropdownLeft] = useState<number>(0);
  const [nestedFlyoutOpen, setNestedFlyoutOpen] = useState<boolean>(false);

  // Desktop right split-CTA dropdown state
  const [ctaMenuOpen, setCtaMenuOpen] = useState<boolean>(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const navItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const ctaContainerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastScrollY = useRef(0);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const rafId = useRef<number | null>(null);

  const hasAnyMenuOpen = open || activeNavIndex !== null || ctaMenuOpen;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAllDesktopMenus = useCallback(() => {
    clearCloseTimer();
    setActiveNavIndex(null);
    setNestedFlyoutOpen(false);
    setCtaMenuOpen(false);
  }, [clearCloseTimer]);

  const scheduleDesktopClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveNavIndex(null);
      setNestedFlyoutOpen(false);
    }, 140);
  }, [clearCloseTimer]);

  const openNavIndex = useCallback(
    (index: number) => {
      clearCloseTimer();
      setCtaMenuOpen(false);
      const item = NAV_ITEMS[index];
      const hasSubmenu = Boolean(item.children?.length || item.nestedFlyout);

      if (!hasSubmenu) {
        setActiveNavIndex(null);
        setNestedFlyoutOpen(false);
        return;
      }

      const itemEl = navItemRefs.current[index];
      const containerEl = navContainerRef.current;
      if (itemEl && containerEl) {
        const rawLeft = itemEl.offsetLeft;
        const maxLeft = Math.max(
          0,
          containerEl.offsetWidth - (item.dropdownWidth ?? 260)
        );
        setDropdownLeft(Math.min(rawLeft, maxLeft));
      }

      setActiveNavIndex((prev) => {
        if (prev === null) {
          setSlideDir(0);
        } else if (prev !== index) {
          setSlideDir(index > prev ? 1 : -1);
          setNestedFlyoutOpen(false);
        }
        return index;
      });
    },
    [clearCloseTimer]
  );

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

      if (
        rafId.current === null &&
        typeof window.requestAnimationFrame === "function"
      ) {
        rafId.current = window.requestAnimationFrame(updateProgressDom);
      } else if (typeof window.requestAnimationFrame !== "function") {
        updateProgressDom();
      }

      const nextScrolled = currentY > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (hasAnyMenuOpen || currentY <= 64) {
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
      if (
        rafId.current !== null &&
        typeof window.cancelAnimationFrame === "function"
      ) {
        window.cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [hasAnyMenuOpen]);

  // Close menus on Escape or outside click
  useEffect(() => {
    if (!hasAnyMenuOpen) return;
    setVisible(true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileSubmenuId(null);
        closeAllDesktopMenus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        ctaMenuOpen &&
        ctaContainerRef.current &&
        !ctaContainerRef.current.contains(target)
      ) {
        setCtaMenuOpen(false);
      }
      if (
        activeNavIndex !== null &&
        navContainerRef.current &&
        !navContainerRef.current.contains(target)
      ) {
        setActiveNavIndex(null);
        setNestedFlyoutOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [activeNavIndex, closeAllDesktopMenus, ctaMenuOpen, hasAnyMenuOpen]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  const closeMenu = () => {
    setOpen(false);
    setMobileSubmenuId(null);
    closeAllDesktopMenus();
  };

  const isDark = themeContext
    ? themeContext.resolvedTheme === "dark"
    : fallbackDark;

  const toggleTheme = () => {
    const nextMode = isDark ? "light" : "dark";
    if (themeContext) {
      themeContext.setMode(nextMode);
    } else {
      setFallbackDark(!isDark);
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", !isDark);
      }
    }
  };

  const activeNavConfig =
    activeNavIndex !== null ? NAV_ITEMS[activeNavIndex] : null;
  const activeMobileSubmenu = mobileSubmenuId
    ? NAV_ITEMS.find((item) => item.id === mobileSubmenuId) ?? null
    : null;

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
          href={isSubpage ? "/" : "#home"}
          onClick={closeMenu}
          className="flex items-center gap-2.5 px-4 sm:px-6 whitespace-nowrap shrink-0 border-r border-[var(--border-hairline)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
        >
          <PixelFMark size={18} />
          <span className="font-display font-medium tracking-[0.04em] text-sm text-[var(--ink-primary)]">
            FANGGA
          </span>
        </a>

        {/* Desktop nav + shared Mistral morphing dropdown container */}
        <div
          ref={navContainerRef}
          onMouseLeave={scheduleDesktopClose}
          className="relative hidden md:flex items-stretch mr-auto"
        >
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-stretch h-full"
          >
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeNavIndex === index;
              const hasSubmenu = Boolean(
                item.children?.length || item.nestedFlyout
              );
              return (
                <a
                  key={item.href}
                  ref={(el) => {
                    navItemRefs.current[index] = el;
                  }}
                  href={resolveHref(item.href)}
                  data-nav-index={index}
                  data-submenu-active={isActive ? "true" : "false"}
                  aria-haspopup={hasSubmenu ? "true" : undefined}
                  aria-expanded={hasSubmenu ? isActive : undefined}
                  onMouseEnter={() => openNavIndex(index)}
                  onFocus={() => openNavIndex(index)}
                  onClick={() => closeAllDesktopMenus()}
                  className={`group/tab relative overflow-hidden flex items-center px-4 lg:px-5 whitespace-nowrap shrink-0 text-[13px] font-medium border-r border-[var(--border-hairline)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "text-white"
                      : "text-[var(--ink-secondary)] hover:text-white focus-visible:text-white"
                  }`}
                >
                  {/* Sliding Mistral Brand Orange tab backdrop */}
                  <span
                    aria-hidden="true"
                    data-testid={`nav-tab-slide-${item.id}`}
                    className={`pointer-events-none absolute inset-0 bg-[var(--surface-brand)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isActive
                        ? "translate-y-0"
                        : "translate-y-full group-hover/tab:translate-y-0 group-focus-visible/tab:translate-y-0"
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                  {/* Crisp yellow micro-accent bar along bottom edge when active/hovered */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-[2px] bg-[var(--accent-yellow)] transition-transform duration-200 origin-left motion-reduce:transition-none ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover/tab:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Shared Morphing Submenu Dropdown (#nav-dropdown) */}
          {activeNavConfig && (
            <div
              id="nav-dropdown"
              data-testid="nav-dropdown"
              data-active-nav={activeNavConfig.id}
              data-drawer-open={nestedFlyoutOpen ? "true" : "false"}
              onMouseEnter={clearCloseTimer}
              style={{
                width: `${activeNavConfig.dropdownWidth ?? 260}px`,
                transform: `translate3d(${dropdownLeft}px, 0px, 0px)`,
              }}
              className={`absolute top-full left-0 z-50 bg-[var(--surface-primary)] border border-[var(--border-hairline)] border-t-0 shadow-[0_8px_20px_rgba(21,21,31,0.08),0_2px_6px_rgba(21,21,31,0.04)] transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                nestedFlyoutOpen
                  ? "rounded-bl-[8px] rounded-br-none"
                  : "rounded-b-[8px]"
              }`}
            >
              <div
                key={activeNavConfig.id}
                data-slide-dir={slideDir}
                className={`divide-y divide-[var(--border-hairline)] ${
                  slideDir === 1
                    ? "nav-slide-from-right"
                    : slideDir === -1
                      ? "nav-slide-from-left"
                      : "nav-drawer-reveal"
                }`}
              >
                {/* Nested Flyout Trigger (Mistral "Products" dual-arrow slide-in pattern) */}
                {activeNavConfig.nestedFlyout && (
                  <div
                    className="relative"
                    onMouseEnter={() => setNestedFlyoutOpen(true)}
                  >
                    <button
                      type="button"
                      data-testid="nav-nested-trigger"
                      data-drawer-active={nestedFlyoutOpen ? "true" : "false"}
                      aria-expanded={nestedFlyoutOpen}
                      aria-controls="nav-nested-flyout"
                      onClick={() => setNestedFlyoutOpen((prev) => !prev)}
                      onFocus={() => setNestedFlyoutOpen(true)}
                      className={`group/link relative w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left overflow-hidden bg-[var(--surface-primary)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-yellow)] ${
                        nestedFlyoutOpen
                          ? "text-white"
                          : "text-[var(--ink-primary)] hover:text-white focus-visible:text-white"
                      }`}
                    >
                      {/* Sliding Mistral Brand Orange card fill */}
                      <span
                        aria-hidden="true"
                        data-testid="nav-nested-slide-bg"
                        className={`pointer-events-none absolute inset-0 bg-[var(--surface-brand)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          nestedFlyoutOpen
                            ? "translate-x-0"
                            : "-translate-x-full group-hover/link:translate-x-0 group-focus-visible/link:translate-x-0"
                        }`}
                      >
                        <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
                      </span>

                      <span className="relative z-10 flex items-center min-w-0">
                        <PixelArrowIcon
                          className={`absolute left-0 text-[var(--accent-yellow)] transition-transform duration-300 motion-reduce:hidden ${
                            nestedFlyoutOpen
                              ? "translate-x-0"
                              : "-translate-x-8 group-hover/link:translate-x-0 group-focus-visible/link:translate-x-0"
                          }`}
                        />
                        <span
                          className={`font-display text-[15px] font-medium transition-transform duration-300 motion-reduce:transform-none ${
                            nestedFlyoutOpen
                              ? "translate-x-6"
                              : "group-hover/link:translate-x-6 group-focus-visible/link:translate-x-6"
                          }`}
                        >
                          {activeNavConfig.nestedFlyout.label}
                        </span>
                      </span>
                      <PixelChevron
                        direction="right"
                        size={9}
                        className={`relative z-10 text-[var(--ink-secondary)] transition-transform duration-300 motion-reduce:transform-none ${
                          nestedFlyoutOpen
                            ? "translate-x-8 opacity-0"
                            : "group-hover/link:translate-x-8 group-hover/link:opacity-0 group-focus-visible/link:translate-x-8 group-focus-visible/link:opacity-0"
                        }`}
                      />
                    </button>

                    {/* Right-Expanding Nested Flyout Panel (w-0 -> w-[264px]) */}
                    <div
                      id="nav-nested-flyout"
                      data-testid="nav-nested-flyout"
                      data-drawer-open={nestedFlyoutOpen ? "true" : "false"}
                      aria-hidden={!nestedFlyoutOpen}
                      className={`absolute top-[-1px] left-full z-50 transition-[width,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
                        nestedFlyoutOpen
                          ? "w-[264px] opacity-100 visible"
                          : "w-0 opacity-0 invisible pointer-events-none"
                      }`}
                    >
                      <div className="w-[264px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-r-[8px] shadow-[0_8px_20px_rgba(21,21,31,0.08)] divide-y divide-[var(--border-hairline)] overflow-hidden">
                        {activeNavConfig.nestedFlyout.items.map((app) => (
                          <a
                            key={app.id}
                            href={app.href}
                            tabIndex={nestedFlyoutOpen ? undefined : -1}
                            target={app.external ? "_blank" : undefined}
                            rel={
                              app.external ? "noopener noreferrer" : undefined
                            }
                            onClick={closeAllDesktopMenus}
                            className="group group/fly relative overflow-hidden flex items-center justify-between gap-3 px-4 py-3 bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-yellow)]"
                          >
                            {/* Sliding Mistral Brand Orange card fill */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] -translate-x-full group-hover/fly:translate-x-0 group-focus-visible/fly:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                            >
                              <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
                            </span>

                            <span className="relative z-10 flex items-center gap-3 min-w-0">
                              {app.iconPath && (
                                <img
                                  src={app.iconPath}
                                  alt=""
                                  width={24}
                                  height={24}
                                  className="w-6 h-6 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover shrink-0"
                                />
                              )}
                              <span className="font-display text-[14px] font-medium truncate">
                                {app.label}
                              </span>
                            </span>
                            <MistralSwapArrow
                              direction="up-right"
                              size={10}
                              tone="invert"
                              className="relative z-10 text-[var(--ink-muted)] group-hover/fly:text-white"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Standard Submenu Rows with Sliding Mistral Orange Background + Dual-Arrow Micro-Interaction */}
                {activeNavConfig.children?.map((child) => (
                  <a
                    key={child.id}
                    href={resolveHref(child.href)}
                    target={child.external ? "_blank" : undefined}
                    rel={child.external ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setNestedFlyoutOpen(false)}
                    onClick={closeAllDesktopMenus}
                    className="group/item relative flex items-center justify-between gap-3 px-4 py-3.5 overflow-hidden last:rounded-b-[7px] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-yellow)]"
                  >
                    {/* Sliding Mistral Brand Orange card fill */}
                    <span
                      aria-hidden="true"
                      data-testid={`nav-item-slide-${child.id}`}
                      className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] -translate-x-full group-hover/item:translate-x-0 group-focus-visible/item:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    >
                      <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
                    </span>

                    <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                      <PixelArrowIcon className="absolute left-0 -translate-x-8 text-[var(--accent-yellow)] transition-transform duration-300 group-hover/item:translate-x-0 group-focus-visible/item:translate-x-0 motion-reduce:hidden" />
                      <span className="flex items-center gap-2.5 min-w-0 transition-transform duration-300 group-hover/item:translate-x-6 group-focus-visible/item:translate-x-6 motion-reduce:transform-none">
                        {child.iconPath && (
                          <img
                            src={child.iconPath}
                            alt=""
                            width={22}
                            height={22}
                            className="w-[22px] h-[22px] rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover shrink-0"
                          />
                        )}
                        <span className="font-display text-[15px] font-medium truncate">
                          {child.label}
                        </span>
                      </span>
                    </span>

                    <span className="relative z-10 flex items-center gap-2 shrink-0">
                      {child.badge && (
                        <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider">
                          {child.badge}
                        </span>
                      )}
                      {child.external ? (
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover/item:text-white group-focus-visible/item:text-white transition-colors"
                          aria-hidden="true"
                        />
                      ) : (
                        <PixelChevron
                          direction="right"
                          size={8}
                          className="text-[var(--ink-muted)] transition-transform duration-300 group-hover/item:translate-x-6 group-hover/item:opacity-0 group-focus-visible/item:translate-x-6 group-focus-visible/item:opacity-0 motion-reduce:transition-none motion-reduce:transform-none"
                        />
                      )}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Utility Controls: Theme Toggle + Desktop Split CTA + Mobile Menu Toggle */}
        <div className="flex items-stretch shrink-0">
          {/* Crisp 48x48 Mistral Pixel Theme Toggle Button (Desktop & Mobile) */}
          <button
            type="button"
            data-testid="navbar-theme-toggle"
            aria-label={
              isDark ? "Switch to light theme" : "Switch to dark theme"
            }
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            onClick={toggleTheme}
            className="group/theme relative overflow-hidden flex items-center justify-center w-12 h-full border-l border-[var(--border-hairline)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] translate-y-full group-hover/theme:translate-y-0 group-focus-visible/theme:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            <span className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover/theme:scale-110 motion-reduce:transition-none motion-reduce:transform-none">
              {isDark ? <PixelSunIcon /> : <PixelMoonIcon />}
            </span>
          </button>

          {/* Desktop Right Split CTA ("Get in touch" + Mistral Split Chevron Dropdown) */}
          <div
            ref={ctaContainerRef}
            data-state={ctaMenuOpen ? "open" : "close"}
            className="group/cta relative hidden md:flex items-stretch border-l border-[var(--border-hairline)]"
          >
          <a
            href={resolveHref("#contact")}
            onClick={closeAllDesktopMenus}
            className="group flex items-center gap-2 px-5 lg:px-6 whitespace-nowrap shrink-0 text-[13px] font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Get in touch</span>
          </a>

          <button
            type="button"
            data-testid="navbar-cta-split-trigger"
            aria-label="Open quick links menu"
            aria-expanded={ctaMenuOpen}
            aria-controls="quick-actions-menu"
            onClick={() => {
              setActiveNavIndex(null);
              setNestedFlyoutOpen(false);
              setCtaMenuOpen((prev) => !prev);
            }}
            className="w-11 h-full flex items-center justify-center border-l border-[var(--border-secondary)] bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            {/* Mistral dual stacked chevron slide micro-animation */}
            <span className="relative w-4 h-4 overflow-hidden flex items-center justify-center">
              <PixelChevron
                direction="down"
                size={9}
                className="absolute rotate-180 translate-y-6 group-data-[state=open]/cta:translate-y-0 transition-transform duration-300 motion-reduce:transition-none"
              />
              <PixelChevron
                direction="down"
                size={9}
                className="relative translate-y-0 group-data-[state=open]/cta:-translate-y-6 transition-transform duration-300 motion-reduce:transition-none"
              />
            </span>
          </button>

          {/* CSS grid-template-rows 0fr -> 1fr accordion dropdown */}
          <div
            id="quick-actions-menu"
            data-testid="quick-actions-menu"
            aria-hidden={!ctaMenuOpen}
            className={`absolute top-full right-0 w-64 z-50 grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none shadow-[0_8px_20px_rgba(21,21,31,0.08)] rounded-b-[8px] ${
              ctaMenuOpen
                ? "grid-rows-[1fr] visible"
                : "grid-rows-[0fr] invisible pointer-events-none"
            }`}
          >
            <div className="min-h-0 overflow-hidden rounded-b-[8px]">
              <div className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] border-t-0 rounded-b-[8px] divide-y divide-[var(--border-hairline)]">
                {QUICK_CTA_LINKS.map((action) => (
                  <a
                    key={action.id}
                    href={action.href}
                    tabIndex={ctaMenuOpen ? undefined : -1}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    onClick={closeAllDesktopMenus}
                    className="group group/act relative overflow-hidden flex items-center justify-between gap-3 px-4 py-3 bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-yellow)]"
                  >
                    {/* Sliding Mistral Brand Orange card fill */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] -translate-x-full group-hover/act:translate-x-0 group-focus-visible/act:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    >
                      <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
                    </span>

                    <span className="relative z-10 min-w-0">
                      <span className="block font-display text-sm font-medium leading-snug">
                        {action.label}
                      </span>
                      <span className="block font-mono text-[11px] text-[var(--ink-muted)] group-hover/act:text-white/90 group-focus-visible/act:text-white/90 truncate transition-colors">
                        {action.meta}
                      </span>
                    </span>
                    <MistralSwapArrow
                      direction="up-right"
                      size={10}
                      tone="invert"
                      className="relative z-10 text-[var(--ink-muted)] group-hover/act:text-white"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

          {/* Mobile hamburger toggle (high-contrast adaptive ink in Light & Dark) */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => {
              setOpen((prev) => {
                const next = !prev;
                if (!next) setMobileSubmenuId(null);
                return next;
              });
            }}
            className="md:hidden flex items-center justify-center w-12 h-full border-l border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            {open ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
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

      {/* Mobile hairline drawer with Mistral-style Level-1 / Level-2 horizontal drill-down */}
      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="nav-drawer-reveal md:hidden absolute top-full left-0 right-0 w-full bg-[var(--surface-secondary)] border-b border-[var(--border-hairline)] overflow-hidden"
        >
          {activeMobileSubmenu ? (
            /* Level 2: Submenu drill-down panel */
            <div
              data-testid="mobile-submenu-panel"
              className="bg-[var(--surface-primary)] divide-y divide-[var(--border-hairline)]"
            >
              <button
                type="button"
                data-testid="mobile-submenu-back"
                onClick={() => setMobileSubmenuId(null)}
                className="w-full min-h-[48px] px-5 py-3 flex items-center gap-2.5 bg-[var(--surface-secondary)] font-mono text-xs uppercase tracking-widest text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
              >
                <PixelChevron
                  direction="right"
                  size={9}
                  className="rotate-180 text-[var(--ink-primary)]"
                />
                <span>Back · {activeMobileSubmenu.label}</span>
              </button>

              {activeMobileSubmenu.nestedFlyout?.items.map((app) => (
                <a
                  key={app.id}
                  href={app.href}
                  target={app.external ? "_blank" : undefined}
                  rel={app.external ? "noopener noreferrer" : undefined}
                  onClick={closeMenu}
                  className="flex items-center justify-between min-h-[48px] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    {app.iconPath && (
                      <img
                        src={app.iconPath}
                        alt=""
                        width={22}
                        height={22}
                        className="w-[22px] h-[22px] rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                      />
                    )}
                    <span>{app.label}</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </a>
              ))}

              {activeMobileSubmenu.children?.map((child) => (
                <a
                  key={child.id}
                  href={resolveHref(child.href)}
                  target={child.external ? "_blank" : undefined}
                  rel={child.external ? "noopener noreferrer" : undefined}
                  onClick={closeMenu}
                  className="flex items-center justify-between min-h-[48px] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] transition-colors"
                >
                  <span>{child.label}</span>
                  {child.external ? (
                    <ArrowUpRight
                      className="w-4 h-4 text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <PixelChevron
                      direction="right"
                      size={9}
                      className="text-[var(--ink-muted)]"
                    />
                  )}
                </a>
              ))}
            </div>
          ) : (
            /* Level 1: Root mobile navigation rows */
            <div className="divide-y divide-[var(--border-hairline)]">
              {NAV_ITEMS.map((item) => {
                const hasSubmenu = Boolean(
                  item.children?.length || item.nestedFlyout
                );
                return (
                  <div
                    key={item.href}
                    className="flex items-stretch justify-between"
                  >
                    <a
                      href={resolveHref(item.href)}
                      onClick={closeMenu}
                      className="flex-1 flex items-center min-h-[44px] px-5 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
                    >
                      <span>{item.label}</span>
                    </a>
                    {hasSubmenu && (
                      <button
                        type="button"
                        aria-label={`Open ${item.label} submenu`}
                        onClick={() => setMobileSubmenuId(item.id)}
                        className="w-12 min-h-[44px] flex items-center justify-center border-l border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
                      >
                        <PixelChevron direction="right" size={9} />
                      </button>
                    )}
                  </div>
                );
              })}
              <a
                href={resolveHref("#contact")}
                onClick={closeMenu}
                className="flex items-center justify-between min-h-[44px] px-5 py-3 text-sm font-medium bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
              >
                <span>Get in touch</span>
                <PixelChevron direction="right" size={10} />
              </a>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}

export default SiteNavbar;
