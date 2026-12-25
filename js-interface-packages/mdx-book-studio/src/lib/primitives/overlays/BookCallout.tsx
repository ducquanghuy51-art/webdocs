import type { CalloutProps } from "@webdocs/domain-visuals/contracts";
import { TONE_ICON_PATHS, type Tone } from "@webdocs/scene-renderer/theme";

export type BookCalloutProps = CalloutProps;

/** Tên đọc được và màu của từng sắc thái; hình biểu tượng dùng chung với video và slide, phân biệt được khi in đen trắng. */
const TONE_MARKS: Record<Tone, { label: string; ink: string; soft: string }> = {
  neutral: { label: "Ghi chú", ink: "var(--theme-tone-neutral-ink)", soft: "var(--theme-tone-neutral-soft)" },
  info: { label: "Thông tin", ink: "var(--theme-tone-info-ink)", soft: "var(--theme-tone-info-soft)" },
  success: { label: "Mẹo", ink: "var(--theme-tone-success-ink)", soft: "var(--theme-tone-success-soft)" },
  warning: { label: "Lưu ý", ink: "var(--theme-tone-warning-ink)", soft: "var(--theme-tone-warning-soft)" },
  danger: { label: "Nguy hiểm", ink: "var(--theme-tone-danger-ink)", soft: "var(--theme-tone-danger-soft)" },
};

/** Lớp chỉ cho trình đọc màn hình: tên sắc thái vẫn được đọc khi hộp đã có tiêu đề riêng. */
const SCREEN_READER_ONLY = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
} as const;

/** Hộp ghi chú của sách. Tên gọi riêng ("Định lý", "Trực giác") ghi ở `title`. */
export function BookCallout({ title, tone = "neutral", className, style, children }: BookCalloutProps) {
  const { label, ink, soft } = TONE_MARKS[tone];
  return (
    <div
      role="note"
      data-block="book-callout"
      data-tone={tone}
      className={className}
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        columnGap: "var(--theme-space-12)",
        rowGap: "var(--theme-space-4)",
        padding: "var(--theme-space-16) var(--theme-space-16) var(--theme-space-16) var(--theme-space-12)",
        background: soft,
        borderLeft: `var(--theme-stroke-emphasis) var(--theme-border-style) ${ink}`,
        borderRadius: "0 var(--theme-radius-md) var(--theme-radius-md) 0",
        color: "var(--theme-text-primary)",
        lineHeight: 1.55,
        breakInside: "avoid",
        ...style,
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="1.15em"
        height="1.15em"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: ink, marginTop: "0.2em" }}
      >
        {TONE_ICON_PATHS[tone].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <div style={{ minWidth: 0, fontWeight: 700, color: ink }}>
        <span data-part="callout-label" style={title ? SCREEN_READER_ONLY : undefined}>
          {label}
        </span>
        {title ? <span data-part="callout-heading">{title}</span> : null}
      </div>
      <div data-part="callout-body" style={{ gridColumn: 2, minWidth: 0, overflowWrap: "break-word" }}>
        {children}
      </div>
    </div>
  );
}
