import type { ExperienceItem, SectionHeadingMeta } from "@/data";
import {
  Reveal,
  SectionHeader,
  SectionSeamCrosshairs,
  StatusDot,
} from "@/components/ui";

interface ExperienceSectionProps {
  header: SectionHeadingMeta;
  items: ExperienceItem[];
}

export function ExperienceSection({ header, items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      data-section-number="04"
      className="scroll-mt-20 sm:scroll-mt-12 lg:scroll-mt-0 relative z-10 border-b border-outline-variant px-gutter-lg md:px-gutter-xl py-12 md:py-section"
    >
      <SectionSeamCrosshairs />

      <Reveal>
        <SectionHeader
          eyebrow={header.eyebrow}
          title={header.title}
          description={header.description}
        />
      </Reveal>

      {/* Desktop Column Spec Header */}
      <div
        className="hidden lg:grid lg:grid-cols-12 gap-gutter-md px-gutter-sm pb-gutter-sm font-mono text-label-sm text-on-surface-variant/80 uppercase"
        aria-hidden="true"
      >
        <span className="lg:col-span-3">Period</span>
        <span className="lg:col-span-6">Role &amp; Impact</span>
        <span className="lg:col-span-3 text-right">Location</span>
      </div>

      <div className="border-y border-outline-variant divide-y divide-outline-variant">
        {items.map((item, idx) => {
          const dotVariant =
            item.status === "current" ? "active" : item.status;
          const isCurrent = item.status === "current";

          return (
            <Reveal key={`${item.period}-${item.organization}`} delayMs={idx * 60}>
              <div className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-md px-gutter-xs sm:px-gutter-sm py-gutter-lg items-start transition-colors duration-state-change ease-state-change hover:bg-surface-container-low/55">
                <div className="lg:col-span-3 flex flex-wrap items-center justify-between lg:justify-start gap-x-gutter-md gap-y-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <StatusDot
                      variant={dotVariant}
                      className={
                        isCurrent ? "motion-safe:animate-pulse" : undefined
                      }
                    />
                    <span
                      className={`font-mono text-label-md uppercase tabular-nums transition-colors duration-state-change ease-state-change ${
                        isCurrent
                          ? "text-on-surface"
                          : "text-on-surface-variant group-hover:text-on-surface"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  <span className="lg:hidden font-mono text-label-sm text-on-surface-variant uppercase shrink-0">
                    {item.location}
                  </span>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-baseline gap-gutter-sm">
                    <h3 className="font-title text-title-md text-on-surface">
                      {item.title}
                    </h3>
                    <span className="font-mono text-label-md text-on-surface-variant">
                      · {item.organization}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.summary}
                  </p>
                </div>

                <div className="hidden lg:block lg:col-span-3 lg:text-right">
                  <span className="font-mono text-mono-sm text-on-surface-variant group-hover:text-on-surface uppercase transition-colors duration-state-change ease-state-change">
                    {item.location}
                  </span>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
