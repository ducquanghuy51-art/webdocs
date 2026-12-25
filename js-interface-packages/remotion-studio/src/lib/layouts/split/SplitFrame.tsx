import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {SplitLayoutProps} from '@webdocs/domain-visuals/contracts';
import {toRgba, useSafeVideoConfig} from '@lib/core';
import {useStageContext} from '../../video/stage/shell/VideoStageLayout';
import {computeSplitLayoutMetrics} from '../math/layoutMath';
import {LayoutFit} from '../shell/LayoutFit';
import {LayoutHeader} from '../shell/LayoutHeader';
import {LayoutReveal} from '../shell/LayoutReveal';
import {LayoutSurface, type LayoutSurfaceVariant} from '../shell/LayoutSurface';
import {insetPadding, useLayoutFrame, type LayoutFrameProps} from '../shell/useLayoutFrame';

export type SplitDividerVariant = 'none' | 'hairline' | 'gradient';
export type SplitVerticalAlign = 'center' | 'start' | 'stretch';
export type SplitPaneAlign = 'center' | 'start' | 'end';

/** Tỷ lệ hay dùng, truyền cho `ratio`. */
export const SPLIT_RATIO_PRESETS = {
  '50/50': [1, 1],
  '60/40': [1.5, 1],
  '70/30': [2.33, 1],
  golden: [1.618, 1],
} as const satisfies Record<string, readonly [number, number]>;

export interface SplitFrameProps extends SplitLayoutProps, LayoutFrameProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  /** Tỷ lệ chiều cao khi xếp chồng. Bỏ trống để mỗi vùng cao theo nội dung. */
  portraitRatio?: readonly [number, number];
  /** Ép hướng xếp. Mặc định: khổ dọc xếp chồng, khổ khác đặt cạnh nhau. */
  direction?: 'row' | 'column';
  /** Khi xếp chồng, đưa `secondary` lên trước. */
  swapOnPortrait?: boolean;
  divider?: SplitDividerVariant;
  paneSurface?: LayoutSurfaceVariant;
  verticalAlign?: SplitVerticalAlign;
  primaryAlign?: SplitPaneAlign;
  secondaryAlign?: SplitPaneAlign;
  staggerFrames?: number;
}

const FLEX = {center: 'center', start: 'flex-start', end: 'flex-end', stretch: 'stretch'} as const;

/** Hai vùng cạnh nhau; khổ dọc xếp chồng. */
export const SplitFrame: React.FC<SplitFrameProps> = ({
  primary,
  secondary,
  ratio = [1.3, 1],
  gap,
  header,
  footer,
  portraitRatio,
  direction,
  swapOnPortrait = false,
  divider = 'none',
  paneSurface = 'none',
  verticalAlign = 'center',
  primaryAlign = 'center',
  secondaryAlign = 'start',
  density,
  padding,
  respectSafeArea,
  delayFrames = 0,
  durationFrames = 18,
  staggerFrames = 6,
  animate = false,
  className,
  style,
}) => {
  const {isStatic} = useSafeVideoConfig();
  const frame = useLayoutFrame(useStageContext(), {density, padding, respectSafeArea, animate});
  const {theme, stage, type, space, insets} = frame;

  const metrics = computeSplitLayoutMetrics({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
    safeInsets: insets,
    respectSafeArea: true,
    ratio,
    portraitRatio,
    direction,
    swapOnPortrait,
    gap: space(gap ?? (stage.isPortrait ? 32 : 48)),
    padding: 0,
  });
  const {isHorizontal, paneOrder} = metrics;
  const panes = {
    primary: {node: primary, align: primaryAlign, flex: metrics.primaryFlex},
    secondary: {
      node: secondary,
      align: secondaryAlign,
      flex: metrics.secondaryFlex,
    },
  } as const;
  const fill = isHorizontal && verticalAlign === 'stretch' ? '100%' : undefined;

  const renderPane = (name: 'primary' | 'secondary', index: number) => {
    const {node, align, flex} = panes[name];
    return (
      <div
        key={name}
        data-split-pane={name}
        data-split-surface={paneSurface}
        style={{
          flex,
          minWidth: 0,
          minHeight: 0,
          width: isHorizontal ? 'auto' : '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <LayoutReveal
          frame={frame}
          delayFrames={delayFrames + index * staggerFrames}
          durationFrames={durationFrames}
          style={{width: '100%', height: fill}}
        >
          <LayoutSurface
            frame={frame}
            variant={paneSurface}
            style={{height: fill, alignItems: FLEX[align], justifyContent: 'center'}}
          >
            {node}
          </LayoutSurface>
        </LayoutReveal>
      </div>
    );
  };

  const line = theme.colors.border;
  const thickness = Math.max(1, theme.stroke.axis);
  const content = (
    <LayoutFit
      frame={frame}
      gap={space(32)}
      style={{height: metrics.verticalSizing === 'weighted' ? '100%' : undefined}}
    >
      {header ? (
        <div data-split-header="true" style={{flexShrink: 0}}>
          <LayoutReveal frame={frame} delayFrames={delayFrames} durationFrames={durationFrames}>
            <LayoutHeader frame={frame}>{header}</LayoutHeader>
          </LayoutReveal>
        </div>
      ) : null}
      <div
        data-split-direction={isHorizontal ? 'row' : 'column'}
        data-split-vertical-sizing={metrics.verticalSizing}
        data-split-order={paneOrder.join(',')}
        style={{
          flex: metrics.verticalSizing === 'weighted' ? '1 1 0%' : '0 0 auto',
          minWidth: 0,
          minHeight: 0,
          width: '100%',
          display: 'flex',
          flexDirection: isHorizontal ? 'row' : 'column',
          alignItems: isHorizontal ? FLEX[verticalAlign] : 'stretch',
          justifyContent: 'center',
          gap: metrics.gap,
        }}
      >
        {renderPane(paneOrder[0], 0)}
        {divider === 'none' ? null : (
          <div
            aria-hidden="true"
            data-split-divider={divider}
            style={{
              flexShrink: 0,
              alignSelf: 'stretch',
              [isHorizontal ? 'width' : 'height']: thickness,
              background:
                divider === 'gradient'
                  ? `linear-gradient(${isHorizontal ? 180 : 90}deg, ${toRgba(line, 0)}, ${line}, ${toRgba(line, 0)})`
                  : line,
            }}
          />
        )}
        {renderPane(paneOrder[1], 1)}
      </div>
      {footer ? (
        <div
          data-split-footer="true"
          style={{flexShrink: 0, fontSize: type.caption, color: theme.colors.textSecondary}}
        >
          <LayoutReveal
            frame={frame}
            delayFrames={delayFrames + 2 * staggerFrames}
            durationFrames={durationFrames}
          >
            {footer}
          </LayoutReveal>
        </div>
      ) : null}
    </LayoutFit>
  );

  const box: React.CSSProperties = {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    ...insetPadding(metrics.padding),
    fontFamily: theme.fonts.body,
    fontSize: type.body,
    lineHeight: theme.lineHeights.body,
    color: theme.colors.textPrimary,
    ...style,
  };
  return isStatic ? (
    <div className={className} style={{position: 'relative', width: '100%', height: '100%', ...box}}>
      {content}
    </div>
  ) : (
    <AbsoluteFill className={className} style={box}>
      {content}
    </AbsoluteFill>
  );
};
