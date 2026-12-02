import React from 'react';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-8 md:px-12 max-w-container mx-auto w-full border-t border-border-subtle"
      aria-label="About Ardi & Dolonda"
    >
      {/* Section label */}
      <span className="font-mono text-xs text-ink-subtle uppercase tracking-widest block mb-16">
        03 / About
      </span>

      {/* Two-column essay spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* Left: pull quote at editorial scale */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <blockquote className="space-y-6">
            <p className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-ink leading-tight tracking-tight">
              "Clean code is invisible. What remains is how effortless, responsive,
              and trustworthy the interface feels."
            </p>
            <footer className="font-mono text-xs text-ink-subtle">
              Ardi, Founder of Dolonda
            </footer>
          </blockquote>

          {/* Minimal signature timeline */}
          <div className="space-y-0 border-t border-border-subtle pt-8">
            <p className="font-mono text-xs text-ink-subtle uppercase tracking-widest mb-4">
              Background
            </p>
            <div className="divide-y divide-border-subtle">
              {[
                { label: 'Experience', value: '7+ years in software engineering' },
                { label: 'Focus', value: 'Websites · React · React Native · WordPress' },
                { label: 'Location', value: 'Indonesia · GMT+8 · Remote worldwide' },
                { label: 'Languages', value: 'English & Indonesian' },
              ].map(({ label, value }) => (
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
          <p>
            I'm Ardi (Suardi), a software engineer working independently from Indonesia under
            the name <span className="text-ink font-medium">Dolonda</span>. Over seven years in
            software engineering, I have built web applications, frontend systems, and an offline
            desktop point-of-sale system currently in pilot for a retail store.
          </p>
          <p>
            Most small businesses do not need an expensive custom stack on day one. When a
            free-hosted static page on Cloudflare Pages or a simple WordPress site solves the
            problem, I suggest that first. When a project needs React, React Native, or local
            SQLite storage, I write strict TypeScript so the code stays easy to own and maintain
            afterward.
          </p>
          <p>
            You work directly with me from kickoff to launch, with no handoffs and no
            subcontracting.
          </p>
        </div>
      </div>
    </section>
  );
};
