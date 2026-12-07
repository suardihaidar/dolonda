export interface ProjectAsset {
  id: string;
  number: string;
  badgeTone: 'concept' | 'commissioned' | 'employer';
  technologies: string[];
  url?: string;
  previewImage?: string;
  gallery: { src: string }[];
}

export const projectAssets: ProjectAsset[] = [
  {
    id: 'lorongsatu21-pos',
    number: '01',
    badgeTone: 'commissioned',
    technologies: ['Electron', 'React', 'TypeScript', 'SQLite', 'Tailwind CSS', 'Zustand'],
    previewImage: '/work/lorongsatu21-1.webp',
    gallery: [
      { src: '/work/lorongsatu21-1.webp' },
      { src: '/work/lorongsatu21-3.webp' },
      { src: '/work/lorongsatu21-4.webp' },
      { src: '/work/lorongsatu21-2.webp' },
      { src: '/work/lorongsatu21-5.webp' },
      { src: '/work/lorongsatu21-6.webp' },
      { src: '/work/lorongsatu21-7.webp' },
    ],
  },
  {
    id: 'internal-access-portal',
    number: '02',
    badgeTone: 'employer',
    technologies: ['React', 'Vite', 'Redux'],
    gallery: [],
  },
  {
    id: 'multi-brand-ordering-portal',
    number: '03',
    badgeTone: 'employer',
    technologies: ['AngularJS', 'jQuery', 'DataTables', 'Quill'],
    gallery: [],
  },
  {
    id: 'bali-villa',
    number: '04',
    badgeTone: 'concept',
    technologies: ['Astro', 'React', 'TypeScript', 'Lottie'],
    url: 'https://asmara-villa.suardihaidar22.workers.dev/',
    previewImage: '/work/asmara-hero.webp',
    gallery: [
      { src: '/work/asmara-hero.webp' },
      { src: '/work/asmara-stay.webp' },
      { src: '/work/asmara-enquiry.webp' },
    ],
  },
];
