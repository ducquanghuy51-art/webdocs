import type { CSSProperties, ReactNode } from "react";

export interface BookQuotePullBlockProps {
  quote: ReactNode;
  author?: ReactNode;
  source?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function BookQuotePullBlock({
  quote,
  author,
  source,
  className,
  style,
}: BookQuotePullBlockProps) {
  return (
    <blockquote
      className={className}
      data-block="book-quote-pull-block"
      style={{
        margin: 0,
        padding: "var(--book-space-4, 16px) var(--book-space-5, 24px)",
        borderLeft: "4px solid var(--book-accent, #1d4ed8)",
        background: "var(--book-surface-elevated, #f3efe6)",
        borderRadius: "0 0.5rem 0.5rem 0",
        maxWidth: "var(--book-measure-max, 65ch)",
        ...style,
      }}
    >
      <p
        data-part="quote"
        style={{
          margin: 0,
          color: "var(--book-text, inherit)",
          fontSize: "1.1em",
          lineHeight: 1.6,
          textWrap: "pretty",
        }}
      >
        {quote}
      </p>
      {author || source ? (
        <footer
          data-part="attribution"
          style={{
            marginTop: "var(--book-space-2, 8px)",
            color: "var(--book-muted, inherit)",
            fontSize: "0.9em",
          }}
        >
          {author ? <strong>{author}</strong> : null}
          {author && source ? " · " : null}
          {source ? <cite>{source}</cite> : null}
        </footer>
      ) : null}
    </blockquote>
  );
}
