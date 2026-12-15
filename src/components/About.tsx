import React from 'react';
import { BookOpen, Compass, Lightbulb, MapPin, Terminal } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [Compass, Lightbulb, BookOpen];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={PORTFOLIO_CONFIG.about.heading}
          subtitle={PORTFOLIO_CONFIG.shortIntro}
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Coding-Focused Illustration Card */}
          <Reveal className="lg:col-span-5">
            <div className="gradient-border-glow relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-secondary p-6 shadow-card">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-accent-purple/20 blur-3xl"
              />

              {/* Coding Workstation SVG Illustration */}
              <div className="relative mb-6 overflow-hidden rounded-2xl border border-border-subtle bg-bg-primary p-5">
                <svg
                  viewBox="0 0 360 210"
                  className="h-auto w-full"
                  fill="none"
                  role="img"
                  aria-label="Minimal developer workstation illustration"
                >
                  <defs>
                    <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  {/* Monitor frame */}
                  <rect
                    x="32"
                    y="16"
                    width="296"
                    height="156"
                    rx="14"
                    fill="#111318"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />
                  {/* Screen top bar */}
                  <rect x="32" y="16" width="296" height="24" rx="14" fill="rgba(255,255,255,0.04)" />
                  <circle cx="52" cy="28" r="3.5" fill="#F43F5E" opacity="0.8" />
                  <circle cx="65" cy="28" r="3.5" fill="#FBBF24" opacity="0.8" />
                  <circle cx="78" cy="28" r="3.5" fill="#34D399" opacity="0.8" />

                  {/* Sidebar */}
                  <rect
                    x="44"
                    y="50"
                    width="58"
                    height="108"
                    rx="8"
                    fill="rgba(255,255,255,0.03)"
                  />
                  <rect x="52" y="62" width="38" height="6" rx="3" fill="#8B5CF6" opacity="0.7" />
                  <rect x="52" y="76" width="32" height="5" rx="2.5" fill="#A1A1AA" opacity="0.35" />
                  <rect x="52" y="88" width="42" height="5" rx="2.5" fill="#A1A1AA" opacity="0.35" />
                  <rect x="52" y="100" width="28" height="5" rx="2.5" fill="#22D3EE" opacity="0.6" />
                  <rect x="52" y="112" width="36" height="5" rx="2.5" fill="#A1A1AA" opacity="0.35" />

                  {/* Main Code Canvas */}
                  <rect
                    x="112"
                    y="50"
                    width="202"
                    height="108"
                    rx="8"
                    fill="url(#screenGlow)"
                    fillOpacity="0.35"
                    stroke="rgba(255,255,255,0.07)"
                  />
                  <rect x="126" y="64" width="68" height="7" rx="3.5" fill="#8B5CF6" />
                  <rect x="200" y="64" width="48" height="7" rx="3.5" fill="#22D3EE" opacity="0.85" />
                  <rect x="140" y="82" width="110" height="6" rx="3" fill="#FFFFFF" opacity="0.65" />
                  <rect x="140" y="96" width="84" height="6" rx="3" fill="#A1A1AA" opacity="0.55" />
                  <rect x="232" y="96" width="52" height="6" rx="3" fill="#22D3EE" opacity="0.7" />
                  <rect x="140" y="110" width="128" height="6" rx="3" fill="#FFFFFF" opacity="0.45" />
                  <rect x="126" y="126" width="54" height="6" rx="3" fill="#8B5CF6" opacity="0.8" />
                  <rect x="188" y="126" width="76" height="6" rx="3" fill="#34D399" opacity="0.7" />

                  {/* Monitor stand */}
                  <rect x="158" y="172" width="44" height="16" rx="3" fill="rgba(255,255,255,0.12)" />
                  <rect x="122" y="188" width="116" height="7" rx="3.5" fill="rgba(255,255,255,0.16)" />
                </svg>
              </div>

              {/* Quick Identity Metadata */}
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-2.5 text-sm">
                  <span className="flex items-center gap-2 text-text-secondary">
                    <Terminal className="h-4 w-4 text-accent-purple" />
                    <span>Discipline</span>
                  </span>
                  <span className="font-medium text-text-primary">{PORTFOLIO_CONFIG.role}</span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-2.5 text-sm">
                  <span className="flex items-center gap-2 text-text-secondary">
                    <MapPin className="h-4 w-4 text-accent-cyan" />
                    <span>Based In</span>
                  </span>
                  <span className="font-medium text-text-primary">{PORTFOLIO_CONFIG.location}</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Story & Engineering Pillars */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-4 rounded-3xl border border-border-subtle bg-bg-secondary/75 p-6 sm:p-8">
                {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-text-secondary sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3">
              {PORTFOLIO_CONFIG.about.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? Compass;
                return (
                  <Reveal key={pillar.title} delay={0.12 + idx * 0.06}>
                    <div className="gradient-border-glow flex h-full flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-secondary p-5 transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary text-accent-cyan">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-text-primary">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
