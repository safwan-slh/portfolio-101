import type { SectionHeadingMeta, SkillCategory } from "@/data";
import {
  Reveal,
  SectionHeader,
  SectionSeamCrosshairs,
  TechBadge,
} from "@/components/ui";

interface SkillsSectionProps {
  header: SectionHeadingMeta;
  categories: SkillCategory[];
}

export function SkillsSection({ header, categories }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      data-section-number="03"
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
        <span className="lg:col-span-3">Domain</span>
        <span className="lg:col-span-6">Stack &amp; Tools</span>
        <span className="lg:col-span-3 text-right">Proficiency</span>
      </div>

      {/* Swiss Hairline Matrix Rows */}
      <div className="border-y border-outline-variant divide-y divide-outline-variant">
        {categories.map((category, idx) => (
          <Reveal key={category.index} delayMs={idx * 55}>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-md px-gutter-xs sm:px-gutter-sm py-gutter-lg items-start transition-colors duration-state-change ease-state-change hover:bg-surface-container-low/55">
              <div className="lg:col-span-3 flex flex-wrap items-baseline justify-between lg:justify-start gap-x-gutter-md gap-y-gutter-xs">
                <div className="flex items-center gap-gutter-sm lg:gap-gutter-md min-w-0">
                  <span className="font-mono text-label-md text-on-surface-variant group-hover:text-on-surface tabular-nums transition-colors duration-state-change ease-state-change">
                    {category.index}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {category.title}
                  </h3>
                </div>

                <span className="lg:hidden font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
                  {category.experienceTier}
                </span>
              </div>

              <div className="lg:col-span-6 flex flex-wrap gap-gutter-sm">
                {category.skills.map((skill) => (
                  <TechBadge key={skill} label={skill} variant="skill" />
                ))}
              </div>

              <div className="hidden lg:block lg:col-span-3 lg:text-right">
                <span className="font-mono text-mono-sm text-on-surface-variant group-hover:text-on-surface tabular-nums transition-colors duration-state-change ease-state-change">
                  {category.experienceTier}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
