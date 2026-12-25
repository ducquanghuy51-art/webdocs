// Khung chung của khối lõi có tiêu đề và chú thích. Tên `data-part` riêng để CSS của theme không chồng kiểu lên.
import type { CSSProperties, ReactNode } from "react";

/** Chữ phụ: nhỏ hơn thân bài nhưng không dưới 12px. */
export const SMALL_TEXT = "max(0.85em, 12px)";

export function BookFrameTitle({ children }: { children: ReactNode }) {
  return (
    <div data-part="frame-title" style={{ fontWeight: 700, color: "var(--theme-text-primary)", overflowWrap: "anywhere", breakAfter: "avoid" }}>
      {children}
    </div>
  );
}

export function BookFrameCaption({ children }: { children: ReactNode }) {
  return (
    <figcaption data-part="frame-caption" style={{ fontSize: SMALL_TEXT, lineHeight: 1.5, color: "var(--theme-text-secondary)" }}>
      {children}
    </figcaption>
  );
}

interface BookPrimitiveFrameProps {
  block: string;
  title?: string;
  caption?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function BookPrimitiveFrame({ block, title, caption, className, style, children }: BookPrimitiveFrameProps) {
  return (
    <figure
      className={className}
      data-block={block}
      style={{ margin: 0, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--theme-space-8)", breakInside: "avoid", ...style }}
    >
      {title ? <BookFrameTitle>{title.normalize("NFC")}</BookFrameTitle> : null}
      {children}
      {caption ? <BookFrameCaption>{caption}</BookFrameCaption> : null}
    </figure>
  );
}

/** Nền, viền của khung công thức. */
export const FORMULA_SURFACE: CSSProperties = {
  padding: "var(--theme-space-16)",
  background: "var(--theme-surface)",
  border: "1px var(--theme-border-style) var(--theme-border)",
  borderRadius: "var(--theme-radius-md)",
};
