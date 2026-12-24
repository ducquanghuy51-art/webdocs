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
import {CompositeBackdrop} from '@lib/primitives';
import {
  type BackdropQuietLevel,
  type BackdropStagePreset,
} from '@lib/primitives';
import {
  VideoSafeAreaBox,
  STAGE_Z_LAYERS,
  useStageContext,
} from '@lib/video';
import {clampLayoutValue, computeLayoutScale} from '../math/layoutMath';

export type VideoContentAlign = 'center' | 'start' | 'stretch';

export interface VideoFrameProps extends MotionTimingProps {
  /** Small uppercase section kicker displayed above the slide title. */
  kicker?: React.ReactNode;
  /** Primary slide header title. */
  title?: React.ReactNode;
  /** Short subtitle displayed beneath the slide title. */
  subtitle?: React.ReactNode;
  /** Step indicator badge rendered at the start of the header (e.g. `1` or `'02'`). */
  step?: string | number;
  /** 1-based current slide index for counter badge and progress bar. */
  slideNumber?: number;
  /** Total slides count used with `slideNumber`. */
  totalSlides?: number;
  /** Displays slide completion progress bar along the bottom (defaults to `true` when `slideNumber` & `totalSlides` are provided). */
  showProgressBar?: boolean;
  /** Custom slot rendered at the right side of the header strip. */
  headerRight?: React.ReactNode;
  /** Custom metadata rendered at bottom-left above progress bar. */
  footerLeft?: React.ReactNode;
  /** Custom metadata rendered at bottom-right above progress bar. */
  footerRight?: React.ReactNode;
  /** Optional CompositeBackdrop preset layered beneath the slide content. */
  backdropPreset?: BackdropStagePreset;
  /** Central quiet-zone contrast protection for `backdropPreset` (default `'subtle'`). */
  backdropQuietCenter?: BackdropQuietLevel;
  /** Vertical & horizontal alignment of the main body slot (default `'stretch'`). */
  contentAlign?: VideoContentAlign;
  /** Gap between header, body, and footer zones in pixels. */
  gap?: number;
  /** Density multiplier applied to default spacing tokens (`'spacious' | 'standard' | 'dense'`). */
  density?: VideoThemeDensityMode;
  /** Extra inner padding in pixels added inside `VideoSafeAreaBox`. */
  padding?: number;
  /** Accent color override for step badge, kicker, and progress bar. */
  accentColor?: string;
  /** Respects active StageContext safeInsets inside VideoSafeAreaBox (default `true`). */
  respectSafeArea?: boolean;
  /** Animates header entry with Fade + MaskedRise (default `true`). */
  animateHeader?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const VideoFrame: React.FC<VideoFrameProps> = ({
  kicker,
  title,
  subtitle,
  step,
  slideNumber,
  totalSlides,
  showProgressBar,
  headerRight,
  footerLeft,
  footerRight,
  backdropPreset,
  backdropQuietCenter = 'subtle',
  contentAlign = 'stretch',
  gap,
  density = 'standard',
  padding,
  accentColor,
  respectSafeArea = true,
  animateHeader = true,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  children,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {fps, isStatic} = useSafeVideoConfig();
  const stage = useStageContext();

  const {typeScale, uiScale} = computeLayoutScale({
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
  const resolvedPad =
    padding ?? Math.round((stage.isPortrait ? 32 : 48) * uiScale);
  const resolvedGap =
    gap ?? resolveSpacing(theme, stage.isPortrait ? 's4' : 's5', density, uiScale);

  const hasValidSlides =
    typeof slideNumber === 'number' &&
    typeof totalSlides === 'number' &&
    totalSlides > 0;
  const shouldShowProgress = showProgressBar ?? hasValidSlides;
  const progressRatio = hasValidSlides
    ? clampLayoutValue(slideNumber / totalSlides, 0, 1)
    : 0;

  const headingSize = Math.round(theme.typography.headingSize * typeScale * 0.86);
  const subtitleSize = Math.max(
    18,
    Math.round(theme.typography.bodySize * typeScale * 0.92)
  );
  const kickerSize = Math.max(
    14,
    Math.round(theme.typography.captionSize * uiScale * 0.95)
  );
  const captionSize = Math.max(
    14,
    Math.round(theme.typography.captionSize * uiScale)
  );
  const badgeSize = Math.round(52 * uiScale);

  const formattedStep =
    step !== undefined
      ? typeof step === 'number' && step < 10
        ? `0${step}`
        : String(step)
      : undefined;

  const slideCounterText = hasValidSlides
    ? `${String(slideNumber).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`
    : undefined;

  const hasHeader = Boolean(
    kicker || title || subtitle || formattedStep || headerRight || slideCounterText
  );
  const hasFooter = Boolean(footerLeft || footerRight || shouldShowProgress);

  const headerInner = hasHeader ? (
    <div
      data-slide-header="true"
      style={{
        width: '100%',
        flexShrink: 0,
        display: 'flex',
        flexDirection: stage.isPortrait ? 'column' : 'row',
        alignItems: stage.isPortrait ? 'flex-start' : 'center',
        justifyContent: 'space-between',
        gap: Math.round(16 * uiScale),
        paddingBottom: Math.round(16 * uiScale),
        borderBottom: `1px solid ${theme.colors.borderSubtle}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: Math.round(18 * uiScale),
          minWidth: 0,
          flex: '1 1 auto',
        }}
      >
        {formattedStep && (
          <div
            data-slide-step={formattedStep}
            style={{
              minWidth: badgeSize,
              height: badgeSize,
              padding: `0 ${Math.round(12 * uiScale)}px`,
              borderRadius: theme.layout.radiusMd,
              backgroundColor: toRgba(resolvedAccent, 0.16),
              border: `${Math.max(1.5, theme.layout.strokeThin)}px solid ${toRgba(resolvedAccent, 0.52)}`,
              color: resolvedAccent,
              fontFamily: theme.typography.monoFamily,
              fontSize: Math.round(badgeSize * 0.44),
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxSizing: 'border-box',
            }}
          >
            {formattedStep}
          </div>
        )}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: Math.round(4 * uiScale),
            minWidth: 0,
          }}
        >
          {kicker && (
            <div
              style={{
                fontSize: kickerSize,
                fontWeight: 700,
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: resolvedAccent,
                lineHeight: 1.2,
              }}
            >
              {kicker}
            </div>
          )}
          {title && (
            <h2
              style={{
                margin: 0,
                fontSize: headingSize,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: theme.colors.textPrimary,
                lineHeight: 1.18,
                textWrap: 'balance',
              }}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p
              style={{
                margin: 0,
                fontSize: subtitleSize,
                fontWeight: 500,
                color: theme.colors.textSecondary,
                lineHeight: 1.35,
                textWrap: 'pretty',
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {(headerRight || slideCounterText) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: Math.round(12 * uiScale),
            flexShrink: 0,
          }}
        >
          {headerRight}
          {slideCounterText && (
            <div
              data-slide-counter={slideCounterText}
              style={{
                fontFamily: theme.typography.monoFamily,
                fontSize: captionSize,
                fontWeight: 700,
                padding: `${Math.round(6 * uiScale)}px ${Math.round(14 * uiScale)}px`,
                borderRadius: theme.layout.radiusSm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                color: theme.colors.textSecondary,
                whiteSpace: 'nowrap',
              }}
            >
              {slideCounterText}
            </div>
          )}
        </div>
      )}
    </div>
  ) : null;

  const headerNode =
    headerInner && animateHeader && !capabilities.reducedMotion ? (
      <Fade delayFrames={resolvedDelay} inFrames={Math.max(10, resolvedDuration - 4)}>
        <MaskedRise
          delayFrames={resolvedDelay}
          durationFrames={resolvedDuration}
          distancePct={32}
          overflowPadding="0.14em"
        >
          {headerInner}
        </MaskedRise>
      </Fade>
    ) : (
      headerInner
    );

  const footerNode = hasFooter ? (
    <div
      data-slide-footer="true"
      style={{
        width: '100%',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: Math.round(10 * uiScale),
      }}
    >
      {(footerLeft || footerRight) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: Math.round(16 * uiScale),
            fontSize: captionSize,
            color: theme.colors.textMuted,
          }}
        >
          <div style={{minWidth: 0}}>{footerLeft}</div>
          <div style={{flexShrink: 0}}>{footerRight}</div>
        </div>
      )}
      {shouldShowProgress && (
        <div
          data-slide-progress={progressRatio.toFixed(4)}
          style={{
            width: '100%',
            height: Math.max(4, Math.round(5 * uiScale)),
            borderRadius: 999,
            backgroundColor: theme.colors.borderSubtle,
            overflow: 'hidden',
          }}
        >
          <div
            data-slide-progress-fill="true"
            style={{
              width: `${(progressRatio * 100).toFixed(2)}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${resolvedAccent}, ${toRgba(resolvedAccent, 0.72)})`,
            }}
          />
        </div>
      )}
    </div>
  ) : null;

  const frameBody = (
    <>
      {backdropPreset && (
        <CompositeBackdrop
          preset={backdropPreset}
          quietCenter={backdropQuietCenter}
          accentColor={accentColor}
          zIndex={STAGE_Z_LAYERS.backdrop}
        />
      )}
      <VideoSafeAreaBox
        safeArea={respectSafeArea ? undefined : 'none'}
        extraPadding={resolvedPad}
        align="stretch"
        justify="space-between"
      >
        <div
          data-slide-frame="true"
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: resolvedGap,
            fontFamily: theme.typography.fontFamily,
            boxSizing: 'border-box',
            ...style,
          }}
        >
          {headerNode}
          <div
            data-slide-body="true"
            style={{
              flex: '1 1 0%',
              minHeight: 0,
              minWidth: 0,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent:
                contentAlign === 'start' ? 'flex-start' : 'center',
              alignItems:
                contentAlign === 'stretch'
                  ? 'stretch'
                  : contentAlign === 'start'
                    ? 'flex-start'
                    : 'center',
            }}
          >
            {children}
          </div>
          {footerNode}
        </div>
      </VideoSafeAreaBox>
    </>
  );

  if (isStatic) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: backdropPreset ? 'hidden' : undefined,
          boxSizing: 'border-box',
        }}
      >
        {frameBody}
      </div>
    );
  }

  return (
    <AbsoluteFill style={{overflow: backdropPreset ? 'hidden' : undefined}}>
      {frameBody}
    </AbsoluteFill>
  );
};
