"use client";

import { BarChart3, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { securityPosture } from "@/lib/mock-data";

export function SecurityPostureCard() {
  const { score, riskLevel, coverage, threatsBlocked } = securityPosture;

  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-moon-white">Security Posture</h3>
        <BarChart3 className="h-3.5 w-3.5 text-moon-dim" />
      </div>

      <div className="flex items-center justify-between gap-3 my-auto">
        {/* Score Ring */}
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-green-safe/40 shadow-[0_0_15px_rgba(34,197,94,0.2)] bg-gradient-to-br from-green-safe/10 to-transparent">
            <div className="text-center">
              <span className="text-xl font-extrabold text-moon-white leading-none">{score}</span>
              <span className="block text-[9px] text-moon-dim">/100</span>
            </div>
          </div>
          <span className="mt-1 text-[10px] font-semibold text-green-safe">Excellent</span>
        </div>

        {/* Breakdown Stats */}
        <div className="flex-1 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-moon-dim">
              <CheckCircle2 className="h-3 w-3 text-green-safe" />
              Risk Level
            </span>
            <span className="font-semibold text-green-safe">{riskLevel}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-moon-dim">
              <CheckCircle2 className="h-3 w-3 text-green-safe" />
              Coverage
            </span>
            <span className="font-mono font-semibold text-moon-white">{coverage}%</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-moon-dim">
              <CheckCircle2 className="h-3 w-3 text-green-safe" />
              Threats Blocked
            </span>
            <span className="font-mono font-semibold text-moon-white">{threatsBlocked}</span>
          </div>
        </div>
      </div>

      {/* Decorative wave at bottom */}
      <div className="mt-2 pt-1 border-t border-white/[0.04]">
        <svg viewBox="0 0 100 12" className="w-full h-3 text-green-safe/40" preserveAspectRatio="none">
          <path d="M0 8 Q 20 2, 40 6 T 80 4 T 100 7 L 100 12 L 0 12 Z" fill="currentColor" opacity="0.2" />
          <path d="M0 8 Q 20 2, 40 6 T 80 4 T 100 7" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </GlassCard>
  );
}

export default SecurityPostureCard;
