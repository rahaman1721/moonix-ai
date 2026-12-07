"use client";

import { Crosshair, X, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export function NextActionCard() {
  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-purple-sys/10 blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-1.5">
        <h3 className="text-xs font-semibold text-moon-white">Next Action</h3>
        <button className="text-moon-dim hover:text-moon-silver transition-colors">
          <X className="h-3 w-3" />
        </button>
      </div>

      {/* Content */}
      <div className="flex items-center gap-3 my-auto">
        <div className="h-10 w-10 rounded-xl bg-purple-sys/15 border border-purple-sys/30 flex items-center justify-center text-purple-sys shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <Crosshair className="h-5 w-5 animate-spin-slow" />
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-moon-white leading-tight">
            Review Patch Proposal
          </p>
          <p className="text-[10px] text-moon-dim truncate mt-0.5">
            for SQL Injection
          </p>
        </div>
      </div>

      {/* Button */}
      <button className="w-full mt-2 py-1.5 px-3 rounded-lg bg-gradient-to-r from-blue-team to-purple-sys text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)] transition-all">
        <span>Go to Patch Lab</span>
        <ArrowRight className="h-3 w-3" />
      </button>
    </GlassCard>
  );
}

export default NextActionCard;
