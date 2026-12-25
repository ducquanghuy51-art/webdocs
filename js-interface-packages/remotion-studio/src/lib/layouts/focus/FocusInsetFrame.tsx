import React from 'react';
import {
  type MotionTimingProps,
  resolveSpacing,
  resolveTimingFrames,
  ScalePop,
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
  STAGE_Z_LAYERS,
  useStageContext,
} from '@lib/video';
import {clampLayoutValue, computeLayoutScale} from '../math/layoutMath';

export type FocusInsetMode = 'marginalia' | 'pip';
export type FocusPipCorner =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';
export type FocusMarginaliaSide = 'left' | 'right';
export type FocusInsetSurface = 'glass' | 'card' | 'subtle';

export interface FocusInsetFrameProps extends MotionTimingProps {
  /** Primary focal stage content (graph, simulation, diagram, code editor). */
  primary: React.ReactNode;
  /** Secondary reference rail or floating Picture-in-Picture inset content. */
  inset: React.ReactNode;
  /** Layout mode: `'marginalia'` (Tufte ~70/30 rail) or `'pip'` (100% stage + corner overlay). */
  mode?: FocusInsetMode;
  /** Side placement for the marginalia rail in `'marginalia'` mode (default `'right'`). */
  marginaliaSide?: FocusMarginaliaSide;
  /** Width fraction (`0.22..0.42`) allocated to the marginalia rail on landscape stages (default `0.30`). */
  marginaliaRatio?: number;
  /** Corner anchor for the floating inset card in `'pip'` mode (default `'bottom-right'`). */
  pipCorner?: FocusPipCorner;
  /** Width percentage (`18..65`) of the floating PiP card (defaults to `30` landscape, `36` square, `46` portrait). */
  pipWidthPct?: number;
  /** Additional margin in pixels from `StageContext.safeInsets` in `'pip'` mode (default `28`). */
  pipMarginPx?: number;
  /** Visual container surface for the inset slot (defaults to `'glass'` in `'pip'`, `'card'` in `'marginalia'`). */
  insetSurface?: FocusInsetSurface;
  /** Optional small header title rendered inside the inset panel. */
  insetTitle?: React.ReactNode;
  /** Optional header strip placed above the frame. */
  header?: React.ReactNode;
  /** Gap in pixels in `'marginalia'` mode. */
  gap?: number;
  /** Density multiplier applied to default spacing tokens (`'spacious' | 'standard' | 'dense'`). */
  density?: VideoThemeDensityMode;
  /** Outer padding in pixels in `'marginalia'` mode. */
  padding?: number;
  /** Animates the inset card appearance (default `true`). */
  animateInset?: boolean;
  /** Respects `StageContext.safeInsets` (default `true`). */
  respectSafeArea?: boolean;
  /** Accent tint for borders and inset header. */
  accentColor?: string;
  style?: React.CSSProperties;
}

export const FocusInsetFrame: React.FC<FocusInsetFrameProps> = ({
  primary,
  inset,
  mode = 'marginalia',
  marginaliaSide = 'right',
  marginaliaRatio = 0.3,
  pipCorner = 'bottom-right',
  pipWidthPct,
  pipMarginPx = 28,
  insetSurface,
  insetTitle,
  header,
  gap,
  density = 'standard',
  padding = 0,
  animateInset = true,
  respectSafeArea = true,
  accentColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {fps} = useSafeVideoConfig();
  const stage = useStageContext();

  const {uiScale} = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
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

  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedSurface: FocusInsetSurface =
    insetSurface ?? (mode === 'pip' ? 'glass' : 'card');
  const safeInsets = respectSafeArea
    ? stage.safeInsets
    : {top: 0, right: 0, bottom: 0, left: 0};

  const insetPad = Math.round(
    theme.spacing[24] * (stage.isPortrait ? 0.8 : 0.9)
  );
  const insetTitleSize = Math.max(
    14,
    Math.round(theme.textSizes.caption * uiScale * 0.95)
  );
  const isAcademicInkTheme =
    theme.mode === 'light' && theme.radius.lg <= 10;

  const renderInsetInner = (): React.ReactNode => {
    const innerContent = (
      <div
        style={{
          width: '100%',
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,
          display: 'flex',
          flexDirection: 'column',
          gap: Math.round(12 * uiScale),
          boxSizing: 'border-box',
        }}
      >
        {insetTitle && (
          <div
            data-focus-inset-title="true"
            style={{
              fontFamily: theme.fonts.display,
              fontSize: insetTitleSize,
              fontWeight: theme.fonts.displayWeight,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: resolvedAccent,
              paddingBottom: Math.round(8 * uiScale),
              borderBottom: `1px solid ${theme.colors.borderSubtle}`,
              flexShrink: 0,
            }}
          >
            {insetTitle}
          </div>
        )}
        <div
          style={{
            flex: mode === 'marginalia' && !stage.isPortrait ? '1 1 0%' : undefined,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {inset}
        </div>
      </div>
    );

    if (resolvedSurface === 'glass') {
      return (
        <GlassSurface
          elevation={mode === 'pip' ? 'floating' : 'md'}
          rimLight
          sheen={mode === 'pip' && !capabilities.reducedMotion}
          sheenMode="impulse"
          delayFrames={resolvedDelay + 6}
          borderRadius={theme.radius.lg}
          padding={insetPad}
          borderColor={accentColor ? toRgba(accentColor, 0.34) : undefined}
          style={{
            width: '100%',
            height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,
            boxSizing: 'border-box',
          }}
        >
          {innerContent}
        </GlassSurface>
      );
    }

    const isCard = resolvedSurface === 'card';
    return (
      <div
        style={{
          width: '100%',
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,
          borderRadius: theme.radius.lg,
          backgroundColor: isCard
            ? theme.colors.surface
            : theme.colors.surfaceElevated,
          border: `1px solid ${isCard ? theme.colors.border : theme.colors.borderSubtle}`,
          boxShadow:
            isCard && !isAcademicInkTheme
              ? theme.effects.elevationShadows[mode === 'pip' ? 'lg' : 'sm']
              : undefined,
          padding: insetPad,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {innerContent}
      </div>
    );
  };

  const animatedInset =
    animateInset && !capabilities.reducedMotion ? (
      <ScalePop
        delayFrames={resolvedDelay + 6}
        durationFrames={resolvedDuration}
        fromScale={0.93}
        fromOpacity={0}
        springPreset="snappy"
        style={{
          width: '100%',
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,
          display: 'flex',
        }}
      >
        {renderInsetInner()}
      </ScalePop>
    ) : (
      renderInsetInner()
    );

  if (mode === 'pip') {
    const defaultPct =
      stage.orientation === 'portrait'
        ? 46
        : stage.orientation === 'square'
          ? 36
          : 30;
    const effectivePipPct = clampLayoutValue(
      pipWidthPct ?? defaultPct,
      18,
      65
    );
    const scaledMargin = Math.round(pipMarginPx * uiScale);

    const isTop = pipCorner === 'top-left' || pipCorner === 'top-right';
    const isLeft = pipCorner === 'top-left' || pipCorner === 'bottom-left';

    const topOffset = isTop ? safeInsets.top + scaledMargin : undefined;
    const bottomOffset = !isTop ? safeInsets.bottom + scaledMargin : undefined;
    const leftOffset = isLeft ? safeInsets.left + scaledMargin : undefined;
    const rightOffset = !isLeft ? safeInsets.right + scaledMargin : undefined;
    const maxPipWidthPx = Math.max(
      180,
      stage.width - safeInsets.left - safeInsets.right - scaledMargin * 2
    );

    return (
      <div
        data-focus-frame="true"
        data-focus-mode="pip"
        data-focus-pip-corner={pipCorner}
        data-focus-inset-surface={resolvedSurface}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: theme.fonts.body,
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {header && (
          <div
            data-focus-header="true"
            style={{
              position: 'relative',
              zIndex: STAGE_Z_LAYERS.hud,
              paddingTop: safeInsets.top + Math.round(16 * uiScale),
              paddingRight: safeInsets.right + Math.round(24 * uiScale),
              paddingLeft: safeInsets.left + Math.round(24 * uiScale),
              flexShrink: 0,
            }}
          >
            {header}
          </div>
        )}

        <div
          data-focus-primary="true"
          style={{
            position: 'relative',
            flex: '1 1 0%',
            minHeight: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {primary}
        </div>

        <div
          data-focus-pip="true"
          data-focus-pip-top={topOffset !== undefined ? String(topOffset) : undefined}
          data-focus-pip-bottom={bottomOffset !== undefined ? String(bottomOffset) : undefined}
          data-focus-pip-left={leftOffset !== undefined ? String(leftOffset) : undefined}
          data-focus-pip-right={rightOffset !== undefined ? String(rightOffset) : undefined}
          style={{
            position: 'absolute',
            zIndex: STAGE_Z_LAYERS.hud,
            top: topOffset,
            bottom: bottomOffset,
            left: leftOffset,
            right: rightOffset,
            width: `${effectivePipPct.toFixed(1)}%`,
            maxWidth: maxPipWidthPx,
            boxSizing: 'border-box',
          }}
        >
          {animatedInset}
        </div>
      </div>
    );
  }

  // 'marginalia' mode (Tufte / MIT 70/30 rail, reflows to stacked on portrait)
  const isStacked = stage.orientation === 'portrait';
  const clampedRatio = clampLayoutValue(
    stage.orientation === 'square'
      ? Math.max(0.32, marginaliaRatio)
      : marginaliaRatio,
    0.22,
    0.42
  );
  const resolvedGap =
    gap ?? resolveSpacing(theme, isStacked ? 16 : 24, density, uiScale);

  const primaryPane = (
    <div
      key="primary"
      data-focus-primary="true"
      style={{
        flex: isStacked ? '0 0 auto' : 1 - clampedRatio,
        minWidth: 0,
        minHeight: 0,
        width: isStacked ? '100%' : undefined,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {primary}
    </div>
  );

  const dividerHairline = (
    <div
      key="rail-divider"
      aria-hidden="true"
      data-focus-marginalia-divider="true"
      style={
        isStacked
          ? {
              height: 1,
              width: '100%',
              backgroundColor: theme.colors.borderSubtle,
              flexShrink: 0,
            }
          : {
              width: 1,
              alignSelf: 'stretch',
              backgroundColor: theme.colors.borderSubtle,
              flexShrink: 0,
            }
      }
    />
  );

  const insetPane = (
    <div
      key="inset"
      data-focus-marginalia="true"
      data-focus-inset-surface={resolvedSurface}
      style={{
        flex: isStacked ? '0 0 auto' : clampedRatio,
        minWidth: 0,
        minHeight: 0,
        width: isStacked ? '100%' : undefined,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {animatedInset}
    </div>
  );

  const orderedPanes =
    !isStacked && marginaliaSide === 'left'
      ? [insetPane, dividerHairline, primaryPane]
      : [primaryPane, dividerHairline, insetPane];

  return (
    <div
      data-focus-frame="true"
      data-focus-mode="marginalia"
      data-focus-direction={isStacked ? 'column' : 'row'}
      data-focus-marginalia-side={marginaliaSide}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(resolvedGap * 0.75),
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
        fontFamily: theme.fonts.body,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {header && (
        <div data-focus-header="true" style={{width: '100%', flexShrink: 0}}>
          {header}
        </div>
      )}
      <div
        style={{
          flex: '1 1 0%',
          minHeight: 0,
          minWidth: 0,
          width: '100%',
          display: 'flex',
          flexDirection: isStacked ? 'column' : 'row',
          alignItems: isStacked ? 'stretch' : 'stretch',
          justifyContent: 'center',
          gap: Math.round(resolvedGap * 0.65),
        }}
      >
        {orderedPanes}
      </div>
    </div>
  );
};
