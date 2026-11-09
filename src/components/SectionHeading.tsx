import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'default' | 'unani' | 'genomics';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'default',
  className = '',
}: SectionHeadingProps) {
  const eyebrowColors = {
    default: 'text-bronze-antique border-bronze-antique/40',
    unani: 'text-olive-muted border-olive-muted/40',
    genomics: 'text-slate-cool border-slate-cool/40',
  };

  const alignStyles = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignStyles} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span
            className={`text-[11px] font-sans font-medium uppercase tracking-[0.2em] px-2.5 py-1 border ${eyebrowColors[theme]} rounded-full`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ink tracking-tight leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-charcoal font-sans font-normal leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
