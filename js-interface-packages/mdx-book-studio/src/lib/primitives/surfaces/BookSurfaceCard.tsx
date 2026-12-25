import type { CSSProperties, ReactNode } from "react";

export type BookSurfaceVariant = "paper" | "muted" | "bordered" | "accent";

export interface BookSurfaceCardProps {
  variant?: BookSurfaceVariant;
  padding?: number | string;
  radius?: number | string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

const VARIANT_STYLES: Record<BookSurfaceVariant, CSSProperties> = {
  paper: {
    background: "var(--book-surface, #ffffff)",
    border: "1px solid var(--book-border, #e2e8f0)",
  },
  muted: {
    background: "var(--book-surface-muted, #f8fafc)",
    border: "1px solid var(--book-border, #e2e8f0)",
  },
  bordered: {
    background: "transparent",
    border: "1.5px solid var(--book-border-strong, #cbd5e1)",
  },
  accent: {
    background: "var(--book-accent-soft, #eff6ff)",
    border: "1px solid var(--book-accent-border, #bfdbfe)",
  },
};

/**
 * Atomic surface card for book reading sections, callouts, and structured panels.
 */
export function BookSurfaceCard({
  variant = "paper",
  padding = "1rem 1.25rem",
  radius = "0.5rem",
  className,
  style,
  children,
}: BookSurfaceCardProps) {
  return (
    <div
      className={className}
      style={{
        borderRadius: radius,
        padding,
        boxSizing: "border-box",
        ...VARIANT_STYLES[variant],
        ...style,
      }}
    >
      {children}
    </div>
  );
}
