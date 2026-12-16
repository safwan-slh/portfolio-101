"use client";

import { useCallback, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import type {
  ProjectCaseStudy,
  ProjectCategory,
  ProjectId,
  SiteMeta,
} from "@/data";
import { Button, TechBadge } from "@/components/ui";
import { SoundToggle, ThemeToggle } from "@/components/layout";
import { playSound } from "@/lib/sound";
import { ProjectCard } from "./ProjectCard";
import { CaseStudyModal } from "./CaseStudyModal";

type FilterValue = "ALL" | ProjectCategory;
type ViewMode = "grid" | "index";

const FILTER_ORDER: FilterValue[] = [
  "ALL",
  "BACKEND",
  "FULL STACK",
  "TOOLING",
  "INFRA",
];

interface ProjectsArchiveClientProps {
  projects: ProjectCaseStudy[];
  meta: SiteMeta;
}

export function ProjectsArchiveClient({
  projects,
  meta,
}: ProjectsArchiveClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("ALL");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(
    null,
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      ALL: projects.length,
      BACKEND: 0,
      "FULL STACK": 0,
      TOOLING: 0,
      INFRA: 0,
    };
    for (const project of projects) {
      counts[project.category] += 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const activeIndex = activeProjectId
    ? filteredProjects.findIndex((p) => p.id === activeProjectId)
    : -1;
  const activeProject = activeIndex >= 0 ? filteredProjects[activeIndex] : null;

  const handleClose = useCallback(() => setActiveProjectId(null), []);

  const handlePrev = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || filteredProjects.length === 0) return current;
      const idx = filteredProjects.findIndex((p) => p.id === current);
      const nextIdx =
        (idx - 1 + filteredProjects.length) % filteredProjects.length;
      return filteredProjects[nextIdx].id;
    });
  }, [filteredProjects]);

  const handleNext = useCallback(() => {
    setActiveProjectId((current) => {
      if (!current || filteredProjects.length === 0) return current;
      const idx = filteredProjects.findIndex((p) => p.id === current);
      const nextIdx = (idx + 1) % filteredProjects.length;
      return filteredProjects[nextIdx].id;
    });
  }, [filteredProjects]);

  const totalFormatted = String(projects.length).padStart(2, "0");
  const visibleFormatted = String(filteredProjects.length).padStart(2, "0");

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      {/* Contextual Sticky Top Bar */}
      <header className="sticky top-0 z-30 bg-surface/92 backdrop-blur-sm border-b border-outline-variant px-gutter-md sm:px-gutter-lg md:px-gutter-xl py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-md">
        <Button href="/#projects" variant="utility" size="sm">
          <ArrowLeft
            className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:-translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>PORTFOLIO</span>
        </Button>

        <span className="hidden sm:inline-block font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
          PROJECTS ARCHIVE // {totalFormatted} SYSTEMS
        </span>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <div className="hidden sm:flex items-center gap-gutter-xs">
            <SoundToggle variant="desktop" />
            <ThemeToggle variant="desktop" />
          </div>
          <div className="flex sm:hidden items-center gap-gutter-xs">
            <SoundToggle variant="mobile" />
            <ThemeToggle variant="mobile" />
          </div>
        </div>
      </header>

      {/* Main Archive Sheet */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-12 md:py-section relative">
        {/* Subtle 4-Column Vertical Swiss Grid Guides */}
        <div
          className="grid grid-cols-4 absolute inset-y-0 left-gutter-lg right-gutter-lg md:left-gutter-xl md:right-gutter-xl pointer-events-none z-0 border-x border-outline-variant/40"
          aria-hidden="true"
        >
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="h-full" />
        </div>

        <div className="relative z-10 flex flex-col">
          {/* Archive Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-gutter-lg md:pb-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-md text-on-surface-variant uppercase tabular-nums">
                ARCHIVE / ALL PROJECTS
              </span>
              <h1 className="font-display text-display-lg-mobile sm:text-display-md md:text-display-lg text-on-surface uppercase text-balance">
                Engineering Archive
              </h1>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Complete index of production systems, distributed services,
              developer tools, and infrastructure projects. Select any entry to
              inspect its full case study.
            </p>
          </div>

          {/* Filter & View Mode Toolbar */}
          <div className="border-y border-outline-variant py-gutter-md mb-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm"
            >
              {FILTER_ORDER.filter((cat) => categoryCounts[cat] > 0).map(
                (cat) => {
                  const isActive = selectedCategory === cat;
                  const count = String(categoryCounts[cat]).padStart(2, "0");

                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        playSound("navTick");
                        setSelectedCategory(cat);
                      }}
                      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs border rounded-sm font-mono text-label-sm uppercase tabular-nums transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring ${
                        isActive
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-surface text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={
                          isActive ? "opacity-80" : "text-on-surface-variant/75"
                        }
                      >
                        [{count}]
                      </span>
                    </button>
                  );
                },
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-gutter-md shrink-0">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums">
                SHOWING{" "}
                <span className="text-on-surface">{visibleFormatted}</span> /{" "}
                {totalFormatted}
              </span>

              <div
                role="group"
                aria-label="Project layout view"
                className="inline-flex items-center border border-outline-variant rounded-sm bg-surface overflow-hidden"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => {
                    playSound("navTick");
                    setViewMode("grid");
                  }}
                  className={`inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring ${
                    viewMode === "grid"
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  <LayoutGrid
                    className="w-3.5 h-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>GRID</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "index"}
                  onClick={() => {
                    playSound("navTick");
                    setViewMode("index");
                  }}
                  className={`inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs border-l border-outline-variant font-mono text-label-sm uppercase transition-colors duration-state-change ease-state-change cursor-pointer swiss-focus-ring ${
                    viewMode === "index"
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  <List
                    className="w-3.5 h-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>INDEX</span>
                </button>
              </div>
            </div>
          </div>

          {/* Projects Display: Grid View or Hairline Index View */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(selected) => setActiveProjectId(selected.id)}
                />
              ))}
            </div>
          ) : (
            <div>
              {/* Desktop Index Column Spec Header */}
              <div
                className="hidden lg:grid lg:grid-cols-12 gap-gutter-md px-gutter-sm pb-gutter-sm font-mono text-label-sm text-on-surface-variant/80 uppercase"
                aria-hidden="true"
              >
                <span className="lg:col-span-1">Year</span>
                <span className="lg:col-span-4">System</span>
                <span className="lg:col-span-4">Stack</span>
                <span className="lg:col-span-3 text-right">Metric</span>
              </div>

              <div className="border-y border-outline-variant divide-y divide-outline-variant">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => {
                      playSound("click");
                      setActiveProjectId(project.id);
                    }}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-sm lg:gap-gutter-md px-gutter-xs sm:px-gutter-sm py-gutter-lg items-center transition-colors duration-state-change ease-state-change hover:bg-surface-container-low/70 cursor-pointer"
                  >
                    <div className="lg:col-span-1 flex items-center justify-between lg:justify-start gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-on-surface-variant group-hover:text-on-surface tabular-nums transition-colors duration-state-change ease-state-change">
                        {project.year}
                      </span>
                      <span className="lg:hidden font-mono text-label-sm text-on-surface-variant uppercase">
                        {project.category}
                      </span>
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-gutter-xs min-w-0">
                      <div className="flex items-center gap-gutter-sm">
                        <h2 className="font-title text-title-md text-on-surface truncate">
                          {project.title}
                        </h2>
                        {project.featured && (
                          <span className="font-mono text-[10px] tracking-[0.6px] px-1.5 py-0.5 bg-surface-container border border-outline-variant rounded-sm text-on-surface-variant uppercase shrink-0">
                            FEATURED
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                        {project.eyebrow}
                      </span>
                    </div>

                    <div className="lg:col-span-4 flex flex-wrap gap-gutter-xs">
                      {project.stack.map((tech) => (
                        <TechBadge key={tech} label={tech} variant="project" />
                      ))}
                    </div>

                    <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-gutter-md pt-gutter-xs lg:pt-0">
                      <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{project.metric}</span>
                      </span>

                      <Button
                        variant="utility"
                        size="sm"
                        invertOnHover
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProjectId(project.id);
                        }}
                        aria-label={`Inspect ${project.title}`}
                        className="shrink-0"
                      >
                        <span>INSPECT</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="order-first sm:order-none font-mono text-label-sm text-on-surface-variant uppercase text-center">
          {meta.footerTitle}
        </span>
        <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </footer>

      <CaseStudyModal
        project={activeProject}
        currentIndex={activeIndex + 1}
        totalCount={filteredProjects.length}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
