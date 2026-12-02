import { TechPillar } from '../types';

export const techPillars: TechPillar[] = [
  {
    id: 'web',
    label: 'Web, CMS & Styling',
    items: ['WordPress', 'Static HTML & CSS', 'Tailwind CSS', 'Accessibility (WCAG 2.1 AA)'],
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
];
