"use client";

import { useEffect, useRef, useState } from "react";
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
  const [hideTopRow, setHideTopRow] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const currentY = Math.max(0, Math.min(window.scrollY, maxScroll));
        const delta = currentY - lastScrollYRef.current;

        if (currentY <= 40) {
          setHideTopRow(false);
          lastScrollYRef.current = currentY;
        } else if (delta > 10 && currentY > 72) {
          setHideTopRow(true);
          lastScrollYRef.current = currentY;
        } else if (delta < -14 && currentY < maxScroll - 24) {
          setHideTopRow(false);
          lastScrollYRef.current = currentY;
        } else if (currentY >= maxScroll - 24) {
          // Stay collapsed when resting/bouncing at the very bottom
          lastScrollYRef.current = currentY;
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSection),
  );
  const currentSection = sections[activeIdx] ?? sections[0];

  const renderSectionLinks = (className: string) => (
    <nav aria-label="Mobile section navigation" className={className}>
      {sections.map((section, itemIdx) => {
        const distance = Math.abs(itemIdx - activeIdx);
        const isMatch = distance === 0;
        const opacityClass =
          distance === 0
            ? "opacity-100"
            : distance === 1
              ? "opacity-75"
              : distance === 2
                ? "opacity-50"
                : "opacity-40";

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            title={`${section.number} / ${section.label}`}
            aria-label={`${section.number} ${section.label}`}
            aria-current={isMatch ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(section.id);
            }}
            className={`inline-flex items-center justify-center min-w-[30px] sm:min-w-[36px] min-h-[32px] px-1.5 font-mono text-label-md tabular-nums transition-[opacity,color,transform] duration-nav-track ease-nav-track hover:opacity-100 focus-visible:opacity-100 active:scale-95 swiss-focus-ring ${opacityClass} ${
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
  );

  return (
    <header
      className={`lg:hidden sticky top-0 z-30 bg-surface/92 backdrop-blur-sm border-b border-outline-variant transition-transform duration-nav-track ease-nav-track will-change-transform sm:translate-y-0 focus-within:translate-y-0 ${
        hideTopRow ? "-translate-y-11" : "translate-y-0"
      }`}
    >
      {/* Row 1 (Fixed 44px height so transform-only hide never mutates scrollHeight) */}
      <div className="h-11 px-gutter-md flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] gap-gutter-sm">
        {/* Left: Full Brand */}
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

        {/* Center (sm+ only): Section Numbers */}
        {renderSectionLinks(
          "hidden sm:flex justify-self-center items-center gap-gutter-xs",
        )}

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
      </div>

      {/* Row 2 (< sm only): Pinned Active Section Telemetry + Section Numbers */}
      <div className="sm:hidden border-t border-outline-variant/75 px-gutter-md py-0.5 flex items-center justify-between gap-gutter-sm">
        <span className="inline-flex items-center gap-gutter-xs min-w-0">
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums truncate">
            {currentSection.number} / {currentSection.label}
          </span>
        </span>

        {renderSectionLinks("flex items-center gap-0.5 shrink-0")}
      </div>

      {/* Linear Scroll Progress Line */}
      <div
        className="absolute left-0 -bottom-px h-0.5 bg-primary transition-[width] duration-75"
        style={{ width: `${scrollPercent}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
