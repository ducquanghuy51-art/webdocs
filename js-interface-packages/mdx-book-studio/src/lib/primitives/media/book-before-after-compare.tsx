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
        gap: "var(--theme-space-12)",
        ...style,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "var(--theme-space-16)",
        }}
      >
        <div
          data-part="before"
          style={{
            padding: "var(--theme-space-16)",
            borderRadius: "0.5rem",
            background: "var(--theme-surface)",
            border: "1px solid var(--theme-border)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "0.88em",
              color: "var(--theme-text-secondary)",
              marginBottom: "var(--theme-space-8)",
            }}
          >
            {beforeLabel.normalize("NFC")}
          </div>
          <div>{before}</div>
        </div>
        <div
          data-part="after"
          style={{
            padding: "var(--theme-space-16)",
            borderRadius: "0.5rem",
            background: "var(--theme-surface-elevated)",
            border: "1px solid var(--theme-accent)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "0.88em",
              color: "var(--theme-accent)",
              marginBottom: "var(--theme-space-8)",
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
            color: "var(--theme-text-secondary)",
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
