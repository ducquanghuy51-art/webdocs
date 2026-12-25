import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";
import type { Tone } from "@webdocs/scene-renderer/theme";

import { SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";

export type BookConnectorAnnotationProps = CorePrimitiveProps<"book", "ConnectorAnnotation">;

const TONE_INK: Record<Tone, string> = {
  neutral: "var(--theme-tone-neutral-ink)",
  info: "var(--theme-tone-info-ink)",
  success: "var(--theme-tone-success-ink)",
  warning: "var(--theme-tone-warning-ink)",
  danger: "var(--theme-tone-danger-ink)",
};

/** Đường gấp khúc từ `from` tới `to` kèm một dòng tên. Tên là chữ HTML nên không co theo hình khi hẹp. */
export function BookConnectorAnnotation({ from, to, title, width = 420, height = 200, tone, className, style }: BookConnectorAnnotationProps) {
  const ink = tone ? TONE_INK[tone] : "var(--theme-accent)";
  const midX = (from.x + to.x) / 2;
  const percent = (value: number, total: number) => `${(value / total) * 100}%`;
  // Đầu đường ở nửa trái thì tên đi tiếp sang phải; ở nửa phải thì tên nằm trên đầu đường, căn phải, để không tràn.
  const label =
    to.x <= width / 2
      ? { left: percent(to.x, width), top: percent(to.y, height), right: 0, transform: "translateY(-50%)", paddingLeft: "var(--theme-space-8)" }
      : { right: percent(width - to.x, width), bottom: percent(height - to.y, height), maxWidth: percent(to.x, width), textAlign: "right" as const, paddingBottom: "var(--theme-space-4)" };
  return (
    <div
      className={className}
      data-block="book-connector-annotation"
      data-tone={tone}
      style={{ position: "relative", width: "100%", maxWidth: width, aspectRatio: `${width} / ${height}`, breakInside: "avoid", ...style }}
    >
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <path d={`M ${from.x} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`} fill="none" stroke={ink} strokeWidth={1.75} />
        <circle cx={from.x} cy={from.y} r={4} fill={ink} />
      </svg>
      {title ? (
        <div data-part="connector-title" style={{ position: "absolute", fontSize: SMALL_TEXT, fontWeight: 700, lineHeight: 1.3, color: "var(--theme-text-primary)", overflowWrap: "anywhere", ...label }}>
          {title.normalize("NFC")}
        </div>
      ) : null}
    </div>
  );
}
