"use client";

import React from "react";
import { type LucideIcon, Monitor, Moon, Sun } from "lucide-react";
import { type ThemeMode, useTheme } from "./ThemeProvider";

interface ThemeOption {
  value: ThemeMode;
  label: string;
  Icon: LucideIcon;
}

const THEME_OPTIONS: ThemeOption[] = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

export interface ThemeToggleProps {
  className?: string;
  compact?: boolean;
}

export function ThemeToggle({
  className = "",
  compact = false,
}: ThemeToggleProps) {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className={`inline-flex items-center gap-0.5 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] p-0.5 ${className}`}
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = mode === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setMode(value)}
            aria-pressed={isActive}
            aria-label={`${label} theme`}
            title={`${label} theme`}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
              isActive
                ? "bg-[var(--surface-primary)] text-[var(--ink-primary)] border border-[var(--border-secondary)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border border-transparent"
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}

export default ThemeToggle;
