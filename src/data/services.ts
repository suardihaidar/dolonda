import { ServiceItem } from '../types';

export const services: ServiceItem[] = [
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
];
