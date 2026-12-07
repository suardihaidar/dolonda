# Changelog — Dolonda

All notable changes and milestones for the Dolonda project are documented in this file.
Commit messages serve as the primary identifiers for each recorded entry.

---

## [0.10.0] — 2026-12-07

### Credibility Review — Prerendering, Honest Copy & Employer Case Studies

- **`feat(build): prerender the page to static HTML and hydrate on the client`**
  - **Details:** The site was a pure client-rendered SPA: `index.html` shipped an empty `<div id="root">`, so search engines and link previews that fetch the raw HTML saw no content. That also contradicted the site's own "static first" pitch. The build now renders the page to real HTML at build time and hydrates it in the browser, with no new runtime dependency and no change to the Cloudflare Pages target.
  - **Build pipeline:** `npm run build` now runs `tsc && vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`. New `src/entry-server.tsx` exports `render(locale)` using `renderToString`; `scripts/prerender.mjs` writes the English markup into `dist/index.html` and the Indonesian markup into `dist/id/index.html`. A `build:client` script keeps the plain client build available.
  - **Per-locale routes:** English prerenders to `dist/index.html` (`/`) and Indonesian to `dist/id/index.html` (`/id/`), each with its own `<html lang>`, `<title>`, meta description, canonical, `og:locale`, and localized body — so no client-side language repaint. The language toggle navigates between `/` and `/id/` and stores the choice; a first visit to `/` follows the browser language once via `location.replace('/id/')` unless an explicit choice exists. `public/_redirects` maps `/id` → `/id/` for Cloudflare Pages. The nav wordmark and locale-aware home link preserve the current locale's route.
  - **Hydration:** `main.tsx` derives the locale from `window.location.pathname` and uses `hydrateRoot` when the root already has markup (falling back to `createRoot` in dev). Server and client render the same locale, so there is no hydration mismatch.
  - **SEO extras:** Added `public/sitemap.xml` with both locale URLs and hreflang alternates (`en`, `id`, `x-default`) in the document head.
  - **Verified:** `npm run build` clean; `dist/index.html` (`lang="en"`, English copy) and `dist/id/index.html` (`lang="id"`, Indonesian copy) each contain their localized `<h1`, projects, services, and CV link; `/cv.pdf` serves `application/pdf` (125,721 bytes).

- **`docs(copy): replace 'pilot' with demo and user acceptance testing`**
  - **Details:** The POS copy claimed "Currently in pilot with the store", but the app was delivered for demo and user acceptance testing and day-to-day use is not confirmed. Wording now matches what actually happened, in both locales (`Delivered to the store for demo and user acceptance testing.` / `Sudah diserahkan ke toko untuk demo dan user acceptance testing.`), including the About essay.
  - **Rule:** "pilot" is reserved for a client-confirmed pilot.

- **`feat(work): add two anonymized employer case studies`**
  - **Details:** With one real project and one concept, the work section was thin. Added **02 Internal Access & Chargeback Portal** (React, Vite, Redux) and **03 Multi-Brand Ordering & Loyalty Admin Portal** (AngularJS, jQuery, DataTables, Quill), both employer work from 2023–2025. Bali Villa renumbered `02` → `04`.
  - **Layout:** These projects have no screenshots, so `ProjectCard` renders a typographic media panel (period + note) instead of an image, the gallery button only renders when `gallery.length > 0`, and a new `employer` badge tone (neutral `border-ink/30`) sits beside the existing `commissioned` (lime) and `concept` (blue) tones. `previewImage` is now optional; `ProjectCopy`/`Project` gained optional `period` and `note`.

- **`docs(about): add an experience sourcing line and standardize the name form`**
  - **Details:** "Seven years" had no traceable source. About now names the remote Singapore-based product team (2023–2025) and earlier roles at Binar Academy and Refactory.id, backed by the two new employer case studies. Full-name mentions standardised to **Muhammad Suardi (Ardi)** in meta, About, and `index.html`; "Ardi" stays as the display nickname.

- **`feat(contact): add a CV download and an ongoing-work service`**
  - **Details:** Contact gained a "Download CV" action beside Email and WhatsApp. The CV is a committed snapshot at `public/cv.pdf` (a 2-page PDF exported from the founder's Google Doc), served same-origin at `/cv.pdf` so the `download` attribute works and the link cannot break from a Drive permission change. When the source Doc changes, re-export and replace `public/cv.pdf`. Added a fourth service, **Ongoing React & React Native Work — Hourly or monthly retainer**, so larger/retained jobs have a place beyond the $100–$150 entry points.

- **`docs(tech): remove the unsupported WCAG 2.1 AA claim`**
  - **Details:** Neither the CV nor LinkedIn evidences a WCAG audit, so `Accessibility (WCAG 2.1 AA)` was removed from the tech pillar in both locales. WordPress stays (proof line to be added to the CV out-of-band).

- **Release:** `package.json` and `package-lock.json` bumped `0.9.1` → `0.10.0`.

---

## [0.9.1] — 2026-12-03

### Indonesian Footer Copy

- **`docs(i18n): rewrite Indonesian footer tagline and connect label`**
  - **Details:** The Indonesian footer tagline still read as a literal translation of the old English statement, and its connect label used the literal `Terhubung:`. The tagline now names the actual offer — websites and apps that fit the client's needs, by Ardi — and the connect label matches the English `Connect:` so the footer reads the same in both locales.
  - **Copy (`id.ts`):** footer `tagline` → `Website & aplikasi yang sesuai kebutuhan anda, oleh Ardi.`; footer `connect` → `Connect:`.
  - **Verified:** `npm run build` clean (0 TypeScript errors, 33 modules, 2.69 kB HTML, 5.09 kB gzip CSS, 60.38 kB gzip JS).

- **Release:** `package.json` and `package-lock.json` bumped `0.9.0` → `0.9.1`; tagged `v0.9.1`.

---

## [0.9.0] — 2026-12-03

### Bali Villa — Real Captures, Live Link & Dead Code Removal

- **`feat(work): add live Bali villa captures and live-site links, drop preview mockup`**
  - **Details:** The Bali Villa card was the last project without real screenshots, so it rendered a hand-built fake product UI (`ProjectPreviewMockup`). The deployed concept build now has three real WebP captures and a public URL, making that mockup and every other placeholder path unreachable.
  - **Assets:** Added `public/work/asmara-hero.webp`, `asmara-stay.webp`, and `asmara-enquiry.webp`. `data/projectAssets.ts` sets `previewImage`, the three gallery sources, the live `url` (`https://asmara-villa.suardihaidar22.workers.dev/`), and the real stack (`Astro`, `React`, `TypeScript`, `Lottie`).
  - **Live link (`ProjectCard.tsx`):** A "View live site ↗" link sits beside "View gallery". It opens in a new tab with `target="_blank"` and `rel="noopener noreferrer"`, and its `aria-label` includes the project title. The link only renders when `project.url` is set.
  - **Copy:** New `work.viewLive` string in both dictionaries — "View live site" (EN) and "Kunjungi website" (ID). Bali Villa copy now describes the actual build: Uluwatu clifftop concept, Astro static pages with React islands, animated hero ring, and a non-submitting enquiry prototype that explicitly states nothing is sent.
  - **Dead code:** Deleted `ui/ProjectPreviewMockup.tsx`. Removed its fallback branch in `ProjectCard`, the `mockup` branch and `ShotPlaceholder` in `ProjectGallery`, the now-unused `capturePending` / `screenSlot` / `interfacePreview` strings in `en.ts`, `id.ts`, and `content/types.ts`, and the `mockup` flags. `Project.previewImage` and `ProjectShot.src` are now required, and `ProjectShot.mockup` is gone; a future project without a capture fails the type check instead of silently rendering filler.
  - **Verified:** `npm run build` clean (0 TypeScript errors, 33 modules, 2.69 kB HTML, 5.09 kB gzip CSS, 60.35 kB gzip JS).

### Indonesian Pricing & Consultation CTA

- **`feat(i18n): localize Indonesian service pricing and consultation CTA`**
  - **Details:** The Indonesian dictionary reused the USD prices from English, which reads as an international rate to local clients. Service prices are now stated in rupiah for the Indonesian locale, with a visible note that these are Indonesian-client rates so the EN/ID gap reads as deliberate policy rather than a pricing error.
  - **Prices (`id.ts`):** Websites & Landing Pages `Mulai Rp 750.000`, React / React Native / Figma-to-Code `Mulai Rp 1.500.000`, Fix My Frontend `Mulai Rp 500.000`. The English locale keeps `$100` / `$150` / `$100`.
  - **Explanation:** The services note now reads `Kolaborasi langsung dengan Ardi · Tarif klien Indonesia · Tanpa subkontrak`, so switching language does not look like the offer changed at random.
  - **CTA:** Services footer link changed `Bahas langsung →` → `Konsultasikan sekarang, GRATIS →`.
  - **Verified:** `npm run build` clean (0 TypeScript errors, 33 modules, 2.69 kB HTML, 5.09 kB gzip CSS, 60.39 kB gzip JS).

- **Release:** `package.json` and `package-lock.json` bumped `0.8.0` → `0.9.0`.

---

## [0.8.0] — 2026-12-02

### Logo — Mountain as the Letter D

- **`feat(brand): redesign the logo as a mountain that forms the letter D`**
  - **Details:** The brand had no mark, only the "Dolonda" wordmark, and the favicon was a separate D-plus-dot glyph. The new mark makes the letter D itself a mountain: the left edge is the cliff face, the top rises into a summit, the ridge slopes down, and the bowl rounds out the D. The counter stays empty, so nothing is drawn *inside* the letter.
  - **Mark (`src/components/ui/Logo.tsx`):** New `LogoMark` component rendering a single stroked path on a 24-unit grid (`stroke="currentColor"`, `strokeWidth 2.4`). Monochrome by design so it inherits text color on any surface. Geometry was prototyped and rendered at 240/64/30/28/22/16px before locking the path.
  - **Usage:** `Navbar.tsx` and `Footer.tsx` now place the mark before the wordmark (`h-7` and `h-8`, `gap-2`), inheriting the existing `group-hover` fade. The mobile drawer has no wordmark, so it needed no change.
  - **Favicon (`public/favicon.svg`):** Same path, warm white (`#FCFAF5`) on the `#202020` rounded badge. The old D-plus-lime-dot glyph is gone; the mark is now a line D whose summit reads at 16px.
  - **Verified:** `npm run build` clean (0 TypeScript errors, 34 modules, 2.69 kB HTML, 5.39 kB gzip CSS, 61.65 kB gzip JS). Rendered at multiple sizes to confirm the D stays legible at favicon scale.

- **Release:** `package.json` and `package-lock.json` bumped `0.7.0` → `0.8.0`.

---

## [0.7.0] — 2026-12-02

### Indonesian Localization (EN/ID)

- **`feat(i18n): add English/Indonesian locale layer with auto-detect and EN/ID toggle`**
  - **Details:** The site was English-only, which added friction for Indonesian SMBs and founders. All user-facing copy now lives in two typed dictionaries, and a locale provider selects one at runtime. No i18n library was added; the layer is a React context plus the content files.
  - **Content model (`src/content/`):** `types.ts` defines `Locale` and a single `SiteContent` interface covering navigation, hero, work, services, about, tech, contact, footer, mobile menu, gallery UI, and ARIA labels. `en.ts` carries the existing English copy moved verbatim out of the components; `id.ts` carries the Indonesian version. `index.tsx` holds `locales`, `LocaleProvider`, `useContent()`, and `useLocale()`.
  - **Locale behavior:** `detectLocale()` reads `localStorage['dolonda-locale']` first, then falls back to `navigator.languages` (an `id` prefix selects Indonesian, everything else English). Changing the locale persists the choice and updates `document.documentElement.lang`, `document.title`, and the meta description. Static OG/Twitter tags remain English because per-locale URLs are out of scope.
  - **Toggle:** New `ui/LanguageToggle.tsx`, a two-segment EN/ID pill with `role="group"`, a localized `aria-label`, `aria-pressed` state, and the standard blue focus ring. It sits beside the desktop CTA and inside the mobile drawer.
  - **Structural data:** `data/projectAssets.ts` is the single source for project ids, numbers, badges, technologies, images, and gallery sources. `getProjects(locale)` merges those assets with the per-locale `projects` copy. `data/contact.ts` now stores `whatsappNumber` and the WhatsApp prefill text moved into content, so the greeting is localized. `data/{projects,services,navigation,techStack}.ts` were deleted once their copy moved into `content/`.
  - **Copy:** Indonesian keeps English technical terms where Indonesian developers and SMBs use them (React, WordPress, offline, build-and-handover), and the hero/drawer CTA reads "Konsultasi Gratis". The About essay renders the brand name in the darker medium weight in both languages, matching the pre-localization design.
  - **Validation (anti-ai-slop skill, `misbahsy/anti-ai-slop`):** `sanitize.py` and `slopcheck.py` scored both dictionaries **99/100**; the only finding was the draft file's own H1, not site copy. An independent reviewer compared the Indonesian against the English original and returned **PASS**: no invented facts, no dropped caveats, 99% length retention. Four translation nits it raised ("effortless", "focused", "handoffs", "free-hosted") were corrected before release.
  - **Known scope:** no per-locale routes, so search engines still see one English page. The `ProjectPreviewMockup` fake UI stays English because it depicts a fictional product.
  - **Verified:** `npm run build` clean (0 TypeScript errors, 33 modules, 2.69 kB HTML, 5.38 kB gzip CSS, 61.51 kB gzip JS); `vite preview` returned HTTP 200.

- **Release:** `package.json` and `package-lock.json` bumped `0.6.0` → `0.7.0`.

---

## [0.6.0] — 2026-12-02

### Positioning, Copy & Social Preview

- **`feat(site): reposition as a problem-first software consultant`**
  - **Details:** The site previously read as a React/TypeScript specialist, which narrowed the offer. Copy now leads with the problem and budget, then names the stack: static pages and WordPress first, React, React Native, and offline desktop software when the project needs it. Services gained starting prices in USD and a scoped WordPress boundary.
  - **Services (`data/services.ts`, `Services.tsx`):** Replaced the three capability rows with **Websites & Landing Pages (From $100)**, **React, React Native & Figma-to-Code (From $150)**, and **Fix My Frontend (From $100)**. `ServiceItem` gained a `price` field, rendered as a mono line under each title. WordPress is explicitly **build-and-handover**: hosting, plugin updates, and backups stay with the client. Section heading changed to "How I Can Help".
  - **Hero:** Tool-agnostic headline "I build and fix websites, web apps, and mobile apps." with a consultant subhead, "Available now", GMT+8, and a stack-neutral status row. Display clamp lowered from `8vw/7rem` to `6.5vw/5.5rem` so the longer headline keeps the subhead and CTAs above the fold.
  - **About:** Replaced the agency-style narrative and the three "Working Principles" paragraphs with a grounded founder essay: smallest stack first, WordPress or static when it fits, strict TypeScript when React is needed, no handoffs. Background table consolidated to Experience, Focus, Location, Languages.
  - **Selected Work:** POS copy now opens with the business outcome (offline sales, visible cash differences at shift end) before the technical notes. Bali Villa copy split back into `description` (concept and booking intent) and `architectureNote` (mobile-first grid).
  - **Tech Stack (`data/techStack.ts`):** Rebuilt the three pillars as **Web, CMS & Styling**, **Apps, State & Build**, and **Desktop, Storage & Hosting** so WordPress, Cloudflare Pages, Electron, SQLite, and Zustand have an honest home. Heading changed to "Tools & Stack"; the "every tool backed by day-to-day production proficiency" claim was removed.
  - **Contact & Footer:** Availability "Open for Q1 / Q2 Engagements" → "Available now"; headline → "Need help with a website or app?"; GMT+7 → GMT+8. Footer statement → "Right-sized websites and apps by Ardi."
  - **Types & data:** `ContactInfo` fields renamed `whatsappPlaceholder` / `linkedinPlaceholder` / `githubPlaceholder` → `whatsappUrl` / `linkedinUrl` / `githubUrl` (the URLs are real, not placeholders). Prose em dashes removed across section copy, headings, footnotes, and ARIA labels.
  - **Social preview:** Added `public/og-image.png` (1200×630) built from the site palette and the real Lorongsatu 21 POS capture, with `og:image`, `og:image:width/height/alt`, and `twitter:image` wired in `index.html` using absolute URLs. Page title and meta description rewritten.
  - **Mobile menu:** While the drawer is open the header now sits above it (`z-[60]` vs the drawer's `z-50`), so the animated hamburger-to-X toggle is visible and clickable instead of being painted under the overlay. Drawer footer updated to "Software Consultant & Developer".
  - **Verified:** `npm run build` clean (0 TypeScript errors, 32 modules, 2.69 kB HTML, 5.33 kB gzip CSS, 57.19 kB gzip JS). OG PNG confirmed 1200×630.

- **Release:** `package.json` and `package-lock.json` bumped `0.5.0` → `0.6.0`.

### Documentation & Domain Configuration

- **`chore: update domain from dolonda.com to dolonda.my.id`**
  - **Details:** Standardized the canonical brand domain across SEO metadata, crawler directives, project documentation, and task roadmaps from `dolonda.com` to `dolonda.my.id`.
  - **Changes:**
    - `index.html` — updated `rel="canonical"` and `og:url` to `https://dolonda.my.id`.
    - `public/robots.txt` — updated `Sitemap:` URL to `https://dolonda.my.id/sitemap.xml`.
    - `AGENTS.md`, `README.md`, `docs/PROJECT_BRIEF.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/ANTI_SLOP_GUIDELINES.md`, `tasks/MVP.md`, and `tasks/BACKLOG.md` — replaced all `dolonda.com` domain, email (`hello@dolonda.my.id`), and subdomain references.
  - **Verified:** 0 remaining `dolonda.com` matches; `npm run build` clean (`tsc && vite build`, 32 modules, 57.71 kB gzip JS, 5.32 kB gzip CSS).

- **`32cb693`** — `docs: update README to match 0.5.0 state and repository structure`
  - **Details:** Rewrote `README.md` to reflect the `0.5.0` codebase, replacing outdated MVP copy and deleted component references (`Container`, `Button`, `ServiceCard`, `TechBadge`, `src/assets/`).
  - **Changes:** Documented **Lorongsatu 21 POS** (*Client Work*, pilot, 7 WebP captures) and **Bali Villa Website** (*Concept Study*), aligned capability titles with `src/data/services.ts`, updated the technology/palette summary (`Geist` & `Geist Mono`, `#FCFAF5`/`#FFFFFF`/`#202020`/`#1D4ED8`/`#C7F36B`, 3-value radius scale), and converted documentation links to repo-relative paths.

---

## [0.5.0] — 2026-11-26

### Design System — Typography, Radius, Palette & Dead Code

All of the following landed in one unreleased batch; nothing was pushed between them, so they share a single version.

- **`refactor(design-system): adopt Geist and unify corner radius scale`**
  - **Typography:** Replaced the three-family stack (Space Grotesk / Inter / JetBrains Mono) with **Geist** for both display and body, plus **Geist Mono** for technical text. This mirrors x.ai's structure — one grotesque for headings *and* body, one mono for metadata. x.ai's own display face (XVF, variable 200–800) is proprietary and cannot be licensed, so Geist is the open-source substitute; both Geist families are served by Google Fonts.
  - **Consequence:** Hierarchy is now carried entirely by size, weight, and tracking rather than by switching typefaces. The `tracking-tight` and `leading-[0.95]` discipline becomes load-bearing.
  - **Radius:** Collapsed 6 ad-hoc radius values into a closed four-step scale (§4.3). All CTAs now use `rounded-full` (hero, navbar, mobile drawer, Contact email + WhatsApp) — previously hero and Contact were sharp while the nav CTA was a pill. Hamburger moved `rounded-lg` → `rounded-full`; mockup outer frames dropped `rounded-2xl` → square (they sat inside square frames, leaving visible corner gaps); mockup status dot `rounded-sm` → `rounded-full`; mockup chip `rounded` → `rounded-md`.
  - **Changes:** `tailwind.config.js` (fontFamily), `index.html` (Google Fonts URL), `styles/index.css` (base family + heading + mono rules), `sections/Hero.tsx`, `sections/Contact.tsx`, `layout/Navbar.tsx`, `ui/ProjectPreviewMockup.tsx`. Docs updated: `AGENTS.md`, `DESIGN_SYSTEM.md` (new §4.3 + corrected component specs), `ARCHITECTURE.md`, `PROJECT_BRIEF.md`, `PRD.md`, `ANTI_SLOP_GUIDELINES.md`, `README.md`.

- **`refactor(theme): brighten canvas, lift cards to white, replace indigo with blue`**
  - **Why:** telli.com's palette was extracted (OKLCH tokens) and found to be structurally near-identical to Dolonda's — same warm-cream canvas, same near-black ink, same hairline borders. The one meaningful gap: their accent (`#004FE1`) passes AA for body text at 6.28:1, while Dolonda's indigo stopped at 3.95:1 and could only be used at large sizes.
  - **Surfaces:** `canvas` `#F5F3EE` → `#FCFAF5`; `canvas-card` `#FAF9F5` → `#FFFFFF`; `canvas-subtle` `#EFECE4` → `#F1EFE9`. The card lift to pure white was required — the brighter canvas (L .957) would otherwise have left the card (L .947) *darker* than the page, inverting elevation.
  - **Accent:** `indigo` token renamed to `blue` — keeping the name "indigo" on a blue value would have been a lasting lie. `blue-accent` `#1D4ED8` (6.4:1 on canvas) for light surfaces; `blue-light` `#8FB0FF` (7.6:1 on ink) for dark surfaces. All 27 `indigo-accent` usages migrated.
  - **Lime retained:** `#C7F36B` stays as the brand signature and is the *only* accent legible on `bg-ink` (12.8:1). The telli blue fails there (2.4:1), so swapping it out would have left the dark Contact panel and the dark SaaS mockup without a readable accent. The two accents now have distinct, non-overlapping jobs.
  - **Dark-surface fix:** the two `POST`/`GET` labels inside the dark mockup panel moved to `blue-light` — the deeper `blue-accent` would have dropped to 1.83:1 on that panel.

- **`refactor(ui): remove dead code and square text-link focus rings`**
  - **Dead code removed:** `ui/SectionHeading.tsx` deleted — it was never imported anywhere (0 references); its two accent colours had been migrated in the palette pass, which was the only change keeping it alive. `Project.previewNote` and `ContactInfo.availability` removed from the types and their data files — both were populated in `src/data/` but never rendered. `lime.light` token removed — never referenced.
  - **Radius finding (better-ui skill):** a review against the concentric-radius rule surfaced the actual inconsistency — nine text links carried `rounded-sm` on their focus ring while five identical ones had no radius at all, so focus rings were inconsistently square vs rounded across the page. All text-link focus wrappers now use `rounded-sm`, matching §4.3. The one deliberate exception is the full-bleed media button in `ProjectCard` (`ring-inset` inside a square frame), which correctly stays square.
  - **Not a finding:** `rounded-full` buttons with padding and `rounded-xl` mockup panels with padding are not concentric violations — they are outermost surfaces, with no nested radius inside them.
  - **Changes:** deleted `ui/SectionHeading.tsx`; `types/index.ts`, `data/projects.ts`, `data/contact.ts`, `tailwind.config.js`; focus rings in `sections/Hero.tsx`, `sections/Services.tsx`, `sections/Contact.tsx`, `ui/ProjectCard.tsx`.

- **`style(work): render all badges as pills`**
  - **Details:** with the project status badge now a pill, the remaining square chips (tech tags, service deliverable tags, the mockup cluster chip) were the last elements at the same visual weight with mismatched corners. All badges, chips and tags are now `rounded-full`, matching the button treatment. Tech tags and deliverable tags keep their hairline outline; only the shape changed.
  - **Design system:** §4.3 rewritten around one rule — *anything that reads as a badge, chip, tag or pill is `rounded-full`, with no exceptions*. `rounded-md` is gone from the scale entirely (3 values remaining: `full`, `xl`, `sm`); the "one shape for badges" rule is now explicit so the earlier square-vs-pill split cannot return. §5.2, §5.3 and §5.4 updated to match.
  - **Agent rules:** `AGENTS.md` now carries the radius scale in its Styling & CSS section (it had colours and typography but no radius rule at all, which is how the drift happened). States the three values, that badges are always pills, and that structural surfaces stay square.
  - **Precedence:** this supersedes the previous "static metadata chips stay square to preserve the editorial grid" note. Badges are uniform; only structural surfaces (section frames, cards, image frames) stay square.
  - **Changes:** `ui/ProjectCard.tsx` (tech tags, status badge), `sections/Services.tsx` (deliverable tags), `ui/ProjectPreviewMockup.tsx` (cluster chip); `DESIGN_SYSTEM.md` §4.3 + §5.2/5.3/5.4.
  - **Verified:** browser screenshots at 1440px confirm tech pills, deliverable pills and both status tones; true-375px render (via fixed-width iframe) confirms the pills wrap cleanly with **no horizontal overflow** (`scrollWidth === clientWidth === 375`).
  - **Verified (whole batch):** 0 TypeScript errors · clean build · 32 modules · 57.71 kB gzip JS · 5.32 kB gzip CSS.

- **Release:** `package.json` and `package-lock.json` bumped `0.4.1` → `0.5.0` (single bump for the whole batch).

## [0.4.1] — 2026-11-26

### Gallery — Image Loading State

- **`fix(work): show loading state while gallery screenshots decode`**
  - **Details:** Navigating the gallery swapped the image with no feedback, so a slow network showed an empty frame. Each screenshot now renders a small mono "Loading image" status with a pulsing hairline, then fades in over 300 ms once decoded.
  - **Correctness details:** Each slide is keyed by index, so the state resets per image; a cached image is detected via `img.complete` on mount so the indicator never flashes on repeat views; the status uses `role="status"` for assistive tech; `prefers-reduced-motion` already collapses the fade through the global CSS rule.
  - **Changes:** `ui/ProjectGallery.tsx` — new internal `GalleryImage` component; stage wrapper set to `relative` to anchor the overlay.
  - **Verified:** 0 TypeScript errors · clean build · 57.77 kB gzip JS · 5.37 kB gzip CSS.

- **Release:** `package.json` and `package-lock.json` bumped `0.4.0` → `0.4.1`.

## [0.4.0] — 2026-11-26

### Selected Work — Screenshot Gallery & Founder Nickname

- **`feat(work): add project screenshot gallery and use Ardi across the interface`**
  - **Details:** Project previews were static — the only way to see the product was the single image inside the card. Clicking a preview (or its "View gallery" link) now opens a full-screen gallery over a blurred canvas: a centred media frame with previous/next controls, dot indicators, per-screen captions, `←`/`→` keyboard support, `Escape`/backdrop close, focus trapping, and body scroll lock. The Selected Work section itself remains the asymmetric editorial grid from 0.3.0; the carousel exists only inside the gallery.
  - **Screenshots:** Replaced the single composite collage with seven real POS captures — checkout, cash payment, receipt success, shift gate, product management, daily reports, and store settings/receipt preview. Captions describe only what each screen shows; the previous placeholder slides are gone.
  - **Assets:** Converted the source PNGs (3024×1964, ~3.05 MB total) to 2000px-wide WebP at quality 90 — **487 kB total, an 84% reduction** — and verified text remains crisp. `previewImage` now uses `lorongsatu21-1.webp`; the old collage and source PNGs were removed.
  - **Naming:** Visible copy now uses **Ardi** (hero masthead and intro, About aria-label/signature/essay, Selected Work footnote, footer, mobile menu, WhatsApp greeting). SEO descriptions read **"Suardi (Ardi)"**, and the About essay opens with "I'm Ardi (Suardi)" to keep the full name discoverable. LinkedIn/GitHub profile URLs are unchanged.
  - **Project list:** Removed the SaaS Analytics Dashboard concept, leaving Lorongsatu 21 (`01`) and Bali Villa (`02`).
  - **Changes:**
    - **`types/index.ts`** — added `ProjectShot` (`label`, optional `caption`/`src`/`mockup`) and `Project.gallery`.
    - **`data/projects.ts`** — added gallery entries for all projects; switched Lorongsatu preview and gallery sources to WebP.
    - **`ui/ProjectGallery.tsx`** (new) — dialog with arrow/dot navigation, captions, keyboard handlers, Tab trap, focus restore, and scroll lock; CSS-mockup and placeholder branches for concept studies and pending captures.
    - **`ui/ProjectCard.tsx`** — media is a gallery trigger; restored `lg:col-span-5` on the text column; preview centred with `object-contain object-center`; gallery link moved to its own footer line.
    - **`sections/SelectedWork.tsx`** — owns the active-project state and renders the gallery.
  - **Known limitation:** `ProjectPreviewMockup` still contains the SaaS telemetry fallback branch, now unreachable since Bali Villa is the only mockup-backed project.
  - **Verified:** 0 TypeScript errors · clean build · 57.62 kB gzip JS · 5.30 kB gzip CSS.

- **Release:** `package.json` bumped `0.3.0` → `0.4.0`; `package-lock.json` synced from a stale `0.2.1` to `0.4.0`.

## [0.3.0] — 2026-11-26

### Selected Work — First Commissioned Case Study & Asymmetric Showcase Grid

- **`feat(work): add Lorongsatu 21 POS and rebuild Selected Work as an asymmetric showcase grid`**
  - **Details:** The portfolio only contained two self-initiated concept studies, with no evidence of shipped client software. Lorongsatu 21 POS — an offline-first Electron retail POS built for a retail store — became project `01`, pushing the concept studies to `02` and `03`. The section was rebuilt in the same pass: it previously paired a single landscape screenshot with a wall of prose, which forced `object-cover` to discard ~40% of the image's width. Media now takes 7 of 12 columns with a composited portrait collage, alternating sides per card.
  - **Honesty corrections:** The section intro and authenticity footnote both previously asserted that *everything* on the page was concept work — a false claim once commissioned work was listed. The footnote is now scoped to concept studies only. All POS claims are scoped to **pilot deployment**, since the app is not yet in daily production use at the store.
  - **Changes:**
    - **`data/projects.ts`** — added `lorongsatu21-pos` (Client Work, Electron/React/TypeScript/SQLite/Tailwind/Zustand) with case-study copy describing the strict main/renderer IPC boundary, integer-cent money storage, and the blind shift-close count; renumbered `bali-villa` → `02` and `saas-dashboard` → `03`.
    - **`types/index.ts`** — replaced the boolean `isConcept` with `badgeLabel` + `badgeTone` (`'concept' | 'commissioned'`) so badges are data-driven rather than hardcoded; added optional `previewImage`; dropped the unused `liveUrlPlaceholder` / `repoUrlPlaceholder` fields.
    - **`ProjectCard.tsx`** — `grid-cols-12` with `lg:col-span-7` media and `lg:col-span-5` text; `lg:order-1/2` alternates which side the media sits on. Commissioned badges take a lime fill with charcoal text (`#C7F36B` / `#202020`, ~13:1) instead of lime text on the warm canvas, which would have failed WCAG AA. Cards without a `previewImage` fall back to the code-rendered mockup.
    - **`SelectedWork.tsx`** — intro copy now reads "Client work and concept studies"; footnote scoped to concept work only; `aria-label` narrowed from "Selected Work & Concept Projects".
    - **`public/work/lorongsatu21-collage.webp`** — two real in-store screenshots (point-of-sale, reports dashboard) trimmed of the macOS window bezel (top 66px) and composited into one portrait collage: POS in front, reports floating over its lower edge so it covers only repetitive product rows while leaving the cart totals visible. Composed at ratio **0.8339** against the media cell's **0.796–0.834**, on a shared `#EFECE4` tint so residual letterboxing is invisible. 60 kB.
  - **The geometry, precisely:** the media cell measures 666×837 (ratio 0.796) at desktop while a landscape screenshot is 1.593, so `object-cover` scaled it 1.68× and discarded ~40% of the width — the reported truncation. Compositing into a portrait canvas at the cell's own ratio removes the mismatch rather than hiding it, and `object-contain` guarantees no future crop.
  - **Deliberately rejected from the reference layout:** filter tabs (3 projects cannot justify tab UI), centred heading with eyebrow chip, indigo wash at scale, and uniform soft-shadowed card grids — all banned by `docs/ANTI_SLOP_GUIDELINES.md`.
  - **Known limitation:** only project `01` has real artwork. Bali Villa and SaaS Dashboard remain CSS mockups whose height is driven by their text column, so the three cards do not share a media height.
  - **Verified:** 0 TypeScript errors · clean build · 56.05 kB gzip JS · 4.99 kB gzip CSS. Measured at 1440 / 1280 / 834 / 390px: `scrollWidth === clientWidth` (no horizontal overflow) at every breakpoint; mobile cell ratio 0.834 vs natural 0.834 (0.002% deviation).

## [0.2.2] — 2026-11-26

### Navigation Scroll Behaviour & Contact Details

- **`afd25c7`** — `fix(nav): smooth-scroll anchors and clear hash on wordmark home click`
  - **Details:** Anchor navigation previously jumped instantly because `scroll-behavior` was never enabled. The wordmark also used `href="/"`, which triggered a full document reload — losing position with no smooth transition.
  - **Changes:**
    - **`styles/index.css`** — added `scroll-behavior: smooth` and `scroll-padding-top: 5rem` to `html`, so all in-page links animate and the 80px sticky navbar no longer covers section headings. The existing `prefers-reduced-motion` block still forces `auto`.
    - **`Navbar.tsx`** — wordmark keeps `href="/"` for no-JS and modifier-click (new tab) behaviour, but intercepts plain left-clicks: `preventDefault()`, clears a stale hash with `history.replaceState()` (no reload, no history entry), then `window.scrollTo({ top: 0 })` with a reduced-motion check.

- **`ee591ba`** — `fix: adjust readme and contact placeholder`
  - **Details:** Replaced placeholder contact details with the founder's real destinations and corrected the clone URL.
  - **Changes:** `data/contact.ts` now uses `hello@dolonda.my.id`, the real WhatsApp number, `linkedin.com/in/muhammad-suardi`, and `github.com/suardihaidar`; removed the stale "Placeholder links · pending confirmation" note from `Contact.tsx`; README clone command points at `suardihaidar/dolonda`.

### Documentation & Tooling

- **`2958ce7`** — `docs: document explicit rtk command routing in AGENTS.md`
  - **Details:** Replaced the earlier rtk hook wiring with explicit per-command routing instructions, since no hook is installed.
  - **Changes:** Documented the `rtk git|npm|tsc|lint|test|ls|tree|find|grep|read|diff` subcommands and the `rtk bypass` escape hatch for unusable output.

- **`b5b2b2e`** — `chore: wire rtk output instructions into AGENTS.md`
  - **Details:** First pass at wiring token-efficient command output into the agent workflow.
  - **Changes:** Added `.rtk/filters.toml` and an rtk output section to `AGENTS.md`.

- **`bc91b36`** — `chore: add .codegraph local state to .gitignore`
  - **Details:** Keeps local codegraph index state out of version control.
  - **Changes:** Added the `.codegraph` entry to `.gitignore`.

- **Release:** `package.json` version bumped `0.2.1` → `0.2.2`; duplicate `0.2.0` changelog block merged and missing hashes backfilled for `0.2.1`.

## [0.2.1] — 2026-11-25

### Design Token Discipline & Accessibility Pass

Follow-up to the 0.2.0 anti-slop baseline: arbitrary colour literals replaced with design-system tokens, and a WCAG AA contrast audit applied to metadata text.

- **`7cba392`** — `fix(ui): replace arbitrary color literals with design tokens and correct WCAG AA contrast`
  - **`tailwind.config.js`** — darkened `ink.subtle` from `#827E77` → `#6E6A63` so metadata labels clear WCAG AA (~4.85:1) against the warm canvas instead of ~3.64:1.
  - **`ProjectPreviewMockup.tsx`**
    - Replaced every arbitrary hex value with design tokens (`canvas-subtle`, `canvas`, `ink`, `ink-muted`, `border-subtle`, `border-dark`) across both the Bali Villa and SaaS telemetry mockups.
    - Dark SaaS mockup now derives its full palette from `bg-ink` / `text-canvas` opacity steps instead of `zinc-*` and `#18181B` literals; inner panes raised to `canvas/10` so their `border-dark` outlines stay visible.
    - Bali mockup inner room cards use the elevated `canvas-card` token so they separate from the `canvas-subtle` container.
    - Promoted the Bali mockup inner heading from `h4` → `h3` for a valid heading order.
    - Telemetry success/delta accents (`emerald-400/700`) swapped for `lime-accent`; HTTP method labels (`sky-400`) swapped for `indigo-accent`.
  - **`Contact.tsx`** — `zinc-400/500/600` replaced with `text-canvas` opacity steps; body copy set to `text-canvas/75` to keep it visually subordinate to the display headline. The email-copy button keeps its `aria-label` because its visible text alone does not convey the copy action.
  - **`Hero.tsx`** — status row `text-xs` → `text-sm`; stack line moved from `text-indigo-accent` to `text-ink-muted font-medium`.
  - **`ProjectCard.tsx`** — decorative preview wrapper marked `aria-hidden="true"` so assistive tech skips the simulated UI.
  - **`MobileMenu.tsx`** — removed dead `animate-in slide-in-from-top duration-200` classes (`tailwindcss-animate` is not installed, so the drawer had no animation to begin with).
  - **Build:** 0 TypeScript errors · 416ms · 55.34 kB gzip JS · 4.96 kB gzip CSS (CSS down 0.10 kB).

- **`858fb40`** — `chore: remove unused Button component`
  - **Details:** Deleted `src/components/ui/Button.tsx`. It was never imported anywhere; every button in the app is styled inline, and its variants had drifted (focus rings, ring offsets) since nothing exercised them.
  - **Changes:** Also corrected the `docs/ARCHITECTURE.md` file tree and component diagram, which still listed the already-deleted `Container.tsx`, `ServiceCard.tsx`, and `TechBadge.tsx`.

## [0.2.0] — 2026-11-21

### Project Foundation & Architecture (Stage 1 & 2)

- **`df3bfa1`** — `docs: establish project foundation and architecture`
  - **Details:** Initial repository commit establishing governing architecture and product specifications.
  - **Changes:** Created `AGENTS.md`, `README.md`, `docs/PROJECT_BRIEF.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `tasks/MVP.md`, and `tasks/BACKLOG.md`.

- **`8a806c2`** — `feat: complete stage 2 project foundation with vite, react, typescript, and tailwind`
  - **Details:** Established project scaffolding, dependencies, build toolchain, and design token integration.
  - **Changes:** Configured `package.json`, `tsconfig.json` (strict mode), `vite.config.ts`, `tailwind.config.js` (custom tokens for canvas, ink, lime, indigo), and strongly typed data models in `src/data/`.

### Section Implementations (Stage 3)

- **`d38addf`** — `feat: implement accessible sticky navbar and mobile menu drawer`
  - **Details:** Implemented the responsive navigation header and mobile drawer.
  - **Changes:** Added `src/components/layout/Navbar.tsx` with scroll-activated backdrop blur and `src/components/layout/MobileMenu.tsx` with keyboard focus management and Escape key dismissal.

- **`ae706ee`** — `feat: implement editorial hero section and reusable button primitive`
  - **Details:** Constructed the primary hero section and the foundational polymorphic button component.
  - **Changes:** Added `src/components/sections/Hero.tsx` with live availability status badge, display typography, and dual CTAs; created `src/components/ui/Button.tsx`.

- **`3d0ed42`** — `feat: implement selected work section with concept cards and visual mockups`
  - **Details:** Built the portfolio showcase for *Bali Villa Website* and *SaaS Analytics Dashboard* concept studies.
  - **Changes:** Created `src/components/sections/SelectedWork.tsx`, `src/components/ui/ProjectCard.tsx`, and `src/components/ui/ProjectPreviewMockup.tsx` featuring code-rendered responsive mockups, strict concept tags, and the Dolonda Integrity Guarantee.

- **`db5ccab`** — `feat: implement services section with 3 core offerings and problem-solving focus`
  - **Details:** Formatted the three core service offerings (Website Development, Frontend Development, UI Improvements) into an editorial 3-column layout.
  - **Changes:** Created `src/components/sections/Services.tsx` and `src/components/ui/ServiceCard.tsx` with `JetBrains Mono` numbering (`01`, `02`, `03`) and deliverables checklists.

- **`711f50a`** — `feat: implement about section highlighting founder background, ethos, and principles`
  - **Details:** Introduced Suardi as the founder and creative developer behind Dolonda, emphasizing >7 years of software engineering experience.
  - **Changes:** Created `src/components/sections/About.tsx` featuring the three core operating principles (Rigor, Craft, Clarity), founder monogram card, and authentic ethos pull quote.

- **`27568d6`** — `feat: implement vetted technology stack section with responsive badges`
  - **Details:** Built the technology capabilities grid showcasing 10 production-vetted tools (React, React Native, TypeScript, Tailwind CSS, etc.).
  - **Changes:** Added `src/components/sections/TechStack.tsx` and `src/components/ui/TechBadge.tsx` featuring a responsive 5-column layout and the "Zero Bloat Philosophy" callout.

- **`8b8cecc`** — `feat: implement high-impact contact section with email clipboard utility and placeholders`
  - **Details:** Built the primary contact section as an editorial Charcoal card with Warm Off-White typography and Electric Lime highlights.
  - **Changes:** Created `src/components/sections/Contact.tsx` with a 1-click clipboard email copy utility, direct `mailto:` link, WhatsApp prefilled chat button, and social placeholders.

- **`e684a4f`** — `feat: complete stage 3 section implementation with editorial footer and root assembly`
  - **Details:** Completed Stage 3 by implementing the editorial footer and assembling all 8 sections into `App.tsx`.
  - **Changes:** Added `src/components/layout/Footer.tsx` with smooth back-to-top scroll trigger, quick navigation links, social placeholders, and copyright notice.

### Fixes & Refinements

- **`a602157`** — `feat: complete quality refinement audit and cloudflare pages deployment verification`
  - **Details:** Completed Stage 4 (Quality & Refinement Audit) and Stage 5 (Cloudflare Pages deployment verification).
  - **Changes:** Enhanced `index.html` with canonical URL, theme color, Open Graph, and Twitter Cards; created `public/robots.txt`; confirmed static bundle compiles cleanly into `dist/`.

- **`5f9b153`** — `fix(contact): resolve CSS cascade collision on whatsapp button in dark card`
  - **Details:** Resolved a Tailwind CSS specificity conflict where `.text-ink` overrode `.text-canvas` on dark surfaces, causing the WhatsApp button text to be invisible (black-on-black).
  - **Changes:** Added `variant="secondary-dark"` in `Button.tsx`, forwarded `props` to anchor elements, and added an external link icon.

### Anti-Slop First Pass

- **`12cf55f`** — `refactor: anti-ui-slop design system review and layout refinement`
  - **Details:** Comprehensive audit and elimination of generic AI visual tropes in accordance with anti-slop principles. Superseded by the Phase 2–7 transformation below, but kept for history.
  - **Changes:**
    - Replaced generic pulsing green ping badge in Hero with clean monospace metadata coordinates.
    - Overhauled SaaS concept mockup to replace fake, cliché bar graphs ("Vortex Pulse") with an authentic developer telemetry routing table and latency diagnostics.
    - Elevated luxury hospitality mockup (Villa Asmara) with refined architectural typography framing.
    - Eliminated generic `✓` checkmarks in Services cards in favor of clean editorial dashes (`—`).
    - Removed nested "cards-inside-cards" in the About section in favor of a clean, structured typographic table with hairline dividers.
    - Cleaned up Technology Stack badges into cohesive engineering clusters.
    - Removed blurred neon radial gradient blobs (`blur-3xl`) from the Contact section for crisp contrast.
    - Codified permanent anti-slop guidelines in `docs/ANTI_SLOP_GUIDELINES.md` and updated `AGENTS.md`.

### Anti-Slop Phase 2–7 Full Editorial Transformation

- **`89a754d`** — `refactor: anti-slop phase 2-7 full editorial transformation`
  - **Details:** Complete editorial redesign across all 8 sections applying miqdadbadjuber anti-slop delivery gate requirements. Eliminates all consecutive identical card grids, resume bullet lists, accent scattering, and robotic copy.
  - **Changes:**
    - **Phase 1 — Foundation:** Refined `tailwind.config.js` with `ink.muted`/`ink.subtle` tokens, letter-spacing tokens; updated `types/index.ts` to replace `TechItem` with `TechPillar`, add `Project.role`/`architectureNote`, rename `capabilities` → `deliverables`.
    - **Phase 2 — Hero:** Monumental display headline at `clamp(3.25rem,8vw,7rem)` with `−0.035em` tracking; replaced generic availability pill with geographic micro-masthead row; removed capability matrix column; simplified to single primary CTA + plain-text secondary link.
    - **Phase 3 — Selected Work:** Eliminated all `↳` arrow bullet lists; replaced with editorial case study prose (description + architecture note); full-bleed bordered layout (no `rounded-3xl` card boxes); `projects.ts` gains `role`/`architectureNote` fields.
    - **Phase 4 — Services:** Eliminated 3-column card grid; replaced with hairline `divide-y` row layout; `services.ts` renamed `capabilities` → `deliverables`; inline discuss link replaces banner box; deleted `ServiceCard.tsx`.
    - **Phase 5 — About:** Removed boxed monogram `S.` card; full-width editorial pull-quote at `clamp(1.5rem,3vw,2.25rem)`; prose working principles replace nested principle cards; minimal signature timeline table.
    - **Phase 6 — TechStack:** Eliminated 10-badge grid; replaced with 3-pillar bordered typographic catalog; removed standalone HTML/CSS/Git badges; `techStack.ts` reorganised as `TechPillar[]`; deleted `TechBadge.tsx`.
    - **Phase 7 — Contact:** Monumental `h2` display headline replaces `SectionHeading` above card; squared button borders; WhatsApp button uses correct `text-canvas` on `bg-ink`; added Bandung/Jakarta UTC+7 local time row.
    - **Build:** 0 TypeScript errors · 721ms · 55.5kB gzip JS.

### Anti-Slop Refinement (Fixes)

- **`de37b9f`** — `fix: remove all decorative lime-accent slop dots and stray accent misuse`
  - **Details:** Comprehensive cleanup of decorative lime-accent dots across all components, restoring strict accent discipline as per anti-slop guidelines.
  - **Changes:**
    - **Hero:** Removed rounded-full availability dot from status row (text alone is sufficient)
    - **Contact:** Removed rounded-full dot from availability row (text-lime-accent label is enough)
    - **Footer:** Reverted back-to-top arrow from text-lime-accent to ink-subtle
    - **ProjectPreviewMockup:** Replaced bg-lime-accent brand block with bg-zinc-600 neutral; replaced text-lime-accent GET label with text-sky-400 (HTTP method convention)
    - **Button.tsx:** Removed unused lime variant from union type to prevent future misuse
  - **Lime discipline:** Now reserved to exactly 3 uses: wordmark dot (Navbar + Footer), headline terminal period (Hero + Contact), and focus-visible accessibility rings.

- **`cf460ee`** — `fix: remove remaining recorative lime-accent slop dots`
  - **Details:** Continued cleanup of remaining decorative lime-accent dots identified during anti-slop audit.
  - **Changes:**
    - **Footer:** Removed decorative lime dot from back-to-top icon
    - **Navbar:** Removed decorative lime dot from back-to-top icon
    - **Contact:** Refined availability row dot styling
    - **Hero:** Refined availability row dot styling
    - **TechStack:** Refined accent usage in tech badge labels
    - **ProjectPreviewMockup:** Refined accent usage in brand block

### Build Toolchain Updates

- **`a35cf25`** — `chore: upgrade vite and @vitejs/plugin-react to latest version`
  - **Details:** Updated build toolchain dependencies to latest stable versions.
  - **Changes:**
    - **package.json:** Upgraded `vite` and `@vitejs/plugin-react` to latest versions
    - **package-lock.json:** Updated dependency tree (557 insertions, 1151 deletions)
