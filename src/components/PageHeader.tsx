import React from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  tagline?: string;
  title: string;
  description: string;
  theme?: 'stone' | 'unani' | 'genomics';
  asideNote?: string;
}

export default function PageHeader({
  eyebrow,
  tagline,
  title,
  description,
  theme = 'stone',
  asideNote,
}: PageHeaderProps) {
  const themeStyles = {
    stone: {
      bg: 'bg-[#EAE6DD]',
      border: 'border-ink/10',
      badge: 'text-bronze-antique border-bronze-antique/40',
      line: 'bg-bronze-antique/40',
      tagline: 'text-ink',
    },
    unani: {
      bg: 'bg-[#ECEFE6]',
      border: 'border-olive-muted/20',
      badge: 'text-olive-muted border-olive-muted/40',
      line: 'bg-olive-muted',
      tagline: 'text-ink',
    },
    genomics: {
      bg: 'bg-[#E6ECF2]',
      border: 'border-slate-cool/20',
      badge: 'text-slate-cool border-slate-cool/40',
      line: 'bg-slate-cool',
      tagline: 'text-ink',
    },
  };

  const selected = themeStyles[theme];

  return (
    <section className={`pt-32 pb-16 md:pt-40 md:pb-24 border-b ${selected.border} ${selected.bg} relative overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 mb-4">
              <span
                className={`text-xs font-sans font-medium uppercase tracking-[0.2em] px-3 py-1 border ${selected.badge} rounded-full`}
              >
                {eyebrow}
              </span>
            </div>
          )}

          {/* Prominent, enlarged hero tagline seen first */}
          {tagline ? (
            <div className="mb-8">
              <div
                className={`font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light italic tracking-tight leading-[1.08] mb-6 ${selected.tagline}`}
              >
                {tagline}
              </div>
              <div className="flex items-center gap-4 mb-6">
                <span className={`h-[2px] w-12 ${selected.line}`} />
                <h1 className="text-xs sm:text-sm font-sans uppercase tracking-[0.22em] font-semibold text-charcoal">
                  {title}
                </h1>
              </div>
            </div>
          ) : (
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-ink tracking-tight leading-[1.1] mb-6">
              {title}
            </h1>
          )}

          <div className="flex flex-col md:flex-row md:items-baseline gap-6 justify-between">
            <p className="text-lg sm:text-xl text-charcoal font-sans font-normal leading-relaxed max-w-2xl">
              {description}
            </p>

            {asideNote && (
              <div className="text-xs uppercase tracking-widest text-charcoal/70 border-l border-ink/20 pl-4 py-1 self-start shrink-0">
                {asideNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
