"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { NAV_SECTIONS, QUICK_LINKS, SITE_META, type SectionId } from "@/data";
import { playSound } from "@/lib/sound";
import { QuickLinks } from "./QuickLinks";
import { CurvedArcNav } from "./CurvedArcNav";
import { BackToTopTelemetry } from "./BackToTopTelemetry";
import { MobileStickyHeader } from "./MobileStickyHeader";
import { TopMetadataBar } from "./TopMetadataBar";
import { SwissGridGuides } from "./SwissGridGuides";
import { PortfolioFooter } from "./PortfolioFooter";

interface PortfolioShellProps {
  children: ReactNode;
}

export function PortfolioShell({ children }: PortfolioShellProps) {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const updateFromScroll = useCallback(() => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const clamped = Math.max(0, Math.min(1, rawProgress));

    setScrollProgress(clamped);
    setShowBackToTop(window.scrollY > 40);

    const sectionEls = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-section-number]"),
    );
    if (sectionEls.length === 0) return;

    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 40;
    if (atBottom) {
      const lastId = sectionEls[sectionEls.length - 1].id as SectionId;
      if (lastId) setActiveSection(lastId);
      return;
    }

    const triggerY = Math.min(window.innerHeight * 0.4, 360);
    let currentId = (sectionEls[0].id as SectionId) || "hero";
    for (const sec of sectionEls) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= triggerY && sec.id) {
        currentId = sec.id as SectionId;
      }
    }
    setActiveSection(currentId);
  }, []);

  useEffect(() => {
    let ticking = false;
    const initialFrame = window.requestAnimationFrame(updateFromScroll);

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateFromScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [updateFromScroll]);

  const navigateToSection = useCallback((targetId: SectionId) => {
    playSound("navTick");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveSection(targetId);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("hero");
  }, []);

  const scrollPercent = Math.round(scrollProgress * 100);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <QuickLinks links={QUICK_LINKS} />

      <CurvedArcNav
        sections={NAV_SECTIONS}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={navigateToSection}
      />

      <BackToTopTelemetry
        visible={showBackToTop}
        scrollPercent={scrollPercent}
        onScrollToTop={scrollToTop}
      />

      <MobileStickyHeader
        brand={SITE_META.brand}
        cvDownloadHref={SITE_META.cvDownloadHref}
        sections={NAV_SECTIONS}
        activeSection={activeSection}
        scrollPercent={scrollPercent}
        onNavigate={navigateToSection}
      />

      <main className="w-full flex flex-col lg:pl-44 relative z-10">
        <SwissGridGuides />
        <TopMetadataBar meta={SITE_META} />
        {children}
        <PortfolioFooter meta={SITE_META} onScrollToTop={scrollToTop} />
      </main>
    </div>
  );
}
