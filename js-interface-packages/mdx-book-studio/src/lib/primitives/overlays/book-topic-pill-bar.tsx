import React, { type CSSProperties } from "react";

export interface BookTopicPillItem {
  label: string;
  emphasis?: boolean;
}

export interface BookTopicPillBarProps {
  items: readonly BookTopicPillItem[];
  metaBadge?: string;
  separator?: string;
  className?: string;
  style?: CSSProperties;
}

export function BookTopicPillBar({
  items,
  metaBadge,
  separator = "›",
  className,
  style,
}: BookTopicPillBarProps) {
  return (
    <nav
      aria-label="Ngữ cảnh bài học"
      className={className}
      data-block="book-topic-pill-bar"
      style={{
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "var(--theme-space-8)",
        padding: "var(--theme-space-8) var(--theme-space-16)",
        borderRadius: 999,
        background: "var(--theme-surface-elevated)",
        border: "1px solid var(--theme-border)",
        fontSize: "0.88em",
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span
            data-part="pill"
            data-emphasis={item.emphasis || undefined}
            style={{
              fontWeight: item.emphasis ? 700 : 500,
              color: item.emphasis ? "var(--theme-text-primary)" : "var(--theme-text-secondary)",
              padding: item.emphasis ? "2px 10px" : 0,
              borderRadius: 999,
              background: item.emphasis
                ? "var(--theme-accent-soft)"
                : "transparent",
            }}
          >
            {item.label.normalize("NFC")}
          </span>
          {idx < items.length - 1 ? (
            <span style={{ color: "var(--theme-text-secondary)" }}>{separator}</span>
          ) : null}
        </React.Fragment>
      ))}
      {metaBadge ? (
        <span
          data-part="meta-badge"
          style={{
            marginLeft: "var(--theme-space-4)",
            padding: "2px 10px",
            borderRadius: 999,
            background: "var(--theme-surface)",
            color: "var(--theme-text-primary)",
            fontWeight: 600,
            fontSize: "0.9em",
          }}
        >
          {metaBadge.normalize("NFC")}
        </span>
      ) : null}
    </nav>
  );
}
