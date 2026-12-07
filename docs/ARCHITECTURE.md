# Technical Architecture Document — Dolonda

**Project:** Dolonda  
**Author:** Senior Frontend Engineer & Creative Developer  
**Status:** Approved Architectural Blueprint  
**Version:** 1.1.0 (build-time prerender, per-locale routes)  

---

## 1. Architectural Overview & System Design

Dolonda is a lightweight, high-performance site built with **React**, **TypeScript**, and **Vite**, styled with **Tailwind CSS**, and hosted on the **Cloudflare Pages** global edge CDN. It is a single page (anchor navigation) that is **prerendered at build time** into static HTML per locale (`/` and `/id/`) and then hydrated on the client. There is no runtime server.

```
┌─────────────────────────────────────────────────────────────┐
│                       Client Browser                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                     React Root                        │  │
│  │   ┌───────────────────────────────────────────────┐   │  │
│  │   │  Navbar (Sticky, Mobile Drawer State)         │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  Hero Section (Editorial layout & CTAs)       │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  SelectedWork Section (Cards from data)       │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  Services Section (3 core pillars from data)  │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  About Section (Founder narrative & values)   │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  TechStack Section (Badges & capabilities)    │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  Contact Section (Direct communication CTAs)  │   │  │
│  │   ├───────────────────────────────────────────────┤   │  │
│  │   │  Footer (Wordmark, copyright, quick links)    │   │  │
│  │   └───────────────────────────────────────────────┘   │  │
│  └───────────────────────────────────────────────────────┘  │
└──────────────────────────────▲──────────────────────────────┘
                               │ Static Assets (HTML/JS/CSS/SVG)
                               │
┌──────────────────────────────┴──────────────────────────────┐
│             Cloudflare Pages (Global Edge CDN)              │
│  - Instant cache invalidation & SSL                         │
│  - Built directly from GitHub repository (`npm run build`)  │
│  - Target output directory: `dist/`                         │
└─────────────────────────────────────────────────────────────┘
```

### Architectural Principles:
1. **Decoupled Content Architecture:** Visitor-facing copy is stored in typed EN/ID dictionaries (`src/content/`); non-translated structural data (project ids, badges, tech, images, links) lives in `src/data/`. Both are separated from presentation JSX.
2. **Zero Runtime Bloat:** Avoid heavy runtime dependencies (e.g., CSS-in-JS runtimes, heavyweight animation suites, bloated UI component kits). Rely on Tailwind utilities, modern native CSS transitions, and SVG vectors.
3. **Strict Type Safety:** Comprehensive TypeScript interfaces for all data contracts and component props ensure compilation-level safety and prevent regressions.
4. **Edge CDN Delivery:** 100% pre-compiled static assets deployed to Cloudflare Pages for sub-second global Time to First Byte (TTFB).

---

## 2. Technology Stack & Decision Trade-offs

| Layer | Selected Technology | Alternative Considered | Rationale & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Bundler & Tooling** | **Vite** | Next.js / Astro / Webpack | **Why Vite:** Lightning-fast HMR, minimal configuration, static bundle generation (`dist/`), and a cheap build-time prerender step (`vite build --ssr` + `renderToString`) without a framework runtime. Next.js would add a Node.js server layer the static Cloudflare target does not need; Webpack is slower and more complex. |
| **UI Library** | **React 18/19** | Vanilla JS / Svelte / Vue | **Why React:** Directly aligns with the founder's reactivation goals and core client service offering ("React development"). Allows modular component architecture and rich ecosystem. |
| **Type System** | **TypeScript** | JavaScript (ESNext) | **Why TypeScript:** Catches edge cases at compile-time, documents component props organically, and enforces strict data shapes. Perfect for engineering credibility. |
| **Styling** | **Tailwind CSS** | CSS Modules / Styled-Components | **Why Tailwind:** Rapid layout iteration, zero runtime JS overhead, atomic CSS deduplication in production, and simple customization of the editorial design tokens (Geist, Geist Mono, warm off-white, electric lime, blue). |
| **Hosting & CI/CD** | **Cloudflare Pages** | Vercel / Netlify / AWS S3 | **Why Cloudflare:** Requirement from brief ("Do not use Vercel. I intend to deploy using Cloudflare Pages"). Superior global edge routing, unlimited bandwidth on free tier, zero vendor lock-in with static output. |

---

## 3. Directory Structure

The project follows a standard, clean, and scalable frontend structure:

```
dolonda/
├── public/                     # Static files served as-is
│   ├── work/                   # Project captures (Lorongsatu 21 POS, Bali Villa)
│   ├── cv.pdf                  # CV snapshot exported from the founder's Google Doc
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml             # Lists both locale URLs
│   └── _redirects              # Cloudflare Pages: /id -> /id/
├── scripts/
│   └── prerender.mjs           # Writes per-locale HTML into dist/ at build time
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── SelectedWork.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── About.tsx
│   │   │   ├── TechStack.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── LanguageToggle.tsx
│   │       ├── Logo.tsx
│   │       ├── ProjectCard.tsx
│   │       └── ProjectGallery.tsx
│   ├── content/                # Typed EN/ID dictionaries + LocaleProvider
│   │   ├── en.ts
│   │   ├── id.ts
│   │   ├── types.ts
│   │   └── index.tsx           # LocaleProvider, useContent, useLocale, getProjects, route helpers
│   ├── data/                   # Non-translated structural data
│   │   ├── contact.ts
│   │   └── projectAssets.ts    # ids, numbers, badges, tech, images, links
│   ├── types/                  # Shared TypeScript interfaces
│   │   └── index.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx                 # Root composition
│   ├── main.tsx                # Client entry (hydrateRoot, createRoot fallback in dev)
│   ├── entry-server.tsx        # Build-time render entry (renderToString per locale)
│   └── vite-env.d.ts
├── docs/                       # Project documentation
├── tasks/                      # MVP checklist and post-MVP backlog
├── AGENTS.md
├── README.md
├── index.html                  # HTML template (prerender rewrites per-locale head)
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 4. Component Hierarchy & Data Flow

```mermaid
graph TD
    App[App.tsx] --> Navbar[layout/Navbar.tsx]
    Navbar --> MobileMenu[layout/MobileMenu.tsx]
    Navbar --> LanguageToggle[ui/LanguageToggle.tsx]
    App --> Main[main element]
    Main --> Hero[sections/Hero.tsx]
    Main --> SelectedWork[sections/SelectedWork.tsx]
    SelectedWork --> ProjectCard[ui/ProjectCard.tsx]
    SelectedWork --> ProjectGallery[ui/ProjectGallery.tsx]
    Main --> Services[sections/Services.tsx]
    Main --> About[sections/About.tsx]
    Main --> TechStack[sections/TechStack.tsx]
    Main --> Contact[sections/Contact.tsx]
    App --> Footer[layout/Footer.tsx]

    Content[(src/content en.ts / id.ts)] -.-> LocaleProvider[LocaleProvider]
    LocaleProvider -.-> Hero
    LocaleProvider -.-> SelectedWork
    LocaleProvider -.-> Services
    LocaleProvider -.-> About
    LocaleProvider -.-> Contact
    Assets[(src/data/projectAssets.ts)] -.-> SelectedWork
    ContactData[(src/data/contact.ts)] -.-> Contact
    ContactData -.-> Footer
```

### Rendering & Locale Flow
1. **Build time:** `entry-server.tsx` renders the app per locale (`renderToString`) and `scripts/prerender.mjs` writes `dist/index.html` (`/`, `lang="en"`) and `dist/id/index.html` (`/id/`, `lang="id"`), each with localized head tags.
2. **Browser:** `main.tsx` derives the locale from `window.location.pathname` and calls `hydrateRoot` against the prerendered markup, so no language repaint occurs.
3. **Switching:** `LanguageToggle` calls `setLocale`, which stores the choice and navigates between `/` and `/id/`. A first visit to `/` follows the browser language once (unless a choice is stored).

### Data Flow Patterns:
1. **Unidirectional Props:** Copy comes from the active `SiteContent` dictionary via `useContent()`; structural project data comes from `projectAssets` and is merged with localized copy by `getProjects(locale)`.
2. **Local Interactive State:** State is limited to local view concerns:
   - `Navbar`: Mobile drawer toggle (`isMenuOpen`) and scroll position for the header blur (`isScrolled`).
   - `Contact`: Copy-to-clipboard feedback (`copied`).
   - `SelectedWork`: Active gallery project (`activeProject`).
3. **No External State Library:** A single React context (`LocaleProvider`) covers locale; no Redux/Zustand is needed.

---

## 5. Styling Architecture & Design Tokens

### Tailwind CSS Custom Configuration
The design system tokens specified in the brief are mapped directly to Tailwind utility extensions:

```javascript
// tailwind.config.js token mappings
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#FCFAF5',   // Warm off-white
          card: '#FFFFFF',      // Elevated surface (lighter than canvas)
          subtle: '#F1EFE9',    // Recessed surface
        },
        ink: {
          DEFAULT: '#202020',   // Charcoal
          muted: '#52504C',     // Secondary text
          subtle: '#6E6A63',    // Technical labels
        },
        lime: {
          accent: '#C7F36B',    // Electric lime — only accent legible on bg-ink
        },
        blue: {
          accent: '#1D4ED8',    // Blue — links/labels on light surfaces
          light: '#8FB0FF',     // Blue on dark surfaces
        },
      },
      fontFamily: {
        heading: ['Geist', 'sans-serif'],
        body: ['Geist', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
};
```

### Font Loading Strategy
Fonts are loaded using high-performance Google Font preconnects in `index.html` (or self-hosted web fonts in production) to avoid layout shift:
- `Geist` (weights 400, 500, 600, 700) — serves both display and body roles
- `Geist Mono` (weights 400, 500)

One grotesque for headings and body mirrors x.ai's structure; x.ai's own display face (XVF) is proprietary and cannot be licensed, so Geist is the open-source stand-in.

---

## 6. Build & Deployment Architecture (Cloudflare Pages)

### Build Pipeline:
- **Command:** `npm run build` (runs `tsc && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`).
- **Prerendering:** The page is rendered to real HTML at build time (`renderToString` via `src/entry-server.tsx`), injected into `dist/index.html` by `scripts/prerender.mjs`, then hydrated on the client with `hydrateRoot`. This keeps the raw HTML crawlable and preview-friendly while remaining **100% static** — there is no runtime SSR or Node process on Cloudflare Pages.
- **Output Directory:** `dist/` containing pre-rendered HTML, CSS, JavaScript chunks, and optimized assets. `dist-ssr/` is the intermediate server bundle (gitignored).
- **Rollup Chunking:** Automatic vendor chunking ensures optimal browser caching.

### Cloudflare Pages Configuration:
- Connect directly to the GitHub repository (`main` branch).
- Automatic preview deployments for pull requests.
- Zero server-side execution; 100% static asset serving from Cloudflare's 300+ global edge locations.
- Custom domain configuration pointing `dolonda.my.id` to Cloudflare Pages CNAME with automated SSL.

---

## 7. Applicability of Database Schema & API Specifications

Per the project brief:
> *"No backend is required. No authentication is required. No CMS is required initially."*

Consequently:
- **`DATABASE_SCHEMA.md` is NOT applicable** for the MVP. There are no relational databases, SQL schemas, or document stores required.
- **`API_SPEC.md` is NOT applicable** for the MVP. The website does not expose or consume custom backend REST or GraphQL APIs.
- Contact interactions use client-side protocols (e.g., standard `mailto:`, prefilled WhatsApp API link `https://wa.me/...`, and external profile links).
- In the future (see `tasks/BACKLOG.md`), should a Cloudflare Worker/Serverless function be added for contact form submissions, an API specification will be introduced.
