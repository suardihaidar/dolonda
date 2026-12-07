import { renderToString } from 'react-dom/server';
import { App } from './App';
import { LocaleProvider } from './content';
import type { Locale } from './content/types';
import { en } from './content/en';
import { id } from './content/id';

const metaByLocale: Record<Locale, { title: string; description: string }> = {
  en: en.meta,
  id: id.meta,
};

export function render(locale: Locale): string {
  return renderToString(
    <LocaleProvider initialLocale={locale}>
      <App />
    </LocaleProvider>,
  );
}

export function getMeta(locale: Locale): { title: string; description: string } {
  return metaByLocale[locale];
}
