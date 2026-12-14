interface CrosshairMarkerProps {
  className?: string;
}

export function CrosshairMarker({ className = "" }: CrosshairMarkerProps) {
  return (
    <svg
      className={`w-4 h-4 text-outline pointer-events-none ${className}`}
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7.5 0V15M0 7.5H15" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

interface SectionSeamCrosshairsProps {
  position?: "bottom" | "top";
}

/**
 * Renders pixel-aligned (+) registration crosshairs at the Swiss grid seam intersections
 * across mobile (<md: 24px inset), tablet (md–lg: 32px inset), and desktop (lg+: left-44 seam).
 */
export function SectionSeamCrosshairs({
  position = "bottom",
}: SectionSeamCrosshairsProps) {
  const verticalClass = position === "top" ? "-top-2" : "-bottom-2";

  return (
    <>
      <CrosshairMarker
        className={`absolute left-4 md:left-6 lg:-left-2 ${verticalClass} z-20`}
      />
      <CrosshairMarker
        className={`lg:hidden absolute right-4 md:right-6 ${verticalClass} z-20`}
      />
    </>
  );
}
