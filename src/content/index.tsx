import React, { createContext, useContext, useEffect, useState } from 'react';
import { Project } from '../types';
import { projectAssets } from '../data/projectAssets';
import { en } from './en';
import { id } from './id';
import { Locale, SiteContent } from './types';

const locales: Record<Locale, SiteContent> = { en, id };
const STORAGE_KEY = 'dolonda-locale';

export function getProjects(locale: Locale): Project[] {
  const copy = locales[locale].projects;
  return projectAssets.map((asset) => {
    const localized = copy[asset.id];
    return {
      ...asset,
      title: localized.title,
      category: localized.category,
      badgeLabel: localized.badgeLabel,
      description: localized.description,
      role: localized.role,
      architectureNote: localized.architectureNote,
      gallery: asset.gallery.map((shot, index) => ({
        ...shot,
        ...localized.gallery[index],
      })),
    };
  });
}

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'id') return stored;
  } catch {
    // storage can be unavailable in private mode
  }

  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((language) => language.toLowerCase().startsWith('id')) ? 'id' : 'en';
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: SiteContent;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);
  const content = locales[locale];

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage can be unavailable in private mode
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description);
  }, [locale, content]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, content }}>
      {children}
    </LocaleContext.Provider>
  );
};

export function useContent(): SiteContent {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useContent must be used within LocaleProvider');
  return context.content;
}

export function useLocale(): { locale: Locale; setLocale: (locale: Locale) => void } {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used within LocaleProvider');
  return { locale: context.locale, setLocale: context.setLocale };
}
