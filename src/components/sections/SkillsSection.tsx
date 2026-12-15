import type { SectionHeadingMeta, SkillCategory } from "@/data";
import { SectionHeader, SectionSeamCrosshairs, TechBadge } from "@/components/ui";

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

      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
      />

      {/* Swiss Hairline Matrix Rows */}
      <div className="border-t border-outline-variant divide-y divide-outline-variant">
        {categories.map((category) => (
          <div
            key={category.index}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md py-gutter-lg items-start"
          >
            <div className="lg:col-span-3 flex items-center gap-gutter-md">
              <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                {category.index}
              </span>
              <h3 className="font-title text-title-md text-on-surface">
                {category.title}
              </h3>
            </div>

            <div className="lg:col-span-6 flex flex-wrap gap-gutter-sm">
              {category.skills.map((skill) => (
                <TechBadge key={skill} label={skill} variant="skill" />
              ))}
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {category.experienceTier}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
