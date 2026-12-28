import React from "react";
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Flame,
  Globe,
  KeyRound,
  Layers,
  Link2,
  Lock,
  Rocket,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Smile,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { RoleContribution, RoleContributionIcon } from "@/types";

const CONTRIBUTION_ICON_MAP: Record<RoleContributionIcon, LucideIcon> = {
  book: BookOpen,
  compass: Compass,
  rocket: Rocket,
  video: Video,
  smile: Smile,
  shield: ShieldCheck,
  scan: ScanFace,
  activity: Activity,
  layers: Layers,
  lock: Lock,
  cpu: Cpu,
  check: CheckCircle2,
  key: KeyRound,
  smartphone: Smartphone,
  cloud: CloudUpload,
  bell: Bell,
  link: Link2,
  flame: Flame,
  globe: Globe,
  code: Code2,
  "credit-card": CreditCard,
  award: Award,
};

export interface RoleContributionsGridProps {
  contributions: RoleContribution[];
}

export function RoleContributionsGrid({
  contributions,
}: RoleContributionsGridProps) {
  return (
    <div
      data-testid="role-contributions-grid"
      className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--surface-primary)]"
    >
      {contributions.map((item) => {
        const Icon = CONTRIBUTION_ICON_MAP[item.icon];
        return (
          <div
            key={item.title}
            data-testid="role-contribution-card"
            className="p-4 flex flex-col items-start gap-2.5 bg-[var(--surface-primary)]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center text-[var(--accent-orange)]"
            >
              <Icon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-medium leading-snug text-[var(--ink-primary)]">
                {item.title}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider leading-snug text-[var(--ink-muted)]">
                {item.tag}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default RoleContributionsGrid;
