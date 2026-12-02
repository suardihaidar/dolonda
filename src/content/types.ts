import { NavItem, ServiceItem, TechPillar } from '../types';

export type Locale = 'en' | 'id';

export interface ProjectCopy {
  title: string;
  category: string;
  badgeLabel: string;
  description: string;
  role: string;
  architectureNote: string;
  gallery: { label: string; caption?: string }[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  lang: {
    groupLabel: string;
    en: string;
    id: string;
  };
  nav: {
    items: NavItem[];
    homeAria: string;
    mainAria: string;
  };
  hero: {
    aria: string;
    mastheadName: string;
    mastheadLocation: string;
    mastheadRole: string;
    headline: string;
    bio: string;
    workCta: string;
    talkCta: string;
    status: string[];
  };
  work: {
    aria: string;
    label: string;
    title: string;
    intro: string;
    footnote: (year: number) => string;
    engineeringLabel: string;
    roleLabel: string;
    viewGallery: string;
    openGalleryAria: (title: string) => string;
    galleryAria: (title: string) => string;
    closeAria: string;
    previousAria: string;
    nextAria: string;
    slidesAria: string;
    showAria: (label: string) => string;
    loadingImage: string;
    capturePending: string;
    screenSlot: (index: string) => string;
    interfacePreview: string;
  };
  projects: Record<string, ProjectCopy>;
  services: {
    aria: string;
    label: string;
    title: string;
    note: string;
    footerQuestion: string;
    footerLink: string;
    items: ServiceItem[];
  };
  about: {
    aria: string;
    label: string;
    quote: string;
    quoteFooter: string;
    backgroundLabel: string;
    facts: { label: string; value: string }[];
    paragraphs: string[];
  };
  tech: {
    aria: string;
    label: string;
    title: string;
    intro: string;
    footnote: string;
    pillars: TechPillar[];
  };
  contact: {
    aria: string;
    label: string;
    availability: string;
    title: string;
    body: string;
    copied: string;
    copyAria: string;
    copiedAria: string;
    whatsappLabel: string;
    whatsappText: string;
    location: string;
  };
  footer: {
    homeAria: string;
    navAria: string;
    backToTop: string;
    backToTopAria: string;
    tagline: string;
    connect: string;
    builtWith: string;
    copyright: string;
  };
  menu: {
    dialogAria: string;
    navAria: string;
    talkCta: string;
    tagline: string;
    openAria: string;
    closeAria: string;
  };
}
