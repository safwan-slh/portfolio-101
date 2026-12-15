"use client";

import { useCallback, useState } from "react";
import type { ProjectCaseStudy, ProjectId, SectionHeadingMeta } from "@/data";
import {
  CrosshairMarker,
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
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(
    null,
  );

  const activeIndex = activeProjectId
    ? projects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;

  const handleClose = useCallback(() => setActiveProjectId(null), []);

  const handlePrev = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || projects.length === 0) return current;
      const idx = projects.findIndex((p) => p.id === current);
      const nextIdx = (idx - 1 + projects.length) % projects.length;
      return projects[nextIdx].id;
    });
  }, [projects]);

  const handleNext = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || projects.length === 0) return current;
      const idx = projects.findIndex((p) => p.id === current);
      const nextIdx = (idx + 1) % projects.length;
      return projects[nextIdx].id;
    });
  }, [projects]);

  return (
    <section
      id="projects"
      data-section-number="02"
      className="scroll-mt-20 sm:scroll-mt-12 lg:scroll-mt-0 relative z-10 border-b border-outline-variant px-gutter-lg md:px-gutter-xl py-12 md:py-section"
    >
      <SectionSeamCrosshairs />

      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
      />

      {/* 2x2 Architectural Grid with Center Crosshair (+) */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        <CrosshairMarker className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20" />

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={(selected) => setActiveProjectId(selected.id)}
          />
        ))}
      </div>

      <CaseStudyModal
        project={activeProject}
        currentIndex={activeIndex + 1}
        totalCount={projects.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
