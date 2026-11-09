import React from 'react';
import Image from 'next/image';

interface ImageCardProps {
  src: string;
  alt: string;
  caption?: string;
  location?: string;
  tag?: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'wide';
  className?: string;
}

export default function ImageCard({
  src,
  alt,
  caption,
  location,
  tag,
  aspectRatio = 'landscape',
  className = '',
}: ImageCardProps) {
  const aspectStyles = {
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    square: 'aspect-square',
    wide: 'aspect-[16/9]',
  };

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-stone-warm/80 border border-ink/10 ${aspectStyles[aspectRatio]}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        {tag && (
          <div className="absolute top-3 left-3 bg-ink/80 backdrop-blur-sm text-chalk text-[10px] uppercase font-sans tracking-widest px-2.5 py-1">
            {tag}
          </div>
        )}
      </div>

      {(caption || location) && (
        <figcaption className="mt-3 flex items-baseline justify-between text-xs text-charcoal font-sans">
          {caption && <span className="font-medium text-ink">{caption}</span>}
          {location && (
            <span className="text-[11px] uppercase tracking-wider text-charcoal/70">
              {location}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
