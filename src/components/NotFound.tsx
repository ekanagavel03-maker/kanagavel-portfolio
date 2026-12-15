import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export const NotFound: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-accent-purple/25 blur-[120px]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-md rounded-3xl border border-border-subtle bg-bg-secondary/90 p-8 shadow-card backdrop-blur-xl sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-bg-primary text-accent-cyan">
          <Compass className="h-6 w-6" />
        </div>

        <p className="mt-5 font-mono text-sm font-semibold uppercase tracking-widest text-accent-purple">
          Error 404
        </p>

        <h1 className="mt-2 font-display text-4xl font-bold text-text-primary sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved. Return to{' '}
          {PORTFOLIO_CONFIG.name}&apos;s portfolio to explore the sections.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-purple to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </main>
  );
};
