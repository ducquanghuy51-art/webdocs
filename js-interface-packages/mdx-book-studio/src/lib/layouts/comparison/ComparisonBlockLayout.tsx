import type { CSSProperties, ReactNode } from "react";

export interface ComparisonBlockColumn {
  key?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  content: ReactNode;
}

export interface ComparisonBlockLayoutProps {
  columns: readonly ComparisonBlockColumn[];
  connector?: ReactNode;
  gap?: number | string;
  align?: CSSProperties["alignItems"];
  className?: string;
  style?: CSSProperties;
}

/**
 * Pure multi-column comparison container for contrasting concepts or methods in books.
 */
export function ComparisonBlockLayout({
  columns,
  connector,
  gap = "1.25rem",
  align = "stretch",
  className,
  style,
}: ComparisonBlockLayoutProps) {
  const count = Math.max(1, columns.length);
  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: connector
          ? columns.map((_, idx) => (idx < count - 1 ? "minmax(0, 1fr) auto" : "minmax(0, 1fr)")).join(" ")
          : `repeat(${count}, minmax(0, 1fr))`,
        gap,
        alignItems: align,
        width: "100%",
        ...style,
      }}
    >
      {columns.flatMap((col, idx) => {
        const card = (
          <div
            key={col.key ?? idx}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              minWidth: 0,
            }}
          >
            {(col.title || col.subtitle) && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                {col.title ? <div>{col.title}</div> : null}
                {col.subtitle ? <div>{col.subtitle}</div> : null}
              </div>
            )}
            <div>{col.content}</div>
          </div>
        );
        if (connector && idx < count - 1) {
          return [
            card,
            <div key={`conn-${idx}`} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              {connector}
            </div>,
          ];
        }
        return [card];
      })}
    </div>
  );
}
