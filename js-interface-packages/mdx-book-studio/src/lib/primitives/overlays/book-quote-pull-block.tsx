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
        padding: "var(--theme-space-16) var(--theme-space-24)",
        borderLeft: "4px solid var(--theme-accent)",
        background: "var(--theme-surface-elevated)",
        borderRadius: "0 0.5rem 0.5rem 0",
        maxWidth: "var(--theme-measure)",
        ...style,
      }}
    >
      <p
        data-part="quote"
        style={{
          margin: 0,
          color: "var(--theme-text-primary)",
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
            marginTop: "var(--theme-space-8)",
            color: "var(--theme-text-secondary)",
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
