import type { CSSProperties, ReactNode } from "react";

export interface BookBeforeAfterCompareProps {
  beforeLabel?: string;
  afterLabel?: string;
  before: ReactNode;
  after: ReactNode;
  caption?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function BookBeforeAfterCompare({
  beforeLabel = "Trước",
  afterLabel = "Sau",
  before,
  after,
  caption,
  className,
  style,
}: BookBeforeAfterCompareProps) {
  return (
    <figure
      className={className}
      data-block="book-before-after-compare"
      style={{
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "var(--book-space-3, 12px)",
        ...style,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "var(--book-space-4, 16px)",
        }}
      >
        <div
          data-part="before"
          style={{
            padding: "var(--book-space-4, 16px)",
            borderRadius: "0.5rem",
            background: "var(--book-surface, #ffffff)",
            border: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "0.88em",
              color: "var(--book-muted, inherit)",
              marginBottom: "var(--book-space-2, 8px)",
            }}
          >
            {beforeLabel.normalize("NFC")}
          </div>
          <div>{before}</div>
        </div>
        <div
          data-part="after"
          style={{
            padding: "var(--book-space-4, 16px)",
            borderRadius: "0.5rem",
            background: "var(--book-surface-elevated, #f3efe6)",
            border: "1px solid var(--book-accent, #1d4ed8)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "0.88em",
              color: "var(--book-accent, #1d4ed8)",
              marginBottom: "var(--book-space-2, 8px)",
            }}
          >
            {afterLabel.normalize("NFC")}
          </div>
          <div>{after}</div>
        </div>
      </div>
      {caption ? (
        <figcaption
          data-part="caption"
          style={{
            color: "var(--book-muted, inherit)",
            fontSize: "0.9em",
            textAlign: "center",
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
