import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  GraduationCap,
  Info,
  Laptop,
  MapPin,
} from 'lucide-react';
import { TIMELINE_ITEMS, TimelineCategory } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const CATEGORY_META: Record<
  TimelineCategory,
  { Icon: React.ComponentType<{ className?: string }>; badgeClass: string }
> = {
  'Work Experience': {
    Icon: Briefcase,
    badgeClass: 'border-accent-purple/35 bg-accent-purple/15 text-accent-purple',
  },
  Internship: {
    Icon: Laptop,
    badgeClass: 'border-accent-cyan/35 bg-accent-cyan/15 text-accent-cyan',
  },
  Education: {
    Icon: GraduationCap,
    badgeClass: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-400',
  },
  Certification: {
    Icon: Award,
    badgeClass: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-400',
  },
};

const FILTERS: Array<'All' | TimelineCategory> = [
  'All',
  'Work Experience',
  'Internship',
  'Education',
  'Certification',
];

export const Experience: React.FC = () => {
  const [filter, setFilter] = useState<'All' | TimelineCategory>('All');

  const items =
    filter === 'All'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Experience & Education"
            title="Journey & Credentials"
            subtitle="A structured timeline covering work experience, internships, education, and certifications—populated with editable placeholders."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-xl border border-accent-cyan/30 bg-accent-cyan/10 px-3.5 py-2 text-xs text-text-secondary">
              <Info className="h-4 w-4 shrink-0 text-accent-cyan" />
              <span>Editable placeholders — update with verified history in portfolio.ts</span>
            </div>
          </Reveal>
        </div>

        {/* Filter Chips */}
        <Reveal delay={0.1} className="mt-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter timeline items">
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-accent-purple to-indigo-600 text-white shadow-glow'
                      : 'border border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative mt-10 pl-6 sm:pl-10">
          {/* Vertical Spine Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-accent-purple via-accent-cyan/60 to-transparent sm:left-4"
          />

          <div className="space-y-6">
            {items.map((item, index) => {
              const { Icon, badgeClass } = CATEGORY_META[item.category];
              return (
                <Reveal key={item.id} delay={index * 0.06}>
                  <div className="relative">
                    {/* Node Dot */}
                    <div
                      aria-hidden="true"
                      className="absolute top-6 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-accent-cyan/60 bg-bg-primary shadow-glow-cyan sm:-left-10 sm:h-8 sm:w-8"
                    >
                      <Icon className="h-3 w-3 text-accent-cyan sm:h-4 sm:w-4" />
                    </div>

                    <div className="gradient-border-glow rounded-3xl border border-border-subtle bg-bg-secondary p-6 shadow-card transition-colors hover:border-border-strong">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeClass}`}
                          >
                            {item.category}
                          </span>
                          <span className="rounded-full border border-border-subtle bg-bg-primary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                            Editable Placeholder
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-accent-purple" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-accent-cyan" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold text-text-primary sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent-cyan">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4">
                        {item.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
