"use client";

import clsx from "clsx";
import Image from "next/image";
import type { Agent } from "@/types";
import GlassCard from "@/components/ui/GlassCard";
import StatusDot from "@/components/ui/StatusDot";

interface AgentListPanelProps {
  team: "red" | "blue";
  agents: Agent[];
}

const teamConfig = {
  red: {
    label: "RED TEAM",
    subtitle: "The Shadow",
    variant: "red" as const,
    textColor: "text-red-team",
    subtitleColor: "text-red-400/80",
    taskColor: "text-red-400 font-mono",
    avatar: "/assets/red_hood.png",
    waveform: "/assets/red_waveform.png",
    barBg: "bg-red-team",
    glowColor: "shadow-[0_0_15px_rgba(239,68,68,0.3)]",
  },
  blue: {
    label: "BLUE TEAM",
    subtitle: "The Light",
    variant: "blue" as const,
    textColor: "text-blue-team",
    subtitleColor: "text-blue-400/80",
    taskColor: "text-moon-cyan font-mono",
    avatar: "/assets/blue_sentinel.png",
    waveform: "/assets/blue_waveform.png",
    barBg: "bg-blue-team",
    glowColor: "shadow-[0_0_15px_rgba(59,130,246,0.3)]",
  },
};

export function AgentListPanel({ team, agents }: AgentListPanelProps) {
  const config = teamConfig[team];
  const activeCount = agents.filter(
    (a) => a.status !== "idle" && a.status !== "completed"
  ).length;

  return (
    <div className="w-full h-full">
      <GlassCard variant={config.variant} padding="sm" className="h-full flex flex-col justify-between relative overflow-hidden">
        <div>
          {/* Header with Cyber Avatar */}
          <div className="flex items-center gap-2.5 mb-2.5 pb-2 border-b border-white/[0.06]">
            <div className={clsx("w-9 h-11 relative rounded-lg overflow-hidden border border-white/10 shrink-0", config.glowColor)}>
              <Image
                src={config.avatar}
                alt={`${team} avatar`}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h3 className={clsx("text-xs font-black tracking-widest leading-none", config.textColor)}>
                {config.label}
              </h3>
              <p className={clsx("text-[10px] italic mt-0.5", config.subtitleColor)}>
                {config.subtitle}
              </p>
            </div>
          </div>

          {/* Active Agents & Bar */}
          <div className="mb-2.5">
            <div className="flex items-center justify-between text-[10px] text-moon-dim mb-1">
              <span className="font-medium">Agents Active</span>
              <span className="font-mono font-bold text-moon-silver">
                {activeCount} / {agents.length}
              </span>
            </div>
            {/* Progress bar line */}
            <div className="w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className={clsx("h-full rounded-full transition-all duration-500", config.barBg)}
                style={{ width: `${(activeCount / agents.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Agent list */}
          <div className="space-y-1 overflow-y-auto max-h-[175px] pr-0.5">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between gap-1.5 rounded-md bg-white/[0.02] hover:bg-white/[0.04] px-2 py-1 transition-colors text-[11px]"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <StatusDot status={agent.status} size="sm" />
                  <span className="truncate font-medium text-moon-silver text-[11px]">
                    {agent.name}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {agent.currentTask && (
                    <span className={clsx("text-[10px]", config.taskColor)}>
                      {agent.currentTask}
                    </span>
                  )}
                  {agent.progress !== undefined && (
                    <span className="font-mono text-[10px] text-moon-white font-semibold">
                      {agent.progress}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom waveform graphic + Footer link */}
        <div className="mt-2 pt-1 border-t border-white/[0.06]">
          <div className="w-full h-5 relative rounded overflow-hidden opacity-60 mb-1.5">
            <Image
              src={config.waveform}
              alt={`${team} waveform`}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex items-center justify-between">
            <button className="text-[10px] font-semibold text-moon-cyan hover:text-moon-glow transition-colors">
              View Details →
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default AgentListPanel;
