import type { ReactNode } from "react";
import { useBookTheme } from "../../themes/book-theme.tsx";
import type { BookSectionTemplateBaseProps } from "./book-template-helpers.ts";

export type BookSectionArchetype = "hero" | "split" | "theorem" | "standard";

export interface BookSectionScaffoldProps extends BookSectionTemplateBaseProps {
  purpose: string;
  defaultEyebrow: string;
  defaultTitle: string;
  groupTag?: string;
  archetype?: BookSectionArchetype;
}

/**
 * Khung dựng chuẩn cho toàn bộ 26 mẫu mục sách Book*Section:
 * hỗ trợ HTML5 ngữ nghĩa, biến CSS 4 theme × 4 kiểu đọc và tương thích ngắt trang paged.css.
 */
export function BookSectionScaffold({
  purpose,
  defaultEyebrow,
  defaultTitle,
  groupTag,
  archetype = "standard",
  title,
  subtitle,
  eyebrow,
  highlights,
  caption,
  footer,
  style,
  children,
}: BookSectionScaffoldProps) {
  const theme = useBookTheme();
  const isBlueprint = theme.id === "blueprint";
  const isChalkboard = theme.id === "chalkboard";
  const isHero = archetype === "hero";
  const isTheorem = archetype === "theorem";

  const backgroundImage = isBlueprint
    ? "linear-gradient(to right, var(--theme-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--theme-grid) 1px, transparent 1px)"
    : isChalkboard
      ? "radial-gradient(circle at 20% 10%, var(--theme-surface-elevated), transparent 55%)"
      : undefined;
  const backgroundSize = isBlueprint ? "24px 24px" : undefined;

  return (
    <section
      data-block="book-section"
      data-part="section-shell"
      data-book-section-purpose={purpose}
      data-book-section-archetype={archetype}
      data-book-theme={theme.id}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: isHero ? 18 : 14,
        padding: isHero ? "30px 28px" : isTheorem ? "24px 26px" : 24,
        borderRadius: isBlueprint ? 6 : 12,
        backgroundColor: theme.surface,
        backgroundImage,
        backgroundSize,
        border: `1px solid ${theme.border}`,
        borderLeft: isTheorem
          ? `4px solid ${theme.accent}`
          : isHero
            ? `4px solid ${theme.accent}`
            : `1px solid ${theme.border}`,
        color: theme.textPrimary,
        fontFamily: theme.fontBody,
        breakInside: "avoid",
        pageBreakInside: "avoid",
        ...style,
      }}
    >
      <header
        data-part="section-header"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: isHero ? 8 : 6,
          paddingBottom: isHero ? 12 : undefined,
          borderBottom: isHero
            ? `1px solid ${theme.border}`
            : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span
            data-part="section-eyebrow"
            style={{
              alignSelf: "flex-start",
              padding: "2px 10px",
              borderRadius: 999,
              backgroundColor: theme.accentSoft,
              color: theme.accent,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow ?? defaultEyebrow}
          </span>
          {groupTag ? (
            <span
              data-part="section-group"
              style={{
                fontSize: 11,
                fontFamily: theme.fontMono,
                color: theme.textSecondary,
              }}
            >
              {groupTag}
            </span>
          ) : null}
        </div>
        <h3
          data-part="section-title"
          style={{
            margin: 0,
            fontSize: isHero ? 28 : 22,
            lineHeight: 1.25,
            fontWeight: 700,
            color: theme.textPrimary,
          }}
        >
          {title ?? defaultTitle}
        </h3>
        {subtitle ? (
          <p
            style={{
              margin: 0,
              fontSize: 15,
              color: theme.textSecondary,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </header>

      <div
        data-part="section-body"
        style={{ display: "flex", flexDirection: "column", gap: 12 }}
      >
        {children}
      </div>

      {footer || (highlights && highlights.length > 0) || caption ? (
        <footer
          data-part="section-footer"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            paddingTop: 10,
            borderTop: `1px solid ${theme.border}`,
          }}
        >
          {highlights && highlights.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {highlights.map((item, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    backgroundColor: theme.codeBackground,
                    border: `1px solid ${theme.border}`,
                    fontSize: 13,
                    color: theme.textPrimary,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
          {caption ? (
            <div style={{ fontSize: 13, color: theme.textSecondary }}>
              {caption}
            </div>
          ) : null}
          {footer as ReactNode}
        </footer>
      ) : null}
    </section>
  );
}
