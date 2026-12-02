import React from 'react';
import { useContent } from '../../content';

export const About: React.FC = () => {
  const { about } = useContent();

  const renderWithBrand = (text: string) => {
    const parts = text.split('Dolonda');
    if (parts.length === 1) return text;
    return parts.map((part, index) => (
      <React.Fragment key={index}>
        {part}
        {index < parts.length - 1 && <span className="text-ink font-medium">Dolonda</span>}
      </React.Fragment>
    ));
  };

  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-8 md:px-12 max-w-container mx-auto w-full border-t border-border-subtle"
      aria-label={about.aria}
    >
      {/* Section label */}
      <span className="font-mono text-xs text-ink-subtle uppercase tracking-widest block mb-16">
        {about.label}
      </span>

      {/* Two-column essay spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* Left: pull quote at editorial scale */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <blockquote className="space-y-6">
            <p className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-ink leading-tight tracking-tight">
              {about.quote}
            </p>
            <footer className="font-mono text-xs text-ink-subtle">
              {about.quoteFooter}
            </footer>
          </blockquote>

          {/* Minimal signature timeline */}
          <div className="space-y-0 border-t border-border-subtle pt-8">
            <p className="font-mono text-xs text-ink-subtle uppercase tracking-widest mb-4">
              {about.backgroundLabel}
            </p>
            <div className="divide-y divide-border-subtle">
              {about.facts.map(({ label, value }) => (
                <div key={label} className="flex justify-between items-baseline py-3 gap-4">
                  <span className="font-mono text-xs text-ink-subtle shrink-0">{label}</span>
                  <span className="font-body text-sm text-ink font-medium text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: founder essay narrative */}
        <div className="lg:col-span-7 space-y-6 font-body text-base text-ink-muted leading-relaxed">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{renderWithBrand(paragraph)}</p>
          ))}
        </div>
      </div>
    </section>
  );
};
