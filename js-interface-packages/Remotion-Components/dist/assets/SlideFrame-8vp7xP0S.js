var e=`import React from 'react';\r
import {AbsoluteFill} from 'remotion';\r
import {\r
  BackdropStage,\r
  type BackdropQuietLevel,\r
  type BackdropStagePreset,\r
  Fade,\r
  MaskedRise,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  SafeAreaBox,\r
  STAGE_Z_LAYERS,\r
  toRgba,\r
  useRenderCapabilities,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {clampLayoutValue, computeLayoutScale} from '../layoutMath';\r
\r
export type SlideContentAlign = 'center' | 'start' | 'stretch';\r
\r
export interface SlideFrameProps extends MotionTimingProps {\r
  /** Small uppercase section kicker displayed above the slide title. */\r
  kicker?: React.ReactNode;\r
  /** Primary slide header title. */\r
  title?: React.ReactNode;\r
  /** Short subtitle displayed beneath the slide title. */\r
  subtitle?: React.ReactNode;\r
  /** Step indicator badge rendered at the start of the header (e.g. \`1\` or \`'02'\`). */\r
  step?: string | number;\r
  /** 1-based current slide index for counter badge and progress bar. */\r
  slideNumber?: number;\r
  /** Total slides count used with \`slideNumber\`. */\r
  totalSlides?: number;\r
  /** Displays slide completion progress bar along the bottom (defaults to \`true\` when \`slideNumber\` & \`totalSlides\` are provided). */\r
  showProgressBar?: boolean;\r
  /** Custom slot rendered at the right side of the header strip. */\r
  headerRight?: React.ReactNode;\r
  /** Custom metadata rendered at bottom-left above progress bar. */\r
  footerLeft?: React.ReactNode;\r
  /** Custom metadata rendered at bottom-right above progress bar. */\r
  footerRight?: React.ReactNode;\r
  /** Optional BackdropStage preset layered beneath the slide content. */\r
  backdropPreset?: BackdropStagePreset;\r
  /** Central quiet-zone contrast protection for \`backdropPreset\` (default \`'subtle'\`). */\r
  backdropQuietCenter?: BackdropQuietLevel;\r
  /** Vertical & horizontal alignment of the main body slot (default \`'stretch'\`). */\r
  contentAlign?: SlideContentAlign;\r
  /** Gap between header, body, and footer zones in pixels. */\r
  gap?: number;\r
  /** Extra inner padding in pixels added inside \`SafeAreaBox\`. */\r
  padding?: number;\r
  /** Accent color override for step badge, kicker, and progress bar. */\r
  accentColor?: string;\r
  /** Respects active StageContext safeInsets inside SafeAreaBox (default \`true\`). */\r
  respectSafeArea?: boolean;\r
  /** Animates header entry with Fade + MaskedRise (default \`true\`). */\r
  animateHeader?: boolean;\r
  children: React.ReactNode;\r
  style?: React.CSSProperties;\r
}\r
\r
export const SlideFrame: React.FC<SlideFrameProps> = ({\r
  kicker,\r
  title,\r
  subtitle,\r
  step,\r
  slideNumber,\r
  totalSlides,\r
  showProgressBar,\r
  headerRight,\r
  footerLeft,\r
  footerRight,\r
  backdropPreset,\r
  backdropQuietCenter = 'subtle',\r
  contentAlign = 'stretch',\r
  gap,\r
  padding,\r
  accentColor,\r
  respectSafeArea = true,\r
  animateHeader = true,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  children,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const {fps, isStatic} = useSafeVideoConfig();\r
  const stage = useStageContext();\r
\r
  const {typeScale, uiScale} = computeLayoutScale({\r
    width: stage.width,\r
    height: stage.height,\r
    orientation: stage.orientation,\r
  });\r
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
    fallbackFrames: 18,\r
  });\r
\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const resolvedPad =\r
    padding ?? Math.round((stage.isPortrait ? 32 : 48) * uiScale);\r
  const resolvedGap =\r
    gap ?? Math.round((stage.isPortrait ? 20 : 28) * uiScale);\r
\r
  const hasValidSlides =\r
    typeof slideNumber === 'number' &&\r
    typeof totalSlides === 'number' &&\r
    totalSlides > 0;\r
  const shouldShowProgress = showProgressBar ?? hasValidSlides;\r
  const progressRatio = hasValidSlides\r
    ? clampLayoutValue(slideNumber / totalSlides, 0, 1)\r
    : 0;\r
\r
  const headingSize = Math.round(theme.typography.headingSize * typeScale * 0.86);\r
  const subtitleSize = Math.max(\r
    18,\r
    Math.round(theme.typography.bodySize * typeScale * 0.92)\r
  );\r
  const kickerSize = Math.max(\r
    14,\r
    Math.round(theme.typography.captionSize * uiScale * 0.95)\r
  );\r
  const captionSize = Math.max(\r
    14,\r
    Math.round(theme.typography.captionSize * uiScale)\r
  );\r
  const badgeSize = Math.round(52 * uiScale);\r
\r
  const formattedStep =\r
    step !== undefined\r
      ? typeof step === 'number' && step < 10\r
        ? \`0\${step}\`\r
        : String(step)\r
      : undefined;\r
\r
  const slideCounterText = hasValidSlides\r
    ? \`\${String(slideNumber).padStart(2, '0')} / \${String(totalSlides).padStart(2, '0')}\`\r
    : undefined;\r
\r
  const hasHeader = Boolean(\r
    kicker || title || subtitle || formattedStep || headerRight || slideCounterText\r
  );\r
  const hasFooter = Boolean(footerLeft || footerRight || shouldShowProgress);\r
\r
  const headerInner = hasHeader ? (\r
    <div\r
      data-slide-header="true"\r
      style={{\r
        width: '100%',\r
        flexShrink: 0,\r
        display: 'flex',\r
        flexDirection: stage.isPortrait ? 'column' : 'row',\r
        alignItems: stage.isPortrait ? 'flex-start' : 'center',\r
        justifyContent: 'space-between',\r
        gap: Math.round(16 * uiScale),\r
        paddingBottom: Math.round(16 * uiScale),\r
        borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
      }}\r
    >\r
      <div\r
        style={{\r
          display: 'flex',\r
          alignItems: 'center',\r
          gap: Math.round(18 * uiScale),\r
          minWidth: 0,\r
          flex: '1 1 auto',\r
        }}\r
      >\r
        {formattedStep && (\r
          <div\r
            data-slide-step={formattedStep}\r
            style={{\r
              minWidth: badgeSize,\r
              height: badgeSize,\r
              padding: \`0 \${Math.round(12 * uiScale)}px\`,\r
              borderRadius: theme.layout.radiusMd,\r
              backgroundColor: toRgba(resolvedAccent, 0.16),\r
              border: \`\${Math.max(1.5, theme.layout.strokeThin)}px solid \${toRgba(resolvedAccent, 0.52)}\`,\r
              color: resolvedAccent,\r
              fontFamily: theme.typography.monoFamily,\r
              fontSize: Math.round(badgeSize * 0.44),\r
              fontWeight: 800,\r
              display: 'flex',\r
              alignItems: 'center',\r
              justifyContent: 'center',\r
              flexShrink: 0,\r
              boxSizing: 'border-box',\r
            }}\r
          >\r
            {formattedStep}\r
          </div>\r
        )}\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'column',\r
            gap: Math.round(4 * uiScale),\r
            minWidth: 0,\r
          }}\r
        >\r
          {kicker && (\r
            <div\r
              style={{\r
                fontSize: kickerSize,\r
                fontWeight: 700,\r
                letterSpacing: '0.13em',\r
                textTransform: 'uppercase',\r
                color: resolvedAccent,\r
                lineHeight: 1.2,\r
              }}\r
            >\r
              {kicker}\r
            </div>\r
          )}\r
          {title && (\r
            <h2\r
              style={{\r
                margin: 0,\r
                fontSize: headingSize,\r
                fontWeight: 700,\r
                letterSpacing: '-0.02em',\r
                color: theme.colors.textPrimary,\r
                lineHeight: 1.18,\r
              }}\r
            >\r
              {title}\r
            </h2>\r
          )}\r
          {subtitle && (\r
            <p\r
              style={{\r
                margin: 0,\r
                fontSize: subtitleSize,\r
                fontWeight: 500,\r
                color: theme.colors.textSecondary,\r
                lineHeight: 1.35,\r
              }}\r
            >\r
              {subtitle}\r
            </p>\r
          )}\r
        </div>\r
      </div>\r
\r
      {(headerRight || slideCounterText) && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            alignItems: 'center',\r
            gap: Math.round(12 * uiScale),\r
            flexShrink: 0,\r
          }}\r
        >\r
          {headerRight}\r
          {slideCounterText && (\r
            <div\r
              data-slide-counter={slideCounterText}\r
              style={{\r
                fontFamily: theme.typography.monoFamily,\r
                fontSize: captionSize,\r
                fontWeight: 700,\r
                padding: \`\${Math.round(6 * uiScale)}px \${Math.round(14 * uiScale)}px\`,\r
                borderRadius: theme.layout.radiusSm,\r
                backgroundColor: theme.colors.surfaceElevated,\r
                border: \`1px solid \${theme.colors.border}\`,\r
                color: theme.colors.textSecondary,\r
                whiteSpace: 'nowrap',\r
              }}\r
            >\r
              {slideCounterText}\r
            </div>\r
          )}\r
        </div>\r
      )}\r
    </div>\r
  ) : null;\r
\r
  const headerNode =\r
    headerInner && animateHeader && !capabilities.reducedMotion ? (\r
      <Fade delayFrames={resolvedDelay} inFrames={Math.max(10, resolvedDuration - 4)}>\r
        <MaskedRise\r
          delayFrames={resolvedDelay}\r
          durationFrames={resolvedDuration}\r
          distancePct={32}\r
          overflowPadding="0.14em"\r
        >\r
          {headerInner}\r
        </MaskedRise>\r
      </Fade>\r
    ) : (\r
      headerInner\r
    );\r
\r
  const footerNode = hasFooter ? (\r
    <div\r
      data-slide-footer="true"\r
      style={{\r
        width: '100%',\r
        flexShrink: 0,\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: Math.round(10 * uiScale),\r
      }}\r
    >\r
      {(footerLeft || footerRight) && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            gap: Math.round(16 * uiScale),\r
            fontSize: captionSize,\r
            color: theme.colors.textMuted,\r
          }}\r
        >\r
          <div style={{minWidth: 0}}>{footerLeft}</div>\r
          <div style={{flexShrink: 0}}>{footerRight}</div>\r
        </div>\r
      )}\r
      {shouldShowProgress && (\r
        <div\r
          data-slide-progress={progressRatio.toFixed(4)}\r
          style={{\r
            width: '100%',\r
            height: Math.max(4, Math.round(5 * uiScale)),\r
            borderRadius: 999,\r
            backgroundColor: theme.colors.borderSubtle,\r
            overflow: 'hidden',\r
          }}\r
        >\r
          <div\r
            data-slide-progress-fill="true"\r
            style={{\r
              width: \`\${(progressRatio * 100).toFixed(2)}%\`,\r
              height: '100%',\r
              borderRadius: 999,\r
              background: \`linear-gradient(90deg, \${resolvedAccent}, \${toRgba(resolvedAccent, 0.72)})\`,\r
            }}\r
          />\r
        </div>\r
      )}\r
    </div>\r
  ) : null;\r
\r
  const frameBody = (\r
    <>\r
      {backdropPreset && (\r
        <BackdropStage\r
          preset={backdropPreset}\r
          quietCenter={backdropQuietCenter}\r
          accentColor={accentColor}\r
          zIndex={STAGE_Z_LAYERS.backdrop}\r
        />\r
      )}\r
      <SafeAreaBox\r
        safeArea={respectSafeArea ? undefined : 'none'}\r
        extraPadding={resolvedPad}\r
        align="stretch"\r
        justify="space-between"\r
      >\r
        <div\r
          data-slide-frame="true"\r
          style={{\r
            width: '100%',\r
            height: '100%',\r
            display: 'flex',\r
            flexDirection: 'column',\r
            gap: resolvedGap,\r
            fontFamily: theme.typography.fontFamily,\r
            boxSizing: 'border-box',\r
            ...style,\r
          }}\r
        >\r
          {headerNode}\r
          <div\r
            data-slide-body="true"\r
            style={{\r
              flex: '1 1 0%',\r
              minHeight: 0,\r
              minWidth: 0,\r
              width: '100%',\r
              display: 'flex',\r
              flexDirection: 'column',\r
              justifyContent:\r
                contentAlign === 'start' ? 'flex-start' : 'center',\r
              alignItems:\r
                contentAlign === 'stretch'\r
                  ? 'stretch'\r
                  : contentAlign === 'start'\r
                    ? 'flex-start'\r
                    : 'center',\r
            }}\r
          >\r
            {children}\r
          </div>\r
          {footerNode}\r
        </div>\r
      </SafeAreaBox>\r
    </>\r
  );\r
\r
  if (isStatic) {\r
    return (\r
      <div\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          overflow: backdropPreset ? 'hidden' : undefined,\r
          boxSizing: 'border-box',\r
        }}\r
      >\r
        {frameBody}\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <AbsoluteFill style={{overflow: backdropPreset ? 'hidden' : undefined}}>\r
      {frameBody}\r
    </AbsoluteFill>\r
  );\r
};\r
`;export{e as default};