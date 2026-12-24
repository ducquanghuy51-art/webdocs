import React, { type CSSProperties } from "react";

export interface BookTopicPillItem {
  label: string;
  highlighted?: boolean;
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
        gap: "var(--book-space-2, 8px)",
        padding: "var(--book-space-2, 8px) var(--book-space-4, 16px)",
        borderRadius: 999,
        background: "var(--book-surface-elevated, #f3efe6)",
        border: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
        fontSize: "0.88em",
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span
            data-part="pill"
            style={{
              fontWeight: item.highlighted ? 700 : 500,
              color: item.highlighted ? "var(--book-text, inherit)" : "var(--book-muted, inherit)",
              padding: item.highlighted ? "2px 10px" : 0,
              borderRadius: 999,
              background: item.highlighted
                ? "var(--book-accent-soft, rgba(29, 78, 216, 0.12))"
                : "transparent",
            }}
          >
            {item.label.normalize("NFC")}
          </span>
          {idx < items.length - 1 ? (
            <span style={{ color: "var(--book-muted, inherit)" }}>{separator}</span>
          ) : null}
        </React.Fragment>
      ))}
      {metaBadge ? (
        <span
          data-part="meta-badge"
          style={{
            marginLeft: "var(--book-space-1, 4px)",
            padding: "2px 10px",
            borderRadius: 999,
            background: "var(--book-surface, #ffffff)",
            color: "var(--book-text, inherit)",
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
