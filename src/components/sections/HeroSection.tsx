import { ArrowDownRight } from "lucide-react";
import type { HeroContent } from "@/data";
import {
  Button,
  CornerBrackets,
  SectionSeamCrosshairs,
  StatusDot,
} from "@/components/ui";

interface HeroSectionProps {
  content: HeroContent;
  availabilityLabel?: string;
  availabilityAriaLabel?: string;
}

export function HeroSection({
  content,
  availabilityLabel,
  availabilityAriaLabel,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      data-section-number="01"
      className="scroll-mt-20 sm:scroll-mt-12 lg:scroll-mt-0 relative z-10 border-b border-outline-variant px-gutter-lg md:px-gutter-xl py-12 md:py-section"
    >
      <SectionSeamCrosshairs />

      {/* Dashed Geometric Orbit Ring (Mobile, Tablet & Desktop) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[480px] md:h-[480px] rounded-full border border-dashed border-outline-variant/80" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center gap-gutter-lg md:gap-gutter-xl relative z-10 py-gutter-sm md:py-gutter-lg">
        {/* Top Eyebrow + Mobile/Tablet Availability Status */}
        <div className="flex flex-col items-center gap-gutter-lg">
          {availabilityLabel && (
            <div className="lg:hidden -mt-gutter-md inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm">
              <StatusDot
                variant="active"
                ariaLabel={availabilityAriaLabel}
                className="motion-safe:animate-pulse"
              />
              <span className="font-mono text-label-sm text-on-surface uppercase">
                {availabilityLabel}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-gutter-sm sm:gap-gutter-md">
            <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
              {content.eyebrow}
            </span>
            <span
              className="h-px w-8 bg-outline-variant inline-block"
              aria-hidden="true"
            />
            <span className="font-mono text-label-md text-on-surface-variant uppercase">
              {content.location}
            </span>
          </div>
        </div>

        {/* Centered Display Headline with 4 Corner Registration Brackets */}
        <div className="relative px-gutter-md py-gutter-md sm:px-gutter-lg md:px-gutter-xl md:py-gutter-lg w-full text-center">
          <CornerBrackets size="lg" tone="outline" />
          <h1 className="font-display text-display-lg-mobile sm:text-display-md md:text-display-lg text-on-surface text-balance uppercase">
            {content.headlineLines[0]}
            <br className="hidden md:inline" /> {content.headlineLines[1]}
          </h1>
        </div>

        {/* Lower 2-Column Split with Central Crosshair Reticle */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-2 gap-gutter-xl md:gap-0 pt-gutter-sm md:pt-gutter-md">
          {/* Vertical Center Hairline (Desktop) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />

          {/* Left Column: Editorial Intro + Actions */}
          <div className="md:pr-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <p className="font-mono text-body-md text-on-surface-variant text-pretty">
              <strong className="text-on-surface font-medium">
                {content.brandPrefix}
              </strong>
              {content.introText}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
              <Button href={content.primaryCta.href} variant="primary" size="md">
                <span>{content.primaryCta.label}</span>
                <ArrowDownRight
                  className="w-4 h-4 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>

              <Button
                href={content.secondaryCta.href}
                variant="secondary"
                size="md"
              >
                <span>{content.secondaryCta.label}</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Monospace Technical Metadata */}
          <div className="md:pl-gutter-xl flex flex-col justify-end gap-gutter-md md:pt-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-mono text-mono-sm text-on-surface-variant">
                {content.roleLine}
              </p>
              <p className="font-mono text-mono-sm text-on-surface-variant">
                {content.engineerLine}
              </p>
            </div>

            {/* Horizontal Crosshair Line & Reticle */}
            <div className="relative flex items-center py-gutter-sm">
              <div
                className="w-full h-px bg-outline-variant"
                aria-hidden="true"
              />
              <div
                className="flex items-center justify-center w-6 h-6 rounded-full border border-outline-variant bg-surface absolute left-1/2 md:-left-gutter-xl -translate-x-1/2"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-outline" />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm sm:gap-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {content.yearTag}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {content.uptimeTag}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
