"use client";

import type { NavSectionItem, SectionId } from "@/data";

const ARC_TOTAL_LENGTH = 432;

const ARC_SLOTS: Record<number, { x: number; y: number }> = {
  [-2]: { x: 20, y: 46 },
  [-1]: { x: 68, y: 122 },
  [0]: { x: 88, y: 214 },
  [1]: { x: 68, y: 306 },
  [2]: { x: 20, y: 382 },
};

interface CurvedArcNavProps {
  sections: NavSectionItem[];
  activeSection: SectionId;
  scrollProgress: number;
  onNavigate: (id: SectionId) => void;
}

export function CurvedArcNav({
  sections,
  activeSection,
  scrollProgress,
  onNavigate,
}: CurvedArcNavProps) {
  const activeIdx = Math.max(
    0,
    sections.findIndex((section) => section.id === activeSection),
  );
  const dashOffset = ARC_TOTAL_LENGTH * (1 - scrollProgress);

  return (
    <nav
      aria-label="Section navigation"
      className="hidden lg:block fixed left-0 top-1/2 -translate-y-1/2 w-48 h-[460px] z-30 pointer-events-none"
    >
      {/* Geometric Circular Arc Backdrop + Scroll Progress Stroke */}
      <svg
        className="absolute left-0 top-0 w-48 h-full text-outline-variant"
        viewBox="0 0 192 460"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="-136" cy="230" r="230" stroke="currentColor" strokeWidth="1" />
        <path
          d="M 0 44.52 A 230 230 0 0 1 0 415.48"
          className="text-outline"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="butt"
          style={{
            strokeDasharray: ARC_TOTAL_LENGTH,
            strokeDashoffset: dashOffset,
          }}
        />
      </svg>

      <ul className="relative w-full h-full">
        {sections.map((section, itemIdx) => {
          const diff = itemIdx - activeIdx;
          const isMatch = diff === 0;

          let coords: { x: number; y: number };
          let isVisible = true;

          if (diff < -2) {
            coords = { x: -28, y: -2 };
            isVisible = false;
          } else if (diff > 2) {
            coords = { x: -28, y: 430 };
            isVisible = false;
          } else {
            coords = ARC_SLOTS[diff] ?? { x: 88, y: 214 };
          }

          const distance = Math.abs(diff);
          const visibilityClass = !isVisible
            ? "opacity-0 pointer-events-none"
            : distance === 0
              ? "opacity-100 pointer-events-auto"
              : distance === 1
                ? "opacity-80 hover:opacity-100 focus-within:opacity-100 pointer-events-auto"
                : "opacity-55 hover:opacity-100 focus-within:opacity-100 pointer-events-auto";

          return (
            <li
              key={section.id}
              aria-hidden={!isVisible || undefined}
              className={`absolute left-0 top-0 transition-[transform,opacity] duration-surface-enter ease-surface-enter ${visibilityClass}`}
              style={{
                transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
              }}
            >
              <a
                href={`#${section.id}`}
                tabIndex={isVisible ? 0 : -1}
                aria-current={isMatch ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
                className="group flex flex-col items-start cursor-pointer swiss-focus-ring"
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <span
                    className={`w-2 h-2 rounded-full transition-[transform,background-color] duration-nav-track ease-nav-track shrink-0 ${
                      isMatch
                        ? "bg-primary scale-125"
                        : "bg-outline-variant scale-75 group-hover:scale-100 group-hover:bg-outline"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-mono-lg tabular-nums transition-colors duration-nav-track ease-nav-track ${
                      isMatch
                        ? "text-on-surface"
                        : "text-outline group-hover:text-on-surface"
                    }`}
                  >
                    {section.number}
                  </span>
                </span>
                <span
                  className={`pl-4 mt-0.5 font-mono text-label-sm uppercase whitespace-nowrap transition-[opacity,transform,color] duration-state-change ease-state-change ${
                    isMatch
                      ? "opacity-100 translate-y-0 text-on-surface underline underline-offset-4"
                      : "opacity-0 -translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 text-on-surface-variant"
                  }`}
                >
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
