"use client";

import { ArrowUp } from "lucide-react";
import { CornerBrackets } from "@/components/ui";

interface BackToTopTelemetryProps {
  visible: boolean;
  scrollPercent: number;
  onScrollToTop: () => void;
}

export function BackToTopTelemetry({
  visible,
  scrollPercent,
  onScrollToTop,
}: BackToTopTelemetryProps) {
  const formattedPct = String(scrollPercent).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={onScrollToTop}
      aria-label="Back to top"
      className={`group hidden lg:inline-flex fixed left-gutter-lg bottom-gutter-lg z-30 items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-surface-enter ease-surface-enter cursor-pointer swiss-focus-ring ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-2"
      }`}
    >
      <CornerBrackets size="sm" tone="outline" hoverPrimary />
      <ArrowUp
        className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:-translate-y-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="font-mono text-label-sm uppercase tabular-nums">
        TOP · {formattedPct}%
      </span>
    </button>
  );
}
