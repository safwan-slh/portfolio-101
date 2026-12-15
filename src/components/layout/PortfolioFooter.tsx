"use client";

import { ArrowUp } from "lucide-react";
import type { SiteMeta } from "@/data";
import { Button } from "@/components/ui";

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
      <span className="order-first sm:order-none font-mono text-label-sm text-on-surface-variant uppercase text-center">
        {meta.footerTitle}
      </span>
      <div className="flex items-center gap-gutter-md">
        <div className="lg:hidden">
          <Button variant="utility" size="sm" muted onClick={onScrollToTop}>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>TOP</span>
          </Button>
        </div>
        <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </div>
    </footer>
  );
}
