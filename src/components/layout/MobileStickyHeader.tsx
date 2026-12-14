"use client";

import Link from "next/link";
import type { NavSectionItem, QuickLinkItem, SectionId } from "@/data";
import { ThemeToggle } from "./ThemeToggle";

interface MobileStickyHeaderProps {
  brand: string;
  sections: NavSectionItem[];
  quickLinks: QuickLinkItem[];
  activeSection: SectionId;
  scrollPercent: number;
  onNavigate: (id: SectionId) => void;
}

export function MobileStickyHeader({
  brand,
  sections,
  quickLinks,
  activeSection,
  scrollPercent,
  onNavigate,
}: MobileStickyHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-surface border-b border-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
      <div
        className="absolute left-0 bottom-0 h-0.5 bg-outline transition-[width] duration-75"
        style={{ width: `${scrollPercent}%` }}
        aria-hidden="true"
      />

      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("hero");
        }}
        className="inline-flex items-center gap-gutter-xs shrink-0 hover:opacity-75 transition-opacity duration-state-change ease-state-change swiss-focus-ring"
      >
        <span
          className="w-2.5 h-2.5 bg-primary inline-block shrink-0"
          aria-hidden="true"
        />
        <span className="font-mono text-label-md text-on-surface uppercase whitespace-nowrap">
          {brand}
        </span>
      </a>

      <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
        <nav
          aria-label="Mobile section navigation"
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm"
        >
          {sections.map((section) => {
            const isMatch = section.id === activeSection;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isMatch ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
                className={`py-0.5 font-mono text-label-md tabular-nums transition-colors duration-state-change ease-state-change swiss-focus-ring ${
                  isMatch
                    ? "text-on-surface underline underline-offset-4"
                    : "text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4"
                }`}
              >
                {section.number}
              </a>
            );
          })}
        </nav>

        <span
          className="w-px h-3 bg-outline-variant shrink-0"
          aria-hidden="true"
        />

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          {quickLinks.map((item) => {
            const className =
              "py-0.5 font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change swiss-focus-ring";
            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={className}
                >
                  {item.shortLabel}
                </a>
              );
            }
            return (
              <Link key={item.label} href={item.href} className={className}>
                {item.shortLabel}
              </Link>
            );
          })}

          <ThemeToggle variant="mobile" />
        </div>
      </div>
    </header>
  );
}
