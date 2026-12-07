"use client";

import clsx from "clsx";
import { type ReactNode, type MouseEvent } from "react";
import { type LucideIcon } from "lucide-react";

export interface CyberButtonProps {
  children: ReactNode;
  variant?: "primary" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  icon?: LucideIcon;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-gradient-to-r from-moon-cyan to-blue-team text-white shadow-[0_0_0px_rgba(6,182,212,0)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-shadow",
  ghost:
    "bg-transparent border border-moon-dim/30 text-moon-dim hover:border-moon-cyan hover:text-moon-cyan transition-colors",
  danger:
    "bg-gradient-to-r from-red-team to-red-600 text-white shadow-[0_0_0px_rgba(239,68,68,0)] hover:shadow-[0_0_20px_rgba(239,68,68,0.35)] transition-shadow",
  success:
    "bg-gradient-to-r from-green-safe to-emerald-600 text-white shadow-[0_0_0px_rgba(34,197,94,0)] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)] transition-shadow",
};

const sizeClasses: Record<string, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-sm gap-2",
  lg: "px-6 py-2.5 text-base gap-2.5",
};

export function CyberButton({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  disabled = false,
  icon: Icon,
}: CyberButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200",
        variantClasses[variant],
        sizeClasses[size],
        disabled && "opacity-40 cursor-not-allowed pointer-events-none",
        className
      )}
    >
      {Icon && <Icon className={clsx(size === "sm" ? "h-3.5 w-3.5" : size === "md" ? "h-4 w-4" : "h-5 w-5")} />}
      {children}
    </button>
  );
}

export default CyberButton;
