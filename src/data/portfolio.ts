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
  headlineLines: ["ARCHITECTING RESILIENT", "FULL-STACK SYSTEMS."],
  brandPrefix: "SAFWAN//DEV",
  introText:
    " is a full-stack engineering practice built around resilient distributed APIs, type-safe interfaces, and production-grade web architecture across desktop and cloud.",
  primaryCta: {
    label: "Explore Selected Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact & CV",
    href: "#about",
  },
  roleLine:
    "ROLE // Full Stack Architecture, Type-Safe APIs, Distributed Backends, UI Systems",
  engineerLine: "ENGINEER // SAFWAN SALAEH · 1+ Yrs Experience",
  yearTag: "YEAR // 2026",
  uptimeTag: "UPTIME // 99.98%",
};

export const PROJECTS_HEADER: SectionHeadingMeta = {
  eyebrow: "02 / FEATURED PROJECTS",
  title: "Selected Engineering Work",
  description:
    "Four production systems spanning distributed event pipelines, edge observability, developer tooling, and financial settlement.",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "chronos",
    eyebrow: "01 / DISTRIBUTED LEDGER",
    category: "BACKEND",
    featured: true,
    year: "2026",
    title: "Chronos Event Ledger",
    summary:
      "Fault-tolerant event sourcing and audit-log pipeline built with Go, Apache Kafka, and partitioned PostgreSQL. Sustains 48,000 events/sec at 11ms p95 write latency.",
    role: "ROLE // Lead Backend & Systems Architect",
    metric: "48K EVT/S · 11MS P95",
    actionLabel: "ARCHITECTURE",
    stack: ["Go", "Kafka", "PostgreSQL", "React"],
    problem:
      "High-volume financial audit trails suffered from write-lock contention and out-of-order replay under burst traffic above 15,000 events/sec.",
    architecture:
      "Designed an append-only Go ingestion cluster partitioned by tenant key over Apache Kafka, writing into monthly range-partitioned PostgreSQL tables with deterministic idempotency keys and a React inspection console.",
    outcome:
      "Sustained 48,000 events/sec at 11ms p95 write latency with zero duplicate ledger entries and 3.4x faster compliance audit queries.",
    repoUrl: "https://github.com",
    preview: {
      src: "/images/projects/chronos-architecture.svg",
      alt: "Chronos Event Ledger system topology showing Go ingestion cluster, Apache Kafka partitions, partitioned PostgreSQL ledger, and React console",
      caption: "FIG 01 // APPEND-ONLY EVENT INGESTION & AUDIT TOPOLOGY",
    },
  },
  {
    id: "kinetix",
    eyebrow: "02 / EDGE OBSERVABILITY",
    category: "FULL STACK",
    featured: true,
    year: "2025",
    title: "Kinetix Edge Profiler",
    summary:
      "Real-time WebAssembly telemetry dashboard for inspecting serverless worker cold starts, flamegraphs, and heap allocations with sub-4ms instrumentation overhead.",
    role: "ROLE // Full Stack & Runtime Engineer",
    metric: "<4MS OVERHEAD",
    actionLabel: "LIVE DEMO",
    stack: ["Rust", "Next.js", "TypeScript", "ClickHouse"],
    problem:
      "Serverless edge workers lacked lightweight flamegraph and heap telemetry without adding noticeable cold-start or request latency.",
    architecture:
      "Built a Rust-to-WebAssembly sampling agent streaming compact binary frames into ClickHouse, paired with a Next.js + TypeScript canvas flamegraph explorer.",
    outcome:
      "Reduced instrumentation overhead to under 4ms per invocation and helped product teams cut p99 cold-start duration by 38%.",
    repoUrl: "https://github.com",
  },
  {
    id: "aether",
    eyebrow: "03 / DEVELOPER TOOLING",
    category: "TOOLING",
    featured: true,
    year: "2025",
    title: "Aether Schema Studio",
    summary:
      "Zero-downtime SQL & GraphQL schema migration engine with automated AST diffing, lock-safety checks, and interactive ER graph inspection.",
    role: "ROLE // Creator & Core Maintainer",
    metric: "1.2K GITHUB STARS",
    actionLabel: "REPOSITORY",
    stack: ["TypeScript", "Node.js", "GraphQL", "Docker"],
    problem:
      "Coordinating SQL and GraphQL schema changes across microservice squads frequently caused breaking deploys and table-locking migrations.",
    architecture:
      "Created a TypeScript/Node.js AST diffing engine that validates backward compatibility, flags unsafe locks in CI, and renders interactive ER dependency graphs inside Dockerized previews.",
    outcome:
      "Adopted by 1.2k+ developers on GitHub and eliminated schema-related production rollbacks across four internal engineering teams.",
    repoUrl: "https://github.com",
  },
  {
    id: "vektor",
    eyebrow: "04 / FINTECH INFRASTRUCTURE",
    category: "BACKEND",
    featured: true,
    year: "2024",
    title: "Vektor Settlement API",
    summary:
      "Idempotent multi-currency payment orchestration gateway with distributed Redis locking, webhook replay queues, and real-time reconciliation.",
    role: "ROLE // Senior Full Stack Engineer",
    metric: "$14M+ MONTHLY VOL",
    actionLabel: "CASE STUDY",
    stack: ["Python", "FastAPI", "Redis", "Terraform"],
    problem:
      "Multi-currency payouts across regional payment rails faced partial failures, stale webhook states, and manual end-of-day reconciliation.",
    architecture:
      "Implemented an idempotent FastAPI orchestration gateway backed by distributed Redis locks, exponential-backoff webhook replay queues, and Terraform-managed multi-AZ workers.",
    outcome:
      "Processed $14M+ in monthly settlement volume at 99.98% uptime while reducing manual reconciliation time from 4 hours to under 5 minutes.",
    repoUrl: "https://github.com",
  },
  {
    id: "pulse",
    eyebrow: "05 / REALTIME COLLABORATION",
    category: "FULL STACK",
    featured: false,
    year: "2024",
    title: "Pulse CRDT Workspace",
    summary:
      "Offline-first collaborative technical whiteboard and spec editor powered by Yjs CRDTs, WebSockets, and optimistic local IndexedDB persistence.",
    role: "ROLE // Full Stack Engineer",
    metric: "18MS SYNC P95",
    actionLabel: "CASE STUDY",
    stack: ["TypeScript", "Next.js", "WebSockets", "Redis"],
    problem:
      "Distributed engineering teams editing live architecture specs experienced frequent overwrite conflicts and stalled sessions on flaky connections.",
    architecture:
      "Built a WebSocket relay backed by Redis Pub/Sub and Yjs state vectors, pairing instant IndexedDB local writes with compact binary delta merges on reconnect.",
    outcome:
      "Achieved 18ms p95 multi-user cursor and document sync with zero lost edits across offline reconnects.",
    repoUrl: "https://github.com",
  },
  {
    id: "strata",
    eyebrow: "06 / CLOUD INFRASTRUCTURE",
    category: "INFRA",
    featured: false,
    year: "2023",
    title: "Strata Preview Orchestrator",
    summary:
      "Ephemeral pull-request preview environment controller provisioning isolated Docker + Postgres sandboxes with automatic TTL teardown.",
    role: "ROLE // Platform & DevOps Engineer",
    metric: "65% LOWER CI COST",
    actionLabel: "ARCHITECTURE",
    stack: ["Go", "Docker", "Kubernetes", "Terraform"],
    problem:
      "Shared staging environments bottlenecked QA across squads and left idle cloud databases running overnight.",
    architecture:
      "Authored a Go Kubernetes operator triggered by GitHub webhooks that clones seeded PostgreSQL snapshots per PR and reaps idle namespaces after 2 hours.",
    outcome:
      "Cut preview spin-up time to 42 seconds and reduced monthly non-production cloud spend by 65%.",
    repoUrl: "https://github.com",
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
    skills: ["TypeScript", "React 19", "Next.js", "Tailwind CSS", "WebAssembly"],
    experienceTier: "PRIMARY · 5 YRS",
  },
  {
    index: "02",
    title: "Backend & APIs",
    skills: ["Node.js", "Go", "Python (FastAPI)", "GraphQL", "gRPC"],
    experienceTier: "PRIMARY · 5 YRS",
  },
  {
    index: "03",
    title: "Data & Messaging",
    skills: [
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "ClickHouse",
      "Prisma ORM",
    ],
    experienceTier: "PRODUCTION · 4 YRS",
  },
  {
    index: "04",
    title: "Cloud & Observability",
    skills: ["Docker", "Kubernetes", "Terraform", "AWS", "OpenTelemetry"],
    experienceTier: "INFRA · 4 YRS",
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
