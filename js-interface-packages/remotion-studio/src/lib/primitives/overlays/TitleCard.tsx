import React from 'react';
import {
  AbsoluteFill} from 'remotion';
import {
  Fade,
  MaskedRise,
  type MotionTimingProps,
  resolveTimingFrames,
  SpringSlide,
  toRgba,
  useMotionProgress,
  useRenderCapabilities,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {CompositeBackdrop} from '../effects';
import {type BackdropQuietLevel, type BackdropStagePreset} from '../effects';
import {GlassSurface} from '../surfaces';
import {KineticText} from '../typography';
import {
  STAGE_Z_LAYERS,
  useStageContext,
} from '@lib/video';
import {
  computeLayoutScale,
  computeOpticalCenterOffsetPx,
  computeTitleMeasurePx,
} from '@lib/core';

export type TitleCardVariant =
  | 'centered'
  | 'editorial'
  | 'chapter'
  | 'split-hero'
  | 'glass-card';

export type TitleCardMotionPreset = 'spring-slide' | 'masked-rise' | 'kinetic';

export interface TitleCardProps extends MotionTimingProps {
  /** Main display title (supports plain string, JSX, or <Latex />). */
  title: React.ReactNode;
  /** Optional subtitle displayed below the main title. */
  subtitle?: React.ReactNode;
  /** Small uppercase kicker above the title (e.g. "CHAPTER 02 · CALCULUS"). */
  eyebrow?: React.ReactNode;
  /** Chapter or section index (prominently styled in `'chapter'` and `'split-hero'`). */
  chapterNumber?: string | number;
  /** Optional metadata footer line (author, course, duration). */
  meta?: React.ReactNode;
  /** Visual composition archetype (default `'centered'`). */
  variant?: TitleCardVariant;
  /** Text alignment override (defaults to `'left'` for `'editorial'` / `'split-hero'`, `'center'` otherwise). */
  align?: 'center' | 'left';
  /** Entrance animation style for text lines (default `'spring-slide'`). */
  motionPreset?: TitleCardMotionPreset;
  /** Draws an animated accent hairline between title and metadata. */
  showAccentRule?: boolean;
  /** Optional CompositeBackdrop preset layered beneath the title card. */
  backdropPreset?: BackdropStagePreset;
  /** Central figure-ground scrim intensity when `backdropPreset` is enabled (default `'strong'`). */
  backdropQuietCenter?: BackdropQuietLevel;
  fadeInFrames?: number;
  /** Exit fade duration in frames before `totalFrames`. */
  outFrames?: number;
  totalFrames?: number;
  accentColor?: string;
  /** Applies StageContext safeInsets padding (default `true`). */
  respectSafeArea?: boolean;
  style?: React.CSSProperties;
}

export const TitleCard: React.FC<TitleCardProps> = ({
  title,
  subtitle,
  eyebrow,
  chapterNumber,
  meta,
  variant = 'centered',
  align,
  motionPreset = 'spring-slide',
  showAccentRule,
  backdropPreset,
  backdropQuietCenter = 'strong',
  fadeInFrames = 20,
  outFrames,
  totalFrames,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  accentColor,
  respectSafeArea = true,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const {fps, durationInFrames, isStatic} = useSafeVideoConfig();
  const stage = useStageContext();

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
    fallbackFrames: 22,
  });
  const resolvedOutFrames = outFrames ?? 0;
  const resolvedTotal = totalFrames ?? durationInFrames;

  const {typeScale, uiScale} = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
  });

  const effectiveAlign: 'center' | 'left' =
    align ??
    (variant === 'editorial' || variant === 'split-hero' ? 'left' : 'center');

  const resolvedAccent = accentColor ?? theme.colors.accent;
  const subtitleColor = accentColor ?? theme.colors.textMuted;
  const resolvedShowRule =
    showAccentRule ?? (variant !== 'centered' || Boolean(eyebrow));

  const titleSize = Math.round(theme.typography.titleSize * typeScale);
  const subtitleSize = Math.round(theme.typography.subtitleSize * typeScale);
  const eyebrowSize = Math.max(15, Math.round(theme.typography.labelSize * uiScale));
  const metaSize = Math.max(14, Math.round(theme.typography.captionSize * uiScale));
  const chapterSize = Math.round(titleSize * (variant === 'split-hero' ? 1.05 : 1.25));

  const safeInsets = respectSafeArea
    ? stage.safeInsets
    : {top: 0, right: 0, bottom: 0, left: 0};
  const sidePad = Math.max(Math.round(stage.width * 0.08), safeInsets.left);
  const rightPad = Math.max(Math.round(stage.width * 0.06), safeInsets.right);
  const padLeft = effectiveAlign === 'left' ? sidePad : safeInsets.left;
  const padRight = effectiveAlign === 'left' ? rightPad : safeInsets.right;

  const usableWidth = Math.max(240, stage.width - padLeft - padRight);
  const usableHeight = Math.max(
    240,
    stage.height - safeInsets.top - safeInsets.bottom
  );
  const measureMaxWidth = computeTitleMeasurePx(usableWidth, stage.orientation);
  const opticalLiftY =
    effectiveAlign === 'center' && variant !== 'split-hero'
      ? computeOpticalCenterOffsetPx(usableHeight)
      : 0;

  const {progress: ruleProgress} = useMotionProgress({
    delayFrames: resolvedDelay + 6,
    durationFrames: Math.max(12, Math.round(resolvedDuration * 0.85)),
    easing: 'editorialOut',
  });

  const renderAnimatedLine = (
    node: React.ReactNode,
    lineDelay: number,
    fromY: number,
    textStyle: React.CSSProperties,
    tag: 'h1' | 'p' | 'div',
    kineticPreset: 'mask-up' | 'blur-fade' = 'mask-up'
  ): React.ReactNode => {
    const isPlainString = typeof node === 'string';

    if (motionPreset === 'kinetic' && isPlainString) {
      return (
        <KineticText
          text={node}
          preset={kineticPreset}
          splitBy={tag === 'h1' ? 'word' : 'line'}
          delayFrames={lineDelay}
          staggerFrames={tag === 'h1' ? 3 : 5}
          durationFrames={resolvedDuration}
          overflowPadding="0.18em"
          style={textStyle}
        />
      );
    }

    const inner =
      tag === 'h1' ? (
        <h1 style={textStyle}>{node}</h1>
      ) : tag === 'p' ? (
        <p style={textStyle}>{node}</p>
      ) : (
        <div style={textStyle}>{node}</div>
      );

    if (motionPreset === 'masked-rise' || motionPreset === 'kinetic') {
      return (
        <MaskedRise
          delayFrames={lineDelay}
          durationFrames={resolvedDuration}
          tiltDeg={tag === 'h1' && !capabilities.reducedMotion ? 1.1 : 0}
          overflowPadding="0.18em"
        >
          {inner}
        </MaskedRise>
      );
    }

    return (
      <SpringSlide delayFrames={lineDelay} fromY={fromY} damping={200}>
        {inner}
      </SpringSlide>
    );
  };

  const stackGap = Math.round(18 * Math.max(0.72, uiScale));
  const alignItemsVal = effectiveAlign === 'center' ? 'center' : 'flex-start';

  const eyebrowStyle: React.CSSProperties = {
    fontSize: eyebrowSize,
    fontWeight: 700,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: resolvedAccent,
    margin: 0,
    lineHeight: 1.25,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: titleSize,
    fontWeight: 700,
    letterSpacing: theme.typography.letterSpacings.display,
    color: theme.colors.textPrimary,
    margin: 0,
    lineHeight: 1.18,
    textWrap: 'balance',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: subtitleSize,
    fontWeight: 500,
    color: subtitleColor,
    margin: 0,
    lineHeight: theme.typography.lineHeights.body,
    textWrap: 'pretty',
    maxWidth: `${theme.typography.measureMaxCh}ch`,
  };

  const metaStyle: React.CSSProperties = {
    fontSize: metaSize,
    fontWeight: 600,
    letterSpacing: '0.04em',
    color: theme.colors.textMuted,
    margin: 0,
    lineHeight: 1.35,
  };

  const ruleWidthPx = Math.round(
    (effectiveAlign === 'center' ? 140 : 180) * uiScale
  );
  const accentRuleNode = resolvedShowRule ? (
    <div
      data-title-accent-rule="true"
      style={{
        width: ruleWidthPx,
        height: Math.max(3, Math.round(theme.layout.strokeBold * uiScale)),
        borderRadius: theme.layout.radiusSm,
        background: `linear-gradient(90deg, ${resolvedAccent}, ${toRgba(resolvedAccent, 0.35)})`,
        transform: `scaleX(${ruleProgress.toFixed(3)})`,
        transformOrigin: effectiveAlign === 'center' ? 'center' : 'left center',
      }}
    />
  ) : null;

  const formattedChapter =
    chapterNumber !== undefined
      ? typeof chapterNumber === 'number' && chapterNumber < 10
        ? `0${chapterNumber}`
        : String(chapterNumber)
      : undefined;

  const chapterHeaderNode =
    variant === 'chapter' && formattedChapter ? (
      <SpringSlide delayFrames={resolvedDelay} fromY={16} damping={200}>
        <div
          data-title-chapter-number={formattedChapter}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: Math.round(16 * uiScale),
            fontFamily: theme.typography.monoFamily,
            fontSize: Math.round(chapterSize * 0.62),
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: toRgba(resolvedAccent, 0.88),
            lineHeight: 1,
          }}
        >
          <span>{formattedChapter}</span>
          <span
            style={{
              display: 'inline-block',
              width: Math.round(52 * uiScale),
              height: 2,
              backgroundColor: toRgba(resolvedAccent, 0.45),
              transform: `scaleX(${ruleProgress.toFixed(3)})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
      </SpringSlide>
    ) : null;

  const mainTextColumn = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: alignItemsVal,
        textAlign: effectiveAlign,
        gap: stackGap,
        maxWidth: variant === 'split-hero' ? undefined : measureMaxWidth,
        width: '100%',
      }}
    >
      {chapterHeaderNode}
      {eyebrow &&
        renderAnimatedLine(
          eyebrow,
          resolvedDelay + 2,
          14,
          eyebrowStyle,
          'div',
          'blur-fade'
        )}
      {renderAnimatedLine(
        title,
        resolvedDelay,
        24,
        titleStyle,
        'h1',
        'mask-up'
      )}
      {accentRuleNode}
      {subtitle &&
        renderAnimatedLine(
          subtitle,
          resolvedDelay + 8,
          18,
          subtitleStyle,
          'p',
          'mask-up'
        )}
      {meta &&
        renderAnimatedLine(
          meta,
          resolvedDelay + 14,
          12,
          metaStyle,
          'div',
          'blur-fade'
        )}
    </div>
  );

  let cardContent: React.ReactNode = mainTextColumn;

  if (variant === 'split-hero') {
    const isVerticalHero = stage.isPortrait;
    const badgeLabel = formattedChapter ?? '§';
    cardContent = (
      <div
        style={{
          display: 'flex',
          flexDirection: isVerticalHero ? 'column' : 'row',
          alignItems: isVerticalHero
            ? effectiveAlign === 'center'
              ? 'center'
              : 'flex-start'
            : 'center',
          gap: Math.round((isVerticalHero ? 24 : 44) * uiScale),
          maxWidth: measureMaxWidth,
          width: '100%',
        }}
      >
        <SpringSlide delayFrames={resolvedDelay} fromX={-20} fromY={0} damping={200}>
          <div
            style={{
              minWidth: Math.round(140 * uiScale),
              padding: `${Math.round(22 * uiScale)}px ${Math.round(28 * uiScale)}px`,
              borderRadius: theme.layout.radiusLg,
              backgroundColor: toRgba(resolvedAccent, 0.14),
              border: `${theme.layout.strokeThin}px solid ${toRgba(resolvedAccent, 0.42)}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: Math.round(6 * uiScale),
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: theme.typography.monoFamily,
                fontSize: Math.round(chapterSize * 0.72),
                fontWeight: 800,
                color: resolvedAccent,
                lineHeight: 1,
              }}
            >
              {badgeLabel}
            </span>
          </div>
        </SpringSlide>
        <div style={{flex: '1 1 0%', minWidth: 0}}>{mainTextColumn}</div>
      </div>
    );
  } else if (variant === 'glass-card') {
    cardContent = (
      <GlassSurface
        elevation="lg"
        rimLight
        sheen={!capabilities.reducedMotion}
        sheenMode="impulse"
        delayFrames={resolvedDelay}
        borderRadius={Math.round(theme.layout.radiusLg * 1.4)}
        padding={Math.round(44 * uiScale)}
        borderColor={
          accentColor ? toRgba(accentColor, 0.34) : undefined
        }
        style={{
          maxWidth: measureMaxWidth,
          width: 'fit-content',
        }}
      >
        {mainTextColumn}
      </GlassSurface>
    );
  }

  const foreground = (
    <Fade
      inFrames={fadeInFrames}
      outFrames={resolvedOutFrames}
      totalFrames={resolvedTotal}
      delayFrames={resolvedDelay}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: alignItemsVal,
        width: '100%',
        transform:
          opticalLiftY !== 0 ? `translateY(${opticalLiftY}px)` : undefined,
      }}
    >
      {cardContent}
    </Fade>
  );

  const containerStyle: React.CSSProperties = {
    justifyContent: 'center',
    alignItems: alignItemsVal,
    paddingTop: safeInsets.top,
    paddingBottom: safeInsets.bottom,
    paddingLeft: padLeft,
    paddingRight: padRight,
    fontFamily: theme.typography.fontFamily,
    boxSizing: 'border-box',
    ...style,
  };

  const innerLayer = backdropPreset ? (
    <>
      <CompositeBackdrop
        preset={backdropPreset}
        quietCenter={backdropQuietCenter}
        accentColor={accentColor}
        zIndex={STAGE_Z_LAYERS.backdrop}
      />
      <div
        style={{
          position: 'relative',
          zIndex: STAGE_Z_LAYERS.content,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: alignItemsVal,
        }}
      >
        {foreground}
      </div>
    </>
  ) : (
    foreground
  );

  if (isStatic) {
    return (
      <div
        data-title-card-variant={variant}
        data-title-size={titleSize}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          overflow: backdropPreset ? 'hidden' : undefined,
          ...containerStyle,
        }}
      >
        {innerLayer}
      </div>
    );
  }

  return (
    <AbsoluteFill
      data-title-card-variant={variant}
      data-title-size={titleSize}
      style={containerStyle}
    >
      {innerLayer}
    </AbsoluteFill>
  );
};
