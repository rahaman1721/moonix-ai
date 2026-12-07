"use client";

import { Shield, Clock, ExternalLink, Square } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import CyberButton from "@/components/ui/CyberButton";
import { mockMission } from "@/lib/mock-data";

export function MissionBar() {
  return (
    <div className="glass-elevated p-3 sm:p-4 flex flex-wrap items-center justify-between gap-4 border border-white/[0.08]">
      {/* Left: Mission ID & Target */}
      <div className="flex items-center gap-3">
        {/* Mission Icon Badge */}
        <div className="h-10 w-10 rounded-xl bg-moon-blue/10 border border-moon-blue/30 flex items-center justify-center text-moon-cyan shadow-[0_0_15px_rgba(6,182,212,0.25)]">
          <Shield className="h-5 w-5 text-moon-cyan" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold text-moon-white tracking-wide">
              Mission #{mockMission.id}
            </h2>
            <StatusBadge label="In Progress ▼" variant="success" size="sm" pulse />
          </div>
          <a
            href={mockMission.target}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[11px] text-moon-dim hover:text-moon-cyan transition-colors"
          >
            <span>Target: {mockMission.target}</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>

      {/* Middle: Metrics */}
      <div className="flex items-center gap-6">
        {/* Time Elapsed */}
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-moon-silver">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] text-moon-dim font-medium uppercase tracking-wider">Time Elapsed</p>
            <p className="font-mono text-sm sm:text-base font-bold text-moon-white">
              {mockMission.elapsedTime}
            </p>
          </div>
        </div>

        {/* Security Risk */}
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-red-team/10 border border-red-team/30 flex items-center justify-center text-red-team">
            <Shield className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] text-moon-dim font-medium uppercase tracking-wider">Security Risk</p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm sm:text-base font-bold text-red-team">
                {mockMission.securityRisk}%
              </span>
              {/* Mini sparkline */}
              <svg width="32" height="12" className="text-red-team opacity-70">
                <path d="M0 6 L8 4 L16 8 L24 2 L32 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Defence Performance */}
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-blue-team/10 border border-blue-team/30 flex items-center justify-center text-blue-team">
            <Shield className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] text-moon-dim font-medium uppercase tracking-wider">Defence Performance</p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm sm:text-base font-bold text-moon-cyan">
                {mockMission.defencePerformance}%
              </span>
              {/* Mini sparkline */}
              <svg width="32" height="12" className="text-moon-cyan opacity-70">
                <path d="M0 8 L8 10 L16 4 L24 6 L32 2" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Emergency Stop */}
      <div>
        <CyberButton variant="danger" size="md" icon={Square}>
          Emergency Stop
        </CyberButton>
      </div>
    </div>
  );
}

export default MissionBar;
