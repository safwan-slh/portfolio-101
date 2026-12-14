import { PortfolioShell } from "@/components/layout";
import {
  AboutContactSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections";
import {
  ABOUT_CONTACT_CONTENT,
  EXPERIENCE_HEADER,
  EXPERIENCE_ITEMS,
  HERO_CONTENT,
  PROJECTS,
  PROJECTS_HEADER,
  SKILL_CATEGORIES,
  SKILLS_HEADER,
} from "@/data";

export default function HomePage() {
  return (
    <PortfolioShell>
      <HeroSection content={HERO_CONTENT} />
      <ProjectsSection header={PROJECTS_HEADER} projects={PROJECTS} />
      <SkillsSection header={SKILLS_HEADER} categories={SKILL_CATEGORIES} />
      <ExperienceSection header={EXPERIENCE_HEADER} items={EXPERIENCE_ITEMS} />
      <AboutContactSection content={ABOUT_CONTACT_CONTENT} />
    </PortfolioShell>
  );
}
