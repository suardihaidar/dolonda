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
      period: localized.period,
      note: localized.note,
      gallery: asset.gallery.map((shot, index) => ({
        ...shot,
        ...localized.gallery[index],
      })),
    };
  });
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/id' || pathname.startsWith('/id/') ? 'id' : 'en';
}

export function routeForLocale(locale: Locale): string {
  return locale === 'id' ? '/id/' : '/';
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: SiteContent;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const LocaleProvider: React.FC<{ children: React.ReactNode; initialLocale?: Locale }> = ({
  children,
  initialLocale,
}) => {
  const [locale] = useState<Locale>(() => {
    if (initialLocale) return initialLocale;
    if (typeof window === 'undefined') return 'en';
    return localeFromPath(window.location.pathname);
  });
  const content = locales[locale];

  const setLocale = (next: Locale) => {
    if (next === locale || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage can be unavailable in private mode
    }
    window.location.href = routeForLocale(next);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description);
  }, [locale, content]);

  // First visit on the English root follows the browser language once, unless
  // the visitor already made an explicit choice. An explicit choice never redirects.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== '/') return;

    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // storage can be unavailable in private mode
    }
    if (stored === 'en') return;

    const prefersIndonesian =
      stored === 'id' ||
      (navigator.languages ?? [navigator.language]).some((language) =>
        language.toLowerCase().startsWith('id'),
      );

    if (prefersIndonesian) {
      window.location.replace('/id/');
    }
  }, []);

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
