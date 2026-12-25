import type { CSSProperties, ReactNode } from "react";

export type BookCalloutTone = "note" | "tip" | "important" | "warning";

export interface BookCalloutProps {
  title?: ReactNode;
  tone?: BookCalloutTone;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

const TONE_BORDER: Record<BookCalloutTone, string> = {
  note: "var(--book-accent, #2563eb)",
  tip: "#059669",
  important: "#7c3aed",
  warning: "#d97706",
};

/**
 * Atomic callout overlay block for highlighting notes, tips, and warnings in books.
 */
export function BookCallout({
  title,
  tone = "note",
  className,
  style,
  children,
}: BookCalloutProps) {
  return (
    <aside
      className={className}
      data-callout-tone={tone}
      style={{
        borderLeft: `4px solid ${TONE_BORDER[tone]}`,
        background: "var(--book-surface-muted, #f8fafc)",
        padding: "0.875rem 1.125rem",
        borderRadius: "0 0.375rem 0.375rem 0",
        ...style,
      }}
    >
      {title ? (
        <div style={{ fontWeight: 600, marginBottom: "0.35rem" }}>{title}</div>
      ) : null}
      <div>{children}</div>
    </aside>
  );
}
