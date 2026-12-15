"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { QuickLinkItem } from "@/data";
import { playSound } from "@/lib/sound";

interface QuickLinksProps {
  links: QuickLinkItem[];
}

export function QuickLinks({ links }: QuickLinksProps) {
  return (
    <div
      aria-label="Quick links"
      className="hidden lg:flex fixed left-gutter-lg top-gutter-lg z-30 flex-col items-start gap-gutter-xs"
    >
      {links.map((item) => {
        const className =
          "group inline-flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change swiss-focus-ring";

        const icon = (
          <ArrowUpRight
            className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        );

        if (item.external) {
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playSound("navTick")}
              className={className}
            >
              <span>{item.label}</span>
              {icon}
            </a>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => playSound("navTick")}
            className={className}
          >
            <span>{item.label}</span>
            {icon}
          </Link>
        );
      })}
    </div>
  );
}
