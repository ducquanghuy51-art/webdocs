import React from 'react';
import type {GridLayoutItem, GridLayoutProps} from '@webdocs/domain-visuals/contracts';
import {useStageContext} from '../../video/stage/shell/VideoStageLayout';
import {resolveBentoGridLayout} from '../math/layoutMath';
import {LayoutFit} from '../shell/LayoutFit';
import {LayoutHeader} from '../shell/LayoutHeader';
import {LayoutReveal} from '../shell/LayoutReveal';
import {LayoutSurface, type LayoutSurfaceVariant} from '../shell/LayoutSurface';
import {insetPadding, useLayoutFrame, type LayoutFrameProps} from '../shell/useLayoutFrame';

export interface BentoGridFrameProps extends GridLayoutProps, LayoutFrameProps {
  header?: React.ReactNode;
  /** Số cột ở khổ dọc. */
  portraitColumns?: 1 | 2;
  /** Bề mặt chung cho mọi ô, hoặc riêng theo `id` của ô (ô không nêu dùng `card`). */
  itemSurface?: LayoutSurfaceVariant | Readonly<Record<string, LayoutSurfaceVariant>>;
  staggerFrames?: number;
  /** Ô cuối cùng bắt đầu hiện không muộn hơn số khung này. */
  maxStaggerWindowFrames?: number;
}

/** Lưới nhiều ô. Các hàng cao bằng nhau và chỉ cao bằng nội dung cần. */
export const BentoGridFrame: React.FC<BentoGridFrameProps> = ({
  items,
  columns = 3,
  gap = 24,
  header,
  portraitColumns = 1,
  itemSurface = 'card',
  density,
  padding,
  respectSafeArea,
  delayFrames = 0,
  durationFrames = 18,
  staggerFrames = 4,
  maxStaggerWindowFrames = 24,
  animate,
  className,
  style,
}) => {
  const frame = useLayoutFrame(useStageContext(), {density, padding, respectSafeArea, animate});
  const {theme, stage, type, space, insets} = frame;
  const layout = resolveBentoGridLayout({
    itemCount: items.length,
    spans: [...items],
    columns,
    portraitColumns,
    orientation: stage.orientation,
  });
  const step = Math.min(
    Math.max(0, staggerFrames),
    maxStaggerWindowFrames / Math.max(1, items.length - 1),
  );

  const renderItem = (item: GridLayoutItem, index: number) => {
    const {colSpan, rowSpan} = layout.items[index];
    const surface =
      typeof itemSurface === 'string' ? itemSurface : (itemSurface[item.id] ?? 'card');
    return (
      <div
        key={item.id}
        data-bento-item={item.id}
        data-bento-surface={surface}
        data-bento-colspan={colSpan}
        data-bento-rowspan={rowSpan}
        style={{
          gridColumn: colSpan > 1 ? `span ${colSpan}` : undefined,
          gridRow: rowSpan > 1 ? `span ${rowSpan}` : undefined,
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <LayoutReveal
          frame={frame}
          delayFrames={delayFrames + Math.round(index * step)}
          durationFrames={durationFrames}
          style={{height: '100%'}}
        >
          <LayoutSurface
            frame={frame}
            variant={surface}
            style={{height: '100%', gap: space(12)}}
          >
            {item.eyebrow || item.badge ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: space(12),
                  fontSize: type.caption,
                  fontWeight: 600,
                  lineHeight: theme.lineHeights.heading,
                  color: theme.colors.textSecondary,
                }}
              >
                <span style={{minWidth: 0}}>{item.eyebrow}</span>
                {item.badge ? <span style={{flexShrink: 0}}>{item.badge}</span> : null}
              </div>
            ) : null}
            {item.title ? (
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontWeight: theme.fonts.displayWeight,
                  fontSize: type.subtitle,
                  lineHeight: theme.lineHeights.heading,
                  textWrap: 'balance',
                }}
              >
                {item.title}
              </div>
            ) : null}
            <div
              style={{
                flex: '1 1 auto',
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {item.content}
            </div>
            {item.footer ? (
              <div
                style={{
                  fontSize: type.caption,
                  lineHeight: theme.lineHeights.heading,
                  color: theme.colors.textSecondary,
                }}
              >
                {item.footer}
              </div>
            ) : null}
          </LayoutSurface>
        </LayoutReveal>
      </div>
    );
  };

  return (
    <div
      data-bento-grid-frame="true"
      data-bento-columns={layout.columns}
      data-bento-orientation={layout.orientation}
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        ...insetPadding(insets),
        fontFamily: theme.fonts.body,
        fontSize: type.body,
        lineHeight: theme.lineHeights.body,
        color: theme.colors.textPrimary,
        ...style,
      }}
    >
      <LayoutFit frame={frame} gap={space(32)}>
        {header ? <LayoutHeader frame={frame}>{header}</LayoutHeader> : null}
        <div
          data-bento-grid="true"
          style={{
            flexShrink: 0,
            width: '100%',
            display: 'grid',
            gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))`,
            gridAutoRows: stage.isPortrait ? 'auto' : '1fr',
            gap: space(gap),
          }}
        >
          {items.map(renderItem)}
        </div>
      </LayoutFit>
    </div>
  );
};
