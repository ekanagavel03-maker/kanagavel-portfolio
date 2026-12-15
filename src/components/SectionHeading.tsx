import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary/80 px-3.5 py-1 font-mono text-xs font-medium tracking-wider uppercase text-accent-cyan">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-purple" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
