export interface ProjectAsset {
  id: string;
  number: string;
  badgeTone: 'concept' | 'commissioned';
  technologies: string[];
  previewImage?: string;
  gallery: { src?: string; mockup?: boolean }[];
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
    id: 'bali-villa',
    number: '02',
    badgeTone: 'concept',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    gallery: [{ mockup: true }, {}, {}],
  },
];
