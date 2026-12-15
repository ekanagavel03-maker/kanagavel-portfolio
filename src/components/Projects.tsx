import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, ProjectPlaceholder } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const ProjectThumbnail: React.FC<{ project: ProjectPlaceholder }> = ({ project }) => {
  return (
    <div
      className="relative h-48 w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg-primary sm:h-52"
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, ${project.accentFrom}28, transparent 55%), radial-gradient(circle at 80% 80%, ${project.accentTo}24, transparent 55%)`,
      }}
    >
      <div className="flex h-full w-full items-center justify-center p-5 transition-transform duration-500 ease-out group-hover:scale-105">
        {project.visualType === 'dashboard' && (
          <svg viewBox="0 0 280 150" className="h-full w-full" fill="none" aria-hidden="true">
            <rect x="12" y="10" width="256" height="130" rx="12" fill="#111318" stroke="rgba(255,255,255,0.12)" />
            <rect x="26" y="24" width="76" height="10" rx="5" fill="#8B5CF6" opacity="0.85" />
            <rect x="26" y="44" width="108" height="40" rx="8" fill="rgba(139,92,246,0.14)" stroke="rgba(139,92,246,0.35)" />
            <rect x="144" y="44" width="108" height="40" rx="8" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.35)" />
            <path d="M32 122 L76 102 L116 112 L162 94 L208 106 L246 88" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {project.visualType === 'api' && (
          <svg viewBox="0 0 280 150" className="h-full w-full" fill="none" aria-hidden="true">
            <rect x="12" y="10" width="256" height="130" rx="12" fill="#111318" stroke="rgba(255,255,255,0.12)" />
            <rect x="28" y="28" width="90" height="28" rx="8" fill="rgba(34,211,238,0.15)" stroke="#22D3EE" />
            <rect x="162" y="28" width="90" height="28" rx="8" fill="rgba(139,92,246,0.15)" stroke="#8B5CF6" />
            <rect x="95" y="94" width="90" height="28" rx="8" fill="rgba(99,102,241,0.18)" stroke="#6366F1" />
            <path d="M118 42 H162 M73 56 V108 H95 M207 56 V108 H185" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        )}

        {project.visualType === 'commerce' && (
          <svg viewBox="0 0 280 150" className="h-full w-full" fill="none" aria-hidden="true">
            <rect x="12" y="10" width="256" height="130" rx="12" fill="#111318" stroke="rgba(255,255,255,0.12)" />
            <rect x="26" y="24" width="112" height="102" rx="10" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.4)" />
            <rect x="150" y="28" width="100" height="14" rx="5" fill="#FFFFFF" opacity="0.7" />
            <rect x="150" y="50" width="82" height="8" rx="4" fill="#A1A1AA" opacity="0.45" />
            <rect x="150" y="64" width="94" height="8" rx="4" fill="#A1A1AA" opacity="0.35" />
            <rect x="150" y="96" width="76" height="24" rx="8" fill="rgba(236,72,153,0.28)" stroke="#EC4899" />
          </svg>
        )}
      </div>

      {/* Clear Placeholder Badge */}
      <span className="absolute top-3 left-3 rounded-full border border-amber-500/40 bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300 backdrop-blur-md">
        Sample Placeholder
      </span>
    </div>
  );
};

export const Projects: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectPlaceholder | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Things I've Built"
            subtitle="Below are 3 clearly marked sample project placeholders ready to be replaced with Kanagavel's real applications, repositories, and live demos."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-text-secondary">
              <Info className="h-4 w-4 shrink-0 text-amber-400" />
              <span>Template cards only — not presented as completed real work</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <article className="gradient-border-glow group flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-bg-secondary p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5">
                <div>
                  <ProjectThumbnail project={project} />

                  <div className="mt-5">
                    <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>{project.tagline}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-text-primary">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {project.description}
                    </p>
                  </div>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border-subtle bg-bg-primary/80 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links & View CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${project.name}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary/70 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      onClick={(e) => {
                        if (project.liveUrl === '#projects') {
                          e.preventDefault();
                          setActiveProject(project);
                        }
                      }}
                      target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={`Live demo for ${project.name}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-primary/70 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cyan transition-colors hover:text-accent-purple"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border-strong bg-bg-secondary p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase text-amber-800 dark:text-amber-300">
                Sample Placeholder Card
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 font-display text-2xl font-bold text-text-primary"
              >
                {activeProject.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Placeholder Architecture Notes</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg-primary/70 p-3 text-sm text-text-secondary"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1 font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-bg-primary px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent-purple/50"
                >
                  <Github className="h-4 w-4" />
                  <span>Open GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl bg-gradient-to-r from-accent-purple to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
