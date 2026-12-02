import React from 'react';
import { useContent } from '../../content';
import { contactDetails } from '../../data/contact';
import { LogoMark } from '../ui/Logo';

export const Footer: React.FC = () => {
  const { nav, footer } = useContent();

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-canvas border-t border-border-subtle pt-16 sm:pt-20 pb-12 px-6 sm:px-8 md:px-12">
      <div className="max-w-container mx-auto w-full space-y-12 sm:space-y-16">
        {/* Upper Footer: Wordmark, Statement, and Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          {/* Brand Wordmark & Mission */}
          <div className="space-y-4 max-w-md">
            <a
              href="#home"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm py-1"
              aria-label={footer.homeAria}
            >
              <LogoMark className="h-8 w-8 text-ink transition-colors group-hover:text-ink/80" />
              <span className="font-heading text-3xl font-bold tracking-tight text-ink group-hover:text-ink/80 transition-colors">
                Dolonda
              </span>
            </a>
            <p className="font-body text-sm sm:text-base text-ink-muted leading-relaxed">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <nav className="flex flex-wrap gap-6" aria-label={footer.navAria}>
              {nav.items.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-xs sm:text-sm font-medium text-ink-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Back to Top Trigger */}
            <a
              href="#home"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm py-1"
              aria-label={footer.backToTopAria}
            >
              <span>{footer.backToTop}</span>
              <span className="font-bold">↑</span>
            </a>
          </div>
        </div>

        {/* Lower Footer: Social Links, Disclaimer & Copyright */}
        <div className="pt-8 border-t border-border-subtle/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-ink-subtle">
          <div className="flex items-center gap-6">
            <span>{footer.connect}</span>
            <a
              href={contactDetails.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm"
            >
              GitHub ↗
            </a>
            <a
              href={contactDetails.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${contactDetails.email}`}
              className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent rounded-sm"
            >
              Email ↗
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <span>{footer.builtWith}</span>
            <span>{footer.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
