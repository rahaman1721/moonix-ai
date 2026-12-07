"use client";

import clsx from "clsx";
import Image from "next/image";

export interface MoonixLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

const sizeMap = {
  sm: { img: 28, text: "text-sm", gap: "gap-2" },
  md: { img: 34, text: "text-base", gap: "gap-2.5" },
  lg: { img: 44, text: "text-xl", gap: "gap-3" },
};

export function MoonixLogo({ size = "md", showTagline = false }: MoonixLogoProps) {
  const s = sizeMap[size];

  return (
    <div className="flex flex-col items-start">
      <div className={clsx("flex items-center", s.gap)}>
        <div className="relative shrink-0 rounded-full overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.4)]">
          <Image
            src="/assets/moon_logo_photo.png"
            alt="MOONIX AI Moon"
            width={s.img}
            height={s.img}
            className="object-cover"
            priority
          />
        </div>

        <div className="flex items-baseline gap-1">
          <span className={clsx("font-extrabold tracking-wider text-moon-white", s.text)}>
            MOONIX
          </span>
          <span className={clsx("font-semibold text-moon-cyan", s.text)}>AI</span>
        </div>
      </div>

      {showTagline && (
        <p className="mt-1.5 text-[9px] text-moon-dim leading-tight">
          When the digital world goes dark, MOONIX AI shines. 🌙
        </p>
      )}
    </div>
  );
}

export default MoonixLogo;
