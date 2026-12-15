import type { ExperienceItem, SectionHeadingMeta } from "@/data";
import { SectionHeader, SectionSeamCrosshairs, StatusDot } from "@/components/ui";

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

      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
      />

      <div className="border-t border-outline-variant divide-y divide-outline-variant">
        {items.map((item) => {
          const dotVariant =
            item.status === "current" ? "active" : item.status;
          const isCurrent = item.status === "current";

          return (
            <div
              key={`${item.period}-${item.organization}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md py-gutter-lg items-start"
            >
              <div className="lg:col-span-3 flex items-center gap-gutter-sm">
                <StatusDot variant={dotVariant} />
                <span
                  className={`font-mono text-label-md uppercase tabular-nums ${
                    isCurrent ? "text-on-surface" : "text-on-surface-variant"
                  }`}
                >
                  {item.period}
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

              <div className="lg:col-span-3 lg:text-right">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  {item.location}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
