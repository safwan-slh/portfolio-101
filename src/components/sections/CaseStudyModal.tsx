"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/data";
import { Button, CornerBrackets, TechBadge } from "@/components/ui";
import { playSound } from "@/lib/sound";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function renderRole(role: string) {
  const sep = " // ";
  const idx = role.indexOf(sep);
  if (idx === -1) return role;
  return (
    <>
      <span className="text-on-surface-variant">
        {role.slice(0, idx + sep.length)}
      </span>
      <span className="text-on-surface">{role.slice(idx + sep.length)}</span>
    </>
  );
}

export function CaseStudyModal({
  project,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    panelRef.current?.focus({ preventScroll: true });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSound("click");
        onClose();
      } else if (e.key === "ArrowLeft" && totalCount > 1) {
        playSound("navTick");
        onPrev();
      } else if (e.key === "ArrowRight" && totalCount > 1) {
        playSound("navTick");
        onNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen, totalCount, onClose, onPrev, onNext]);

  if (!project || typeof document === "undefined") return null;

  const formattedIndex = String(currentIndex).padStart(2, "0");
  const formattedTotal = String(totalCount).padStart(2, "0");

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playSound("click");
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md md:p-gutter-xl bg-scrim motion-safe:animate-[modal-scrim-in_180ms_ease-out]"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-outline rounded-sm shadow-sm focus:outline-none motion-safe:animate-[modal-panel-in_240ms_cubic-bezier(0.2,0,0,1)]"
      >
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md">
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

          <Button
            variant="utility"
            size="sm"
            invertOnHover
            onClick={onClose}
            className="shrink-0"
          >
            <span>CLOSE [ESC]</span>
            <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Button>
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
              {renderRole(project.role)}
            </span>
            <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface tabular-nums">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                aria-hidden="true"
              />
              <span>{project.metric}</span>
            </span>
          </div>
        </div>

        {/* Optional Framed 16:9 Project Preview (UI Screenshot or Architecture Diagram) */}
        {project.preview && (
          <figure className="px-gutter-md sm:px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-container-low/45 flex flex-col gap-gutter-xs">
            <div className="relative border border-outline-variant bg-surface p-gutter-xs rounded-sm">
              <CornerBrackets size="sm" tone="outline" align="border" />
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface-container">
                <Image
                  src={project.preview.src}
                  alt={project.preview.alt}
                  fill
                  unoptimized={project.preview.src.endsWith(".svg")}
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover rounded-none"
                />
              </div>
            </div>
            {project.preview.caption && (
              <figcaption className="font-mono text-label-sm text-on-surface-variant uppercase tracking-[0.6px] pt-gutter-xs">
                {project.preview.caption}
              </figcaption>
            )}
          </figure>
        )}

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

          <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-end gap-gutter-sm shrink-0">
            <span className="font-mono text-label-sm tabular-nums text-on-surface-variant sm:mr-gutter-xs">
              <span className="text-on-surface">{formattedIndex}</span> /{" "}
              {formattedTotal}
            </span>

            <div className="flex flex-wrap items-center justify-end gap-gutter-xs sm:gap-gutter-sm">
              {totalCount > 1 && (
                <>
                  <Button
                    variant="utility"
                    size="sm"
                    sound="navTick"
                    onClick={onPrev}
                  >
                    <ArrowLeft
                      className="w-3 h-3 transition-transform duration-state-change ease-state-change group-hover/btn:-translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>PREV</span>
                  </Button>

                  <Button
                    variant="utility"
                    size="sm"
                    sound="navTick"
                    onClick={onNext}
                  >
                    <span>NEXT</span>
                    <ArrowRight
                      className="w-3 h-3 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                </>
              )}

              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <span>REPOSITORY</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
