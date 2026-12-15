import type { SiteMeta } from "@/data";
import { SectionSeamCrosshairs, StatusDot } from "@/components/ui";
import { SoundToggle } from "./SoundToggle";
import { ThemeToggle } from "./ThemeToggle";

interface TopMetadataBarProps {
  meta: SiteMeta;
}

export function TopMetadataBar({ meta }: TopMetadataBarProps) {
  return (
    <div className="hidden lg:grid grid-cols-3 items-center border-b border-outline-variant px-gutter-xl py-gutter-md relative z-10">
      <SectionSeamCrosshairs />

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

      <div className="flex items-center justify-end gap-gutter-sm md:gap-gutter-md">
        <div className="flex items-center gap-gutter-xs">
          <SoundToggle variant="desktop" />
          <ThemeToggle variant="desktop" />
        </div>
        <span className="w-px h-3 bg-outline-variant" aria-hidden="true" />
        <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </div>
    </div>
  );
}
