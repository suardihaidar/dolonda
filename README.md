# Dolonda — Websites and apps by Ardi

> *"Right-sized websites and apps."*

**Dolonda** (`dolonda.my.id`) is the personal brand and portfolio website of **Muhammad Suardi (Ardi)**, an independent software consultant and developer with over seven years of professional software engineering experience.

Dolonda builds websites, web apps, and mobile apps, recommending the simplest stack that fits the problem and budget, from static pages and WordPress to React, React Native, and offline desktop software. Built as an independent practice, the technical foundation is structured to evolve naturally into a small development studio.

---

## 🚀 Project Overview

- **Founder:** Muhammad Suardi (Ardi)
- **Current Positioning:** Software Consultant & Developer (Remote Worldwide · Indonesia, GMT+8)
- **Future Direction:** Small Creative Development Studio
- **Version:** `0.10.0`
- **Core Capabilities (`Services`):**
  1. **Websites & Landing Pages** (*From $100*) — Static pages on free Cloudflare Pages hosting, or WordPress when the client needs to edit content. WordPress work is build-and-handover: hosting, plugin updates, and backups stay with the client.
  2. **React, React Native & Figma-to-Code** (*From $150*) — Figma-to-code, React web apps, React Native mobile, and full-stack or offline desktop builds, scoped per project.
  3. **Fix My Frontend** (*From $100*) — Responsive fixes, CSS cleanup, form validation, and UX refinements for existing sites and apps.
  4. **Ongoing React & React Native Work** (*Hourly or monthly retainer*) — Steady feature work, maintenance, and team collaboration for longer product engagements.
- **Selected Work:**
  1. **Lorongsatu 21 POS** (*Client Work*) — Offline-first retail POS built with Electron, React, TypeScript, SQLite, Tailwind CSS, and Zustand, delivered to the store for demo and user acceptance testing, featuring a 7-screen WebP gallery.
  2. **Internal Access & Chargeback Portal** (*Employer Work, anonymized*) — React, Vite, Redux access-request and chargeback app for a Singapore higher-education client.
  3. **Multi-Brand Ordering & Loyalty Admin Portal** (*Employer Work, anonymized*) — AngularJS, jQuery, DataTables, Quill admin dashboard for ordering, delivery, loyalty, vouchers, and payments.
  4. **Bali Villa Website** (*Concept Study*) — Editorial hospitality web experience built with Astro, React, TypeScript, and Lottie, with a 3-screen WebP gallery, an animated hero, a non-submitting enquiry prototype, and a “View live site” link to the deployed build.
- **Languages:** English and Indonesian, served as separate prerendered routes — `/` (English) and `/id/` (Indonesian) — each with its own `<html lang>`, title, meta description, and canonical, plus `hreflang` alternates. The first visit to `/` follows the browser language once (`id` → redirects to `/id/`) unless an explicit choice is stored; an EN/ID toggle in the navbar and mobile drawer switches between the routes and persists the choice in `localStorage`. The Indonesian locale shows local rupiah rates (from Rp 750.000 / Rp 1.500.000 / Rp 500.000); English shows USD.
- **CV:** A "Download CV" button in Contact serves `public/cv.pdf` (a snapshot exported from the founder's Google Doc). Re-export and replace that file when the CV changes.

---

## 🛠️ Technology Stack & Design System

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [React 18](https://react.dev/) | Component-driven single page, prerendered to static HTML per locale then hydrated |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict mode type checking & domain interfaces |
| **Build Tool** | [Vite 8](https://vite.dev/) | Fast HMR and static bundle generation (`dist/`); build-time prerender to real HTML, then client hydration |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Custom editorial tokens, hairline grids, closed 3-value radius scale (`full`, `xl`, `sm`) |
| **Localization** | In-house typed content layer | EN/ID copy dictionaries, browser-language detection, persisted toggle, no i18n dependency |
| **CMS** | [WordPress](https://wordpress.org/) | Build-and-handover only; hosting, plugin updates, and backups stay with the client |
| **Typography** | [Geist](https://vercel.com/font) & Geist Mono | Single grotesque for display/body + mono for metadata |
| **Color System** | Editorial Neutrals + Dual Accent | Warm canvas (`#FCFAF5`), pure white cards (`#FFFFFF`), charcoal ink (`#202020`), blue links (`#1D4ED8` / `#8FB0FF`), lime signature (`#C7F36B` on dark surfaces) |
| **Deployment** | [Cloudflare Pages](https://pages.cloudflare.com/) | Global edge CDN static hosting |

---

## 📚 Project Documentation

The project documentation serves as the single source of truth for design, engineering, and release history:

- **[AGENTS.md](AGENTS.md):** Rules of engagement, engineering persona, design rules, and workflow standards.
- **[CHANGELOG.md](CHANGELOG.md):** Chronological record of all releases and milestones using commit identifiers (currently at `0.10.0`).
- **[docs/PRD.md](docs/PRD.md):** Product Requirements Document detailing user personas, functional specifications, and non-functional requirements.
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md):** Architectural decisions, component hierarchy, data flow, and trade-off analysis.
- **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md):** Color tokens, contrast rules, Geist typography scales, layout grids, and closed radius system.
- **[docs/ANTI_SLOP_GUIDELINES.md](docs/ANTI_SLOP_GUIDELINES.md):** Architectural standards and negative constraints rejecting generic AI UI clichés.
- **[tasks/MVP.md](tasks/MVP.md):** Stage-by-stage development roadmap and acceptance criteria.
- **[tasks/BACKLOG.md](tasks/BACKLOG.md):** Post-MVP backlog and future studio expansion initiatives.
- **[docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md):** Verbatim original project brief preserved as historical baseline.

---

## 📁 Repository Structure

```
dolonda/
├── public/                     # Static assets served directly
│   ├── work/                   # WebP captures: 7 for Lorongsatu 21 POS, 3 for the Bali Villa concept
│   ├── cv.pdf                  # CV snapshot (re-export from Google Doc when it changes)
│   ├── og-image.png            # 1200×630 social preview card
│   ├── favicon.svg             # Brand favicon
│   ├── robots.txt              # Crawler directives
│   ├── sitemap.xml             # Both locale URLs
│   └── _redirects              # Cloudflare Pages: /id -> /id/
├── scripts/
│   └── prerender.mjs           # Writes per-locale HTML into dist/ at build time
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, MobileMenu, Footer
│   │   ├── sections/           # Hero, SelectedWork, Services, About, TechStack, Contact
│   │   └── ui/                 # LanguageToggle, ProjectCard, ProjectGallery (lightbox)
│   ├── content/                # EN/ID copy dictionaries, typed SiteContent, LocaleProvider, project merge
│   ├── data/                   # Structural data (contact endpoints, project assets: images, tech, ids)
│   ├── styles/                 # Global stylesheet, font defaults, smooth scroll, reduced-motion rules
│   ├── types/                  # Shared TypeScript interfaces
│   ├── App.tsx                 # Single-page root composition
│   ├── main.tsx                # Client entry: derive locale from path, hydrateRoot (createRoot fallback in dev)
│   └── entry-server.tsx        # Build-time render entry (`render(locale)` → `renderToString`)
├── docs/                       # Product, architecture, design system, and anti-slop specifications
├── tasks/                      # MVP checklist and post-MVP backlog
├── AGENTS.md                   # AI collaborator and engineering guidelines
├── CHANGELOG.md                # Release and commit changelog
├── tailwind.config.js          # Design tokens (colors, Geist fonts, tracking, container width)
└── README.md                   # Project guide and documentation index
```

---

## 💻 Getting Started (Development Setup)

### Prerequisites
- **Node.js:** v18.0.0 or later (Tested on `v24.16.0`)
- **npm:** v9.0.0 or later (Tested on `11.13.0`)
- **Git**

### Installation & Local Run

```bash
# 1. Clone repository
git clone https://github.com/suardihaidar/dolonda
cd dolonda

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Type-check and build for production (Cloudflare Pages target)
npm run build

# 5. Preview production build locally
npm run preview
```

---

## ☁️ Deployment Pipeline (Cloudflare Pages)

Dolonda builds as a static bundle for deployment on **Cloudflare Pages**:

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select the `dolonda` repository and choose the `main` branch.
4. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**.
6. Set up your custom domain `dolonda.my.id` under **Custom domains**.

---

## ⚖️ Brand Principles & Integrity

1. **Direct Access:** Clients work directly with Ardi (Suardi) — no agency layers, fictional staff, or subcontracting.
2. **Honest Attribution:** Commissioned client work (Lorongsatu 21 POS), anonymized employer products (Internal Access and Multi-Brand portals), and self-initiated **Concept Studies** (Bali Villa Website) are each clearly labeled.
3. **Editorial Restraint:** Strict TypeScript, WCAG AA contrast discipline, Geist typography hierarchy, and fast static delivery without decorative bloat.
