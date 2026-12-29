import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  THEME_STORAGE_KEY,
  ThemeProvider,
  getThemeInitScript,
} from "@/components/theme/ThemeProvider";
import ThemeToggle, { ThemeToggle as NamedThemeToggle } from "@/components/theme/ThemeToggle";

function mockMatchMedia(prefersDark: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mediaQueryList = {
    matches: prefersDark,
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: vi.fn((_event: string, listener: EventListenerOrEventListenerObject) => {
      if (typeof listener === "function") {
        listeners.add(listener as (event: MediaQueryListEvent) => void);
      }
    }),
    removeEventListener: vi.fn((_event: string, listener: EventListenerOrEventListenerObject) => {
      if (typeof listener === "function") {
        listeners.delete(listener as (event: MediaQueryListEvent) => void);
      }
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockReturnValue(mediaQueryList),
  });

  return {
    setMatches(next: boolean) {
      mediaQueryList.matches = next;
      listeners.forEach((listener) =>
        listener({ matches: next, media: "(prefers-color-scheme: dark)" } as MediaQueryListEvent)
      );
    },
  };
}

describe("ThemeProvider & ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
  });

  it("toggles between Dark, Light, and System modes and persists to localStorage", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const darkButton = screen.getByRole("button", { name: /dark/i });
    const lightButton = screen.getByRole("button", { name: /light/i });
    const systemButton = screen.getByRole("button", { name: /system/i });

    expect(darkButton.className).toContain("min-h-[44px]");
    expect(darkButton.className).toContain("lg:min-h-[38px]");
    expect(darkButton.className).toContain("px-3");

    // Click Dark
    fireEvent.click(darkButton);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(darkButton).toHaveAttribute("aria-pressed", "true");

    // Click Light
    fireEvent.click(lightButton);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(lightButton).toHaveAttribute("aria-pressed", "true");

    // Click System (OS prefers light)
    fireEvent.click(systemButton);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("system");
    expect(systemButton).toHaveAttribute("aria-pressed", "true");
  });

  it("defaults to Light even when OS prefers dark, and respects OS preference when switched to System mode", () => {
    mockMatchMedia(true);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    const lightButton = screen.getByRole("button", { name: /light/i });
    const systemButton = screen.getByRole("button", { name: /system/i });

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(lightButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(systemButton);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("system");

    fireEvent.click(lightButton);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("provides a pre-hydration theme init script referencing fangga-theme", () => {
    const script = getThemeInitScript();

    expect(script).toContain("fangga-theme");
    expect(script).toContain("prefers-color-scheme: dark");
    expect(script).toContain("classList");
  });

  it("does not strip pre-hydrated dark class on mount when localStorage is dark on a light OS", () => {
    mockMatchMedia(false);
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    document.documentElement.classList.add("dark");

    const toggleSpy = vi.spyOn(document.documentElement.classList, "toggle");
    const removeSpy = vi.spyOn(document.documentElement.classList, "remove");

    render(
      <ThemeProvider>
        <NamedThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(removeSpy).not.toHaveBeenCalledWith("dark");
    expect(toggleSpy).not.toHaveBeenCalledWith("dark", false);

    toggleSpy.mockRestore();
    removeSpy.mockRestore();
  });

  it("updates document dark class on live OS color-scheme change in system mode", () => {
    const media = mockMatchMedia(false);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /system/i }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    act(() => {
      media.setMatches(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    act(() => {
      media.setMatches(false);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
