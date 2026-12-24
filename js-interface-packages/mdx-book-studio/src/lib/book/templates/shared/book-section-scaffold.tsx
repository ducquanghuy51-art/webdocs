import type { CSSProperties, ReactNode } from "react";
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

/** Theo bảng màu bảng xanh trong `themes/chalkboard/theme.css`; riêng --surface là màu nền của khung. */
const CHALKBOARD_TOKENS = {
  "--surface": "#14221b",
  "--code-bg": "#0f1d15",
  "--text": "#f7f4e9",
  "--muted": "#a6bfb0",
  "--line": "rgba(134, 239, 172, 0.28)",
  "--accent": "#facc15",
  "--accent-2": "#4ade80",
  "--on-accent": "#14261c",
} as CSSProperties;

/**
 * Khung dựng chuẩn cho toàn bộ 26 mẫu mục sách Book*Section:
 * hỗ trợ HTML5 ngữ nghĩa, biến CSS 4 theme × 3 chế độ màu và tương thích ngắt trang paged.css.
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

  // Bảng phấn luôn là bảng xanh, kể cả khi chế độ đọc đặt giấy trắng hay ngà: khung tự đặt trọn bộ
  // biến màu của bảng để chữ và khung con không lấy màu của chế độ đọc.
  const boardTokens = isChalkboard ? CHALKBOARD_TOKENS : undefined;
  const surfaceBackground = `var(--surface, ${theme.surface})`;
  const backgroundImage = isBlueprint
    ? "linear-gradient(to right, rgba(37, 99, 235, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.08) 1px, transparent 1px)"
    : isChalkboard
      ? "radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.06), transparent 55%)"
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
        ...boardTokens,
        backgroundColor: surfaceBackground,
        backgroundImage,
        backgroundSize,
        border: `1px solid var(--line, ${isChalkboard ? "rgba(226, 232, 240, 0.22)" : theme.border})`,
        borderLeft: isTheorem
          ? `4px solid var(--accent, ${theme.accent})`
          : isHero
            ? `4px solid var(--accent, ${theme.accent})`
            : `1px solid var(--line, ${isChalkboard ? "rgba(226, 232, 240, 0.22)" : theme.border})`,
        color: isChalkboard ? "#f1f5f9" : `var(--text, ${theme.textPrimary})`,
        fontFamily: `var(--font-body, ${theme.fontBody})`,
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
            ? `1px solid var(--line, ${isChalkboard ? "rgba(226, 232, 240, 0.16)" : theme.border})`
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
              color: `var(--accent, ${theme.accent})`,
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
                fontFamily: `var(--font-code, ${theme.fontMono})`,
                color: `var(--muted, ${theme.textMuted})`,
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
            color: isChalkboard ? "#f8fafc" : `var(--text, ${theme.textPrimary})`,
          }}
        >
          {title ?? defaultTitle}
        </h3>
        {subtitle ? (
          <p
            style={{
              margin: 0,
              fontSize: 15,
              color: `var(--muted, ${theme.textSecondary})`,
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
            borderTop: `1px solid var(--line, ${theme.border})`,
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
                    backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
                    border: `1px solid var(--line, ${theme.border})`,
                    fontSize: 13,
                    color: `var(--text, ${theme.textPrimary})`,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          ) : null}
          {caption ? (
            <div style={{ fontSize: 13, color: `var(--muted, ${theme.textMuted})` }}>
              {caption}
            </div>
          ) : null}
          {footer as ReactNode}
        </footer>
      ) : null}
    </section>
  );
}
