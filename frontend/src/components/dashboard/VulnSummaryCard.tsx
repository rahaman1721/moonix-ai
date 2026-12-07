"use client";

import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { vulnSummary } from "@/lib/mock-data";

export function VulnSummaryCard() {
  const severities = [
    { label: "Critical", count: vulnSummary.critical, color: "text-red-team", bg: "bg-red-team/10", icon: AlertTriangle },
    { label: "High", count: vulnSummary.high, color: "text-orange-high", bg: "bg-orange-high/10", icon: AlertTriangle },
    { label: "Medium", count: vulnSummary.medium, color: "text-amber-warn", bg: "bg-amber-warn/10", icon: AlertCircle },
    { label: "Low", count: vulnSummary.low, color: "text-moon-cyan", bg: "bg-moon-cyan/10", icon: Info },
  ];

  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-moon-white">Vulnerability Summary</h3>
        <button className="text-[10px] text-moon-cyan hover:text-moon-glow font-medium transition-colors">
          View All →
        </button>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-4 gap-2 my-auto">
        {severities.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center p-2 rounded-lg bg-white/[0.02] border border-white/[0.04] text-center"
            >
              <div className={`p-1 rounded-md ${s.bg} mb-1`}>
                <Icon className={`h-3.5 w-3.5 ${s.color}`} />
              </div>
              <span className={`font-mono text-base sm:text-lg font-extrabold ${s.color}`}>
                {s.count}
              </span>
              <span className="text-[9px] text-moon-dim font-medium uppercase tracking-wider mt-0.5">
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="h-2" />
    </GlassCard>
  );
}

export default VulnSummaryCard;
