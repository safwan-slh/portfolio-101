"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui";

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
    <div
      className={`hidden lg:block fixed left-gutter-lg bottom-gutter-lg z-30 transition-all duration-surface-enter ease-surface-enter ${
        visible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-2"
      }`}
    >
      <Button
        variant="utility"
        size="sm"
        muted
        onClick={onScrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp
          className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:-translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="tabular-nums">TOP · {formattedPct}%</span>
      </Button>
    </div>
  );
}
