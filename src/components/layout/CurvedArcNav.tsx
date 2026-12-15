"use client";

import type { NavSectionItem, SectionId } from "@/data";

const ARC_TOTAL_LENGTH = 432;
const ARC_CX = -136;
const ARC_CY = 230;
const ARC_RADIUS = 230;

interface ArcTick {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind: "active" | "major" | "minor";
}

function buildRadialTicks(): ArcTick[] {
  const majorDegs = [-46.9, -23.6, 0, 23.6, 46.9];
  const minorDegs = [
    -52, -41.1, -35.2, -29.4, -17.7, -11.8, -5.9, 5.9, 11.8, 17.7, 29.4, 35.2,
    41.1, 52,
  ];

  const makeTick = (
    deg: number,
    rInner: number,
    rOuter: number,
    kind: ArcTick["kind"],
  ): ArcTick => {
    const rad = (deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return {
      key: `${kind}-${deg}`,
      x1: Number((ARC_CX + rInner * cos).toFixed(2)),
      y1: Number((ARC_CY + rInner * sin).toFixed(2)),
      x2: Number((ARC_CX + rOuter * cos).toFixed(2)),
      y2: Number((ARC_CY + rOuter * sin).toFixed(2)),
      kind,
    };
  };

  return [
    ...minorDegs.map((deg) =>
      makeTick(deg, ARC_RADIUS - 5, ARC_RADIUS - 0.5, "minor"),
    ),
    ...majorDegs.map((deg) =>
      deg === 0
        ? makeTick(deg, ARC_RADIUS - 14, ARC_RADIUS - 7, "active")
        : makeTick(deg, ARC_RADIUS - 12, ARC_RADIUS - 7, "major"),
    ),
  ];
}

const ARC_TICKS = buildRadialTicks();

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
      className="hidden lg:block fixed left-0 top-1/2 -translate-y-1/2 origin-left [@media(max-height:680px)]:scale-[0.86] [@media(max-height:580px)]:scale-[0.74] w-48 h-[460px] z-30 pointer-events-none transition-transform duration-surface-enter ease-surface-enter"
    >
      {/* Geometric Circular Arc Backdrop + Scroll Progress Stroke */}
      <svg
        className="absolute left-0 top-0 w-48 h-full text-outline-variant"
        viewBox="0 0 192 460"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="-136" cy="230" r="230" stroke="currentColor" strokeWidth="1" />
        {/* Precision Radial Protractor Tick Marks */}
        <g>
          {ARC_TICKS.map((tick) => (
            <line
              key={tick.key}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              className={
                tick.kind === "active"
                  ? "text-primary"
                  : tick.kind === "major"
                    ? "text-outline"
                    : "text-outline-variant/80"
              }
              stroke="currentColor"
              strokeWidth={tick.kind === "active" ? 1.5 : 1}
              strokeLinecap="butt"
            />
          ))}
        </g>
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
