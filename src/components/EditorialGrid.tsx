import React from 'react';

interface EditorialGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function EditorialGrid({
  children,
  columns = 2,
  className = '',
  gap = 'lg',
}: EditorialGridProps) {
  const colStyles = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  const gapStyles = {
    sm: 'gap-4 md:gap-6',
    md: 'gap-6 md:gap-8',
    lg: 'gap-8 md:gap-12 lg:gap-16',
    xl: 'gap-12 md:gap-16 lg:gap-24',
  };

  return (
    <div className={`grid ${colStyles[columns]} ${gapStyles[gap]} ${className}`}>
      {children}
    </div>
  );
}
