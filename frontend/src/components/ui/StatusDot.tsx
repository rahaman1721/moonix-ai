"use client";

import clsx from "clsx";
import type { AgentStatus } from "@/types";

export interface StatusDotProps {
  status: AgentStatus;
  size?: "sm" | "md";
}

const statusConfig: Record<AgentStatus, { color: string; pulse: boolean }> = {
  idle: { color: "bg-moon-dim", pulse: false },
  scanning: { color: "bg-moon-cyan", pulse: true },
  attacking: { color: "bg-red-team", pulse: true },
  defending: { color: "bg-blue-team", pulse: true },
  analyzing: { color: "bg-amber-warn", pulse: true },
  completed: { color: "bg-green-safe", pulse: false },
  error: { color: "bg-red-500", pulse: true },
};

const sizeClasses = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
};

export function StatusDot({ status, size = "sm" }: StatusDotProps) {
  const config = statusConfig[status];

  return (
    <span className={clsx("relative inline-flex", sizeClasses[size])}>
      {config.pulse && (
        <span
          className={clsx(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
            config.color
          )}
        />
      )}
      <span className={clsx("relative inline-flex rounded-full", sizeClasses[size], config.color)} />
    </span>
  );
}

export default StatusDot;
