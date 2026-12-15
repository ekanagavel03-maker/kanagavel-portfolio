import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_CONFIG } from '../data/portfolio';

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Branding */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-text-primary"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent-purple to-accent-cyan text-xs font-bold text-white">
                K
              </span>
              <span>{PORTFOLIO_CONFIG.brandName}</span>
            </a>
            <p className="mt-2 text-sm text-text-secondary">
              {PORTFOLIO_CONFIG.headline}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={PORTFOLIO_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.emailAddress}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-primary"
            >
              <ArrowUp className="h-3.5 w-3.5 text-accent-cyan" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PORTFOLIO_CONFIG.name}. All rights reserved.
          </p>
          <p>
            {PORTFOLIO_CONFIG.role} &bull; {PORTFOLIO_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
};
