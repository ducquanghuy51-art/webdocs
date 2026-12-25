import type { CSSProperties, ReactNode } from "react";

export interface BookSectionHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  kicker?: ReactNode;
  stepBadge?: string;
  showAccentRule?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function BookSectionHeader({
  title,
  subtitle,
  kicker,
  stepBadge,
  showAccentRule = true,
  className,
  style,
}: BookSectionHeaderProps) {
  return (
    <header
      className={className}
      data-block="book-section-header"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--book-space-2, 8px)",
        maxWidth: "var(--book-measure-max, 65ch)",
        ...style,
      }}
    >
      {kicker || stepBadge ? (
        <div
          data-part="meta"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--book-space-2, 8px)",
          }}
        >
          {stepBadge ? (
            <span
              data-part="step-badge"
              style={{
                padding: "2px 10px",
                borderRadius: 999,
                background: "var(--book-accent-soft, rgba(29, 78, 216, 0.12))",
                color: "var(--book-text, inherit)",
                fontVariantNumeric: "tabular-nums",
                fontWeight: 700,
                fontSize: "0.85em",
              }}
            >
              {stepBadge}
            </span>
          ) : null}
          {kicker ? (
            <span
              data-part="kicker"
              style={{
                color: "var(--book-accent, #1d4ed8)",
                fontWeight: 700,
                fontSize: "0.85em",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {kicker}
            </span>
          ) : null}
        </div>
      ) : null}
      <h2
        data-part="title"
        style={{
          margin: 0,
          color: "var(--book-text, inherit)",
          lineHeight: 1.28,
          letterSpacing: "-0.01em",
          textWrap: "balance",
        }}
      >
        {title}
      </h2>
      {showAccentRule ? (
        <div
          data-part="accent-rule"
          style={{
            width: "4rem",
            height: 3,
            borderRadius: 999,
            background: "var(--book-accent, #1d4ed8)",
          }}
        />
      ) : null}
      {subtitle ? (
        <p
          data-part="subtitle"
          style={{
            margin: 0,
            color: "var(--book-muted, inherit)",
            lineHeight: 1.6,
            textWrap: "pretty",
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
