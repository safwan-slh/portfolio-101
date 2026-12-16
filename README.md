# SAFWAN.DEV — Neo-Swiss Fullstack Portfolio

A full-stack engineering portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**, combining International Typographic Style (Neo-Swiss) editorial restraint with interactive architectural grid mechanics.

> Design tokens, typography scale, grid geometry, and component specs are documented in [`DESIGN.md`](./DESIGN.md).

---

## Highlights

- **Neo-Swiss Architectural Grid:** 4-column `1px` vertical hairline guides aligned across mobile, tablet, and desktop with `+` seam registration crosshairs, 4-corner L-brackets, concentric dashed orbit rings, and a dual-theme `24px` drafting dot canvas.
- **Responsive Dual Navigation:**
  - **Desktop (`lg+`):** Fixed curved-arc SVG scroll-spy rail (`01`–`05`) with radial protractor tick marks, dynamic `stroke-dashoffset` scroll progress, symmetric 5-slot sliding window, top-left quick links, and bottom-left scroll telemetry (`↑ TOP · XX%`).
  - **Mobile & Tablet (`< lg`):** 2-tier sticky header with GPU-composited (`-translate-y-11`) top-row auto-hide on scroll down, distance-faded `01`–`05` anchors, active section indicator, and linear scroll progress bar.
- **Projects Showcase & Archive (`/projects`):** Curated 2×2 featured grid on `/` paired with a dedicated `/projects` archive supporting category filtering (`ALL`, `BACKEND`, `FULL STACK`, `TOOLING`, `INFRA`), `GRID` / `INDEX` layout switching, and an accessible `CaseStudyModal` with optional `16:9` previews and keyboard navigation (`←` / `→` / `Esc`).
- **System-Aware Dual Theme:** Defaults to OS `prefers-color-scheme` with zero-FOUC hydration, manual Light/Dark toggling via `useSyncExternalStore`, and cross-tab `localStorage` persistence.
- **Zero-Asset Tactile Micro-Audio:** Pure Web Audio API synthesizer (`src/lib/sound.ts`) for subtle mechanical clicks (`11–22ms`) with a persistent `SFX` / `MUTE` toggle and automatic `prefers-reduced-motion` respect.
- **Motion & Accessibility:** Pure-CSS staggered Hero entrance, once-only `IntersectionObserver` scroll-reveal (`Reveal`), `focus-within` framing, and full reduced-motion fallbacks.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript (strict mode) |
| **UI & Styling** | React 19, Tailwind CSS v4 (`@theme inline`, class-based dark mode) |
| **Typography** | `Afacad Flux`, `Instrument Sans`, `Spline Sans Mono` via `next/font/google` |
| **Icons** | `lucide-react` |
| **Audio** | Native Web Audio API (zero audio asset payload) |

---

## Routes & Endpoints

| Route | Type | Description |
| :--- | :--- | :--- |
| `/` | Static | Main 5-section portfolio (`01 Hero`, `02 Projects`, `03 Stack`, `04 Experience`, `05 About & Contact`) |
| `/projects` | Static | Filterable engineering archive with `GRID` and `INDEX` views + `CaseStudyModal` |
| `/cv` | Static | Print-ready Curriculum Vitae sheet with `COPY EMAIL`, `PRINT`, and `PDF` download |
| `POST /api/contact` | Dynamic | Contact inquiry endpoint with Resend delivery, validation, rate limiting, and honeypot protection |

---

## Project Structure

```text
├── DESIGN.md                       # Full design system & component specification
├── public/
│   └── images/
│       ├── engineer_portrait.jpg   # Editorial portrait
│       └── projects/               # Optional 16:9 case study previews / diagrams
└── src/
    ├── app/
    │   ├── api/contact/route.ts    # Inquiry validation & email hook
    │   ├── projects/page.tsx       # Projects archive route
    │   ├── globals.css             # Color/type/spacing tokens & animations
    │   ├── layout.tsx              # Google Fonts & zero-FOUC theme init script
    │   └── page.tsx                # Portfolio home page
    ├── components/
    │   ├── layout/                 # CurvedArcNav, MobileStickyHeader, ThemeToggle, SoundToggle, Shell
    │   ├── sections/               # Hero, Projects, CaseStudyModal, Archive, Skills, Experience, AboutContact
    │   └── ui/                     # Button, CornerBrackets, CrosshairMarker, Reveal, SectionHeader, TechBadge
    ├── data/
    │   ├── portfolio.ts            # All static copy, links, projects, skills, and timeline entries
    │   └── types.ts                # Shared TypeScript interfaces
    └── lib/
        └── sound.ts                # Web Audio API tactile micro-sound engine
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server (http://localhost:3000)
npm run dev
```

### Verification Scripts

```bash
npx tsc --noEmit   # TypeScript type-check
npm run lint       # ESLint (Next.js core-web-vitals + TypeScript)
npm run build      # Production static & route build
npm run start      # Serve production build locally
```

---

## Customization

1. **Content & Data:** Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to update bio copy, navigation links, skills, experience timeline, and projects. Set `featured: true` on up to 4 projects for the home grid; additional projects automatically appear on `/projects`.
2. **Project Previews (Optional):** Place screenshots or architecture diagrams in `public/images/projects/` and attach a `preview: { src, alt, caption }` object to any project in `src/data/portfolio.ts`.
3. **CV / Resume Downloads:** Place downloadable PDF files at `public/cv.pdf` and `public/resume.pdf` (or adjust paths in `src/data/portfolio.ts`).
4. **Live Email Delivery (Resend):** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Without a custom domain, [`src/app/api/contact/route.ts`](./src/app/api/contact/route.ts) sends via `onboarding@resend.dev` with `reply_to` set to the sender's email; once you verify a custom domain in Resend, optionally set `CONTACT_FROM_EMAIL`.

---

## License

Personal portfolio project. Feel free to inspect the architecture and implementation details.
