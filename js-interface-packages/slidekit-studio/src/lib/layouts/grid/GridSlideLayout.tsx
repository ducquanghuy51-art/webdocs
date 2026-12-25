'use client';

import type { CSSProperties } from 'react';
import type { GridLayoutProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';

export interface GridSlideLayoutProps extends GridLayoutProps {
  readonly align?: CSSProperties['alignItems'];
}

/** Lưới các ô bằng nhau. Số cột bỏ trống thì theo số ô, tối đa ba. */
export function GridSlideLayout({ items, columns, gap = 24, align = 'stretch', className, style }: GridSlideLayoutProps) {
  const { spacing } = useSlideTheme();
  const count = columns ?? Math.min(Math.max(items.length, 1), 3);
  return (
    <div
      className={className}
      data-layout="grid"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
        gap: spacing[gap],
        alignItems: align,
        alignContent: 'safe center',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: spacing[8],
            minWidth: 0,
            minHeight: 0,
            gridColumn: item.colSpan ? `span ${Math.min(item.colSpan, count)}` : undefined,
            gridRow: item.rowSpan ? `span ${item.rowSpan}` : undefined,
          }}
        >
          {item.eyebrow || item.badge ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: spacing[12] }}>
              <div style={{ minWidth: 0 }}>{item.eyebrow}</div>
              <div>{item.badge}</div>
            </div>
          ) : null}
          {item.title ? <div>{item.title}</div> : null}
          <div style={{ flex: 1, minHeight: 0 }}>{item.content}</div>
          {item.footer ? <div>{item.footer}</div> : null}
        </div>
      ))}
    </div>
  );
}
