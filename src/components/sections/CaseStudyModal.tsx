"use client";

import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/data";
import { CornerBrackets, TechBadge } from "@/components/ui";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "ArrowRight") {
        onNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md md:p-gutter-xl bg-scrim"
    >
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-outline rounded-sm shadow-sm">
        {/* Modal Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
            <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
              {project.eyebrow}
            </span>
            <span
              className="w-px h-3 bg-outline-variant shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
              {project.year}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="group relative inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface font-mono text-label-sm text-on-surface uppercase hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring shrink-0"
          >
            <CornerBrackets size="sm" tone="outline" hoverPrimary />
            <span>CLOSE [ESC]</span>
            <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Header */}
        <div className="px-gutter-md sm:px-gutter-lg pt-gutter-lg pb-gutter-md border-b border-outline-variant flex flex-col gap-gutter-sm">
          <h2
            id="case-study-title"
            className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance"
          >
            {project.title}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-label-md text-on-surface-variant uppercase">
              {project.role}
            </span>
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              {project.metric}
            </span>
          </div>
        </div>

        {/* 3-Row Hairline Case Study Breakdown */}
        <div className="px-gutter-md sm:px-gutter-lg divide-y divide-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-md py-gutter-md">
            <span className="md:col-span-3 font-mono text-label-sm text-on-surface-variant uppercase">
              01 / PROBLEM
            </span>
            <p className="md:col-span-9 font-body text-body-md text-on-surface text-pretty">
              {project.problem}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-md py-gutter-md">
            <span className="md:col-span-3 font-mono text-label-sm text-on-surface-variant uppercase">
              02 / ARCHITECTURE
            </span>
            <p className="md:col-span-9 font-body text-body-md text-on-surface text-pretty">
              {project.architecture}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-md py-gutter-md">
            <span className="md:col-span-3 font-mono text-label-sm text-on-surface-variant uppercase">
              03 / OUTCOME
            </span>
            <p className="md:col-span-9 font-body text-body-md text-on-surface text-pretty">
              {project.outcome}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-gutter-xs">
            {project.stack.map((tech) => (
              <TechBadge key={tech} label={tech} variant="modal" />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onPrev}
              className="group relative inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface font-mono text-label-sm text-on-surface uppercase hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring"
            >
              <CornerBrackets size="sm" tone="outline" hoverPrimary />
              <ArrowLeft
                className="w-3 h-3 transition-transform duration-state-change ease-state-change group-hover:-translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>PREV</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              className="group relative inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface font-mono text-label-sm text-on-surface uppercase hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring"
            >
              <CornerBrackets size="sm" tone="outline" hoverPrimary />
              <span>NEXT</span>
              <ArrowRight
                className="w-3 h-3 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-surface text-on-surface font-mono text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change swiss-focus-ring"
            >
              <CornerBrackets size="sm" tone="primary" />
              <span>REPOSITORY</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
