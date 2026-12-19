"use client";

import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/data";
import { Button, CornerBrackets, TechBadge } from "@/components/ui";
import { playSound } from "@/lib/sound";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      onClick={() => {
        playSound("click");
        onSelect(project);
      }}
      className="group relative bg-surface-container-low border border-outline-variant hover:border-primary focus-within:border-primary transition-colors duration-state-change ease-state-change rounded-sm p-gutter-md sm:p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full cursor-pointer"
    >
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-state-change ease-state-change pointer-events-none"
        aria-hidden="true"
      >
        <CornerBrackets size="md" tone="primary" align="border" />
      </span>
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div className="min-w-0">
            <span className="font-mono text-label-md text-on-surface-variant uppercase block mb-gutter-xs">
              {project.eyebrow}
            </span>
            <h3 className="font-title text-title-lg text-on-surface">
              {project.title}
            </h3>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
            {project.year}
          </span>
        </header>

        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-gutter-xs">
          {project.stack.map((tech) => (
            <TechBadge key={tech} label={tech} variant="project" />
          ))}
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
        <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
            aria-hidden="true"
          />
          <span>{project.metric}</span>
        </span>

        <div className="flex items-center gap-gutter-xs">
          {project.demoUrl && (
            <Button
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="utility"
              size="compact"
              invertOnHover
              onClick={(e) => e.stopPropagation()}
              className="shrink-0"
            >
              <span>{project.demoLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ..." strokeWidth={1.75} aria-hidden="true" />
            </Button>
          )}

          {project.repoUrl && (
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="utility"
              size="compact"
              invertOnHover
              onClick={(e) => e.stopPropagation()}
              className="shrink-0"
            >
              <span>{project.repoLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ..." strokeWidth={1.75} aria-hidden="true" />
            </Button>
          )}
        </div>
      </footer>
    </article>
  );
}
