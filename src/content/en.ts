import { SiteContent } from './types';

export const en: SiteContent = {
  meta: {
    title: 'Dolonda | Websites and apps by Ardi',
    description:
      'Dolonda is the independent practice of Muhammad Suardi (Ardi), a software engineer and consultant in Indonesia.',
  },
  lang: {
    groupLabel: 'Language',
    en: 'EN',
    id: 'ID',
  },
  nav: {
    homeAria: 'Dolonda: Home',
    mainAria: 'Main Navigation',
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Work', href: '#work' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    aria: 'Introduction & Overview',
    mastheadName: 'Ardi',
    mastheadLocation: 'Indonesia · GMT+8',
    mastheadRole: 'Software Consultant & Developer',
    headline: 'I build and fix websites, web apps, and mobile apps.',
    bio: 'Over seven years of software engineering experience. I recommend what fits your problem and budget: a static site, WordPress, React, React Native, or custom desktop software.',
    workCta: 'View Selected Work',
    talkCta: "Let's Talk →",
    status: ['Available now', 'Remote · Worldwide', 'Websites · Web & mobile apps · Frontend fixes'],
  },
  work: {
    aria: 'Selected Work',
    label: '01 / Work',
    title: 'Selected Work',
    intro: 'Client work, anonymized employer products, and concept studies across desktop and web interfaces.',
    footnote: (year) =>
      `Concept studies are self-initiated explorations of layout and frontend architecture, not commissioned client work. (Ardi, ${year})`,
    engineeringLabel: 'Engineering Approach',
    roleLabel: 'Role',
    viewGallery: 'View gallery',
    viewLive: 'View live site',
    openGalleryAria: (title) => `Open ${title} gallery`,
    galleryAria: (title) => `${title} gallery`,
    closeAria: 'Close gallery',
    previousAria: 'Previous screenshot',
    nextAria: 'Next screenshot',
    slidesAria: 'Gallery slides',
    showAria: (label) => `Show ${label}`,
    loadingImage: 'Loading image',
  },
  projects: {
    'lorongsatu21-pos': {
      title: 'Lorongsatu 21 POS',
      category: 'Retail Point of Sale',
      badgeLabel: 'Client Work',
      description:
        'Cashiers can ring up sales without an internet connection, and any cash difference shows up clearly when a shift ends. Built for a retail store selling clothing, stationery, and photocopy services, the interface uses large click targets, keyboard-driven checkout, and a setup that works offline because cashiers are not technical users. Delivered to the store for demo and user acceptance testing.',
      role: 'Architecture & Full-Stack Development',
      architectureNote:
        'The UI renderer has no direct access to the database. All SQLite reads and writes stay inside the Electron main process, exposed to React through a typed context bridge across twelve IPC namespaces. Prices and totals are stored as integer cents to prevent rounding drift, and shift close uses a blind count where the cashier enters physical cash before seeing the expected total.',
      gallery: [
        {
          label: 'Kasir / Checkout',
          caption:
            'Product grid, stock badges, and category filters built for fast, keyboard-driven lookup.',
        },
        {
          label: 'Pembayaran Tunai',
          caption: 'Cash payment with quick-amount keys and live change calculation.',
        },
        {
          label: 'Pembayaran Berhasil',
          caption: 'Receipt preview and print step. The sale is already committed locally.',
        },
        {
          label: 'Shift Gate',
          caption: 'The register stays locked until an opening shift is recorded.',
        },
        {
          label: 'Manajemen Produk',
          caption: 'Inventory table with low-stock alerts, CSV import, and inline editing.',
        },
        {
          label: 'Laporan & Analitik',
          caption: 'Daily sales, expenses, and estimated profit read from the local database.',
        },
        {
          label: 'Pengaturan & Struk',
          caption: 'Store profile and receipt footer with a live preview of the printed output.',
        },
      ],
    },
    'internal-access-portal': {
      title: 'Internal Access & Chargeback Portal',
      category: 'Employer Work (Anonymized)',
      badgeLabel: 'Employer Work',
      period: '2023 – 2025',
      description:
        'A web application for a Singapore higher-education client where staff request access to cost codes, owners and admins approve or reject requests, and users raise chargebacks with correct GST totals. Built from the initial commit in about 10 weeks as the sole front-end developer.',
      role: 'Front-End Development',
      architectureNote:
        'Role and privilege checks come from API data rather than hardcoded roles. Expired cost codes cannot be requested, rejections require remarks, and GST is totalled per rate per receipt. Reusable modal, sortable table, and status components handle loading, error, and empty states, and SonarCloud and Trivy scans run in CI.',
      note: 'Confidential client work, described without screenshots or code.',
      gallery: [],
    },
    'multi-brand-ordering-portal': {
      title: 'Multi-Brand Ordering & Loyalty Admin Portal',
      category: 'Employer Product (Anonymized)',
      badgeLabel: 'Employer Work',
      period: '2023 – 2025',
      description:
        'An admin dashboard where brands configure online ordering, delivery, loyalty, and payments through settings pages. I developed and maintained front-end features across it over two years as part of a remote team.',
      role: 'Front-End Development',
      architectureNote:
        'Delivery fees are configured through variables (item and location surcharges, postal code tables, provider criteria) that staff can reorder by drag and drop. Loyalty "auto drive" campaigns are set up by criteria such as birthday and custom date fields, and vouchers support types, discount mode, serial number expiry, and redemption validation. Front-end security fixes from a VAPT report included dependency upgrades, a POST login form, and SRI with HTTPS for CDN scripts.',
      note: 'Employer product, described without screenshots or code. Features vary per brand.',
      gallery: [],
    },
    'bali-villa': {
      title: 'Bali Villa Website',
      category: 'Hospitality Web Experience',
      badgeLabel: 'Concept Study',
      description:
        'A website concept for a fictional clifftop villa in Uluwatu, Bali, built with Astro and React. A dark editorial layout with an animated hero ring and a non-submitting enquiry prototype.',
      role: 'Design & Frontend Development',
      architectureNote:
        'Static Astro pages with React islands for the hero and gallery; the layout scales from a single column on phones to an editorial split above 1024px.',
      gallery: [
        {
          label: 'Hero & Navigation',
          caption:
            'Editorial hero with an animated progress ring, five concept scenes, and one contextual Reserve action.',
        },
        {
          label: 'Accommodation',
          caption:
            'Concept spaces with imagery, spatial detail, and a clear fictional disclaimer. No rates or availability are shown.',
        },
        {
          label: 'Enquiry Flow',
          caption:
            'A non-submitting enquiry prototype: local validation, no transmission, and an explicit “nothing was sent” state.',
        },
      ],
    },
  },
  services: {
    aria: 'Services and Core Offerings',
    label: '02 / Services',
    title: 'How I Can Help',
    note: 'Direct collaboration with Ardi · No subcontracting',
    footerQuestion: 'Have a Figma file, a WordPress site, or a frontend bug?',
    footerLink: 'Discuss it directly →',
    items: [
      {
        number: '01',
        title: 'Websites & Landing Pages',
        price: 'From $100',
        description:
          'Fast business sites and landing pages built to keep ongoing costs low. Static pages deploy free on Cloudflare Pages; WordPress when you need to edit content yourself. WordPress work is build-and-handover: hosting, plugin updates, and backups stay with you or your host. No React unless the site needs it.',
        deliverables: ['Landing pages', 'WordPress build', 'Cloudflare static sites', 'SEO basics'],
      },
      {
        number: '02',
        title: 'React, React Native & Figma-to-Code',
        price: 'From $150',
        description:
          'Figma designs turned into clean frontend code, feature work in React or React Native mobile apps, and custom full-stack or offline desktop apps when off-the-shelf software is not enough. Larger builds are scoped per project.',
        deliverables: ['Figma-to-code', 'React web apps', 'React Native mobile', 'Full-stack builds'],
      },
      {
        number: '03',
        title: 'Fix My Frontend',
        price: 'From $100',
        description:
          'Focused bug-fix sprints for existing websites and web apps. Broken mobile layouts, CSS overlap, and interaction bugs resolved so your current interface works reliably.',
        deliverables: ['Responsive fixes', 'CSS cleanup', 'Form validation', 'UX refinements'],
      },
      {
        number: '04',
        title: 'Ongoing React & React Native Work',
        price: 'Hourly or monthly retainer',
        description:
          'For longer product work, ongoing React and React Native development on an hourly or monthly retainer when you need steady shipping rather than a one-off build.',
        deliverables: ['Ongoing feature work', 'Code review & maintenance', 'Performance fixes', 'Team collaboration'],
      },
    ],
  },
  about: {
    aria: 'About Ardi & Dolonda',
    label: '03 / About',
    quote:
      '"Clean code is invisible. What remains is how effortless, responsive, and trustworthy the interface feels."',
    quoteFooter: 'Ardi, Founder of Dolonda',
    backgroundLabel: 'Background',
    facts: [
      { label: 'Experience', value: '7+ years in software engineering' },
      { label: 'Focus', value: 'Websites · React · React Native · WordPress' },
      { label: 'Location', value: 'Indonesia · GMT+8 · Remote worldwide' },
      { label: 'Languages', value: 'English & Indonesian' },
    ],
    paragraphs: [
      "I'm Muhammad Suardi (Ardi), a software engineer working independently from Indonesia under the name Dolonda. Over seven years in software engineering, I have built web applications, frontend systems, and an offline desktop point-of-sale system delivered to a retail store for user acceptance testing. Before going independent, I spent two years on a remote Singapore-based product team building admin dashboards, loyalty, and payment features, after earlier roles at Binar Academy and Refactory.id.",
      'Most small businesses do not need an expensive custom stack on day one. When a free-hosted static page on Cloudflare Pages or a simple WordPress site solves the problem, I suggest that first. When a project needs React, React Native, or local SQLite storage, I write strict TypeScript so the code stays easy to own and maintain afterward.',
      'You work directly with me from kickoff to launch, with no handoffs and no subcontracting.',
    ],
  },
  tech: {
    aria: 'Technologies and Technical Capabilities',
    label: '04 / Stack',
    title: 'Tools & Stack',
    intro: 'Tools and stack, selected by project requirements.',
    footnote: 'Clean web standards and strict TypeScript over heavy component suites.',
    pillars: [
      {
        id: 'web',
        label: 'Web, CMS & Styling',
        items: ['WordPress', 'Static HTML & CSS', 'Tailwind CSS'],
      },
      {
        id: 'app',
        label: 'Apps, State & Build',
        items: ['TypeScript', 'JavaScript ESNext', 'React', 'React Native', 'Zustand', 'Vite'],
      },
      {
        id: 'platform',
        label: 'Desktop, Storage & Hosting',
        items: ['Electron', 'SQLite', 'Cloudflare Pages'],
      },
    ],
  },
  contact: {
    aria: 'Contact and Inquiries',
    label: '05 / Contact',
    availability: 'Available now · Remote worldwide',
    title: 'Need help with a website or app?',
    body: 'Tell me what you need built or fixed, and I will suggest a practical scope and timeline by email or WhatsApp.',
    copied: 'Copied to clipboard',
    copyAria: 'Click to copy email address',
    copiedAria: 'Email address copied',
    whatsappLabel: 'WhatsApp Chat',
    whatsappText: 'Hi Ardi, I would like to discuss a project with Dolonda',
    cvLabel: 'Download CV',
    location: 'Indonesia · GMT+8',
  },
  footer: {
    homeAria: 'Dolonda: Return to Top',
    navAria: 'Footer Navigation',
    backToTop: 'Back to Top',
    backToTopAria: 'Back to top',
    tagline: 'Right-sized websites and apps by Ardi.',
    connect: 'Connect:',
    builtWith: 'Built with React, TypeScript & Tailwind CSS',
    copyright: '© 2026 Dolonda. All rights reserved.',
  },
  menu: {
    dialogAria: 'Mobile Navigation Menu',
    navAria: 'Mobile Navigation Links',
    talkCta: "Let's Talk",
    tagline: 'Software Consultant & Developer · Ardi',
    openAria: 'Open navigation menu',
    closeAria: 'Close navigation menu',
  },
};
