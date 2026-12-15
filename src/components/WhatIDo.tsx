import React from 'react';
import { CheckCircle2, Layers, Layout, Server } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const SERVICE_ICONS: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  server: Server,
  layers: Layers,
};

export const WhatIDo: React.FC = () => {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Engineering Capabilities"
          subtitle="Focused on building clean, reliable web software from intuitive interfaces to scalable server architecture."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <Reveal key={service.id} delay={index * 0.08}>
                <div className="gradient-border-glow group flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-bg-secondary p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-gradient-to-br from-accent-purple/20 to-accent-cyan/15 text-accent-cyan transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold text-text-primary">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-border-subtle pt-5">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-xs text-text-secondary sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-purple" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
