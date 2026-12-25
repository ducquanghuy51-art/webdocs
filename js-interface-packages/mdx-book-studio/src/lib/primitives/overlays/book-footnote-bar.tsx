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
        marginTop: "var(--theme-space-24)",
        paddingTop: "var(--theme-space-12)",
        borderTop: "1px solid var(--theme-border)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--theme-space-8)",
        fontSize: "0.88em",
        color: "var(--theme-text-secondary)",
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
            gap: "var(--theme-space-8)",
            lineHeight: 1.5,
          }}
        >
          <span
            data-part="marker"
            style={{
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: "var(--theme-accent)",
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
