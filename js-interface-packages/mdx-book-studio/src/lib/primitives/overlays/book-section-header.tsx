import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";

export type BookSectionHeaderProps = CorePrimitiveProps<"book", "SectionHeader">;

/** Cụm mở đầu một mục: dòng dẫn, số hiệu, tên mục, phụ đề. */
export function BookSectionHeader({ eyebrow, title, subtitle, badge, align = "left", showAccentRule = true, className, style }: BookSectionHeaderProps) {
  const center = align === "center";
  return (
    <header
      className={className}
      data-block="book-section-header"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: center ? "center" : "flex-start",
        textAlign: align,
        gap: "var(--theme-space-8)",
        maxWidth: "var(--theme-measure)",
        marginInline: center ? "auto" : undefined,
        overflowWrap: "break-word",
        ...style,
      }}
    >
      {eyebrow || badge ? (
        <div data-part="meta" style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: "var(--theme-space-8)", fontSize: SMALL_TEXT }}>
          {badge ? (
            <span
              data-part="badge"
              style={{ padding: "2px 10px", borderRadius: 999, background: "var(--theme-accent-soft)", color: "var(--theme-text-primary)", fontVariantNumeric: "tabular-nums", fontWeight: 700 }}
            >
              {badge.normalize("NFC")}
            </span>
          ) : null}
          {eyebrow ? (
            <span data-part="eyebrow" style={{ color: "var(--theme-accent)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {eyebrow}
            </span>
          ) : null}
        </div>
      ) : null}
      <h2 data-part="title" style={{ margin: 0, color: "var(--theme-text-primary)", lineHeight: 1.28, letterSpacing: "-0.01em", textWrap: "balance" }}>
        {title}
      </h2>
      {showAccentRule ? <div data-part="accent-rule" style={{ width: "4rem", height: 3, borderRadius: 999, background: "var(--theme-accent)" }} /> : null}
      {subtitle ? (
        <p data-part="subtitle" style={{ margin: 0, color: "var(--theme-text-secondary)", lineHeight: 1.6, textWrap: "pretty" }}>
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
