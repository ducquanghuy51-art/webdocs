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
    background: "var(--theme-surface)",
    border: "1px solid var(--theme-border)",
  },
  muted: {
    background: "var(--theme-code-background)",
    border: "1px solid var(--theme-border)",
  },
  bordered: {
    background: "transparent",
    border: "1.5px solid var(--theme-border-strong)",
  },
  accent: {
    background: "var(--theme-accent-soft)",
    border: "1px solid var(--theme-accent)",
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
