import React from 'react';
import { useContent, useLocale } from '../../content';
import { Locale } from '../../content/types';

const LOCALES: Locale[] = ['en', 'id'];

export const LanguageToggle: React.FC = () => {
  const { locale, setLocale } = useLocale();
  const { lang } = useContent();

  return (
    <div
      role="group"
      aria-label={lang.groupLabel}
      className="inline-flex items-center rounded-full border border-border-subtle p-0.5 font-mono text-[11px] uppercase tracking-wider"
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
              active ? 'bg-ink text-canvas' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {lang[code]}
          </button>
        );
      })}
    </div>
  );
};
