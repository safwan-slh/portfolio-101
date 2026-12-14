import type { SiteMeta } from "@/data";
import { CrosshairMarker, StatusDot } from "@/components/ui";
import { ThemeToggle } from "./ThemeToggle";

interface TopMetadataBarProps {
  meta: SiteMeta;
}

export function TopMetadataBar({ meta }: TopMetadataBarProps) {
  return (
    <div className="hidden md:grid grid-cols-3 items-center border-b border-outline-variant px-gutter-xl py-gutter-md relative z-10">
      <CrosshairMarker className="hidden lg:block absolute -left-2 -bottom-2" />

      <div className="flex items-center gap-gutter-sm">
        <StatusDot variant="active" ariaLabel={meta.availabilityAriaLabel} />
        <span className="font-mono text-label-md text-on-surface uppercase">
          {meta.availabilityLabel}
        </span>
      </div>

      <div className="text-center">
        <span className="font-mono text-label-md text-on-surface-variant uppercase">
          {meta.editionLabel}
        </span>
      </div>

      <div className="flex items-center justify-end gap-gutter-md">
        <ThemeToggle variant="desktop" />
        <span className="w-px h-3 bg-outline-variant" aria-hidden="true" />
        <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </div>
    </div>
  );
}
