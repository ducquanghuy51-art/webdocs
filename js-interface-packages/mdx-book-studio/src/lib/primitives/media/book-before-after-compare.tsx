import type { BeforeAfterCompareProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame } from "../surfaces/book-primitive-frame.tsx";

export type BookBeforeAfterCompareProps = BeforeAfterCompareProps;

export function BookBeforeAfterCompare({
  beforeLabel = "Trước",
  afterLabel = "Sau",
  before,
  after,
  title,
  caption,
  className,
  style,
}: BookBeforeAfterCompareProps) {
  return (
    <BookPrimitiveFrame block="book-before-after-compare" title={title} caption={caption} className={className} style={style}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
          gap: "var(--theme-space-16)",
        }}
      >
        <div
          data-part="before"
          style={{
            padding: "var(--theme-space-16)",
            borderRadius: "var(--theme-radius-md)",
            minWidth: 0,
            background: "var(--theme-surface)",
            border: "1px solid var(--theme-border)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "max(0.88em, 12px)",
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
            borderRadius: "var(--theme-radius-md)",
            minWidth: 0,
            background: "var(--theme-surface-elevated)",
            border: "1px solid var(--theme-accent)",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: "max(0.88em, 12px)",
              color: "var(--theme-accent)",
              marginBottom: "var(--theme-space-8)",
            }}
          >
            {afterLabel.normalize("NFC")}
          </div>
          <div>{after}</div>
        </div>
      </div>
    </BookPrimitiveFrame>
  );
}
