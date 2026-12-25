import type { CSSProperties, ReactNode } from 'react';

export interface SlideLayoutShellProps {
  kicker?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  footer?: ReactNode;
  padding?: number | string;
  gap?: number | string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Pure presentation shell for slide layouts without subject-specific coupling.
 */
export function SlideLayoutShell({
  kicker,
  title,
  subtitle,
  footer,
  padding = 48,
  gap = 24,
  className,
  style,
  children,
}: SlideLayoutShellProps) {
  return (
    <section
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        padding,
        gap,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {(kicker || title || subtitle) && (
        <header style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {kicker ? <div>{kicker}</div> : null}
          {title ? <div>{title}</div> : null}
          {subtitle ? <div>{subtitle}</div> : null}
        </header>
      )}
      <div style={{ flex: 1, minHeight: 0 }}>{children}</div>
      {footer ? <footer>{footer}</footer> : null}
    </section>
  );
}
