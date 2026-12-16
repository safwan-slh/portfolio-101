import type { Metadata } from "next";
import { ProjectsArchiveClient } from "@/components/sections";
import { PROJECTS, SITE_META } from "@/data";

export const metadata: Metadata = {
  title: "Projects Archive — Safwan Salaeh",
  description:
    "Complete archive of production full-stack systems, distributed backends, developer tooling, and cloud infrastructure projects.",
};

export default function ProjectsArchivePage() {
  return <ProjectsArchiveClient projects={PROJECTS} meta={SITE_META} />;
}
