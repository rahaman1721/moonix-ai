"use client";

import Image from "next/image";
import { TopBar } from "@/components/layout/TopBar";
import { MissionBar } from "@/components/dashboard/MissionBar";
import { AgentListPanel } from "@/components/agents/AgentListPanel";
import { SecurityPostureCard } from "@/components/dashboard/SecurityPostureCard";
import { VulnSummaryCard } from "@/components/dashboard/VulnSummaryCard";
import { MissionTimeline } from "@/components/dashboard/MissionTimeline";
import { NextActionCard } from "@/components/dashboard/NextActionCard";
import { EventStream } from "@/components/dashboard/EventStream";
import { BrandCard } from "@/components/dashboard/BrandCard";
import { mockRedAgents, mockBlueAgents } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen pb-4 bg-bg-space">
      {/* Zone 1: Top Bar */}
      <TopBar />

      {/* Zone 2: Mission Status Bar */}
      <div className="px-4 pt-3">
        <MissionBar />
      </div>

      {/* Zone 3: Battle Arena + Team Panels */}
      <div className="px-4 pt-3">
        <div className="relative flex gap-3 h-[380px]">
          {/* Red Team Panel - Left (Fixed width 260px) */}
          <div className="w-[260px] shrink-0 z-20">
            <AgentListPanel team="red" agents={mockRedAgents} />
          </div>

          {/* Central Cyber Battlefield Arena */}
          <div className="flex-1 relative rounded-[14px] overflow-hidden border border-white/[0.08] shadow-[0_0_50px_rgba(6,182,212,0.1)] group">
            {/* Cinematic High-Fidelity Hologram Backdrop */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/assets/arena_hologram_clean.png"
                alt="Cyber Battle Arena Hologram"
                fill
                priority
                className="object-cover object-center scale-100 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
              {/* Radial lighting glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-abyss/80 via-transparent to-bg-abyss/40 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-bg-abyss/60 pointer-events-none" />
            </div>

            {/* Target Application Glass Badge at Top */}
            <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-20">
              <div className="glass px-4 py-1.5 rounded-full text-xs text-moon-silver flex items-center gap-2 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-md">
                <span className="text-[10px] text-moon-dim uppercase font-semibold tracking-wider">Target Application</span>
                <a
                  href="https://demo.moonix.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-moon-cyan font-semibold hover:text-moon-glow flex items-center gap-1 transition-colors"
                >
                  <span>https://demo.moonix.ai</span>
                  <svg width="10" height="10" viewBox="0 0 10 10" className="text-moon-dim">
                    <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.2" fill="none" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Live Interactive Node Overlays */}
            {/* Red Attack Node 1 */}
            <div className="absolute bottom-16 left-28 z-20 flex flex-col items-center group/node cursor-pointer">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-6 h-6 rounded-full bg-red-team/40 animate-ping" />
                <span className="w-3.5 h-3.5 rounded-full bg-red-team border-2 border-white shadow-[0_0_12px_rgba(239,68,68,0.8)]" />
              </div>
              <span className="mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-bg-abyss/80 text-red-glow border border-red-team/30 opacity-80 group-hover/node:opacity-100 transition-opacity">
                SQLi Probe
              </span>
            </div>

            {/* Red Attack Node 2 */}
            <div className="absolute top-28 left-40 z-20 flex flex-col items-center group/node cursor-pointer">
              <div className="relative flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-amber-warn border border-white/80 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
              </div>
              <span className="mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-bg-abyss/80 text-amber-warn border border-amber-warn/30 opacity-70 group-hover/node:opacity-100 transition-opacity">
                XSS Vector
              </span>
            </div>

            {/* Blue Defence Shield 1 */}
            <div className="absolute bottom-16 right-28 z-20 flex flex-col items-center group/node cursor-pointer">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-6 h-6 rounded-full bg-moon-cyan/40 animate-ping" />
                <span className="w-3.5 h-3.5 rounded-full bg-moon-cyan border-2 border-white shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
              </div>
              <span className="mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-bg-abyss/80 text-moon-cyan border border-moon-cyan/30 opacity-80 group-hover/node:opacity-100 transition-opacity">
                WAF Active
              </span>
            </div>

            {/* Blue Defence Shield 2 */}
            <div className="absolute top-28 right-40 z-20 flex flex-col items-center group/node cursor-pointer">
              <div className="relative flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-green-safe border border-white/80 shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              </div>
              <span className="mt-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-bg-abyss/80 text-green-safe border border-green-safe/30 opacity-70 group-hover/node:opacity-100 transition-opacity">
                Patched
              </span>
            </div>

            {/* Ambient cyber grid floor glow line */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-moon-cyan/15 to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-moon-cyan/40 to-transparent pointer-events-none z-10" />
          </div>

          {/* Blue Team Panel - Right (Fixed width 260px) */}
          <div className="w-[260px] shrink-0 z-20">
            <AgentListPanel team="blue" agents={mockBlueAgents} />
          </div>
        </div>
      </div>

      {/* Zone 4: Stats Row (4 Cards) */}
      <div className="px-4 pt-3">
        <div className="grid grid-cols-4 gap-3">
          <SecurityPostureCard />
          <VulnSummaryCard />
          <MissionTimeline />
          <NextActionCard />
        </div>
      </div>

      {/* Zone 5: Bottom Row (Event Stream 60% + Brand Card 40%) */}
      <div className="px-4 pt-3">
        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-3">
            <EventStream />
          </div>
          <div className="col-span-2">
            <BrandCard />
          </div>
        </div>
      </div>
    </div>
  );
}
