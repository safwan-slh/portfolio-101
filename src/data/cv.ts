import { ABOUT_CONTACT_CONTENT, SITE_META } from "./portfolio";
import type { CvContent } from "./types";

export const CV_CONTENT: CvContent = {
  editionLabel: "CURRICULUM VITAE // EDITION 2026",
  availabilityLine: "OPEN TO FULL-TIME ROLES · BANGKOK, TH (HYBRID / REMOTE)",
  fullName: "SAFWAN SALAEH",
  roleHeadline: "Full Stack Software Engineer · 1+ Years Production Experience",
  summary:
    "Full-stack architect specializing in fault-tolerant event pipelines, type-safe TypeScript and Go APIs, and deterministic web interfaces. Focused on measurable reliability, low-latency data systems, and maintainable engineering standards.",
  email: ABOUT_CONTACT_CONTENT.email,
  pdfHref: SITE_META.cvDownloadHref,
  portrait: {
    src: ABOUT_CONTACT_CONTENT.portrait.src,
    alt: "Portrait of Safwan Salaeh",
  },
  links: ABOUT_CONTACT_CONTENT.externalChannels,
  experienceSpan: "2021 — PRESENT",
  experience: [
    {
      period: "2023 — PRESENT",
      role: "Senior Full Stack Engineer",
      companyAndLocation: "FinCore Asia · Bangkok (Hybrid)",
      isCurrent: true,
      bullets: [
        "Architected multi-currency settlement gateway and idempotent payout pipelines processing $14M+ monthly volume at 99.98% uptime.",
        "Built Chronos append-only event ledger in Go, Apache Kafka, and partitioned PostgreSQL sustaining 48,000 events/sec at 11ms p95 write latency.",
        "Automated end-of-day ledger reconciliation and webhook replay queues, cutting manual operations time from 4 hours to under 5 minutes.",
      ],
    },
    {
      period: "2021 — 2023",
      role: "Platform Lead & Full Stack Engineer",
      companyAndLocation: "Northstar Labs · Bangkok (Onsite)",
      bullets: [
        "Led platform architecture and shared React + TypeScript design-system infrastructure across four product engineering squads.",
        "Created Aether Schema Studio for automated SQL & GraphQL AST diffing in CI, eliminating schema-related production rollbacks.",
        "Cut serverless cold-start p99 latency by 38% via Rust-to-WASM edge profiling and ClickHouse telemetry dashboards.",
      ],
    },
  ],
  stackGroups: [
    {
      label: "LANGUAGES & FRONTEND",
      items:
        "TypeScript, Go, Python, Rust, React 19, Next.js, Tailwind CSS, WebAssembly",
    },
    {
      label: "BACKEND, DATA & INFRA",
      items:
        "Node.js, FastAPI, GraphQL, gRPC, PostgreSQL, Redis, Kafka, ClickHouse, Docker, Kubernetes, Terraform, AWS",
    },
  ],
  education: {
    degree: "B.Eng. Computer Engineering",
    institutionAndPeriod: "Chulalongkorn University · 2017 — 2021",
    languages: "Languages: Thai (Native), English (Full Professional Proficiency)",
  },
};
