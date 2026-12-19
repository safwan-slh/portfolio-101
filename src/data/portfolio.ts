import type {
  AboutContactContent,
  ExperienceItem,
  HeroContent,
  NavSectionItem,
  ProjectCaseStudy,
  QuickLinkItem,
  SectionHeadingMeta,
  SiteMeta,
  SkillCategory,
} from "./types";

export const SITE_META: SiteMeta = {
  brand: "SAFWAN.DEV",
  cvDownloadHref: "/cv.pdf",
  availabilityLabel: "OPEN TO FULL-TIME ROLES",
  availabilityAriaLabel: "Available for hire",
  editionLabel: "PORTFOLIO — EDITION 04",
  copyright: "©2026",
  footerRights: "ALL RIGHTS RESERVED",
  footerTitle: "SAFWAN SALAEH — FULL STACK PORTFOLIO",
};

export const QUICK_LINKS: QuickLinkItem[] = [
  {
    label: "CV",
    shortLabel: "CV",
    href: "/cv",
    external: false,
  },
  {
    label: "GITHUB",
    shortLabel: "GH",
    href: "https://github.com",
    external: true,
  },
  {
    label: "LINKEDIN",
    shortLabel: "LI",
    href: "https://linkedin.com",
    external: true,
  },
];

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: "hero", number: "01", label: "Hero" },
  { id: "projects", number: "02", label: "Projects" },
  { id: "skills", number: "03", label: "Stack" },
  { id: "experience", number: "04", label: "Experience" },
  { id: "about", number: "05", label: "Contact" },
];

export const HERO_CONTENT: HeroContent = {
  eyebrow: "01 / HERO",
  location: "BANGKOK, TH",
  headlineLines: ["BUILDING FAST, TYPE-SAFE", "FULL-STACK WEB APPS."],
  brandPrefix: "I'm Safwan,",
  introText:
    "  a Full-Stack Developer focused on building clean user interfaces, reliable APIs, and production-ready web applications from database to deployment.",
  primaryCta: {
    label: "Explore Selected Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact & CV",
    href: "#about",
  },
  roleLine:
    "ROLE // Full-Stack Developer",
  stack: "STACK // Next.js, TypeScript, Node.js, PostgreSQL",
  engineerLine: "ENGINEER // SAFWAN SALAEH · Junior Full-Stack",
  yearTag: "YEAR // 2026",
  uptimeTag: "STATUS // AVAILABLE",
};

export const PROJECTS_HEADER: SectionHeadingMeta = {
  eyebrow: "02 / FEATURED PROJECTS",
  title: "Selected Engineering Work",
  description:
    "Selected full-stack web applications focused on clean UI, type-safe APIs, and scalable database design.",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "chronos",
    eyebrow: "01 / FULL-STACK WEB",
    category: "FULL STACK",
    featured: true,
    year: "2026",
    title: "Team kanban board",
    summary:
      "Real-time team task management app with drag-and-drop boards, role-based workspace permissions, and optimistic UI updates. Built with fractional indexing for smooth card reordering and PostgreSQL for relational data integrity.",
    role: "ROLE // Full Stack Developer",
    metric: "REAL-TIME SYNC · OPTIMISTIC UI",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    problem:
      "Standard task boards often suffer from laggy drag-and-drop updates, database bottlenecks when reordering multiple cards, and state conflicts when teammates edit the same board simultaneously.",
    architecture:
      "Built with Next.js and PostgreSQL using fractional indexing for O(1) card reordering without updating entire columns. Implemented optimistic UI updates for instant drag feedback and role-based access control (RBAC) for workspace security.",
    outcome:
      "Smooth drag-and-drop across columns, real-time workspace synchronization, member role permissions (Admin/Member), and full-stack type safety from database schema to UI.",
    demoLabel: "LIVE DEMO",
    repoLabel: "GITHUB",
    demoUrl: "https://vercel.com",
    repoUrl: "https://github.com",
    preview: {
      src: "/images/projects/chronos-architecture.svg",
      alt: "Chronos Event Ledger system topology showing Go ingestion cluster, Apache Kafka partitions, partitioned PostgreSQL ledger, and React console",
      caption: "FIG 01 // REAL-TIME KANBAN BOARD & DRAG-AND-DROP WORKSPACE",
    },
  },
];

export const SKILLS_HEADER: SectionHeadingMeta = {
  eyebrow: "03 / SKILLS & TECH STACK",
  title: "Technical Matrix",
  description:
    "Core languages, frameworks, data stores, and infrastructure tools used in daily production engineering.",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Frontend & Interface",
    skills: ["TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui"],
    experienceTier: "PRIMARY · DAILY USE",
  },
  {
    index: "02",
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "REST APIs", "Better Auth", "JWT / OAuth", "Zod"],
    experienceTier: "PRIMARY · CORE",
  },
  {
    index: "03",
    title: "Database & Storage",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Drizzle ORM",
      "Supabase",
      "Neon",
    ],
    experienceTier: "CORE · PRODUCTION",
  },
  {
    index: "04",
    title: "Deployment & Tools",
    skills: ["Git & GitHub", "Docker", "Vercel", "Postman", "Figma"],
    experienceTier: "TOOLING · WORKFLOW",
  },
];

export const EXPERIENCE_HEADER: SectionHeadingMeta = {
  eyebrow: "04 / EXPERIENCE & EDUCATION",
  title: "Experience & Education",
  description:
    "Internship experience, independent full-stack development, and academic background.",
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "MAR 2026 – PRESENT",
    title: "Full-Stack Developer (Independent Projects)",
    organization: "Self-Directed",
    summary:
      "Developing independent full-stack projects end-to-end—from UI design and relational database modeling to backend APIs, role-based access control, and cloud deployment.",
    location: "REMOTE ",
    status: "current",
  },
  {
    period: "NOV 2025 – FEB 2026",
    title: "Frontend Developer Intern",
    organization: "Bangkok Web Solution Co., Ltd.",
    summary:
      "Contributed to UI design and frontend development for web applications, translating mockups into responsive interfaces and reusable components.",
    location: "BANGKOK · ONSITE",
    status: "past",
  },
  {
    period: "2022 — 2026",
    title: "B.Sc. Computer and Informatics for Management",
    organization: "Prince of Songkla University",
    summary:
      "Focused on web development, database systems, and UI/graphic design; built a full-stack graphic design commission platform covering client orders, workflow tracking, and admin management.",
    location: "EDUCATION",
    status: "education",
  },
];

export const ABOUT_CONTACT_CONTENT: AboutContactContent = {
  header: {
    eyebrow: "05 / ABOUT & CONTACT",
    title: "Let’s Build Together",
  },
  headerActions: {
    cv: {
      label: "View CV",
      href: "/cv",
    },
    resume: {
      label: "Resume",
      href: "/resume.pdf",
      download: true,
    },
  },
  portrait: {
    src: "/images/engineer_portrait.jpg",
    alt: "Black and white studio portrait of Krit Srisai",
  },
  bioLead:
    "I approach full-stack development with a focus on clean user interfaces, maintainable type-safe code, and reliable backend systems that solve real-world problems.",
  bioSecondary:
    "Previously a Frontend Developer Intern at Bangkok Web Solution Co., Ltd., and a graduate in Computer and Informatics for Management from Prince of Songkla University.",
  directChannelsHeading: "DIRECT CHANNELS",
  email: "safwansalaeh.work@gmail.com",
  copyEmailLabel: "COPY EMAIL",
  copiedEmailLabel: "COPIED",
  externalChannels: [
    { label: "GitHub", href: "https://github.com/safwan-slh" },
    { label: "LinkedIn", href: "https://linkedin.com/in/safwansalaeh/" },
  ],
  form: {
    title: "Send an Inquiry",
    responseSla: "RESPONSE < 24H",
    nameLabel: "Name / Company",
    namePlaceholder: "Your name or company",
    emailLabel: "Work Email",
    emailPlaceholder: "name@company.com",
    messageLabel: "Role or Project Scope",
    messagePlaceholder:
      "Hiring for Full-Stack Developer (Next.js / TypeScript)...",
    submitLabel: "Send Inquiry",
    sendingLabel: "Sending...",
    feedbackMessage: "INQUIRY LOGGED — THANK YOU",
    errorFallback: "DELIVERY FAILED — USE DIRECT EMAIL",
  },
};
