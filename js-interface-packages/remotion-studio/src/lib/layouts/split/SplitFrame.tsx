import React from 'react';
import {
  AbsoluteFill} from 'remotion';
import {
  Fade,
  MaskedRise,
  type MotionTimingProps,
  resolveSpacing,
  resolveTimingFrames,
  toRgba,
  useRenderCapabilities,
  useSafeVideoConfig,
  useVideoTheme,
  type VideoThemeDensityMode,
} from '@lib/core';
import {
  GlassSurface,
} from '@lib/primitives';
import {
  useStageContext,
} from '@lib/video';
import {computeSplitLayoutMetrics} from '../math/layoutMath';

export type SplitDividerVariant = 'none' | 'hairline' | 'gradient';
export type SplitPaneSurface = 'none' | 'subtle' | 'card' | 'glass';
export type SplitVerticalAlign = 'center' | 'start' | 'stretch';
export type SplitPaneAlign = 'center' | 'start' | 'end';

export const SPLIT_RATIO_PRESETS = {
  '50/50': [1, 1] as [number, number],
  '60/40': [1.5, 1] as [number, number],
  '70/30': [2.33, 1] as [number, number],
  golden: [1.618, 1] as [number, number],
} as const;

export type SplitRatioPreset = keyof typeof SPLIT_RATIO_PRESETS;

export interface SplitFrameProps extends MotionTimingProps {
  /** Primary visual, diagram, or code pane. */
  left: React.ReactNode;
  /** Secondary explanation, derivation, or formula pane. */
  right: React.ReactNode;
  /** Optional shared header strip spanning above both panes. */
  header?: React.ReactNode;
  /** Optional shared footer strip spanning below both panes. */
  footer?: React.ReactNode;
  /** Horizontal flex ratio between `[left, right]` panes (default `[1.3, 1]`). */
  ratio?: [number, number];
  /** Named proportional preset from design-001 v2.0 (`'50/50' | '60/40' | '70/30' | 'golden'`). */
  ratioPreset?: SplitRatioPreset;
  /** Density multiplier applied to default spacing tokens (`'spacious' | 'standard' | 'dense'`). */
  density?: VideoThemeDensityMode;
  /** Optional height ratio when stacked vertically on portrait (`undefined` uses intrinsic height sizing). */
  portraitRatio?: [number, number];
  /** Space between panes in pixels (defaults to `64` landscape, `36` portrait). */
  gap?: number;
  /** Outer padding in pixels. */
  padding?: number;
  /** Explicit stack direction override (`portrait` -> `'column'`, otherwise `'row'`). */
  direction?: 'row' | 'column';
  /** Swaps visual & DOM order (`right` first, `left` second) when stacked vertically on portrait. */
  swapOnPortrait?: boolean;
  /** Visual divider rendered cleanly between the two panes (default `'none'`). */
  divider?: SplitDividerVariant;
  /** Optional container surface wrapping each pane (default `'none'`). */
  paneSurface?: SplitPaneSurface;
  /** Cross-axis alignment across the split row (default `'center'`). */
  verticalAlign?: SplitVerticalAlign;
  /** Horizontal alignment inside the `left` pane (default `'center'`). */
  leftAlign?: SplitPaneAlign;
  /** Horizontal alignment inside the `right` pane (default `'start'` in row, `'center'` in column). */
  rightAlign?: SplitPaneAlign;
  /** Staggers entrance reveal across panes by `staggerFrames` (default `false`). */
  animatePanes?: boolean;
  /** Delay stagger in frames between first and second pane when `animatePanes` is enabled (default `8`). */
  staggerFrames?: number;
  /** Adds `StageContext.safeInsets` to outer padding (default `false`). */
  respectSafeArea?: boolean;
  /** Optional accent tint for gradient dividers and elevated borders. */
  accentColor?: string;
  style?: React.CSSProperties;
}

const mapFlexAlign = (align: SplitPaneAlign | SplitVerticalAlign): string => {
  if (align === 'start') return 'flex-start';
  if (align === 'end') return 'flex-end';
  if (align === 'stretch') return 'stretch';
  return 'center';
};

export const SplitFrame: React.FC<SplitFrameProps> = ({
  left,
  right,
  header,
  footer,
  ratio = [1.3, 1],
  ratioPreset,
  density = 'standard',
  portraitRatio,
  gap,
  padding,
  direction,
  swapOnPortrait = false,
  divider = 'none',
  paneSurface = 'none',
  verticalAlign = 'center',
  leftAlign = 'center',
  rightAlign,
  animatePanes = false,
  staggerFrames = 3,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  respectSafeArea,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const {fps, isStatic} = useSafeVideoConfig();
  const {reducedMotion} = useRenderCapabilities();
  const shouldAnimatePanes = animatePanes && !reducedMotion;
  const stage = useStageContext();
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== 'none';
  const effectiveRatio: [number, number] = ratioPreset
    ? [...SPLIT_RATIO_PRESETS[ratioPreset]] as [number, number]
    : ratio;
  const effectiveGap =
    gap ??
    resolveSpacing(
      theme,
      stage.isPortrait ? 's6' : 's7',
      density,
      stage.scaleFrom1080p,
    );

  const metrics = computeSplitLayoutMetrics({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
    safeInsets: stage.safeInsets,
    ratio: effectiveRatio,
    portraitRatio,
    direction,
    swapOnPortrait,
    respectSafeArea: effectiveRespectSafeArea,
    gap: effectiveGap,
    padding,
    panelPadding: theme.layout.panelPadding,
  });

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18,
  });

  const resolvedRightAlign: SplitPaneAlign =
    rightAlign ?? (metrics.isHorizontal ? 'start' : 'center');
  const resolvedAccent = accentColor ?? theme.colors.border;

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: header || footer ? 'space-between' : 'center',
    paddingTop: metrics.padding.top,
    paddingRight: metrics.padding.right,
    paddingBottom: metrics.padding.bottom,
    paddingLeft: metrics.padding.left,
    gap: header || footer ? Math.round(metrics.gap * 0.55) : 0,
    fontFamily: theme.typography.fontFamily,
    boxSizing: 'border-box',
    ...style,
  };

  const panesRowStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: metrics.isHorizontal ? 'row' : 'column',
    flex: header || footer ? '1 1 auto' : '0 1 auto',
    minHeight: 0,
    minWidth: 0,
    width: '100%',
    alignItems: metrics.isHorizontal ? mapFlexAlign(verticalAlign) : 'stretch',
    justifyContent: 'center',
    gap: divider === 'none' ? metrics.gap : Math.round(metrics.gap * 0.5),
  };

  const wrapPaneContent = (
    node: React.ReactNode,
    paneKey: 'left' | 'right',
    paneAlign: SplitPaneAlign,
    orderIdx: number
  ): React.ReactNode => {
    const flexVal = paneKey === 'left' ? metrics.leftFlex : metrics.rightFlex;
    const basePaneStyle: React.CSSProperties = {
      flex: flexVal,
      display: 'flex',
      flexDirection: 'column',
      alignItems: mapFlexAlign(paneAlign),
      justifyContent: 'center',
      minWidth: 0,
      minHeight: 0,
      width: metrics.isHorizontal ? 'auto' : '100%',
    };

    let surfaceInner: React.ReactNode = node;

    if (paneSurface === 'glass') {
      surfaceInner = (
        <GlassSurface
          elevation="md"
          rimLight
          borderRadius={theme.layout.radiusLg}
          padding={theme.layout.panelPadding}
          borderColor={accentColor ? toRgba(accentColor, 0.28) : undefined}
          style={{
            width: '100%',
            height: verticalAlign === 'stretch' && metrics.isHorizontal ? '100%' : undefined,
            display: 'flex',
            flexDirection: 'column',
            alignItems: mapFlexAlign(paneAlign),
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          {node}
        </GlassSurface>
      );
    } else if (paneSurface === 'card' || paneSurface === 'subtle') {
      const isCard = paneSurface === 'card';
      surfaceInner = (
        <div
          style={{
            width: '100%',
            height: verticalAlign === 'stretch' && metrics.isHorizontal ? '100%' : undefined,
            borderRadius: theme.layout.radiusLg,
            backgroundColor: isCard
              ? theme.colors.surface
              : theme.colors.surfaceElevated,
            border: `1px solid ${isCard ? theme.colors.border : theme.colors.borderSubtle}`,
            boxShadow: isCard ? theme.effects.elevationShadows.sm : undefined,
            padding: isCard
              ? theme.layout.panelPadding
              : Math.round(theme.layout.panelPadding * 0.85),
            display: 'flex',
            flexDirection: 'column',
            alignItems: mapFlexAlign(paneAlign),
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          {node}
        </div>
      );
    }

    const animatedInner = shouldAnimatePanes ? (
      <Fade
        delayFrames={resolvedDelay + orderIdx * staggerFrames}
        inFrames={resolvedDuration}
        style={{width: '100%', display: 'flex', justifyContent: mapFlexAlign(paneAlign)}}
      >
        <MaskedRise
          delayFrames={resolvedDelay + orderIdx * staggerFrames}
          durationFrames={resolvedDuration}
          distancePct={24}
          overflowPadding="0.12em"
          style={{width: '100%'}}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: mapFlexAlign(paneAlign),
              justifyContent: 'center',
            }}
          >
            {surfaceInner}
          </div>
        </MaskedRise>
      </Fade>
    ) : (
      surfaceInner
    );

    return (
      <div
        key={paneKey}
        data-split-pane={paneKey}
        data-split-surface={paneSurface}
        style={basePaneStyle}
      >
        {animatedInner}
      </div>
    );
  };

  const renderDivider = (): React.ReactNode => {
    if (divider === 'none') return null;

    const isGradient = divider === 'gradient';
    const background = isGradient
      ? metrics.isHorizontal
        ? `linear-gradient(180deg, transparent 0%, ${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)`
        : `linear-gradient(90deg, transparent 0%, ${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)`
      : theme.colors.border;

    return (
      <div
        aria-hidden="true"
        data-split-divider={divider}
        style={
          metrics.isHorizontal
            ? {
                width: Math.max(1, Math.round(theme.layout.strokeThin)),
                alignSelf: 'stretch',
                minHeight: 80,
                background,
                flexShrink: 0,
              }
            : {
                height: Math.max(1, Math.round(theme.layout.strokeThin)),
                width: '100%',
                background,
                flexShrink: 0,
              }
        }
      />
    );
  };

  const firstKey = metrics.paneOrder[0];
  const secondKey = metrics.paneOrder[1];

  const firstPane = wrapPaneContent(
    firstKey === 'left' ? left : right,
    firstKey,
    firstKey === 'left' ? leftAlign : resolvedRightAlign,
    0
  );
  const secondPane = wrapPaneContent(
    secondKey === 'left' ? left : right,
    secondKey,
    secondKey === 'left' ? leftAlign : resolvedRightAlign,
    1
  );

  const innerContent = (
    <>
      {header && (
        <div
          data-split-header="true"
          style={{width: '100%', flexShrink: 0}}
        >
          {shouldAnimatePanes ? (
            <Fade delayFrames={resolvedDelay} inFrames={Math.max(10, resolvedDuration - 4)}>
              {header}
            </Fade>
          ) : (
            header
          )}
        </div>
      )}
      <div
        data-split-direction={metrics.isHorizontal ? 'row' : 'column'}
        data-split-vertical-sizing={metrics.verticalSizing}
        data-split-order={metrics.paneOrder.join(',')}
        style={panesRowStyle}
      >
        {firstPane}
        {renderDivider()}
        {secondPane}
      </div>
      {footer && (
        <div
          data-split-footer="true"
          style={{width: '100%', flexShrink: 0}}
        >
          {shouldAnimatePanes ? (
            <Fade delayFrames={resolvedDelay + staggerFrames} inFrames={Math.max(10, resolvedDuration - 4)}>
              {footer}
            </Fade>
          ) : (
            footer
          )}
        </div>
      )}
    </>
  );

  if (isStatic) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          ...containerStyle,
        }}
      >
        {innerContent}
      </div>
    );
  }

  return <AbsoluteFill style={containerStyle}>{innerContent}</AbsoluteFill>;
};
