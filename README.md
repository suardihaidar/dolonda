# Dolonda — Founder-Led Creative Development

> *"Building thoughtful digital experiences."*

**Dolonda** (`dolonda.my.id`) is the personal brand and portfolio website of **Suardi (Ardi)**, an independent creative developer with over seven years of professional software engineering experience.

Dolonda bridges disciplined frontend engineering with creative problem-solving, turning ideas into functional, responsive, and user-friendly digital products. Built as an independent developer practice, the brand and technical foundation are structured to evolve naturally into a boutique digital studio.

---

## 🚀 Project Overview

- **Founder:** Suardi (Ardi)
- **Current Positioning:** Independent Creative Developer (Remote Worldwide · Indonesia, GMT+7)
- **Future Direction:** Small Creative Development Studio
- **Version:** `0.5.0`
- **Core Capabilities (`Services`):**
  1. **Website Architecture & Development** — From blank canvas to deployed production site: landing pages, business websites, mobile-first layouts, SEO fundamentals.
  2. **React & TypeScript Engineering** — Figma-to-code implementation, component systems, state management, UI integration.
  3. **UI Triage & Craft Elevation** — Responsive fixes, CSS architecture, interaction polish, UX refinements.
- **Selected Work:**
  1. **Lorongsatu 21 POS** (*Client Work*, pilot) — Offline-first retail POS built with Electron, React, TypeScript, SQLite, Tailwind CSS, and Zustand, featuring a 7-screen WebP gallery.
  2. **Bali Villa Website** (*Concept Study*) — Editorial hospitality web experience built with React, TypeScript, and Tailwind CSS, featuring a code-rendered preview and interactive gallery modal.

---

## 🛠️ Technology Stack & Design System

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [React 18](https://react.dev/) | Component-driven SPA architecture |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict mode type checking & domain interfaces |
| **Build Tool** | [Vite 8](https://vite.dev/) | Fast HMR and static bundle generation (`dist/`) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Custom editorial tokens, hairline grids, closed 3-value radius scale (`full`, `xl`, `sm`) |
| **Typography** | [Geist](https://vercel.com/font) & Geist Mono | Single grotesque for display/body + mono for metadata |
| **Color System** | Editorial Neutrals + Dual Accent | Warm canvas (`#FCFAF5`), pure white cards (`#FFFFFF`), charcoal ink (`#202020`), blue links (`#1D4ED8` / `#8FB0FF`), lime signature (`#C7F36B` on dark surfaces) |
| **Deployment** | [Cloudflare Pages](https://pages.cloudflare.com/) | Global edge CDN static hosting |

---

## 📚 Project Documentation

The project documentation serves as the single source of truth for design, engineering, and release history:

- **[AGENTS.md](AGENTS.md):** Rules of engagement, engineering persona, design rules, and workflow standards.
- **[CHANGELOG.md](CHANGELOG.md):** Chronological record of all releases and milestones using commit identifiers (currently at `0.5.0`).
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
│   ├── work/                   # WebP screenshots for Lorongsatu 21 POS (7 captures)
│   ├── favicon.svg             # Brand favicon
│   └── robots.txt              # Crawler directives
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, MobileMenu, Footer
│   │   ├── sections/           # Hero, SelectedWork, Services, About, TechStack, Contact
│   │   └── ui/                 # ProjectCard, ProjectGallery (lightbox), ProjectPreviewMockup
│   ├── data/                   # Typed static data (contact, navigation, projects, services, techStack)
│   ├── styles/                 # Global stylesheet, font defaults, smooth scroll, reduced-motion rules
│   ├── types/                  # Shared TypeScript interfaces
│   ├── App.tsx                 # Single-page application root composition
│   └── main.tsx                # React DOM mount point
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
2. **Honest Attribution:** Commissioned client projects (such as the Lorongsatu 21 POS pilot) are clearly distinguished from self-initiated **Concept Studies** (such as the Bali Villa Website).
3. **Editorial Restraint:** Strict TypeScript, WCAG AA contrast discipline, Geist typography hierarchy, and fast static delivery without decorative bloat.
