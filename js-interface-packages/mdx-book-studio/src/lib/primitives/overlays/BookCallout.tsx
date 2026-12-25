import type { CalloutProps } from "@webdocs/domain-visuals/contracts";
import type { Tone } from "@webdocs/scene-renderer/theme";
import type { ReactNode } from "react";

export type BookCalloutProps = CalloutProps;

/** Mỗi sắc thái một hình dạng riêng và một tên đọc được, nên phân biệt được khi in đen trắng. */
const TONE_MARKS: Record<Tone, { label: string; ink: string; soft: string; icon: ReactNode }> = {
  neutral: { label: "Ghi chú", ink: "var(--theme-tone-neutral-ink)", soft: "var(--theme-tone-neutral-soft)", icon: <path d="M5 3h14v18H5zM8.5 8h7M8.5 12h7M8.5 16h4" /> },
  info: { label: "Thông tin", ink: "var(--theme-tone-info-ink)", soft: "var(--theme-tone-info-soft)", icon: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.2" /></> },
  success: { label: "Mẹo", ink: "var(--theme-tone-success-ink)", soft: "var(--theme-tone-success-soft)", icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /> },
  warning: { label: "Lưu ý", ink: "var(--theme-tone-warning-ink)", soft: "var(--theme-tone-warning-soft)", icon: <path d="M12 3.5 22 20.5H2zM12 10v4.5M12 17.5v.2" /> },
  danger: { label: "Nguy hiểm", ink: "var(--theme-tone-danger-ink)", soft: "var(--theme-tone-danger-soft)", icon: <path d="M8 3h8l5 5v8l-5 5H8l-5-5V8zM9 9l6 6M15 9l-6 6" /> },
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
  const { label, ink, soft, icon } = TONE_MARKS[tone];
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
        {icon}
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
