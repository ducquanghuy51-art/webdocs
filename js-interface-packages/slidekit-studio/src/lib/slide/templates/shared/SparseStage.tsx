'use client';

import type { ReactNode } from 'react';
import { useSlideTheme } from '../../../core/tokens';
import { SlideRichMathText } from '../../../primitives/typography/SlideRichMathText';
import { TemplateStep } from './TemplateStep';

/** Một hai dòng: tối đa hai mục và tổng chữ ngắn. Dài hơn thì template giữ bố cục thường. */
export const SPARSE_MAX_ITEMS = 2;
const SPARSE_MAX_CHARS = 110;

export function isSparse(count: number, texts: readonly (string | undefined)[]): boolean {
  return count > 0 && count <= SPARSE_MAX_ITEMS && texts.join('').length <= SPARSE_MAX_CHARS;
}

export interface SparseItem {
  /** Số thứ tự, mốc thời gian hay dấu nằm trên đầu thẻ. */
  readonly mark?: ReactNode;
  readonly title?: string;
  readonly detail?: string;
  readonly extra?: ReactNode;
  readonly accent?: boolean;
}

export interface SparseStageProps {
  readonly items: readonly SparseItem[];
  readonly label: string;
  /** Câu nền đứng trên các thẻ (đề bài, phát biểu). */
  readonly lead?: ReactNode;
  /** Câu chốt đứng dưới các thẻ. */
  readonly closing?: ReactNode;
  /** Dấu nối giữa hai thẻ, ví dụ mũi tên của quy trình. */
  readonly connector?: string;
  /** Bước hiện của thẻ đầu tiên. */
  readonly firstStep?: number;
}

/**
 * Bố cục riêng cho slide chỉ có một hai dòng: thẻ lớn cao gần kín vùng nội dung, chữ cỡ tiêu đề,
 * canh giữa, vạch màu nhấn của theme. `data-fit="designed"` báo `FitBody` không phóng thêm.
 */
export function SparseStage({ items, label, lead, closing, connector, firstStep = 1 }: SparseStageProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes, fonts, stroke, radius } = theme;
  const alone = items.length === 1;
  const longest = Math.max(...items.map((item) => (item.title ?? item.detail ?? '').length));
  const scale = longest <= 16 ? (alone ? 1.5 : 1.3) : longest <= 48 ? (alone ? 1.25 : 1) : 0.85;
  const headline = Math.round(textSizes.title * scale);
  const height = lead || closing ? 260 : 380;

  return (
    <div data-fit="designed" style={{ display: 'flex', flexDirection: 'column', gap: spacing[24] }}>
      {lead}
      <ol aria-label={label} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', alignItems: 'stretch', gap: spacing[24] }}>
        {items.map((item, index) => (
          <li key={index} style={{ display: 'flex', flex: '1 1 0', minWidth: 0, alignItems: 'center', gap: spacing[24] }}>
            {connector && index > 0 ? (
              <span aria-hidden="true" style={{ flexShrink: 0, fontSize: textSizes.title, color: colors.accent }}>{connector}</span>
            ) : null}
            <div style={{ flex: 1, minWidth: 0 }}>
              <TemplateStep order={firstStep + index}>
                <div
                  data-part="sparse-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: spacing[24],
                    minHeight: height,
                    boxSizing: 'border-box',
                    padding: `${spacing[32]}px ${spacing[32]}px`,
                    backgroundColor: colors.surface,
                    border: `${stroke.grid}px solid ${colors.border}`,
                    borderTop: `${stroke.emphasis * 3}px solid ${item.accent === false ? colors.borderStrong : colors.accent}`,
                    borderRadius: radius.md,
                  }}
                >
                  {item.mark !== undefined ? (
                    <div style={{ fontFamily: fonts.display, fontWeight: fonts.displayWeight, fontSize: Math.round(textSizes.title * 1.5), lineHeight: 1, color: colors.accent }}>
                      {item.mark}
                    </div>
                  ) : null}
                  {item.title ? (
                    <SlideRichMathText content={item.title} lineHeight={1.35} align="center" style={{ fontFamily: fonts.display, fontWeight: fonts.displayWeight, fontSize: headline }} />
                  ) : null}
                  {item.detail ? (
                    <SlideRichMathText content={item.detail} lineHeight={1.45} align="center" style={{ fontSize: item.title ? textSizes.subtitle : headline, color: item.title ? colors.textSecondary : colors.textPrimary }} />
                  ) : null}
                  {item.extra}
                </div>
              </TemplateStep>
            </div>
          </li>
        ))}
      </ol>
      {closing}
    </div>
  );
}
