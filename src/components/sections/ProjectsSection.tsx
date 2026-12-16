"use client";

import { useCallback, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy, ProjectId, SectionHeadingMeta } from "@/data";
import {
  Button,
  CrosshairMarker,
  Reveal,
  SectionHeader,
  SectionSeamCrosshairs,
} from "@/components/ui";
import { ProjectCard } from "./ProjectCard";
import { CaseStudyModal } from "./CaseStudyModal";

interface ProjectsSectionProps {
  header: SectionHeadingMeta;
  projects: ProjectCaseStudy[];
}

export function ProjectsSection({ header, projects }: ProjectsSectionProps) {
  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured).slice(0, 4),
    [projects],
  );

  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(
    null,
  );

  const activeIndex = activeProjectId
    ? featuredProjects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const activeProject = activeIndex >= 0 ? featuredProjects[activeIndex] : null;

  const handleClose = useCallback(() => setActiveProjectId(null), []);

  const handlePrev = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || featuredProjects.length === 0) return current;
      const idx = featuredProjects.findIndex((p) => p.id === current);
      const nextIdx =
        (idx - 1 + featuredProjects.length) % featuredProjects.length;
      return featuredProjects[nextIdx].id;
    });
  }, [featuredProjects]);

  const handleNext = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || featuredProjects.length === 0) return current;
      const idx = featuredProjects.findIndex((p) => p.id === current);
      const nextIdx = (idx + 1) % featuredProjects.length;
      return featuredProjects[nextIdx].id;
    });
  }, [featuredProjects]);

  const featuredCount = String(featuredProjects.length).padStart(2, "0");
  const totalCount = String(projects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      data-section-number="02"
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

      {/* 2x2 Architectural Grid with Center Crosshair (+) */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {featuredProjects.length === 4 && (
          <CrosshairMarker className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20" />
        )}

        {featuredProjects.map((project, idx) => (
          <Reveal key={project.id} delayMs={idx * 65} className="h-full">
            <ProjectCard
              project={project}
              onSelect={(selected) => setActiveProjectId(selected.id)}
            />
          </Reveal>
        ))}
      </div>

      {/* Archive Footer Strip */}
      {projects.length > featuredProjects.length && (
        <Reveal delayMs={160}>
          <div className="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums">
              SHOWING{" "}
              <span className="text-on-surface">{featuredCount}</span> FEATURED
              OF <span className="text-on-surface">{totalCount}</span> SYSTEMS
            </span>

            <Button
              href="/projects"
              variant="secondary"
              size="base"
              className="w-full sm:w-auto"
            >
              <span className="tabular-nums">
                VIEW ALL PROJECTS [{totalCount}]
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          </div>
        </Reveal>
      )}

      <CaseStudyModal
        project={activeProject}
        currentIndex={activeIndex + 1}
        totalCount={featuredProjects.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
