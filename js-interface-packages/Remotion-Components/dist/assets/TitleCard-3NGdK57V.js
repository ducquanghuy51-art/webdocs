var e=`import React from 'react';\r
import {AbsoluteFill} from 'remotion';\r
import {\r
  BackdropStage,\r
  type BackdropQuietLevel,\r
  type BackdropStagePreset,\r
  Fade,\r
  GlassSurface,\r
  KineticText,\r
  MaskedRise,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  SpringSlide,\r
  STAGE_Z_LAYERS,\r
  toRgba,\r
  useMotionProgress,\r
  useRenderCapabilities,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {\r
  computeLayoutScale,\r
  computeOpticalCenterOffsetPx,\r
  computeTitleMeasurePx,\r
} from '../layoutMath';\r
\r
export type TitleCardVariant =\r
  | 'centered'\r
  | 'editorial'\r
  | 'chapter'\r
  | 'split-hero'\r
  | 'glass-card';\r
\r
export type TitleCardMotionPreset = 'spring-slide' | 'masked-rise' | 'kinetic';\r
\r
export interface TitleCardProps extends MotionTimingProps {\r
  /** Main display title (supports plain string, JSX, or <Latex />). */\r
  title: React.ReactNode;\r
  /** Optional subtitle displayed below the main title. */\r
  subtitle?: React.ReactNode;\r
  /** Small uppercase kicker above the title (e.g. "CHAPTER 02 · CALCULUS"). */\r
  eyebrow?: React.ReactNode;\r
  /** Chapter or section index (prominently styled in \`'chapter'\` and \`'split-hero'\`). */\r
  chapterNumber?: string | number;\r
  /** Optional metadata footer line (author, course, duration). */\r
  meta?: React.ReactNode;\r
  /** Visual composition archetype (default \`'centered'\`). */\r
  variant?: TitleCardVariant;\r
  /** Text alignment override (defaults to \`'left'\` for \`'editorial'\` / \`'split-hero'\`, \`'center'\` otherwise). */\r
  align?: 'center' | 'left';\r
  /** Entrance animation style for text lines (default \`'spring-slide'\`). */\r
  motionPreset?: TitleCardMotionPreset;\r
  /** Draws an animated accent hairline between title and metadata. */\r
  showAccentRule?: boolean;\r
  /** Optional BackdropStage preset layered beneath the title card. */\r
  backdropPreset?: BackdropStagePreset;\r
  /** Central figure-ground scrim intensity when \`backdropPreset\` is enabled (default \`'strong'\`). */\r
  backdropQuietCenter?: BackdropQuietLevel;\r
  fadeInFrames?: number;\r
  /** @deprecated Prefer \`outFrames\`; kept for full backward compatibility. */\r
  fadeOutEndFrames?: number;\r
  /** Exit fade duration in frames before \`totalFrames\`. */\r
  outFrames?: number;\r
  totalFrames?: number;\r
  accentColor?: string;\r
  /** Applies StageContext safeInsets padding (default \`true\`). */\r
  respectSafeArea?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
export const TitleCard: React.FC<TitleCardProps> = ({\r
  title,\r
  subtitle,\r
  eyebrow,\r
  chapterNumber,\r
  meta,\r
  variant = 'centered',\r
  align,\r
  motionPreset = 'spring-slide',\r
  showAccentRule,\r
  backdropPreset,\r
  backdropQuietCenter = 'strong',\r
  fadeInFrames = 20,\r
  fadeOutEndFrames = 0,\r
  outFrames,\r
  totalFrames,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  accentColor,\r
  respectSafeArea = true,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const {fps, durationInFrames, isStatic} = useSafeVideoConfig();\r
  const stage = useStageContext();\r
\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedDuration = resolveTimingFrames({\r
    frames: durationFrames,\r
    seconds: durationSec,\r
    fps,\r
    fallbackFrames: 22,\r
  });\r
  const resolvedOutFrames = outFrames ?? fadeOutEndFrames;\r
  const resolvedTotal = totalFrames ?? durationInFrames;\r
\r
  const {typeScale, uiScale} = computeLayoutScale({\r
    width: stage.width,\r
    height: stage.height,\r
    orientation: stage.orientation,\r
  });\r
\r
  const effectiveAlign: 'center' | 'left' =\r
    align ??\r
    (variant === 'editorial' || variant === 'split-hero' ? 'left' : 'center');\r
\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const subtitleColor = accentColor ?? theme.colors.textMuted;\r
  const resolvedShowRule =\r
    showAccentRule ?? (variant !== 'centered' || Boolean(eyebrow));\r
\r
  const titleSize = Math.round(theme.typography.titleSize * typeScale);\r
  const subtitleSize = Math.round(theme.typography.subtitleSize * typeScale);\r
  const eyebrowSize = Math.max(15, Math.round(theme.typography.labelSize * uiScale));\r
  const metaSize = Math.max(14, Math.round(theme.typography.captionSize * uiScale));\r
  const chapterSize = Math.round(titleSize * (variant === 'split-hero' ? 1.05 : 1.25));\r
\r
  const safeInsets = respectSafeArea\r
    ? stage.safeInsets\r
    : {top: 0, right: 0, bottom: 0, left: 0};\r
  const sidePad = Math.max(Math.round(stage.width * 0.08), safeInsets.left);\r
  const rightPad = Math.max(Math.round(stage.width * 0.06), safeInsets.right);\r
  const padLeft = effectiveAlign === 'left' ? sidePad : safeInsets.left;\r
  const padRight = effectiveAlign === 'left' ? rightPad : safeInsets.right;\r
\r
  const usableWidth = Math.max(240, stage.width - padLeft - padRight);\r
  const usableHeight = Math.max(\r
    240,\r
    stage.height - safeInsets.top - safeInsets.bottom\r
  );\r
  const measureMaxWidth = computeTitleMeasurePx(usableWidth, stage.orientation);\r
  const opticalLiftY =\r
    effectiveAlign === 'center' && variant !== 'split-hero'\r
      ? computeOpticalCenterOffsetPx(usableHeight)\r
      : 0;\r
\r
  const {progress: ruleProgress} = useMotionProgress({\r
    delayFrames: resolvedDelay + 6,\r
    durationFrames: Math.max(12, Math.round(resolvedDuration * 0.85)),\r
    easing: 'editorialOut',\r
  });\r
\r
  const renderAnimatedLine = (\r
    node: React.ReactNode,\r
    lineDelay: number,\r
    fromY: number,\r
    textStyle: React.CSSProperties,\r
    tag: 'h1' | 'p' | 'div',\r
    kineticPreset: 'mask-up' | 'blur-fade' = 'mask-up'\r
  ): React.ReactNode => {\r
    const isPlainString = typeof node === 'string';\r
\r
    if (motionPreset === 'kinetic' && isPlainString) {\r
      return (\r
        <KineticText\r
          text={node}\r
          preset={kineticPreset}\r
          splitBy={tag === 'h1' ? 'word' : 'line'}\r
          delayFrames={lineDelay}\r
          staggerFrames={tag === 'h1' ? 3 : 5}\r
          durationFrames={resolvedDuration}\r
          overflowPadding="0.18em"\r
          style={textStyle}\r
        />\r
      );\r
    }\r
\r
    const inner =\r
      tag === 'h1' ? (\r
        <h1 style={textStyle}>{node}</h1>\r
      ) : tag === 'p' ? (\r
        <p style={textStyle}>{node}</p>\r
      ) : (\r
        <div style={textStyle}>{node}</div>\r
      );\r
\r
    if (motionPreset === 'masked-rise' || motionPreset === 'kinetic') {\r
      return (\r
        <MaskedRise\r
          delayFrames={lineDelay}\r
          durationFrames={resolvedDuration}\r
          tiltDeg={tag === 'h1' && !capabilities.reducedMotion ? 1.1 : 0}\r
          overflowPadding="0.18em"\r
        >\r
          {inner}\r
        </MaskedRise>\r
      );\r
    }\r
\r
    return (\r
      <SpringSlide delayFrames={lineDelay} fromY={fromY} damping={200}>\r
        {inner}\r
      </SpringSlide>\r
    );\r
  };\r
\r
  const stackGap = Math.round(18 * Math.max(0.72, uiScale));\r
  const alignItemsVal = effectiveAlign === 'center' ? 'center' : 'flex-start';\r
\r
  const eyebrowStyle: React.CSSProperties = {\r
    fontSize: eyebrowSize,\r
    fontWeight: 700,\r
    letterSpacing: '0.14em',\r
    textTransform: 'uppercase',\r
    color: resolvedAccent,\r
    margin: 0,\r
    lineHeight: 1.25,\r
  };\r
\r
  const titleStyle: React.CSSProperties = {\r
    fontSize: titleSize,\r
    fontWeight: 700,\r
    letterSpacing: '-0.025em',\r
    color: theme.colors.textPrimary,\r
    margin: 0,\r
    lineHeight: 1.18,\r
  };\r
\r
  const subtitleStyle: React.CSSProperties = {\r
    fontSize: subtitleSize,\r
    fontWeight: 500,\r
    color: subtitleColor,\r
    margin: 0,\r
    lineHeight: theme.typography.lineHeightRatio,\r
  };\r
\r
  const metaStyle: React.CSSProperties = {\r
    fontSize: metaSize,\r
    fontWeight: 600,\r
    letterSpacing: '0.04em',\r
    color: theme.colors.textMuted,\r
    margin: 0,\r
    lineHeight: 1.35,\r
  };\r
\r
  const ruleWidthPx = Math.round(\r
    (effectiveAlign === 'center' ? 140 : 180) * uiScale\r
  );\r
  const accentRuleNode = resolvedShowRule ? (\r
    <div\r
      data-title-accent-rule="true"\r
      style={{\r
        width: ruleWidthPx,\r
        height: Math.max(3, Math.round(theme.layout.strokeBold * uiScale)),\r
        borderRadius: theme.layout.radiusSm,\r
        background: \`linear-gradient(90deg, \${resolvedAccent}, \${toRgba(resolvedAccent, 0.35)})\`,\r
        transform: \`scaleX(\${ruleProgress.toFixed(3)})\`,\r
        transformOrigin: effectiveAlign === 'center' ? 'center' : 'left center',\r
      }}\r
    />\r
  ) : null;\r
\r
  const formattedChapter =\r
    chapterNumber !== undefined\r
      ? typeof chapterNumber === 'number' && chapterNumber < 10\r
        ? \`0\${chapterNumber}\`\r
        : String(chapterNumber)\r
      : undefined;\r
\r
  const chapterHeaderNode =\r
    variant === 'chapter' && formattedChapter ? (\r
      <SpringSlide delayFrames={resolvedDelay} fromY={16} damping={200}>\r
        <div\r
          data-title-chapter-number={formattedChapter}\r
          style={{\r
            display: 'flex',\r
            alignItems: 'center',\r
            gap: Math.round(16 * uiScale),\r
            fontFamily: theme.typography.monoFamily,\r
            fontSize: Math.round(chapterSize * 0.62),\r
            fontWeight: 800,\r
            letterSpacing: '0.08em',\r
            color: toRgba(resolvedAccent, 0.88),\r
            lineHeight: 1,\r
          }}\r
        >\r
          <span>{formattedChapter}</span>\r
          <span\r
            style={{\r
              display: 'inline-block',\r
              width: Math.round(52 * uiScale),\r
              height: 2,\r
              backgroundColor: toRgba(resolvedAccent, 0.45),\r
              transform: \`scaleX(\${ruleProgress.toFixed(3)})\`,\r
              transformOrigin: 'left center',\r
            }}\r
          />\r
        </div>\r
      </SpringSlide>\r
    ) : null;\r
\r
  const mainTextColumn = (\r
    <div\r
      style={{\r
        display: 'flex',\r
        flexDirection: 'column',\r
        alignItems: alignItemsVal,\r
        textAlign: effectiveAlign,\r
        gap: stackGap,\r
        maxWidth: variant === 'split-hero' ? undefined : measureMaxWidth,\r
        width: '100%',\r
      }}\r
    >\r
      {chapterHeaderNode}\r
      {eyebrow &&\r
        renderAnimatedLine(\r
          eyebrow,\r
          resolvedDelay + 2,\r
          14,\r
          eyebrowStyle,\r
          'div',\r
          'blur-fade'\r
        )}\r
      {renderAnimatedLine(\r
        title,\r
        resolvedDelay,\r
        24,\r
        titleStyle,\r
        'h1',\r
        'mask-up'\r
      )}\r
      {accentRuleNode}\r
      {subtitle &&\r
        renderAnimatedLine(\r
          subtitle,\r
          resolvedDelay + 8,\r
          18,\r
          subtitleStyle,\r
          'p',\r
          'mask-up'\r
        )}\r
      {meta &&\r
        renderAnimatedLine(\r
          meta,\r
          resolvedDelay + 14,\r
          12,\r
          metaStyle,\r
          'div',\r
          'blur-fade'\r
        )}\r
    </div>\r
  );\r
\r
  let cardContent: React.ReactNode = mainTextColumn;\r
\r
  if (variant === 'split-hero') {\r
    const isVerticalHero = stage.isPortrait;\r
    const badgeLabel = formattedChapter ?? '§';\r
    cardContent = (\r
      <div\r
        style={{\r
          display: 'flex',\r
          flexDirection: isVerticalHero ? 'column' : 'row',\r
          alignItems: isVerticalHero\r
            ? effectiveAlign === 'center'\r
              ? 'center'\r
              : 'flex-start'\r
            : 'center',\r
          gap: Math.round((isVerticalHero ? 24 : 44) * uiScale),\r
          maxWidth: measureMaxWidth,\r
          width: '100%',\r
        }}\r
      >\r
        <SpringSlide delayFrames={resolvedDelay} fromX={-20} fromY={0} damping={200}>\r
          <div\r
            style={{\r
              minWidth: Math.round(140 * uiScale),\r
              padding: \`\${Math.round(22 * uiScale)}px \${Math.round(28 * uiScale)}px\`,\r
              borderRadius: theme.layout.radiusLg,\r
              backgroundColor: toRgba(resolvedAccent, 0.14),\r
              border: \`\${theme.layout.strokeThin}px solid \${toRgba(resolvedAccent, 0.42)}\`,\r
              display: 'flex',\r
              flexDirection: 'column',\r
              alignItems: 'center',\r
              justifyContent: 'center',\r
              gap: Math.round(6 * uiScale),\r
              flexShrink: 0,\r
            }}\r
          >\r
            <span\r
              style={{\r
                fontFamily: theme.typography.monoFamily,\r
                fontSize: Math.round(chapterSize * 0.72),\r
                fontWeight: 800,\r
                color: resolvedAccent,\r
                lineHeight: 1,\r
              }}\r
            >\r
              {badgeLabel}\r
            </span>\r
          </div>\r
        </SpringSlide>\r
        <div style={{flex: '1 1 0%', minWidth: 0}}>{mainTextColumn}</div>\r
      </div>\r
    );\r
  } else if (variant === 'glass-card') {\r
    cardContent = (\r
      <GlassSurface\r
        elevation="lg"\r
        rimLight\r
        sheen={!capabilities.reducedMotion}\r
        sheenMode="impulse"\r
        delayFrames={resolvedDelay}\r
        borderRadius={Math.round(theme.layout.radiusLg * 1.4)}\r
        padding={Math.round(44 * uiScale)}\r
        borderColor={\r
          accentColor ? toRgba(accentColor, 0.34) : undefined\r
        }\r
        style={{\r
          maxWidth: measureMaxWidth,\r
          width: 'fit-content',\r
        }}\r
      >\r
        {mainTextColumn}\r
      </GlassSurface>\r
    );\r
  }\r
\r
  const foreground = (\r
    <Fade\r
      inFrames={fadeInFrames}\r
      outFrames={resolvedOutFrames}\r
      totalFrames={resolvedTotal}\r
      delayFrames={resolvedDelay}\r
      style={{\r
        display: 'flex',\r
        flexDirection: 'column',\r
        alignItems: alignItemsVal,\r
        width: '100%',\r
        transform:\r
          opticalLiftY !== 0 ? \`translateY(\${opticalLiftY}px)\` : undefined,\r
      }}\r
    >\r
      {cardContent}\r
    </Fade>\r
  );\r
\r
  const containerStyle: React.CSSProperties = {\r
    justifyContent: 'center',\r
    alignItems: alignItemsVal,\r
    paddingTop: safeInsets.top,\r
    paddingBottom: safeInsets.bottom,\r
    paddingLeft: padLeft,\r
    paddingRight: padRight,\r
    fontFamily: theme.typography.fontFamily,\r
    boxSizing: 'border-box',\r
    ...style,\r
  };\r
\r
  const innerLayer = backdropPreset ? (\r
    <>\r
      <BackdropStage\r
        preset={backdropPreset}\r
        quietCenter={backdropQuietCenter}\r
        accentColor={accentColor}\r
        zIndex={STAGE_Z_LAYERS.backdrop}\r
      />\r
      <div\r
        style={{\r
          position: 'relative',\r
          zIndex: STAGE_Z_LAYERS.content,\r
          width: '100%',\r
          display: 'flex',\r
          flexDirection: 'column',\r
          alignItems: alignItemsVal,\r
        }}\r
      >\r
        {foreground}\r
      </div>\r
    </>\r
  ) : (\r
    foreground\r
  );\r
\r
  if (isStatic) {\r
    return (\r
      <div\r
        data-title-card-variant={variant}\r
        data-title-size={titleSize}\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          display: 'flex',\r
          flexDirection: 'column',\r
          boxSizing: 'border-box',\r
          overflow: backdropPreset ? 'hidden' : undefined,\r
          ...containerStyle,\r
        }}\r
      >\r
        {innerLayer}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <AbsoluteFill\r
      data-title-card-variant={variant}\r
      data-title-size={titleSize}\r
      style={containerStyle}\r
    >\r
      {innerLayer}\r
    </AbsoluteFill>\r
  );\r
};\r
`;export{e as default};