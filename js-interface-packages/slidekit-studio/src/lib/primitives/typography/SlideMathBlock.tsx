'use client';

import 'katex/dist/katex.min.css';
import { useMemo, type CSSProperties } from 'react';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideMorph } from '../surfaces/slide-step';

export interface SlideMathBlockProps {
  /** Công thức LaTeX. */
  latex: string;
  /** `true` là công thức riêng dòng; `false` là công thức trong dòng. */
  displayMode?: boolean;
  /** Số phương trình ở mép phải, ví dụ "(1.2)". */
  equationNumber?: string;
  /** Nhãn phía trên công thức. */
  title?: string;
  /** Mã nối chuyển cảnh giữa hai slide. */
  morphId?: string;
  /** Mô tả cho trình đọc màn hình; bỏ trống thì đọc mã LaTeX. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/** Công thức KaTeX. Kế thừa màu và cỡ chữ của nơi chứa, không tự vẽ khung. */
export function SlideMathBlock({
  latex,
  displayMode = true,
  equationNumber,
  title,
  morphId,
  ariaLabel,
  className = '',
  style,
}: SlideMathBlockProps) {
  const rendered = useMemo(() => renderKatexToHtml(latex, displayMode), [latex, displayMode]);
  const theme = useSlideTheme();
  const shared = {
    role: 'math',
    'aria-label': ariaLabel ?? latex,
    'data-math-error': rendered.hasError ? 'true' : 'false',
    'data-primitive': 'slide-math-block',
    style,
  } as const;

  if (!displayMode) {
    return (
      <span {...shared} className={`inline-block align-baseline ${className}`} dangerouslySetInnerHTML={{ __html: rendered.html }} />
    );
  }

  return (
    <SlideMorph morphId={morphId}>
      <div {...shared} className={`relative w-full flex flex-col items-center justify-center gap-2 ${className}`}>
        {title && (
          <div
            style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.figureLabel, fontWeight: 600 }}
            className="self-start"
          >
            {title}
          </div>
        )}
        <div className="relative flex items-center justify-center w-full">
          <div className="overflow-x-auto max-w-full py-1" dangerouslySetInnerHTML={{ __html: rendered.html }} />
          {equationNumber && (
            <span
              style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.figureLabel }}
              className="absolute right-0 tabular-nums select-none"
            >
              {equationNumber}
            </span>
          )}
        </div>
      </div>
    </SlideMorph>
  );
}
