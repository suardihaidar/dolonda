import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'lorongsatu21-pos',
    number: '01',
    title: 'Lorongsatu 21 POS',
    category: 'Retail Point of Sale',
    badgeLabel: 'Client Work',
    badgeTone: 'commissioned',
    description:
      'Cashiers can ring up sales without an internet connection, and any cash difference shows up clearly when a shift ends. Built for a retail store selling clothing, stationery, and photocopy services, the interface uses large click targets, keyboard-driven checkout, and a setup that works offline because cashiers are not technical users. Currently in pilot with the store.',
    role: 'Architecture & Full-Stack Development',
    architectureNote:
      'The UI renderer has no direct access to the database. All SQLite reads and writes stay inside the Electron main process, exposed to React through a typed context bridge across twelve IPC namespaces. Prices and totals are stored as integer cents to prevent rounding drift, and shift close uses a blind count where the cashier enters physical cash before seeing the expected total.',
    technologies: [
      'Electron',
      'React',
      'TypeScript',
      'SQLite',
      'Tailwind CSS',
      'Zustand',
    ],
    previewImage: '/work/lorongsatu21-1.webp',
    gallery: [
      {
        label: 'Kasir / Checkout',
        caption:
          'Product grid, stock badges, and category filters built for fast, keyboard-driven lookup.',
        src: '/work/lorongsatu21-1.webp',
      },
      {
        label: 'Pembayaran Tunai',
        caption: 'Cash payment with quick-amount keys and live change calculation.',
        src: '/work/lorongsatu21-3.webp',
      },
      {
        label: 'Pembayaran Berhasil',
        caption: 'Receipt preview and print step. The sale is already committed locally.',
        src: '/work/lorongsatu21-4.webp',
      },
      {
        label: 'Shift Gate',
        caption: 'The register stays locked until an opening shift is recorded.',
        src: '/work/lorongsatu21-2.webp',
      },
      {
        label: 'Manajemen Produk',
        caption: 'Inventory table with low-stock alerts, CSV import, and inline editing.',
        src: '/work/lorongsatu21-5.webp',
      },
      {
        label: 'Laporan & Analitik',
        caption: 'Daily sales, expenses, and estimated profit read from the local database.',
        src: '/work/lorongsatu21-6.webp',
      },
      {
        label: 'Pengaturan & Struk',
        caption: 'Store profile and receipt footer with a live preview of the printed output.',
        src: '/work/lorongsatu21-7.webp',
      },
    ],
  },
  {
    id: 'bali-villa',
    number: '02',
    title: 'Bali Villa Website',
    category: 'Hospitality Web Experience',
    badgeLabel: 'Concept Study',
    badgeTone: 'concept',
    description:
      'A website concept for a fictional boutique villa in Bali, placing booking actions where they earn their place in the layout instead of repeating them across the page.',
    role: 'Design & Frontend Development',
    architectureNote:
      'Built on a mobile-first grid that scales from a single column on phones to an editorial layout above 1024px.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    gallery: [
      {
        label: 'Hero & Navigation',
        mockup: true,
        caption: 'Editorial hero with one contextual booking action instead of a repeated global CTA.',
      },
      {
        label: 'Villa Detail',
        caption: 'Accommodation detail with rate, capacity, and booking context in a single reading column.',
      },
      {
        label: 'Enquiry Flow',
        caption: 'Mobile-first reservation enquiry that keeps the visitor inside the page.',
      },
    ],
  },
];
