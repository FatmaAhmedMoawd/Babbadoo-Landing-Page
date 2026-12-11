'use client';

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRTL } from "@/shared/hooks/useRTL";

export const CarouselRow: React.FC<{
  children: React.ReactNode;
  desktopClassName?: string;
  /** Width at which the row becomes the desktop grid. */
  breakpoint?: "md" | "lg";
  /** Extra classes on the scrolling track. */
  trackClassName?: string;
}> = ({
  children,
  desktopClassName = "lg:grid-cols-3 lg:gap-10",
  breakpoint = "lg",
  trackClassName = "",
}) => {
  const { isRTL } = useRTL();
  const trackRef = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const delta = (card ? card.offsetWidth + 24 : el.clientWidth * 0.85) * dir * (isRTL ? -1 : 1);
    el.scrollBy({ left: delta, behavior: "auto" });
  };

  // Written out rather than built from the prop, so the utilities exist in the build.
  const trackBp =
    breakpoint === "md"
      ? "md:grid md:overflow-visible md:pb-0"
      : "lg:grid lg:overflow-visible lg:pb-0";
  const arrowsBp = breakpoint === "md" ? "md:hidden" : "lg:hidden";

  return (
    <div className="max-w-6xl mx-auto">
      <div
        ref={trackRef}
        className={`no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 ${trackBp} ${desktopClassName} ${trackClassName}`}
      >
        {children}
      </div>
      <div className={`mt-6 flex items-center justify-center gap-3 ${arrowsBp}`}>
        <button
          type="button"
          aria-label="previous"
          onClick={() => step(-1)}
          className="w-11 h-11 rounded-full border border-brand-brown/30 text-brand-brown flex items-center justify-center hover:bg-brand-brown hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="next"
          onClick={() => step(1)}
          className="w-11 h-11 rounded-full border border-brand-brown/30 text-brand-brown flex items-center justify-center hover:bg-brand-brown hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
