export type SectionId = "hero" | "projects" | "skills" | "experience" | "about";

export type ProjectId = string;

export type ProjectCategory = "BACKEND" | "FULL STACK" | "TOOLING" | "INFRA";

export interface NavSectionItem {
  id: SectionId;
  number: string;
  label: string;
}

export interface QuickLinkItem {
  label: string;
  shortLabel: string;
  href: string;
  external: boolean;
}

export interface SiteMeta {
  brand: string;
  cvDownloadHref: string;
  availabilityLabel: string;
  availabilityAriaLabel: string;
  editionLabel: string;
  copyright: string;
  footerRights: string;
  footerTitle: string;
}

export interface HeroContent {
  eyebrow: string;
  location: string;
  headlineLines: [string, string];
  brandPrefix: string;
  introText: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  roleLine: string;
  stack: string;
  engineerLine: string;
  yearTag: string;
  uptimeTag: string;
}

export interface SectionHeadingMeta {
  eyebrow: string;
  title: string;
  description?: string;
}

export interface ProjectPreviewImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCaseStudy {
  id: ProjectId;
  eyebrow: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  title: string;
  summary: string;
  role: string;
  metric: string;
  demoLabel: string;
  repoLabel: string;
  stack: string[];
  problem: string;
  architecture: string;
  outcome: string;
  demoUrl?: string;
  repoUrl?: string;
  preview?: ProjectPreviewImage;
}

export interface SkillCategory {
  index: string;
  title: string;
  skills: string[];
  experienceTier: string;
}

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  summary: string;
  location: string;
  status: "current" | "past" | "education";
  highlights?: string[];
}

export interface DirectChannelLink {
  label: string;
  href: string;
}

export interface AboutContactContent {
  header: SectionHeadingMeta;
  headerActions: {
    cv: {
      label: string;
      href: string;
    };
    resume: {
      label: string;
      href: string;
      download?: boolean;
    };
  };
  portrait: {
    src: string;
    alt: string;
  };
  bioLead: string;
  bioSecondary: string;
  directChannelsHeading: string;
  email: string;
  copyEmailLabel: string;
  copiedEmailLabel: string;
  externalChannels: DirectChannelLink[];
  form: {
    title: string;
    responseSla: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    sendingLabel: string;
    feedbackMessage: string;
    errorFallback: string;
  };
}

export interface CvExperienceEntry {
  period: string;
  role: string;
  companyAndLocation: string;
  isCurrent?: boolean;
  bullets: string[];
}

export interface CvStackGroup {
  label: string;
  items: string;
}

export interface CvContent {
  editionLabel: string;
  availabilityLine: string;
  fullName: string;
  roleHeadline: string;
  summary: string;
  email: string;
  pdfHref: string;
  portrait: {
    src: string;
    alt: string;
  };
  links: DirectChannelLink[];
  experienceSpan: string;
  experience: CvExperienceEntry[];
  stackGroups: CvStackGroup[];
  education: {
    degree: string;
    institutionAndPeriod: string;
    languages: string;
  };
}
