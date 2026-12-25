import type { PrimitiveNativePropsMap, SurfaceCardProps } from "@webdocs/domain-visuals/contracts";
import type { Tone } from "@webdocs/scene-renderer/theme";
import type { CSSProperties } from "react";

import { BookFrameTitle } from "./book-primitive-frame.tsx";

export type BookSurfaceCardProps = SurfaceCardProps & PrimitiveNativePropsMap["book"]["SurfaceCard"];

const VARIANT_STYLES: Record<NonNullable<SurfaceCardProps["variant"]>, CSSProperties> = {
  surface: { background: "var(--theme-surface)", border: "1px var(--theme-border-style) var(--theme-border)" },
  elevated: { background: "var(--theme-surface-elevated)", border: "1px var(--theme-border-style) var(--theme-border)" },
  outline: { background: "transparent", border: "1.5px var(--theme-border-style) var(--theme-border-strong)" },
};

const RADIUS = { sm: "var(--theme-radius-sm)", md: "var(--theme-radius-md)", lg: "var(--theme-radius-lg)" } as const;

const TONE_STYLES: Record<Tone, CSSProperties> = {
  neutral: { background: "var(--theme-tone-neutral-soft)", borderColor: "var(--theme-tone-neutral-border)" },
  info: { background: "var(--theme-tone-info-soft)", borderColor: "var(--theme-tone-info-border)" },
  success: { background: "var(--theme-tone-success-soft)", borderColor: "var(--theme-tone-success-border)" },
  warning: { background: "var(--theme-tone-warning-soft)", borderColor: "var(--theme-tone-warning-border)" },
  danger: { background: "var(--theme-tone-danger-soft)", borderColor: "var(--theme-tone-danger-border)" },
};

/** Thẻ bọc nội dung. `tone` tô nền nhạt và viền theo sắc thái, giữ nguyên `variant` đã chọn. */
export function BookSurfaceCard({ title, variant = "surface", tone, radius = "md", padding, className, style, children }: BookSurfaceCardProps) {
  return (
    <div
      className={className}
      data-block="book-surface-card"
      data-variant={variant}
      data-tone={tone}
      style={{
        boxSizing: "border-box",
        minWidth: 0,
        overflowWrap: "break-word",
        borderRadius: RADIUS[radius],
        padding: padding ?? "var(--theme-space-16)",
        color: "var(--theme-text-primary)",
        ...VARIANT_STYLES[variant],
        ...(tone ? TONE_STYLES[tone] : null),
        ...style,
      }}
    >
      {title ? <BookFrameTitle>{title.normalize("NFC")}</BookFrameTitle> : null}
      {children}
    </div>
  );
}
