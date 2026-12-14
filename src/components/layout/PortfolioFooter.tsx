"use client";

import { ArrowUp } from "lucide-react";
import type { SiteMeta } from "@/data";
import { CornerBrackets } from "@/components/ui";

interface PortfolioFooterProps {
  meta: SiteMeta;
  onScrollToTop: () => void;
}

export function PortfolioFooter({ meta, onScrollToTop }: PortfolioFooterProps) {
  return (
    <footer className="relative z-10 border-t border-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
      <span className="font-mono text-label-sm text-on-surface-variant uppercase">
        {meta.footerRights}
      </span>
      <span className="font-mono text-label-sm text-on-surface-variant uppercase text-center">
        {meta.footerTitle}
      </span>
      <div className="flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={onScrollToTop}
          className="group lg:hidden relative inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface font-mono text-label-sm text-on-surface-variant uppercase hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring"
        >
          <CornerBrackets size="sm" tone="outline" hoverPrimary />
          <ArrowUp
            className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>TOP</span>
        </button>
        <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </div>
    </footer>
  );
}
