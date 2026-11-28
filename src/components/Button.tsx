import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'olive' | 'slate' | 'ghost' | 'outline-chalk';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-sans tracking-wide transition-all duration-300 select-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs uppercase tracking-widest px-4 py-2.5',
    md: 'text-xs uppercase tracking-widest px-6 py-3.5',
    lg: 'text-sm uppercase tracking-widest px-8 py-4',
  };

  const variantStyles = {
    primary:
      'bg-ink text-chalk hover:bg-ink-muted border border-ink shadow-sm',
    secondary:
      'bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-ink/5',
    olive:
      'bg-olive-muted text-chalk hover:bg-olive-deep border border-olive-muted shadow-sm',
    slate:
      'bg-slate-cool text-chalk hover:bg-slate-deep border border-slate-cool shadow-sm',
    ghost:
      'bg-transparent text-ink hover:text-charcoal underline underline-offset-4 decoration-ink/30 hover:decoration-ink p-0',
    'outline-chalk':
      'bg-transparent text-chalk border border-white/40 hover:bg-white/10 hover:border-white shadow-sm',
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//');
    if (isExternal) {
      return (
        <a
          href={href}
          target={target || '_blank'}
          rel={rel || 'noopener noreferrer'}
          className={combinedStyles}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} target={target} rel={rel} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {children}
    </button>
  );
}
