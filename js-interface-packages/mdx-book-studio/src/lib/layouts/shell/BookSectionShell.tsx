import type { CSSProperties, ReactNode } from "react";

export interface BookSectionShellProps {
  kicker?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  footer?: ReactNode;
  gap?: number | string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Pure vertical section shell for organizing book chapters and standalone reading blocks.
 */
export function BookSectionShell({
  kicker,
  title,
  subtitle,
  footer,
  gap = "1.25rem",
  className,
  style,
  children,
}: BookSectionShellProps) {
  return (
    <section
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap,
        width: "100%",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {(kicker || title || subtitle) && (
        <header style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          {kicker ? <div>{kicker}</div> : null}
          {title ? <div>{title}</div> : null}
          {subtitle ? <div>{subtitle}</div> : null}
        </header>
      )}
      <div style={{ minWidth: 0 }}>{children}</div>
      {footer ? <footer>{footer}</footer> : null}
    </section>
  );
}
