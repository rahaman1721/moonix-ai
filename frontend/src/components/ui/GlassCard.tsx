"use client";

import clsx from "clsx";
import { type ReactNode, type MouseEvent } from "react";

export interface GlassCardProps {
  children: ReactNode;
  variant?: "default" | "elevated" | "red" | "blue";
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
}

const variantClasses: Record<string, string> = {
  default: "glass",
  elevated: "glass-elevated",
  red: "glass glass-red",
  blue: "glass glass-blue",
};

const paddingClasses: Record<string, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-6 sm:p-7",
};

export function GlassCard({
  children,
  variant = "default",
  className,
  hover = false,
  padding = "md",
  onClick,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        variantClasses[variant],
        paddingClasses[padding],
        hover && "transition-all duration-200 hover:scale-[1.01] hover:brightness-110 cursor-pointer",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}

export default GlassCard;
