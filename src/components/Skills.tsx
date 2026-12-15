import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Info,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategoryId } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<SkillCategoryId, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
  other: Cpu,
};

export const Skills: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Configurable Skills Dashboard"
            subtitle="Organized across core engineering domains. Edit src/data/portfolio.ts to list your verified technologies without fabricated proficiency claims."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-xl border border-accent-purple/30 bg-accent-purple/10 px-3.5 py-2 text-xs text-text-secondary">
              <Info className="h-4 w-4 shrink-0 text-accent-purple" />
              <span>Editable placeholders — configure your stack in portfolio.ts</span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.12} className="mt-8">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-accent-purple to-indigo-600 text-white shadow-glow'
                  : 'border border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary'
              }`}
            >
              All Categories
            </button>

            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-accent-purple to-indigo-600 text-white shadow-glow'
                      : 'border border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Categorized Skill Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="gradient-border-glow flex flex-col justify-between rounded-3xl border border-border-subtle bg-bg-secondary p-6 shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border-subtle bg-bg-primary text-accent-purple">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-border-subtle bg-bg-primary/80 px-2.5 py-1 font-mono text-[11px] text-text-muted">
                      {category.items.length} slots
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-text-primary">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {category.description}
                  </p>
                </div>

                {/* Icon / Technology Grid */}
                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-center gap-2.5 rounded-xl border border-border-subtle bg-bg-primary/75 px-3.5 py-2.5 transition-colors hover:border-accent-cyan/40 hover:bg-bg-tertiary"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan transition-transform group-hover:scale-125" />
                      <span className="font-mono text-xs leading-snug text-text-primary">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
