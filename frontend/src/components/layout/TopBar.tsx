"use client";

import { Search, Bell } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";

export function TopBar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-white/[0.06] bg-bg-space/80 px-5 backdrop-blur-md">
      {/* Left — empty, logo is in sidebar */}
      <div className="w-48" />

      {/* Center — Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-moon-dim" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-full border border-white/[0.08] bg-white/[0.04] py-2 pl-9 pr-16 text-xs text-moon-silver placeholder:text-moon-dim/60 backdrop-blur-md outline-none focus:border-moon-cyan/40 transition-colors"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-moon-dim">
          ⌘+K
        </kbd>
      </div>

      {/* Right */}
      <div className="flex w-48 items-center justify-end gap-4">
        <StatusBadge label="System Online" variant="success" pulse />

        {/* Notification bell */}
        <button className="relative text-moon-dim hover:text-moon-silver transition-colors">
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-team text-[9px] font-bold text-white">
            3
          </span>
        </button>

        {/* User avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-team text-xs font-bold text-white">
          O
        </div>
      </div>
    </header>
  );
}

export default TopBar;
