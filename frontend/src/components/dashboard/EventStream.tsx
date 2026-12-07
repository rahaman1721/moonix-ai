"use client";

import GlassCard from "@/components/ui/GlassCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { mockEvents } from "@/lib/mock-data";

const teamBadgeMap = {
  blue: { dot: "bg-blue-team", text: "text-blue-team" },
  red: { dot: "bg-red-team", text: "text-red-team" },
  system: { dot: "bg-amber-warn", text: "text-amber-warn" },
};

export function EventStream() {
  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold text-moon-white">Real-Time Event Stream</h3>
          <StatusBadge label="Live" variant="live" size="sm" pulse />
        </div>
        <button className="text-[10px] text-moon-cyan hover:text-moon-glow font-medium transition-colors">
          View All →
        </button>
      </div>

      {/* Events */}
      <div className="space-y-1.5 overflow-hidden my-auto">
        {mockEvents.slice(0, 4).map((event) => {
          const config = teamBadgeMap[event.team as keyof typeof teamBadgeMap] || teamBadgeMap.system;
          return (
            <div
              key={event.id}
              className="flex items-center gap-2 text-[11px] py-0.5 border-b border-white/[0.02] last:border-0"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${config.dot} shrink-0`} />
              <span className="font-mono text-[10px] text-moon-dim shrink-0">
                {event.timestamp}
              </span>
              <span className={`font-semibold text-[10px] shrink-0 ${config.text}`}>
                {event.teamLabel}
              </span>
              <span className="text-moon-silver truncate">{event.message}</span>
            </div>
          );
        })}
      </div>

      {/* Bottom Wave Background Graphic */}
      <div className="mt-1 pt-1 border-t border-white/[0.04] flex items-center justify-end">
        <svg viewBox="0 0 120 16" className="w-32 h-4 text-moon-cyan/40" preserveAspectRatio="none">
          <path d="M0 12 Q 15 2, 30 8 T 60 4 T 90 10 T 120 6 L 120 16 L 0 16 Z" fill="currentColor" opacity="0.15" />
          <path d="M0 12 Q 15 2, 30 8 T 60 4 T 90 10 T 120 6" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
    </GlassCard>
  );
}

export default EventStream;
