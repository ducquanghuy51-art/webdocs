import type { CSSProperties, ReactNode } from 'react';

export interface GridSlideLayoutProps {
  columns?: 2 | 3 | 4;
  gap?: number | string;
  align?: CSSProperties['alignItems'];
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Equal-column grid layout for multi-card or multi-pillar slides.
 */
export function GridSlideLayout({
  columns = 3,
  gap = 24,
  align = 'stretch',
  className,
  style,
  children,
}: GridSlideLayoutProps) {
  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap,
        alignItems: align,
        width: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
