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
  engineerLine: "ENGINEER // SAFWAN SALAEH · 1+ Yrs Experience",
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
  eyebrow: "04 / CAREER HISTORY",
  title: "Experience Timeline",
  description:
    "Production engineering roles, architectural ownership, and measurable delivery across 5+ years.",
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "2023 — PRESENT",
    title: "Senior Full Stack Engineer",
    organization: "FinCore Asia",
    summary:
      "Led multi-currency settlement APIs and real-time ledger pipelines in Go, TypeScript, and PostgreSQL (99.98% uptime, 11ms p95 write latency).",
    location: "BANGKOK · HYBRID",
    status: "current",
  },
  {
    period: "2021 — 2023",
    title: "Platform Lead & Full Stack Engineer",
    organization: "Northstar Labs",
    summary:
      "Architected event-driven Kafka services, GraphQL schema tooling, and shared React design-system infrastructure across four product squads.",
    location: "BANGKOK · ONSITE",
    status: "past",
  },
  {
    period: "2017 — 2021",
    title: "B.Eng. Computer Engineering",
    organization: "Chulalongkorn University",
    summary:
      "Focused on distributed systems and compiler tooling; senior thesis on deterministic state-machine replication.",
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
    "I approach full-stack engineering with architectural discipline: clear boundaries, measurable latency budgets, and interfaces that respect the user’s attention.",
  bioSecondary:
    "Previously Senior Full Stack Engineer at FinCore Asia and Platform Lead at Northstar Labs. B.Eng. in Computer Engineering, Chulalongkorn University.",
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
    namePlaceholder: "Alex Chen — Acme Engineering",
    emailLabel: "Work Email",
    emailPlaceholder: "alex@acme.dev",
    messageLabel: "Role or Project Scope",
    messagePlaceholder:
      "Hiring for Senior Full Stack Engineer (TypeScript / Go)...",
    submitLabel: "Send Inquiry",
    sendingLabel: "Sending...",
    feedbackMessage: "INQUIRY LOGGED — THANK YOU",
    errorFallback: "DELIVERY FAILED — USE DIRECT EMAIL",
  },
};
