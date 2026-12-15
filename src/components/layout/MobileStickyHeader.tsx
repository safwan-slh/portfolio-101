"use client";

import { Download } from "lucide-react";
import type { NavSectionItem, SectionId } from "@/data";
import { Button } from "@/components/ui";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

interface MobileStickyHeaderProps {
  brand: string;
  cvDownloadHref: string;
  sections: NavSectionItem[];
  activeSection: SectionId;
  scrollPercent: number;
  onNavigate: (id: SectionId) => void;
}

export function MobileStickyHeader({
  brand,
  cvDownloadHref,
  sections,
  activeSection,
  scrollPercent,
  onNavigate,
}: MobileStickyHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-surface border-b border-outline-variant px-gutter-md py-gutter-sm grid grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-gutter-sm">
      <div
        className="absolute left-0 bottom-0 h-0.5 bg-outline transition-[width] duration-75"
        style={{ width: `${scrollPercent}%` }}
        aria-hidden="true"
      />

      {/* Left: Brand */}
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("hero");
        }}
        className="justify-self-start inline-flex items-center gap-gutter-xs shrink-0 hover:opacity-75 transition-opacity duration-state-change ease-state-change swiss-focus-ring"
      >
        <span
          className="w-2.5 h-2.5 bg-primary inline-block shrink-0"
          aria-hidden="true"
        />
        <span className="font-mono text-label-md text-on-surface uppercase whitespace-nowrap">
          {brand}
        </span>
      </a>

      {/* Center: Section Numbers */}
      <nav
        aria-label="Mobile section navigation"
        className="justify-self-center flex items-center gap-gutter-xs sm:gap-gutter-md"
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

      {/* Right: Download CV + Sound + Theme Toggle */}
      <div className="justify-self-end flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
        <Button
          href={cvDownloadHref}
          download
          variant="utility"
          size="sm"
          invertOnHover
          aria-label="Download CV"
        >
          <Download
            className="w-3 h-3 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>CV</span>
        </Button>

        <SoundToggle variant="mobile" />
        <ThemeToggle variant="mobile" />
      </div>
    </header>
  );
}
