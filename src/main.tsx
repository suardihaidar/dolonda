import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { LocaleProvider, localeFromPath } from './content';
import './styles/index.css';

const container = document.getElementById('root')!;
const initialLocale = localeFromPath(window.location.pathname);
const app = (
  <React.StrictMode>
    <LocaleProvider initialLocale={initialLocale}>
      <App />
    </LocaleProvider>
  </React.StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
