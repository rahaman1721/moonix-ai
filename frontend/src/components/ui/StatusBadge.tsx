"use client";

import clsx from "clsx";

export type BadgeVariant = "success" | "warning" | "danger" | "info" | "red-team" | "blue-team" | "live";

export interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  pulse?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const variantStyles: Record<BadgeVariant, { bg: string; text: string; border: string; dot: string }> = {
  success: {
    bg: "bg-green-safe/10",
    text: "text-green-safe",
    border: "border-green-safe/30",
    dot: "bg-green-safe",
  },
  warning: {
    bg: "bg-amber-warn/10",
    text: "text-amber-warn",
    border: "border-amber-warn/30",
    dot: "bg-amber-warn",
  },
  danger: {
    bg: "bg-red-team/10",
    text: "text-red-team",
    border: "border-red-team/30",
    dot: "bg-red-team",
  },
  info: {
    bg: "bg-moon-cyan/10",
    text: "text-moon-cyan",
    border: "border-moon-cyan/30",
    dot: "bg-moon-cyan",
  },
  "red-team": {
    bg: "bg-red-team/10",
    text: "text-red-team",
    border: "border-red-team/30",
    dot: "bg-red-team",
  },
  "blue-team": {
    bg: "bg-blue-team/10",
    text: "text-blue-team",
    border: "border-blue-team/30",
    dot: "bg-blue-team",
  },
  live: {
    bg: "bg-green-safe/15",
    text: "text-green-safe",
    border: "border-green-safe/30",
    dot: "bg-green-safe",
  },
};

export function StatusBadge({
  label,
  variant = "info",
  pulse = false,
  size = "sm",
  className,
}: StatusBadgeProps) {
  const style = variantStyles[variant];
  const showPulse = pulse || variant === "live";

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        style.bg,
        style.text,
        style.border,
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        className
      )}
    >
      {showPulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={clsx(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              style.dot
            )}
          />
          <span className={clsx("relative inline-flex h-1.5 w-1.5 rounded-full", style.dot)} />
        </span>
      )}
      {label}
    </span>
  );
}

export default StatusBadge;
