import type { CSSProperties, ReactNode } from "react";

export interface GridBlockLayoutProps {
  columns?: 2 | 3 | 4;
  gap?: number | string;
  align?: CSSProperties["alignItems"];
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Pure equal-column grid layout for arranging cards, examples, or summary panels in books.
 */
export function GridBlockLayout({
  columns = 2,
  gap = "1.25rem",
  align = "stretch",
  className,
  style,
  children,
}: GridBlockLayoutProps) {
  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap,
        alignItems: align,
        width: "100%",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
