"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Printer,
} from "lucide-react";
import type { CvContent, ProjectCaseStudy, SiteMeta } from "@/data";
import { Button, CornerBrackets, StatusDot } from "@/components/ui";
import { SoundToggle, ThemeToggle } from "@/components/layout";
import { playSound } from "@/lib/sound";

interface CvClientProps {
  cv: CvContent;
  featuredProjects: ProjectCaseStudy[];
  totalProjectsCount: number;
  meta: SiteMeta;
}

export function CvClient({
  cv,
  featuredProjects,
  totalProjectsCount,
  meta,
}: CvClientProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function handleCopyEmail() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(cv.email).catch(() => {});
    }
    playSound("confirm");
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  function handlePrint() {
    playSound("click");
    window.print();
  }

  const totalFormatted = String(totalProjectsCount).padStart(2, "0");

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      {/* Contextual Sticky Top Bar (Hidden when printing) */}
      <header className="print:hidden sticky top-0 z-30 bg-surface/92 backdrop-blur-sm border-b border-outline-variant px-gutter-md sm:px-gutter-lg md:px-gutter-xl py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-sm">
        <Button href="/" variant="utility" size="sm">
          <ArrowLeft
            className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:-translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>PORTFOLIO</span>
        </Button>

        <span className="hidden xl:inline-block font-mono text-label-md text-on-surface-variant uppercase">
          {cv.editionLabel}
        </span>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <div className="hidden sm:block">
            <Button
              variant="utility"
              size="sm"
              sound={false}
              onClick={handleCopyEmail}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
            </Button>
          </div>

          <div className="hidden md:block">
            <Button
              variant="utility"
              size="sm"
              sound={false}
              onClick={handlePrint}
            >
              <Printer className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>PRINT</span>
            </Button>
          </div>

          <Button
            href={cv.pdfHref}
            download
            variant="primary"
            size="sm"
            aria-label="Download CV PDF"
          >
            <Download
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover/btn:translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>PDF</span>
          </Button>

          <div className="hidden md:flex items-center gap-gutter-xs">
            <SoundToggle variant="desktop" />
            <ThemeToggle variant="desktop" />
          </div>
          <div className="flex md:hidden items-center gap-gutter-xs">
            <SoundToggle variant="mobile" />
            <ThemeToggle variant="mobile" />
          </div>
        </div>
      </header>

      {/* Main CV Document Sheet */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-gutter-lg md:px-gutter-xl py-12 md:py-section print:p-0 print:max-w-none relative">
        {/* Subtle 4-Column Vertical Swiss Grid Guides (Screen only) */}
        <div
          className="print:hidden grid grid-cols-4 absolute inset-y-0 left-gutter-lg right-gutter-lg md:left-gutter-xl md:right-gutter-xl pointer-events-none z-0 border-x border-outline-variant/40"
          aria-hidden="true"
        >
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="border-r border-outline-variant/30 h-full" />
          <div className="h-full" />
        </div>

        <div className="relative z-10 flex flex-col gap-12 md:gap-section print:gap-6">
          {/* IDENTITY & SUMMARY */}
          <section className="border-b border-outline-variant pb-gutter-xl print:pb-5 animate-swiss-enter">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
              <div className="md:col-span-9 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <StatusDot
                    variant="active"
                    className="motion-safe:animate-pulse print:animate-none"
                  />
                  <span className="font-mono text-label-md text-on-surface uppercase">
                    {cv.availabilityLine}
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile sm:text-display-md md:text-display-lg text-on-surface uppercase">
                  {cv.fullName}
                </h1>

                <p className="font-title text-title-lg text-on-surface-variant">
                  {cv.roleHeadline}
                </p>

                <p className="font-body text-body-md text-on-surface-variant max-w-2xl text-pretty">
                  {cv.summary}
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 font-mono text-label-md text-on-surface hover:underline underline-offset-4 cursor-pointer swiss-focus-ring"
                  >
                    <span>{cv.email}</span>
                    <span className="print:hidden text-on-surface-variant">
                      {copied ? (
                        <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {cv.links.map((link) => (
                    <span
                      key={link.label}
                      className="inline-flex items-center gap-gutter-md"
                    >
                      <span
                        className="w-px h-3 bg-outline-variant"
                        aria-hidden="true"
                      />
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSound("navTick")}
                        className="group inline-flex items-center gap-1 font-mono text-label-md text-on-surface hover:underline underline-offset-4 uppercase swiss-focus-ring"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 shrink-0 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5 print:hidden"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="relative border border-outline-variant bg-surface-container-low p-gutter-xs rounded-sm max-w-[180px] md:max-w-[200px]">
                  <CornerBrackets size="sm" tone="outline" align="border" />
                  <Image
                    src={cv.portrait.src}
                    alt={cv.portrait.alt}
                    width={240}
                    height={240}
                    className="w-full aspect-square object-cover object-top grayscale rounded-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 01 / WORK EXPERIENCE */}
          <section className="flex flex-col gap-gutter-lg print:gap-4">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <span className="font-mono text-label-md text-on-surface-variant uppercase">
                01 / WORK EXPERIENCE
              </span>
              <span className="font-mono text-label-sm text-on-surface-variant uppercase tabular-nums">
                {cv.experienceSpan}
              </span>
            </div>

            <div className="border-y border-outline-variant divide-y divide-outline-variant">
              {cv.experience.map((entry) => (
                <div
                  key={`${entry.period}-${entry.companyAndLocation}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md py-gutter-lg print:py-4 items-start break-inside-avoid"
                >
                  <div className="md:col-span-4 flex flex-col gap-gutter-xs">
                    <span
                      className={`font-mono text-label-md uppercase tabular-nums ${
                        entry.isCurrent
                          ? "text-on-surface"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {entry.period}
                    </span>
                    <h2 className="font-title text-title-lg text-on-surface">
                      {entry.role}
                    </h2>
                    <span className="font-mono text-label-md text-on-surface-variant">
                      {entry.companyAndLocation}
                    </span>
                  </div>

                  <ul className="md:col-span-8 flex flex-col gap-gutter-sm">
                    {entry.bullets.map((bullet, idx) => (
                      <li
                        key={bullet}
                        className={`font-body text-body-md text-pretty flex items-start gap-gutter-sm ${
                          idx === 0
                            ? "text-on-surface"
                            : "text-on-surface-variant"
                        }`}
                      >
                        <span aria-hidden="true" className="select-none">
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 02 / SELECTED ENGINEERING SYSTEMS */}
          <section className="flex flex-col gap-gutter-lg print:gap-4">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <span className="font-mono text-label-md text-on-surface-variant uppercase">
                02 / SELECTED ENGINEERING SYSTEMS
              </span>
              <Link
                href="/projects"
                onClick={() => playSound("navTick")}
                className="print:hidden group inline-flex items-center gap-1 font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase hover:underline underline-offset-4 tabular-nums transition-colors duration-state-change ease-state-change swiss-focus-ring"
              >
                <span>ARCHIVE [{totalFormatted}]</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="border border-outline-variant bg-surface-container-low rounded-sm p-gutter-md flex flex-col gap-gutter-xs break-inside-avoid"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-md text-on-surface">
                      {project.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                      {project.metric}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {project.stack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 03 / CORE TECHNICAL STACK & 04 / EDUCATION */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl border-t border-outline-variant pt-gutter-xl print:pt-5 break-inside-avoid">
            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-mono text-label-md text-on-surface-variant uppercase">
                03 / CORE TECHNICAL STACK
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {cv.stackGroups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface uppercase">
                      {group.label}
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-label-md text-on-surface-variant uppercase">
                04 / EDUCATION &amp; LANGUAGES
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface">
                  {cv.education.degree}
                </h3>
                <span className="font-mono text-label-md text-on-surface-variant">
                  {cv.education.institutionAndPeriod}
                </span>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {cv.education.languages}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Screen Footer (Hidden when printing) */}
      <footer className="print:hidden relative z-10 border-t border-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="order-first sm:order-none font-mono text-label-sm text-on-surface-variant uppercase text-center">
          {meta.footerTitle}
        </span>
        <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
          {meta.copyright}
        </span>
      </footer>
    </div>
  );
}
