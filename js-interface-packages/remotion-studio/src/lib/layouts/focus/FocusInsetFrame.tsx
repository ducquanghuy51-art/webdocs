import React from 'react';
import type {FocusLayoutProps} from '@webdocs/domain-visuals/contracts';
import {useStageContext} from '../../video/stage/shell/VideoStageLayout';
import {clampLayoutValue} from '../math/layoutMath';
import {LayoutFit} from '../shell/LayoutFit';
import {LayoutHeader} from '../shell/LayoutHeader';
import {LayoutReveal} from '../shell/LayoutReveal';
import {LayoutSurface, type LayoutSurfaceVariant} from '../shell/LayoutSurface';
import {insetPadding, useLayoutFrame, type LayoutFrameProps} from '../shell/useLayoutFrame';

export type FocusInsetMode = 'marginalia' | 'pip';
export type FocusPipCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface FocusInsetFrameProps extends FocusLayoutProps, LayoutFrameProps {
  header?: React.ReactNode;
  /** `marginalia`: phần bên nằm ở lề. `pip`: phần bên nổi trong góc, tâm điểm tràn khung. */
  mode?: FocusInsetMode;
  side?: 'left' | 'right';
  /** Phần bề rộng dành cho phần bên, trong khoảng 0,22 đến 0,46. */
  ratio?: number;
  pipCorner?: FocusPipCorner;
  /** Bề rộng khung hình nhỏ theo phần trăm sân khấu, trong khoảng 18 đến 65. */
  pipWidthPct?: number;
  pipMarginPx?: number;
  asideSurface?: LayoutSurfaceVariant;
  asideTitle?: React.ReactNode;
}

const PIP_WIDTH_PCT = {landscape: 30, square: 38, portrait: 54} as const;

/** Một tâm điểm lớn; phần bên lùi lại ở lề hoặc trong góc. */
export const FocusInsetFrame: React.FC<FocusInsetFrameProps> = ({
  focus,
  aside,
  gap = 48,
  header,
  mode = 'marginalia',
  side = 'right',
  ratio = 0.34,
  pipCorner = 'bottom-right',
  pipWidthPct,
  pipMarginPx = 28,
  asideSurface = mode === 'pip' ? 'glass' : 'none',
  asideTitle,
  density,
  padding,
  respectSafeArea,
  delayFrames = 0,
  durationFrames = 18,
  animate,
  className,
  style,
}) => {
  const frame = useLayoutFrame(useStageContext(), {density, padding, respectSafeArea, animate});
  const {theme, stage, type, unit, space, insets} = frame;
  const isPip = mode === 'pip';
  const isStacked = stage.isPortrait;

  const asideNode = aside ? (
    <LayoutReveal
      frame={frame}
      delayFrames={delayFrames + 8}
      durationFrames={durationFrames}
      style={{width: '100%'}}
    >
      <LayoutSurface
        frame={frame}
        variant={asideSurface}
        floating={isPip}
        style={{gap: space(12)}}
      >
        {asideTitle ? (
          <div
            data-focus-aside-title="true"
            style={{
              fontSize: type.label,
              fontWeight: 600,
              lineHeight: theme.lineHeights.heading,
              color: theme.colors.textSecondary,
            }}
          >
            {asideTitle}
          </div>
        ) : null}
        {aside}
      </LayoutSurface>
    </LayoutReveal>
  ) : null;

  const box: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: theme.fonts.body,
    fontSize: type.body,
    lineHeight: theme.lineHeights.body,
    color: theme.colors.textPrimary,
  };

  if (isPip) {
    const margin = Math.round(pipMarginPx * unit);
    const [vertical, horizontal] = pipCorner.split('-') as ['top' | 'bottom', 'left' | 'right'];
    const offsetY = insets[vertical] + margin;
    const offsetX = insets[horizontal] + margin;
    const widthPct = clampLayoutValue(pipWidthPct ?? PIP_WIDTH_PCT[stage.orientation], 18, 65);
    return (
      <div
        data-focus-frame="true"
        data-focus-mode="pip"
        data-focus-pip-corner={pipCorner}
        data-focus-aside-surface={asideSurface}
        className={className}
        style={{...box, ...style}}
      >
        {header ? (
          <div
            style={{
              position: 'relative',
              zIndex: stage.zLayers.hud,
              paddingTop: insets.top + margin,
              paddingLeft: insets.left + margin,
              paddingRight: insets.right + margin,
            }}
          >
            <LayoutHeader frame={frame}>{header}</LayoutHeader>
          </div>
        ) : null}
        <div
          data-focus-region="true"
          style={{
            flex: '1 1 0%',
            minHeight: 0,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {focus}
        </div>
        {asideNode ? (
          <div
            data-focus-pip="true"
            {...{[`data-focus-pip-${vertical}`]: offsetY, [`data-focus-pip-${horizontal}`]: offsetX}}
            style={{
              position: 'absolute',
              zIndex: stage.zLayers.hud,
              [vertical]: offsetY,
              [horizontal]: offsetX,
              width: `${widthPct.toFixed(1)}%`,
              maxWidth: stage.width - insets.left - insets.right - 2 * margin,
            }}
          >
            {asideNode}
          </div>
        ) : null}
      </div>
    );
  }

  const share = clampLayoutValue(stage.isSquare ? Math.max(0.36, ratio) : ratio, 0.22, 0.46);
  const cell: React.CSSProperties = {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };
  const regions = [
    <div
      key="focus"
      data-focus-region="true"
      style={{...cell, flex: isStacked ? '0 0 auto' : `${1 - share} 1 0%`}}
    >
      {focus}
    </div>,
  ];
  if (asideNode) {
    const asideRegion = [
      asideSurface === 'none' ? (
        <LayoutReveal
          key="rule"
          frame={frame}
          delayFrames={delayFrames + 8}
          durationFrames={durationFrames}
          style={{flexShrink: 0, alignSelf: 'stretch'}}
        >
          <div
            aria-hidden="true"
            data-focus-rule="true"
            style={{
              width: isStacked ? '100%' : Math.max(1, theme.stroke.axis),
              height: isStacked ? Math.max(1, theme.stroke.axis) : '100%',
              background: theme.colors.border,
            }}
          />
        </LayoutReveal>
      ) : null,
      <div
        key="aside"
        data-focus-marginalia="true"
        data-focus-aside-surface={asideSurface}
        style={{...cell, flex: isStacked ? '0 0 auto' : `${share} 1 0%`}}
      >
        {asideNode}
      </div>,
    ];
    if (!isStacked && side === 'left') regions.unshift(...asideRegion.reverse().filter((n) => n !== null));
    else regions.push(...asideRegion.filter((n) => n !== null));
  }

  return (
    <div
      data-focus-frame="true"
      data-focus-mode="marginalia"
      data-focus-direction={isStacked ? 'column' : 'row'}
      data-focus-side={side}
      className={className}
      style={{
        ...box,
        ...insetPadding(insets),
        ...style,
      }}
    >
      <LayoutFit frame={frame} gap={space(32)}>
        {header ? <LayoutHeader frame={frame}>{header}</LayoutHeader> : null}
        <div
          style={{
            flexShrink: 0,
            width: '100%',
            display: 'flex',
            flexDirection: isStacked ? 'column' : 'row',
            alignItems: 'stretch',
            justifyContent: 'center',
            gap: space(gap),
          }}
        >
          {regions}
        </div>
      </LayoutFit>
    </div>
  );
};
