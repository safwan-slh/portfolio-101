# Design Specification — Neo-Swiss Fullstack Portfolio

> **Source:** Stitch Project `Neo-Swiss Fullstack Portfolio` (`projects/12259825660769908690`)
> **Inspected Assets:**
> - **Design System:** `Neo-Swiss Dev Portfolio — Design System` (`assets/canvas_node_node_8036487523917769285`)
> - **Screen 1 (Desktop, 1280×3661):** `Full Stack Developer Portfolio` (`node_11018060342545398033`)
> - **Screen 2 (Desktop, 1280×1477):** `Curriculum Vitae — Krit Srisai` (`node_16720261966345698823`)
> - **Screen 3 (Mobile, 390×6167):** `Full Stack Portfolio (Mobile)` (`node_12488754034172346484`) — *same responsive document as Screen 1 rendered at mobile viewport*

---

## Design Philosophy & Direction

The **Neo-Swiss Fullstack Portfolio** pairs the mathematical discipline of International Typographic Style with modern technical minimalism and editorial monochrome contrast. Content sits on an architectural grid delineated by `1px` hairlines, `+` crosshair registration markers, 4-corner L-brackets, and dashed geometric orbit rings.

- **Tone & Voice:** Direct, technical, understated. Focus on architecture, latency, throughput, and production outcomes. Avoid marketing buzzwords.
- **Theme Support:** Defaults to the user's OS preference (`prefers-color-scheme: dark`) on first visit with zero-FOUC hydration, and supports manual class-based Light/Dark toggling (`class="dark"` on `<html>`, persisted in `localStorage` under `krit-theme`) across all pages and tabs.

---

## 1. Color Palette

The palette is strictly monochrome with semantic error tokens. Depth and hierarchy come from tonal surface stepping and `1px` hairline borders rather than drop shadows.

### Core Semantic Roles (Quick Reference)

| Role | Usage | Light Mode | Dark Mode |
| :--- | :--- | :--- | :--- |
| **Background / Surface** | Primary page canvas | `#FDF8F8` | `#141313` |
| **Surface Container Low** | Project cards, form container, portrait frame, CTA base, subtle hover | `#F7F3F2` | `#1C1B1B` |
| **Surface Container** | Tech stack pills / badges | `#F1EDEC` | `#201F1F` |
| **Primary / Accent Ink** | High-contrast focal ink, active dots, inverted button hover, text selection | `#000000` | `#C8C6C5` |
| **On Primary** | Text/icons placed on Primary fills | `#FFFFFF` | `#313030` |
| **Foreground (`on-surface`)** | Headings, primary copy, active nav numbers & labels | `#1C1B1B` | `#E5E2E1` |
| **Muted Text (`on-surface-variant`)** | Descriptions, eyebrows, metadata, inactive mobile nav, footer text | `#444748` | `#C4C7C7` |
| **Hairline Border (`outline-variant`)** | Grid guides, section dividers, card borders, input borders, arc track | `#C4C7C7` | `#444748` |
| **Strong Border (`outline`)** | Corner brackets, crosshairs (`+`), arc scroll progress stroke, modal border, inactive desktop nav numbers | `#747878` | `#8E9192` |
| **Inverse Surface** | Hover fill for Direct Channel link rows & interactive cards | `#313030` | `#E5E2E1` |
| **Inverse On-Surface** | Text/icons on Inverse Surface hover | `#F4F0EF` | `#313030` |

### Complete Design System Token Matrix

| Token | Light Mode | Dark Mode | Role / Notes |
| :--- | :--- | :--- | :--- |
| `primary` | `#000000` | `#C8C6C5` | Primary ink, active indicator dots, hover fill inversions |
| `on-primary` | `#FFFFFF` | `#313030` | Foreground on primary surfaces |
| `primary-container` | `#1C1B1B` | `#141414` | High-contrast container |
| `on-primary-container` | `#858383` | `#807E7E` | Muted text inside primary container |
| `secondary` | `#5F5E5E` | `#C9C6C5` | Secondary interactive emphasis |
| `on-secondary` | `#FFFFFF` | `#313030` | Foreground on secondary |
| `secondary-container` | `#E5E2E1` | `#474646` | Disabled button fill / secondary container |
| `on-secondary-container` | `#656464` | `#B7B4B4` | Disabled button label |
| `tertiary` | `#000000` | `#CAC6C4` | Tertiary ink |
| `on-tertiary` | `#FFFFFF` | `#32302F` | Foreground on tertiary |
| `tertiary-container` | `#1C1B1A` | `#151413` | Tertiary container |
| `on-tertiary-container` | `#868381` | `#817E7C` | Foreground on tertiary container |
| `error` | `#BA1A1A` | `#FFB4AB` | Validation / error text & border |
| `on-error` | `#FFFFFF` | `#690005` | Foreground on error |
| `error-container` | `#FFDAD6` | `#93000A` | Error banner background |
| `on-error-container` | `#93000A` | `#FFDAD6` | Text inside error container |
| `background` | `#FDF8F8` | `#141313` | Root background |
| `on-background` | `#1C1B1B` | `#E5E2E1` | Root text |
| `surface` | `#FDF8F8` | `#141313` | Default surface |
| `surface-dim` | `#DDD9D8` | `#141313` | Dimmed surface |
| `surface-bright` | `#FDF8F8` | `#3A3939` | Bright surface |
| `surface-container-lowest` | `#FFFFFF` | `#0E0E0E` | Lowest elevation tier (also dark modal scrim base) |
| `surface-container-low` | `#F7F3F2` | `#1C1B1B` | Cards, form panels, portrait matting, modal footer |
| `surface-container` | `#F1EDEC` | `#201F1F` | Project card tech badges |
| `surface-container-high` | `#EBE7E6` | `#2B2A2A` | Elevated neutral container |
| `surface-container-highest` | `#E5E2E1` | `#353434` | Highest neutral container |
| `on-surface` | `#1C1B1B` | `#E5E2E1` | Primary foreground text |
| `surface-variant` | `#E0E3E3` | `#444748` | Alternate neutral surface |
| `on-surface-variant` | `#444748` | `#C4C7C7` | Secondary / muted foreground text |
| `outline` | `#747878` | `#8E9192` | Structural brackets, crosshairs, scroll progress, modal border |
| `outline-variant` | `#C4C7C7` | `#444748` | Hairline dividers & grid lines |
| `inverse-surface` | `#313030` | `#E5E2E1` | Inverted hover rows / dark contrast panels |
| `inverse-on-surface` | `#F4F0EF` | `#313030` | Text on inverse surface |
| `inverse-primary` | `#C8C6C5` | `#5F5E5E` | Accent on inverse surface |

### Opacity Modifiers Used in Screens

- **Vertical Swiss Grid Guides:** Left boundary `outline-variant/45`; internal vertical guides `outline-variant/35`.
- **Dashed Orbit Rings:** Hero orbit `outline-variant/80`; About/Contact corner arc `outline-variant/75`.
- **Modal Scrim:** Light mode `#000000` at 60% (`bg-light-primary/60`); Dark mode `#0E0E0E` at 80% (`dark:bg-dark-surface-container-lowest/80`).

---

## 2. Typography

A three-family Swiss typographic hierarchy loaded from Google Fonts, paired with **Material Symbols Outlined** for crisp geometric directional and utility icons.

### Font Families

| Role | Font Family | Fallback | Loaded Weights | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Headline** | `Afacad Flux` | `sans-serif` | `500`, `600` | Hero `H1`, section `H2` headings, modal title, CV name |
| **Title / Body** | `Instrument Sans` | `sans-serif` | `400`, `500`, `600` | Card titles, role headings, section summaries, form inputs, CV bullets |
| **Label / Monospace** | `Spline Sans Mono` | `monospace` | `400`, `500`, `600` | Section indices (`01`–`05`), eyebrows, coordinates, tech tags, buttons, metrics, timestamps |
| **Icons** | `Material Symbols Outlined` | — | `100..700` (`FILL 0`) | `north_east`, `south_east`, `north`, `west`, `dark_mode`, `light_mode`, `close` |

### Type Scale & Hierarchy

| Token | Font Family | Size | Line Height | Weight | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Afacad Flux | `64px` | `68px` | `600` | `-1.5px` | Desktop Hero `H1`, Desktop CV Name `H1` (uppercase) |
| `display-lg-mobile` | Afacad Flux | `32px` | `36px` | `600` | `-0.75px` | Mobile Hero `H1`, Mobile CV Name `H1` (`< md`) |
| `display-md` | Afacad Flux | `48px` | `52px` | `600` | `-1px` | Desktop Section `H2` headings & Case Study Modal title |
| `display-md-mobile` | Afacad Flux | `28px` | `32px` | `600` | `-0.5px` | Mobile Section `H2` headings & Modal title (`< md`) |
| `headline-lg` | Afacad Flux | `36px` | `42px` | `500` | `-0.5px` | Secondary editorial display heading |
| `headline-lg-mobile` | Afacad Flux | `24px` | `30px` | `500` | `-0.25px` | Mobile secondary display heading |
| `headline-md` | Instrument Sans | `24px` | `30px` | `600` | `-0.25px` | Sub-section heading |
| `title-lg` | Instrument Sans | `20px` | `26px` | `600` | `-0.2px` | Project card `H3`, Contact form header, CV subtitle & job titles |
| `title-md` | Instrument Sans | `16px` | `22px` | `600` | `0px` | Skill category `H3`, Experience role `H3`, CV project & degree titles |
| `body-lg` | Instrument Sans | `16px` | `24px` | `400` | `0px` | About bio lead paragraph |
| `body-md` | Instrument Sans | `14px` | `22px` | `400` | `0px` | Card descriptions, section intros, form inputs, modal breakdown, CV bullets (*also paired with `Spline Sans Mono` for the Hero intro statement*) |
| `label-lg` | Instrument Sans / Mono | `14px` | `20px` | `500` | `0.1px` | Primary/Secondary CTA button labels (styled in uppercase `Spline Sans Mono` in Hero & Form submits) |
| `label-md` | Spline Sans Mono | `12px` | `16px` | `500` | `0.8px` | Section eyebrows (`01 / HERO`), metadata bar, skill pills, form labels, direct channels, mobile nav indices |
| `label-sm` | Spline Sans Mono | `11px` | `14px` | `400` | `0.6px` | Quick links (`CV`, `GITHUB`, `LINKEDIN`), project stack pills, compact bracket controls, modal row labels, footer copy |
| `mono-lg` | Spline Sans Mono | `28px` | `32px` | `600` | `-0.5px` | Desktop left-rail curved-arc section numbers (`01`–`05`) |
| `mono-sm` | Spline Sans Mono | `12px` | `18px` | `400` | `0.4px` | Hero metadata (`ROLE //`, `ENGINEER //`, `YEAR //`, `UPTIME //`), project years & metrics, timeline locations |

### Typographic Conventions

- **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` (`tabular-nums`) to all section numbers (`01`–`05`), years (`2021 — 2023`, `©2026`), scroll percentage (`00%`), and metrics (`48K EVT/S · 11MS P95`, `99.98%`).
- **Casing:** Uppercase monospace for eyebrows, indices, metadata tags, status indicators, and compact UI controls. Sentence case for project descriptions, bios, and case study narratives. Uppercase display for Hero `H1` and CV `H1`; title case for Section `H2` headings.
- **Line Wrapping & Rendering:** `antialiased` globally; `text-balance` on display headings; `text-pretty` on body paragraphs.

---

## 3. Layout & Grid System

### Spacing Scale (`8px` Base Unit, `4px` Half-Step)

| Token | Value | Primary Usage |
| :--- | :--- | :--- |
| `gutter-xs` | `4px` | Micro gaps between stacked labels/eyebrows, badge padding-y, portrait frame matting, compact control padding-y |
| `gutter-sm` | `8px` | Inline icon-to-text gaps, badge padding-x, compact bracket control padding-x, input vertical padding |
| `gutter-md` | `16px` | Card internal gaps, form field spacing, mobile header padding, row/column gaps in tight grids, modal body padding |
| `gutter-lg` | `24px` | Card internal padding (`24px`), 2×2 project grid gap, mobile section horizontal padding, fixed left-rail inset (`top-gutter-lg`, `left-gutter-lg`) |
| `gutter-xl` | `32px` | Desktop section horizontal padding (`px-gutter-xl`), hero vertical stack gaps, 2-column split padding, section header bottom spacing |
| `page-margin` | `32px` | Standard desktop page margin |
| `section` | `64px` | Vertical section rhythm (`py-section`: `64px` top and bottom) and CV main vertical section gap (`gap-section`) |

### Border Radius Scale

Sharp architectural geometry throughout; pills are avoided for tags and buttons.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `none` | `0px` | Editorial portrait image (`rounded-none`) |
| `sm` / `DEFAULT` | `2px` | Buttons (`Button`), Direct Channel rows, project cards, tech stack badges, contact form container & inputs, modal panel, portrait frame |
| `md` | `4px` | Available in token scale (unused in current screens) |
| `full` | `9999px` | Strictly reserved for status dots (`w-2 h-2`), nav indicator dots, timeline nodes, target reticle, and dashed orbit rings |

### Page Grid Architectures

#### A. Portfolio Page (`/`)
- **Desktop (`lg` ≥ `1024px`, designed at `1280px`):**
  - **Left Rail (Fixed Chrome, `176px` clearance via `lg:pl-44` on `<main>`):**
    - Top-left (`left: 24px`, `top: 24px`): Vertical stack of quick links (`CV ↗`, `GITHUB ↗`, `LINKEDIN ↗`).
    - Center-left (`left: 0`, `top: 50%`, `w-56 h-[460px]`): Curved-arc SVG rail with sliding numbered nav (`01`–`05`).
    - Bottom-left (`left: 24px`, `bottom: 24px`): Back-to-top + scroll progress telemetry button (`↑ TOP · 00%`).
  - **Main Content Column (`w-full lg:pl-44`):**
    - **Background Vertical Swiss Grid Guides:** 4 equal columns (`lg:grid-cols-4`, `inset-y-0 left-44 right-0`, `pointer-events-none`) with `1px` vertical hairlines (`outline-variant/45` on left seam, `outline-variant/35` on internal divisions).
    - **Top Swiss Metadata Bar (`md:grid grid-cols-3`):** Full-width `1px` bottom hairline with status indicator (left), edition label (center), theme toggle + copyright (right).
    - **Section Inner Grids:**
      - **Hero (`01`):** Centered `max-w-4xl` (`896px`) container; lower intro split into `md:grid-cols-2` with a `1px` vertical center divider.
      - **Featured Projects (`02`):** `grid-cols-1 md:grid-cols-2` with `24px` (`gap-gutter-lg`) gap and equal-height stretched cards (`items-stretch h-full`).
      - **Skills Matrix (`03`):** 12-column hairline rows (`lg:grid-cols-12`): `col-span-3` (index + category) / `col-span-6` (flex-wrap badges) / `col-span-3` (right-aligned tenure).
      - **Experience Timeline (`04`):** 12-column hairline rows (`lg:grid-cols-12`): `col-span-3` (node dot + date range) / `col-span-6` (title, org, summary) / `col-span-3` (right-aligned location/tag).
      - **About & Contact (`05`):** `lg:grid-cols-12` split (`col-span-6` left bio + portrait `sm:grid-cols-12` [5/7 split] + Direct Channels; `col-span-6` right Contact Form).
- **Mobile (`< 1024px`, designed at `390px`):**
  - Left fixed rail, quick links, desktop metadata bar, vertical 4-col guides, and left-seam crosshairs are hidden.
  - Replaced by a **sticky top header** (`lg:hidden sticky top-0 z-30`) containing brand mark (`■ KRIT.DEV`), inline numeric section links (`01`–`05`), `1px` vertical divider, compact quick links (`CV`, `GH`, `LI`), compact bracketed theme toggle, and a `2px` (`h-0.5`) bottom scroll-progress bar.
  - All multi-column grids collapse cleanly to single-column stacks (`grid-cols-1`) with `24px` (`px-gutter-lg`) horizontal padding and `64px` (`py-section`) vertical padding.
  - A mobile-only `↑ TOP` bracket button appears in the footer.

#### B. Curriculum Vitae Page (`/cv`)
- **Contextual Sticky Header:** Full-width `1px` bottom border with left `← PORTFOLIO` bracket link, centered `CURRICULUM VITAE // EDITION 2026` label (hidden `< sm`), and right `COPY EMAIL` (hidden `< sm`) + Theme Toggle buttons.
- **Document Sheet (`max-w-5xl` / `1024px` centered):** Single centered editorial sheet (`px-gutter-lg md:px-gutter-xl py-section flex flex-col gap-section`), no left rail:
  - **Identity & Summary:** `md:grid-cols-12` (`col-span-9` details + `col-span-3` framed square portrait capped at `max-w-[200px]`).
  - **Work Experience:** `md:grid-cols-12` divided rows (`col-span-4` date/role/org + `col-span-8` bullet points).
  - **Selected Systems Summary:** `md:grid-cols-2` compact metric cards (`gap-gutter-md`).
  - **Core Stack & Education:** `md:grid-cols-12` (`col-span-7` 2-col stack breakdown + `col-span-5` education & languages).

### Hairline Dividers & Intersection Alignment
- Every horizontal section boundary uses `1px solid` (`border-b border-light-outline-variant dark:border-dark-outline-variant`).
- On desktop (`lg+`), every horizontal section boundary carries a `15×15px` SVG `+` crosshair centered exactly on the left grid seam (`-left-2 -bottom-2`).
- Matrix and timeline tables use a top `1px` border plus `divide-y` (`1px`) between rows—never outer vertical side borders.
- Inline metadata groups use `1px × 12px` (`w-px h-3`) vertical hairline separators.

---

## 4. Visual Effects, Motifs & Interaction States

### Strict Exclusions (Flat Architectural Discipline)
- **Grain / Noise Textures:** **None.** Surfaces are completely clean, flat solid hex tones.
- **Blurs / Glassmorphism:** **Forbidden.** Zero `backdrop-blur`, zero `filter: blur()`. Even the Case Study modal scrim uses a flat translucent fill (`bg-light-primary/60` / `dark:bg-dark-surface-container-lowest/80`) without blur.
- **Drop Shadows:** **None** on cards, headers, buttons, or panels. The sole subtle elevation exception in the inspected screens is `shadow-sm` on the Case Study Modal dialog panel (`#case-study-panel`), paired with a crisp `1px` `outline` border.

### Signature Architectural Visual Motifs
1. **4-Corner L-Shaped Registration Brackets (`CornerBrackets`):** Four absolutely positioned `<span>` corner marks (`border-t border-l`, `border-t border-r`, `border-b border-l`, `border-b border-r`):
   - **Hero headline frame (`align="inset"`):** `12×12px` (`w-3 h-3`), `outline` color, placed without an outer border.
   - **Interactive Buttons (`align="border"`):** Positioned flush over the button's `1px` `outline-variant` hairline border (`-top-px`, `-bottom-px`, `-left-px`, `-right-px`) so corner brackets align seamlessly without double-pixel thickness:
     - `primary` / `md` CTAs: `8×8px` (`w-2 h-2`), `primary` tone.
     - `secondary` (`md`) & `utility` (`sm`, `compact`, `icon`) controls: `6×6px` (`w-1.5 h-1.5`) or `8×8px` (`w-2 h-2`), `outline` tone tightening to `primary` on hover (`hoverPrimary`).
2. **Crosshair (`+`) Intersection Markers:** `15×15` viewBox SVG (`M7.5 0V15M0 7.5H15`, `stroke-width="1"`, `w-4 h-4`, `outline` color) placed at left grid seams and the center of the 2×2 project grid.
3. **Dashed Geometric Orbit Rings:**
   - Hero background: `480×480px` circle (`rounded-full border border-dashed border-light-outline-variant/80`), centered behind the headline (`hidden md:block`).
   - About/Contact section: `320×320px` circle (`w-80 h-80 rounded-full border border-dashed border-light-outline-variant/75`), anchored `-right-24 -bottom-24` clipped by `overflow-hidden`.
4. **Target Reticle:** `24×24px` circle (`w-6 h-6 border border-outline-variant bg-surface`) with a `6×6px` solid inner dot (`w-1.5 h-1.5 bg-outline`) straddling the Hero's central vertical hairline.
5. **Curved-Arc Scroll Navigation Track:** Left-rail SVG (`viewBox="0 0 192 460"`) featuring a static `1px` circular arc (`cx="-136" cy="230" r="230"`, `outline-variant`) overlaid with an animated `1.5px` scroll-progress arc (`M 0 44.52 A 230 230 0 0 1 0 415.48`, `outline`, `stroke-dashoffset` mapped `0% → 100%` across `~432px` path length).
6. **Monochrome Photography Treatment:** Editorial portrait (`engineer_portrait.jpg`) framed inside a `1px` `outline-variant` border with `4px` (`p-gutter-xs`) matting on `surface-container-low`. Sharp `0px` image corners (`rounded-none`) in Portfolio; `aspect-square object-cover grayscale` in CV.

### Motion Tokens

| Token | Duration | Delay | Timing Function | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `state-change` | `120ms` | `0ms` | `ease-out` | Button/row text & border transitions, bracket tightening, active press scale, directional icon nudges |
| `nav-track` | `240ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | Button & Direct Channel left-to-right hover fill sweep (`scale-x-0` → `scale-x-100`), active nav dot scale (`scale-75` ↔ `scale-125`), nav number color changes |
| `surface-enter` | `300ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | Curved-arc nav slot `translate3d` & `opacity` sliding window; Back-to-Top reveal (`translate-y-2 opacity-0` → `translate-y-0 opacity-100`) |

### Interactive States (Hover, Focus, Active, Selection)

- **Unified Button System (`src/components/ui/Button.tsx`):**
  - **Rest state:** Sharp `2px` (`rounded-sm`) frame combining a full `1px` `outline-variant` hairline border with border-aligned (`-inset-px`) `CornerBrackets` and uppercase `Spline Sans Mono` typography.
  - **`primary` variant** (*Hero primary CTA, Form Submit, Modal Repository*): Subtle vertical monochrome tonal gradient (`from-surface-container-lowest to-surface-container-low` in light / `dark:from-surface-container dark:to-surface-container-low` in dark) with `primary` corner brackets. Hover triggers a left-to-right `bg-primary` sweep (`scale-x-0` → `scale-x-100`, `240ms` `nav-track`), tightens border to `primary`, and inverts foreground to `on-primary`.
  - **`secondary` variant** (*Hero secondary CTA*): `bg-surface/90` with `outline` corner brackets. Hover sweeps `bg-surface-container-high/85` left-to-right and tightens both the hairline border and corner brackets to `primary`.
  - **`utility` variant** (*Theme Toggle, Back-to-Top, Modal Prev/Next/Close, Card Actions*): Compact `bg-surface/90` control with `sm` `outline` brackets; sweeps `bg-surface-container-low` by default or solid `bg-primary` when `invertOnHover` is enabled (*Card Actions, Modal Close*). Supports `muted` (`on-surface-variant` → `on-surface` on hover).
  - **Sizes:** `md` (`px-gutter-lg py-gutter-md`, `label-lg`), `compact` (`px-gutter-sm py-gutter-xs`, `label-md`), `sm` (`px-gutter-sm py-gutter-xs`, `label-sm`), `icon` (`p-1.5` square).
  - **Directional Icons & Active/Disabled States:** Trailing/leading Lucide icons nudge `2px` along their direction on hover (`ArrowUpRight`: `translate-x-0.5 -translate-y-0.5`, `ArrowDownRight`: `translate-x-0.5 translate-y-0.5`, `ArrowUp`: `-translate-y-0.5`, `ArrowLeft`/`ArrowRight`: `±translate-x-0.5`). Active press scales subtly (`active:scale-[0.985]`). Disabled state renders at `opacity-50` with `cursor-not-allowed`.
- **Project Cards:** Entire card is clickable (`cursor-pointer`) with subtle diagonal monochrome tonal gradient (`bg-linear-to-br`); hover darkens `1px` border from `outline-variant` → `primary` and subtly nudges the card's action arrow.
- **Direct Channel Rows (Email Copy / GitHub / LinkedIn):** Full-width `1px` bordered `rounded-sm` rows; hover sweeps `bg-inverse-surface` left-to-right (`240ms` `nav-track`), inverts text to `inverse-on-surface`, shifts border to `inverse-surface`, and nudges `ArrowUpRight`. Clicking Copy Email updates status label to `COPIED` for `2000ms`.
- **Quick Links & Inline Links:** Hover shifts `on-surface-variant` → `on-surface` and adds `underline underline-offset-4`.
- **Curved-Arc Navigation Items:**
  - Sliding window displays relative slots `-1`, `0` (active), `+1`, `+2` at fixed arc coordinates (`(68,122)`, `(88,214)`, `(68,306)`, `(20,382)`); items outside that window fade to `opacity-0` off the top/bottom of the arc.
  - Active slot (`0`): `primary` dot (`scale-125`), `on-surface` number, visible underlined uppercase section label.
  - Inactive slots: `outline-variant` dot (`scale-75`), `outline` number (transitions to `on-surface` on hover), label hidden until hover (`hidden group-hover:inline-block`).
- **Focus States:**
  - Interactive buttons/links: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`.
  - Form inputs & textarea: `focus:border-primary focus:ring-0` (crisp hairline focus without glow rings).
- **Text Selection:** `selection:bg-primary selection:text-on-primary`.

---

## 5. Pages, Sections & Reusable Components Breakdown

### Pages & Route Structure

#### Page 1: Portfolio Home (`/`)
*Covers both Desktop (`1280px`) and Mobile (`390px`) screens via responsive layout.*

1. **Persistent Navigation Chrome**
   - **Desktop Top-Left Quick Links:** `CV ↗` (links to `/cv`), `GITHUB ↗`, `LINKEDIN ↗`.
   - **Desktop Left-Rail Curved-Arc Nav:** SVG arc + scroll-progress stroke + 5 scroll-spy section slots (`01 Hero`, `02 Projects`, `03 Stack`, `04 Experience`, `05 Contact`).
   - **Desktop Bottom-Left Scroll Telemetry / Back-to-Top:** Appears after `scrollY > 40px`, displays `↑ TOP · XX%`.
   - **Mobile Sticky Header (`< lg`):** Brand square + `KRIT.DEV`, `01`–`05` anchors, `CV` / `GH` / `LI`, theme toggle, and bottom `2px` progress bar.
   - **Desktop Top Metadata Bar (`md+`):** Live availability dot + `OPEN TO FULL-TIME ROLES`, `PORTFOLIO — EDITION 04`, Theme Toggle (`DARK`/`LIGHT`), `©2026`.
2. **Section `01 / HERO` (`#hero`)**
   - Dashed `480px` orbit backdrop.
   - Eyebrow (`01 / HERO` — horizontal hairline — `BANGKOK, TH`).
   - Corner-bracketed uppercase `H1` (`ARCHITECTING RESILIENT FULL-STACK SYSTEMS.`).
   - 2-column lower split with center vertical hairline + target reticle:
     - Left: Monospace practice summary + Primary bracket CTA (`EXPLORE SELECTED WORK ↘`) + Secondary bracket CTA (`CONTACT & CV`).
     - Right: Technical telemetry metadata (`ROLE //`, `ENGINEER //`, hairline + reticle, `YEAR // 2026`, `UPTIME // 99.98%`).
3. **Section `02 / FEATURED PROJECTS` (`#projects`)**
   - Section header (`02 / FEATURED PROJECTS`, `Selected Engineering Work`, concise scope summary).
   - 2×2 equal-height grid with centered `+` crosshair containing 4 interactive project cards (`Chronos Event Ledger`, `Kinetix Edge Profiler`, `Aether Schema Studio`, `Vektor Settlement API`), each with category index, title, year, description, 4 stack badges, primary KPI metric, and bracketed action trigger (`ARCHITECTURE ↗`, `LIVE DEMO ↗`, `REPOSITORY ↗`, `CASE STUDY ↗`).
4. **Section `03 / SKILLS & TECH STACK` (`#skills`)**
   - Section header (`03 / SKILLS & TECH STACK`, `Technical Matrix`, summary).
   - 4 hairline-divided 12-column rows (`01 Frontend & Interface`, `02 Backend & APIs`, `03 Data & Messaging`, `04 Cloud & Observability`), each displaying index, category title, wrapped mono skill tags, and right-aligned experience tier (`PRIMARY · 5 YRS`, etc.).
5. **Section `04 / CAREER HISTORY` (`#experience`)**
   - Section header (`04 / CAREER HISTORY`, `Experience Timeline`, summary).
   - 3 hairline-divided 12-column rows (`2023 — PRESENT` Senior Full Stack Engineer · FinCore Asia; `2021 — 2023` Platform Lead & Full Stack Engineer · Northstar Labs; `2017 — 2021` B.Eng. Computer Engineering · Chulalongkorn University).
   - Progressive node dot states: solid `primary` (current), solid `outline` (past role), hollow `1px` `outline` ring (education).
6. **Section `05 / ABOUT & CONTACT` (`#about`)**
   - Bottom-right dashed geometric circle accent (`320px`).
   - Section header (`05 / ABOUT & CONTACT`, `Let's Build Together`).
   - 12-column split:
     - Left (`6 cols`): Framed monochrome studio portrait + 2-paragraph bio (`5/7` sub-grid) + `DIRECT CHANNELS` interactive stacked rows (Copy Email `krit@srisai.dev`, GitHub `↗`, LinkedIn `↗`).
     - Right (`6 cols`): `Send an Inquiry` card (`RESPONSE < 24H`) with Name/Company, Work Email, Role or Project Scope textarea, corner-bracketed submit button (`SEND INQUIRY ↗`), and inline confirmation status (`INQUIRY LOGGED — THANK YOU`).
7. **Footer**
   - Top `1px` hairline; 3-part bar: `ALL RIGHTS RESERVED`, `KRIT SRISAI — FULL STACK PORTFOLIO`, mobile-only `↑ TOP` bracket button + `©2026`.
8. **Interactive Overlay: Project Case Study Modal**
   - Triggered by clicking any Project Card or its footer action button; dismissible via `CLOSE [ESC]` button, scrim click, or `Escape` key; locks body scroll while open.
   - Structure: Top bar (eyebrow + year + close button), Header (title + role + metric), 3-row hairline breakdown (`01 / PROBLEM`, `02 / ARCHITECTURE`, `03 / OUTCOME`), and Footer (`surface-container-low`) with stack badges, cyclic `← PREV` / `NEXT →` project navigation, and external `REPOSITORY ↗` link.

#### Page 2: Curriculum Vitae (`/cv`)
*Dedicated recruiter-ready sheet linked from Quick Links and Mobile Header.*

1. **Contextual Sticky Top Bar:** `← PORTFOLIO` bracket link, `CURRICULUM VITAE // EDITION 2026`, `COPY EMAIL` bracket button (with `COPIED` confirmation), and synchronized Theme Toggle.
2. **Section `01` — Identity & Summary:** Availability status dot + location/work-mode, `KRIT SRISAI` display name, role & experience subtitle, executive summary, contact strip (`krit@srisai.dev | GITHUB ↗ | LINKEDIN ↗`), and framed square grayscale portrait (`max-w-[200px]`).
3. **Section `01 / WORK EXPERIENCE` (`2021 — PRESENT`):** Hairline-divided 12-column entries (`FinCore Asia`, `Northstar Labs`) with `4-col` metadata + `8-col` bulleted accomplishments (first bullet in `on-surface`, supporting bullets in `on-surface-variant`).
4. **Section `02 / SELECTED ENGINEERING SYSTEMS`:** Compact 2×2 grid summarizing the 4 portfolio systems with title, headline metric, and dot-separated tech stack.
5. **Section `03 / CORE TECHNICAL STACK` & `04 / EDUCATION & LANGUAGES`:** Bottom hairline-divided 12-column split (`7 cols` for Languages & Frontend / Backend, Data & Infra; `5 cols` for B.Eng. degree + spoken languages).

---

### Reusable Component Inventory

| Component | Variants / States | Key Characteristics |
| :--- | :--- | :--- |
| **`Button`** (`src/components/ui/Button.tsx`) | Variants: `primary`, `secondary`, `utility` (+ `invertOnHover`, `muted`); Sizes: `md`, `compact`, `sm`, `icon`; Polymorphic `<button>` or `<a>` (`href`) | `1px` `outline-variant` hairline border (`rounded-sm`), flush border-aligned `CornerBrackets`, subtle tonal gradient on `primary`, left-to-right `scale-x` hover sweep (`240ms`), `active:scale-[0.985]`, and `swiss-focus-ring`. |
| **`CornerBrackets`** (`src/components/ui/CornerBrackets.tsx`) | Sizes: `sm` (`6px`), `md` (`8px`), `lg` (`12px`); Tones: `outline`, `primary` (+ `hoverPrimary`); Alignment: `inset`, `border` (`-inset-px`) | Renders 4 corner L-brackets via CSS borders; used standalone on Hero headline (`inset`) and flush over the `1px` hairline border inside `Button` (`border`). |
| **`CrosshairMarker`** | Seam intersection, Grid center | `15×15` SVG `+` in `outline` color, `pointer-events-none`. |
| **`StatusBadge` / `TechTag`** | `dot` (`w-2 h-2 rounded-full`), `project-tag` (`surface-container`, `label-sm` uppercase), `skill-tag` (`surface-container-low`, `label-md` mixed case), `numeric` (`primary` fill) | Sharp `2px` (`rounded-sm`) corners, `1px` `outline-variant` hairline border, `Spline Sans Mono`. |
| **`SectionHeader`** | Portfolio two-column (eyebrow + `display-md` left, `body-md` right), Simple single-column (About), Compact mono-only (CV) | Standardizes `0X / SECTION NAME` eyebrow rhythm and spacing (`pb-gutter-xl mb-gutter-xl`). |
| **`ProjectCard`** | Default, Hover (`border-primary`) | Subtle diagonal monochrome tonal gradient (`bg-linear-to-br`), `2px` radius, hairline header/footer dividers, stack badge list, metric readout, and `Button` (`utility`, `compact`, `invertOnHover`). |
| **`CaseStudyModal`** | Closed, Open (`chronos` \| `kinetix` \| `aether` \| `vektor`) | Accessible `role="dialog" aria-modal="true"`, `Escape` & backdrop close, 3-row hairline breakdown, `← PREV` / `NEXT →` cycling (`Button utility sm`), and `REPOSITORY ↗` (`Button primary sm`). |
| **`MatrixRow` / `TimelineRow`** | Skill matrix (`3/6/3` cols), Experience timeline (`3/6/3` cols with active/past/education node dot), CV experience (`4/8` cols) | Consistent `12-col` hairline-divided row primitive. |
| **`DirectChannelRow`** | Copy-to-clipboard button (`COPY EMAIL` → `COPIED`), External link (`↗`) | Full-width `1px` bordered `rounded-sm` row with left-to-right `inverse-surface` hover sweep (`240ms`). |
| **`CurvedArcNav`** | Desktop fixed rail (`lg+`) | SVG circular arc + dynamic `stroke-dashoffset` progress + 4-slot sliding window (`-1, 0, +1, +2`) driven by `requestAnimationFrame` scroll spy. |
| **`MobileStickyHeader`** | Mobile/Tablet (`< lg`) | Sticky bar with brand mark, `01`–`05` scroll-spy links, quick links, theme toggle, and `2px` linear scroll-progress indicator. |
| **`ThemeToggle`** | Desktop (`Button utility sm`), Mobile (`Button utility icon`) | Synchronized bracketed button using `useSyncExternalStore` to toggle `document.documentElement.classList` and `localStorage['krit-theme']`. |
| **`BackToTopTelemetry`** | Desktop fixed telemetry (`↑ TOP · XX%`, scroll reveal `> 40px`), Mobile footer inline (`↑ TOP`) | `Button` (`utility`, `sm`, `muted`) performing smooth scroll to top. |
| **`InquiryForm`** | Idle, Submitting / Logged (`INQUIRY LOGGED — THANK YOU`) | Structured Neo-Swiss form card with uppercase mono labels, `2px` sharp hairline inputs, primary bracket submit, and accessible `role="status"` feedback. |
| **`PortraitFrame`** | Portfolio (`h-56`, `rounded-none`), CV (`aspect-square max-w-[200px]`, `grayscale`) | `surface-container-low` container with `1px` `outline-variant` border and `4px` matting. |

---

## Implementation Notes (For Next Phase)

- **Design System vs. Screen Discrepancy Resolved:** The Stitch Design System overview references `01`–`04` section indices, whereas the implemented Portfolio screens contain **5 sections (`01`–`05`)** by splitting Skills (`03`), Experience (`04`), and About & Contact (`05`). Build against the 5-section screen architecture documented above.
- **No Application Code Written Yet:** Ready for review and confirmation of target framework/stack before scaffolding.
