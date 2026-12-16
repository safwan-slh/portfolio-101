import type { Metadata } from "next";
import { CvClient } from "@/components/sections";
import { CV_CONTENT, PROJECTS, SITE_META } from "@/data";

export const metadata: Metadata = {
  title: "Curriculum Vitae — Safwan Salaeh",
  description:
    "Curriculum Vitae of Safwan Salaeh — Full Stack Software Engineer specializing in resilient distributed APIs, TypeScript, Go, and production web architecture.",
};

export default function CvPage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <CvClient
      cv={CV_CONTENT}
      featuredProjects={featuredProjects}
      totalProjectsCount={PROJECTS.length}
      meta={SITE_META}
    />
  );
}
