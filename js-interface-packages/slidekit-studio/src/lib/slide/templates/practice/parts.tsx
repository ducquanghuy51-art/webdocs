'use client';

import type { ReactNode } from 'react';
import { FastComputeErrorBox } from '@webdocs/scene-renderer';
import { useSlideTheme } from '../../../core/tokens';
import { computeFastCalcPlot } from '../../../compute';
import { SlideRichMathText } from '../../../primitives/typography/SlideRichMathText';

/** Chữ thường hoặc đối tượng, đưa về một dạng để vẽ; chuỗi viết gọn là lời giải thích. */
export function entryParts<T extends object>(entry: string | T): T & { title?: string; detail?: string; latex?: string; emphasis?: boolean } {
  return (typeof entry === 'string' ? { detail: entry } : entry) as never;
}

/** Số thứ tự của một mục; nằm trong dòng chữ thân nên giữ sàn chữ thân 18px. */
export function Marker({ children }: { readonly children: ReactNode }) {
  const theme = useSlideTheme();
  const size = theme.textSizes.label + 2;
  return (
    <span
      style={{
        display: 'inline-flex',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        width: Math.round(size * 1.6),
        height: Math.round(size * 1.6),
        borderRadius: theme.radius.sm,
        border: `${theme.stroke.grid}px solid ${theme.colors.borderStrong}`,
        fontSize: size,
        fontWeight: 600,
        color: theme.colors.accent,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {children}
    </span>
  );
}

/** Nhãn nhỏ đặt trên một khối. */
export function BlockLabel({ children, accent = false }: { readonly children: ReactNode; readonly accent?: boolean }) {
  const theme = useSlideTheme();
  return (
    <div style={{ fontSize: theme.textSizes.label, fontWeight: 600, color: accent ? theme.colors.accent : theme.colors.textSecondary }}>
      <SlideRichMathText content={String(children)} lineHeight={1.35} />
    </div>
  );
}

/** Người trình bày đổi biểu thức và thấy fastcalc tính lại ngay trên slide. */
export function FastCalcNote({ expression }: { readonly expression?: string }) {
  const theme = useSlideTheme();
  if (!expression) return null;
  let result: ReturnType<typeof computeFastCalcPlot>;
  try {
    result = computeFastCalcPlot({ expression, integralRange: [0, 1] });
  } catch (error) {
    return <FastComputeErrorBox error={error} />;
  }
  return (
    <div style={{ fontSize: theme.textSizes.caption, fontFamily: theme.fonts.mono, color: theme.colors.textSecondary }}>
      fastcalc: {expression} · miền {result.domainSummary}
      {result.integralValue === null ? '' : ` · ∫₀¹ ≈ ${result.integralValue.toFixed(3)}`}
    </div>
  );
}
