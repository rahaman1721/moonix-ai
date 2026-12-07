"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export function BrandCard() {
  return (
    <GlassCard padding="sm" className="h-full flex flex-col justify-between relative overflow-hidden bg-gradient-to-r from-bg-card via-[#0c162d] to-[#071022] border border-white/[0.08]">
      {/* Background Moon & Lunar Station Artwork */}
      <div className="absolute right-0 bottom-0 top-0 w-52 pointer-events-none overflow-hidden rounded-r-xl">
        <Image
          src="/assets/brand_moon_art.png"
          alt="Lunar Research Base"
          fill
          className="object-cover object-center opacity-70 mix-blend-screen"
        />
        {/* Soft edge mask */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-card via-transparent to-transparent" />
      </div>

      {/* Tagline Content */}
      <div className="relative z-10 max-w-[280px]">
        <h3 className="text-xs sm:text-sm font-bold text-moon-white leading-snug">
          When the digital world goes dark,{" "}
          <span className="text-moon-cyan font-black">MOONIX AI shines.</span> 🌙
        </h3>
        <p className="mt-1 text-[10px] text-moon-dim leading-relaxed">
          Discover the unseen. Illuminate the unknown. Defend the digital world.
        </p>
      </div>

      {/* Action CTA */}
      <div className="relative z-10 mt-2">
        <button className="px-3 py-1 rounded-md bg-white/[0.06] border border-white/[0.1] text-[10px] font-semibold text-moon-silver hover:text-moon-white hover:border-moon-cyan/40 flex items-center gap-1.5 transition-colors shadow-sm">
          <span>Learn More</span>
          <ArrowRight className="h-3 w-3 text-moon-cyan" />
        </button>
      </div>
    </GlassCard>
  );
}

export default BrandCard;
