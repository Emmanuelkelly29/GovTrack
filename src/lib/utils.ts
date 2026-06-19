import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, isPast, differenceInDays } from "date-fns";
import type { AlertLevel, ProjectStatus, UserRole } from "@/types";

// ─── Tailwind class merger ────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Currency formatting (Nigerian Naira) ────────────────────
export function formatNaira(amount: number, compact = false): string {
  if (compact) {
    if (amount >= 1_000_000_000) return `₦${(amount / 1_000_000_000).toFixed(1)}B`;
    if (amount >= 1_000_000) return `₦${(amount / 1_000_000).toFixed(1)}M`;
    if (amount >= 1_000) return `₦${(amount / 1_000).toFixed(0)}K`;
  }
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ─── Date helpers ─────────────────────────────────────────────
export function formatDate(date: Date | string): string {
  return format(new Date(date), "dd MMM yyyy");
}

export function formatDateTime(date: Date | string): string {
  return format(new Date(date), "dd MMM yyyy, HH:mm");
}

export function timeAgo(date: Date | string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function daysOverdue(endDate: Date | string): number {
  const end = new Date(endDate);
  if (!isPast(end)) return 0;
  return differenceInDays(new Date(), end);
}

export function daysRemaining(endDate: Date | string): number {
  const end = new Date(endDate);
  if (isPast(end)) return 0;
  return differenceInDays(end, new Date());
}

// ─── Alert level helpers ──────────────────────────────────────
export function getAlertConfig(level: AlertLevel) {
  const configs = {
    GREEN: {
      label: "On Track",
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/30",
      dot: "bg-green-400",
      badge: "bg-green-500/20 text-green-300",
    },
    YELLOW: {
      label: "Warning",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
      dot: "bg-yellow-400",
      badge: "bg-yellow-500/20 text-yellow-300",
    },
    RED: {
      label: "Overdue",
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/30",
      dot: "bg-red-400",
      badge: "bg-red-500/20 text-red-300",
    },
    FLASHING_RED: {
      label: "Critical",
      color: "text-red-300",
      bg: "bg-red-500/15",
      border: "border-red-400/50",
      dot: "bg-red-300 animate-pulse-red",
      badge: "bg-red-400/20 text-red-200 animate-pulse",
    },
  };
  return configs[level];
}

// ─── Project status config ────────────────────────────────────
export function getStatusConfig(status: ProjectStatus) {
  const configs: Record<ProjectStatus, { label: string; color: string; bg: string; border: string }> = {
    PROPOSED:         { label: "Proposed",         color: "text-blue-400",   bg: "bg-blue-500/10",   border: "border-blue-500/30" },
    PENDING_APPROVAL: { label: "Pending Approval",  color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" },
    APPROVED:         { label: "Approved",          color: "text-green-400",  bg: "bg-green-500/10",  border: "border-green-500/30" },
    REJECTED:         { label: "Rejected",          color: "text-red-400",    bg: "bg-red-500/10",    border: "border-red-500/30" },
    NOT_STARTED:      { label: "Not Started",       color: "text-gray-400",   bg: "bg-gray-500/10",   border: "border-gray-500/30" },
    ONGOING:          { label: "Ongoing",           color: "text-cyan-400",   bg: "bg-cyan-500/10",   border: "border-cyan-500/30" },
    DELAYED:          { label: "Delayed",           color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30" },
    SUSPENDED:        { label: "Suspended",         color: "text-red-300",    bg: "bg-red-500/15",    border: "border-red-400/40" },
    COMPLETED:        { label: "Completed",         color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30" },
    ARCHIVED:         { label: "Archived",          color: "text-gray-500",   bg: "bg-gray-500/10",   border: "border-gray-500/20" },
  };
  return configs[status];
}

// ─── Role display ─────────────────────────────────────────────
export function getRoleLabel(role: UserRole): string {
  const labels: Record<UserRole, string> = {
    SUPER_ADMIN:      "Super Administrator",
    GOVERNOR:         "Governor",
    GOVERNOR_PA:      "Governor's PA",
    COMMISSIONER:     "Commissioner",
    COMMISSIONER_PA:  "Commissioner's PA",
    CONTRACTOR:       "Contractor",
    AUDITOR:          "Auditor",
    LGA_OFFICER:      "LGA Officer",
  };
  return labels[role];
}

// ─── Performance score color ──────────────────────────────────
export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-400";
  if (score >= 60) return "text-yellow-400";
  if (score >= 40) return "text-orange-400";
  return "text-red-400";
}

export function getScoreGradient(score: number): string {
  if (score >= 80) return "from-green-500 to-emerald-400";
  if (score >= 60) return "from-yellow-500 to-amber-400";
  if (score >= 40) return "from-orange-500 to-orange-400";
  return "from-red-500 to-red-400";
}

// ─── Truncate text ────────────────────────────────────────────
export function truncate(str: string, length = 60): string {
  return str.length > length ? `${str.slice(0, length)}...` : str;
}

// ─── Number abbreviation ──────────────────────────────────────
export function abbreviateNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
  return num.toString();
}

// ─── Generate avatar initials ─────────────────────────────────
export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}
