import type { ReactNode } from 'react';
import {
  normalizeVisualText,
  resolveUnifiedSvgFontSize,
  type InterfaceMedium,
  type VisualThemeTokens,
} from './theme.js';

export interface SvgFrameProps {
  readonly tokens: VisualThemeTokens;
  readonly width: number;
  readonly height: number;
  readonly title?: string;
  readonly ariaLabel: string;
  readonly className?: string;
  readonly medium?: InterfaceMedium;
  readonly children: ReactNode;
}

/**
 * Khung SVG dùng chung chuẩn design-001 v2.0: nền canvas, tiêu đề NFC, tabular-nums, role=img.
 */
export function SvgFrame({
  tokens: t,
  width,
  height,
  title,
  ariaLabel,
  className,
  medium,
  children,
}: SvgFrameProps) {
  const normalizedTitle = title ? normalizeVisualText(title) : undefined;
  const normalizedAria = normalizeVisualText(normalizedTitle ?? ariaLabel);
  const titleFontSize = resolveUnifiedSvgFontSize(16, width, width, 14);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={normalizedAria}
      data-design-spec="design-001-v2"
      data-medium={medium}
      style={{
        background: t.canvas,
        fontFamily: t.fontSans,
        fontVariantNumeric: 'tabular-nums',
        borderRadius: 12,
        display: 'block',
      }}
    >
      {normalizedTitle ? (
        <text x={20} y={26} fill={t.ink} fontSize={titleFontSize} fontWeight={700}>
          {normalizedTitle}
        </text>
      ) : null}
      {children}
    </svg>
  );
}

export function fmtNum(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—';
  const r = Number(v.toFixed(digits));
  return String(r);
}
