"use client";

import GlassCard from "@/components/ui/GlassCard";
import { timelineEvents } from "@/lib/mock-data";

const dotColorMap = {
  red: "bg-red-team border-red-team/40 shadow-[0_0_8px_rgba(239,68,68,0.5)]",
  blue: "bg-blue-team border-blue-team/40 shadow-[0_0_8px_rgba(59,130,246,0.5)]",
  green: "bg-green-safe border-green-safe/40 shadow-[0_0_8px_rgba(34,197,94,0.5)]",
};

export function MissionTimeline() {
  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-moon-white">Mission Timeline</h3>
        <button className="text-[10px] text-moon-cyan hover:text-moon-glow font-medium transition-colors">
          View All →
        </button>
      </div>

      {/* Timeline items */}
      <div className="space-y-2 my-auto">
        {timelineEvents.map((event, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-[11px]">
            <span
              className={`h-2 w-2 rounded-full border shrink-0 ${
                dotColorMap[event.type]
              }`}
            />
            <span className="font-mono text-moon-dim text-[10px] shrink-0">
              {event.time}
            </span>
            <span className="text-moon-silver truncate">{event.label}</span>
          </div>
        ))}
      </div>

      <div className="h-1" />
    </GlassCard>
  );
}

export default MissionTimeline;
