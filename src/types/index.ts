export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectShot {
  label: string;
  caption?: string;
  src: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  badgeLabel: string;
  badgeTone: 'concept' | 'commissioned' | 'employer';
  description: string;
  role: string;
  architectureNote: string;
  technologies: string[];
  url?: string;
  previewImage?: string;
  period?: string;
  note?: string;
  gallery: ProjectShot[];
}

export interface ServiceItem {
  number: string;
  title: string;
  price: string;
  description: string;
  deliverables: string[];
}

export interface TechPillar {
  id: string;
  label: string;
  items: string[];
}

export interface ContactInfo {
  email: string;
  whatsappNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  cvUrl: string;
}
