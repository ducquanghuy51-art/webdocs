import type { CSSProperties, ReactNode } from "react";

export interface BookFootnoteItem {
  marker: string;
  text: ReactNode;
}

export interface BookFootnoteBarProps {
  items: readonly BookFootnoteItem[];
  className?: string;
  style?: CSSProperties;
}

export function BookFootnoteBar({
  items,
  className,
  style,
}: BookFootnoteBarProps) {
  if (items.length === 0) return null;
  return (
    <footer
      className={className}
      data-block="book-footnote-bar"
      style={{
        marginTop: "var(--book-space-5, 24px)",
        paddingTop: "var(--book-space-3, 12px)",
        borderTop: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
        display: "flex",
        flexDirection: "column",
        gap: "var(--book-space-2, 8px)",
        fontSize: "0.88em",
        color: "var(--book-muted, inherit)",
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          data-part="item"
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "var(--book-space-2, 8px)",
            lineHeight: 1.5,
          }}
        >
          <span
            data-part="marker"
            style={{
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: "var(--book-accent, #1d4ed8)",
            }}
          >
            [{item.marker}]
          </span>
          <span data-part="text" style={{ textWrap: "pretty" }}>
            {item.text}
          </span>
        </div>
      ))}
    </footer>
  );
}
