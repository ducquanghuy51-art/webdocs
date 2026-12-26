'use client';

// Phần dùng chung của sáu template chuyên ngành: hình vẽ theo bề rộng cột và danh sách nhãn–giá trị.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { FactItem } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../core/tokens';
import { SlideRichMathText } from '../../../primitives/typography/SlideRichMathText';

/**
 * Hình vẽ lại theo bề rộng thật của cột nên chữ trong hình giữ nguyên cỡ, không co theo khung.
 * Trước khi đo được (dựng ở máy chủ) thì dùng bề rộng lớn nhất.
 */
export function StemFigure({ max, children }: { readonly max: number; readonly children: (width: number) => ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(max);

  useEffect(() => {
    const element = host.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.min(max, Math.floor(entry.contentRect.width));
      if (next > 0) setWidth(next);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [max]);

  return (
    <div ref={host} data-part="stem-figure" style={{ width: '100%', minWidth: 0, display: 'flex', justifyContent: 'center' }}>
      {children(width)}
    </div>
  );
}

/** Danh sách "nhãn … giá trị đơn vị" có đường kẻ; mục viết gọn là một câu. */
export function StemFacts({ items, dense }: { readonly items: readonly (string | FactItem)[]; readonly dense?: boolean }) {
  const { colors, spacing, textSizes, stroke } = useSlideTheme();
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
      {items.map((item, index) => (
        <li
          key={index}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: `0 ${spacing[16]}px`,
            padding: `${spacing[dense ? 4 : 8]}px 0`,
            borderTop: index ? `${stroke.grid}px solid ${colors.border}` : undefined,
            fontSize: textSizes.caption,
            lineHeight: 1.4,
          }}
        >
          {typeof item === 'string' ? (
            <SlideRichMathText content={item} lineHeight={1.4} style={{ fontSize: textSizes.caption }} />
          ) : (
            <>
              <SlideRichMathText content={item.label} lineHeight={1.4} style={{ color: colors.textSecondary, fontSize: textSizes.caption }} />
              <strong style={{ marginLeft: 'auto', fontVariantNumeric: 'tabular-nums' }}>
                <SlideRichMathText content={item.unit ? `${item.value} ${item.unit}` : item.value} lineHeight={1.4} style={{ fontSize: textSizes.caption }} />
              </strong>
              {item.detail ? (
                <SlideRichMathText content={item.detail} lineHeight={1.4} style={{ width: '100%', color: colors.textSecondary, fontSize: textSizes.label }} />
              ) : null}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
