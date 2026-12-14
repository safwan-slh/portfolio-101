import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  withBottomDivider?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  withBottomDivider = false,
}: SectionHeaderProps) {
  const spacingClass = withBottomDivider
    ? "pb-gutter-lg mb-gutter-lg md:pb-gutter-xl md:mb-gutter-xl border-b border-outline-variant"
    : "pb-gutter-md mb-gutter-md md:pb-gutter-xl md:mb-gutter-xl";

  if (!description && !actions) {
    return (
      <div className={`flex flex-col gap-gutter-sm ${spacingClass}`}>
        <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
          {eyebrow}
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
          {title}
        </h2>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-gutter-md ${spacingClass}`}
    >
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
          {eyebrow}
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
          {title}
        </h2>
      </div>

      {description && (
        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
          {description}
        </p>
      )}

      {actions && (
        <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
