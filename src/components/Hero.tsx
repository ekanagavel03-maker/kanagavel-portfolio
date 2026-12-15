import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Braces,
  Code2,
  Cpu,
  Database,
  Download,
  Globe,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

const ROLE_TEXT = PORTFOLIO_CONFIG.role; // "Software Engineer"

const FLOATING_ICONS = [
  { Icon: Code2, label: 'Clean Code', pos: '-top-3.5 left-4 sm:left-6', delay: 0 },
  { Icon: Terminal, label: 'CLI & Tooling', pos: '-top-3.5 right-4 sm:right-6', delay: 0.8 },
  { Icon: Database, label: 'Data Systems', pos: '-bottom-3.5 left-4 sm:left-6', delay: 1.4 },
  { Icon: Globe, label: 'Web Apps', pos: '-bottom-3.5 right-4 sm:right-6', delay: 2.1 },
];

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [revealedCount, setRevealedCount] = useState(
    prefersReducedMotion ? ROLE_TEXT.length : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(ROLE_TEXT.length);
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setRevealedCount(current);
      if (current >= ROLE_TEXT.length) {
        window.clearInterval(interval);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background Architectural Grid + Animated Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_45%,transparent_100%)]"
      />

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.22, 0.32, 0.22],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-accent-purple/30 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.1, 1],
                opacity: [0.16, 0.25, 0.16],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute right-[-100px] bottom-[-60px] h-[380px] w-[380px] rounded-full bg-accent-cyan/25 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Copy & CTAs */}
        <div className="flex flex-col items-start lg:col-span-7">
          {/* Availability & Location Pills */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex flex-wrap items-center gap-2.5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span>{PORTFOLIO_CONFIG.availability}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary/80 px-3 py-1.5 text-xs font-medium text-text-secondary">
              <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
              <span>{PORTFOLIO_CONFIG.location}</span>
            </div>
          </motion.div>

          {/* Animated Role Reveal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-4 inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/90 px-3.5 py-1.5 font-mono text-xs sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-purple" />
            <span className="text-text-secondary">Role:</span>
            <span className="font-semibold text-gradient">
              {ROLE_TEXT.slice(0, revealedCount)}
            </span>
            {!prefersReducedMotion && revealedCount < ROLE_TEXT.length && (
              <span className="inline-block h-4 w-[2px] animate-pulse bg-accent-cyan" />
            )}
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {PORTFOLIO_CONFIG.heroHeadingPrefix}{' '}
            <span className="text-gradient block sm:inline">
              {PORTFOLIO_CONFIG.heroHeadingAccent}
            </span>
          </motion.h1>

          {/* Main Headline Tagline */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-4 font-display text-lg font-medium text-text-primary/90 sm:text-xl"
          >
            {PORTFOLIO_CONFIG.headline}
          </motion.p>

          {/* Supporting Text */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {PORTFOLIO_CONFIG.heroSubtext}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-purple to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 sm:text-base"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-bg-secondary/90 px-6 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent-cyan/50 hover:bg-bg-tertiary sm:text-base"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_CONFIG.resumePath}
              download={PORTFOLIO_CONFIG.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-transparent px-4 py-3.5 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <Download className="h-4 w-4 text-accent-cyan" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Interactive Abstract 3D-feel Developer Visual */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[460px] py-4 lg:col-span-5"
        >
          <div className="relative w-full rounded-3xl border border-border-subtle bg-bg-secondary/85 p-5 pt-9 pb-9 shadow-card backdrop-blur-xl sm:p-7 sm:pt-10 sm:pb-10">
            {/* Ambient inner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-2xl bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-cyan/20 blur-2xl"
            />

            {/* Floating Technology Icons */}
            {FLOATING_ICONS.map(({ Icon, label, pos, delay }) => (
              <motion.div
                key={label}
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -7, 0],
                      }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay,
                }}
                title={label}
                className={`absolute ${pos} z-20 flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-primary/90 px-2.5 py-2 shadow-lg backdrop-blur-md`}
              >
                <Icon className="h-4 w-4 text-accent-cyan" />
                <span className="hidden font-mono text-[11px] font-medium text-text-secondary sm:inline">
                  {label}
                </span>
              </motion.div>
            ))}

            {/* Centerpiece Geometric Developer Core & Code Window */}
            <div className="relative z-10 flex h-full w-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-primary/90 p-5">
              {/* Window Top Chrome */}
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-text-muted">
                  kanagavel.config.ts
                </span>
              </div>

              {/* Abstract 3D Isometric Cube / Orbit SVG */}
              <div className="my-3 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 140"
                  className="h-28 w-full max-w-[220px] sm:h-32"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cubeGrad1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.65" />
                    </linearGradient>
                    <linearGradient id="cubeGrad2" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.35" />
                    </linearGradient>
                  </defs>
                  <ellipse
                    cx="110"
                    cy="74"
                    rx="84"
                    ry="28"
                    stroke="url(#cubeGrad1)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    opacity="0.55"
                  />
                  <polygon
                    points="110,18 158,45 110,72 62,45"
                    fill="url(#cubeGrad2)"
                    stroke="url(#cubeGrad1)"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="62,45 110,72 110,122 62,95"
                    fill="rgba(139, 92, 246, 0.16)"
                    stroke="url(#cubeGrad1)"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="158,45 110,72 110,122 158,95"
                    fill="rgba(34, 211, 238, 0.14)"
                    stroke="url(#cubeGrad1)"
                    strokeWidth="1.5"
                  />
                  <circle cx="110" cy="72" r="4" fill="#22D3EE" />
                </svg>
              </div>

              {/* Clean Code Snippet */}
              <div className="space-y-1.5 rounded-xl border border-border-subtle bg-bg-secondary/75 p-3.5 font-mono text-[11px] leading-relaxed sm:text-xs">
                <div className="flex items-center gap-2 text-text-muted">
                  <Braces className="h-3.5 w-3.5 text-accent-purple" />
                  <span>engineer.profile</span>
                </div>
                <p className="text-text-secondary">
                  <span className="text-accent-purple">const</span>{' '}
                  <span className="text-text-primary">engineer</span> = {'{'}
                </p>
                <p className="pl-3 text-text-secondary">
                  name: <span className="text-accent-cyan">&quot;Kanagavel&quot;</span>,
                </p>
                <p className="pl-3 text-text-secondary">
                  focus: <span className="text-accent-cyan">&quot;Scalable Web Apps&quot;</span>,
                </p>
                <p className="pl-3 text-text-secondary">
                  mindset: <span className="text-emerald-400">&quot;Build &amp; Learn&quot;</span>
                </p>
                <p className="text-text-secondary">{'}'};</p>
              </div>

              {/* Bottom Status Bar */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-accent-purple" />
                  <span>Full-Stack Craft</span>
                </span>
                <span className="font-mono text-accent-cyan">v2026.portfolio</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
