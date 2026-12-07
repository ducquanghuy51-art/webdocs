var e=`import React from 'react';\r
import {\r
  GlassSurface,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  ScalePop,\r
  STAGE_Z_LAYERS,\r
  toRgba,\r
  useRenderCapabilities,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {clampLayoutValue, computeLayoutScale} from '../layoutMath';\r
\r
export type FocusInsetMode = 'marginalia' | 'pip';\r
export type FocusPipCorner =\r
  | 'top-left'\r
  | 'top-right'\r
  | 'bottom-left'\r
  | 'bottom-right';\r
export type FocusMarginaliaSide = 'left' | 'right';\r
export type FocusInsetSurface = 'glass' | 'card' | 'subtle';\r
\r
export interface FocusInsetFrameProps extends MotionTimingProps {\r
  /** Primary focal stage content (graph, simulation, diagram, code editor). */\r
  primary: React.ReactNode;\r
  /** Secondary reference rail or floating Picture-in-Picture inset content. */\r
  inset: React.ReactNode;\r
  /** Layout mode: \`'marginalia'\` (Tufte ~70/30 rail) or \`'pip'\` (100% stage + corner overlay). */\r
  mode?: FocusInsetMode;\r
  /** Side placement for the marginalia rail in \`'marginalia'\` mode (default \`'right'\`). */\r
  marginaliaSide?: FocusMarginaliaSide;\r
  /** Width fraction (\`0.22..0.42\`) allocated to the marginalia rail on landscape stages (default \`0.30\`). */\r
  marginaliaRatio?: number;\r
  /** Corner anchor for the floating inset card in \`'pip'\` mode (default \`'bottom-right'\`). */\r
  pipCorner?: FocusPipCorner;\r
  /** Width percentage (\`18..65\`) of the floating PiP card (defaults to \`30\` landscape, \`36\` square, \`46\` portrait). */\r
  pipWidthPct?: number;\r
  /** Additional margin in pixels from \`StageContext.safeInsets\` in \`'pip'\` mode (default \`28\`). */\r
  pipMarginPx?: number;\r
  /** Visual container surface for the inset slot (defaults to \`'glass'\` in \`'pip'\`, \`'card'\` in \`'marginalia'\`). */\r
  insetSurface?: FocusInsetSurface;\r
  /** Optional small header title rendered inside the inset panel. */\r
  insetTitle?: React.ReactNode;\r
  /** Optional header strip placed above the frame. */\r
  header?: React.ReactNode;\r
  /** Gap in pixels in \`'marginalia'\` mode. */\r
  gap?: number;\r
  /** Outer padding in pixels in \`'marginalia'\` mode. */\r
  padding?: number;\r
  /** Animates the inset card appearance (default \`true\`). */\r
  animateInset?: boolean;\r
  /** Respects \`StageContext.safeInsets\` (default \`true\`). */\r
  respectSafeArea?: boolean;\r
  /** Accent tint for borders and inset header. */\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const FocusInsetFrame: React.FC<FocusInsetFrameProps> = ({\r
  primary,\r
  inset,\r
  mode = 'marginalia',\r
  marginaliaSide = 'right',\r
  marginaliaRatio = 0.3,\r
  pipCorner = 'bottom-right',\r
  pipWidthPct,\r
  pipMarginPx = 28,\r
  insetSurface,\r
  insetTitle,\r
  header,\r
  gap,\r
  padding = 0,\r
  animateInset = true,\r
  respectSafeArea = true,\r
  accentColor,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const {fps} = useSafeVideoConfig();\r
  const stage = useStageContext();\r
\r
  const {uiScale} = computeLayoutScale({\r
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
  const resolvedSurface: FocusInsetSurface =\r
    insetSurface ?? (mode === 'pip' ? 'glass' : 'card');\r
  const safeInsets = respectSafeArea\r
    ? stage.safeInsets\r
    : {top: 0, right: 0, bottom: 0, left: 0};\r
\r
  const insetPad = Math.round(\r
    theme.layout.panelPadding * (stage.isPortrait ? 0.8 : 0.9)\r
  );\r
  const insetTitleSize = Math.max(\r
    14,\r
    Math.round(theme.typography.captionSize * uiScale * 0.95)\r
  );\r
  const isAcademicInkTheme =\r
    theme.mode === 'light' && theme.layout.radiusLg <= 10;\r
\r
  const renderInsetInner = (): React.ReactNode => {\r
    const innerContent = (\r
      <div\r
        style={{\r
          width: '100%',\r
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,\r
          display: 'flex',\r
          flexDirection: 'column',\r
          gap: Math.round(12 * uiScale),\r
          boxSizing: 'border-box',\r
        }}\r
      >\r
        {insetTitle && (\r
          <div\r
            data-focus-inset-title="true"\r
            style={{\r
              fontSize: insetTitleSize,\r
              fontWeight: 700,\r
              letterSpacing: '0.09em',\r
              textTransform: 'uppercase',\r
              color: resolvedAccent,\r
              paddingBottom: Math.round(8 * uiScale),\r
              borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
              flexShrink: 0,\r
            }}\r
          >\r
            {insetTitle}\r
          </div>\r
        )}\r
        <div\r
          style={{\r
            flex: mode === 'marginalia' && !stage.isPortrait ? '1 1 0%' : undefined,\r
            minHeight: 0,\r
            display: 'flex',\r
            flexDirection: 'column',\r
            justifyContent: 'center',\r
          }}\r
        >\r
          {inset}\r
        </div>\r
      </div>\r
    );\r
\r
    if (resolvedSurface === 'glass') {\r
      return (\r
        <GlassSurface\r
          elevation={mode === 'pip' ? 'floating' : 'md'}\r
          rimLight\r
          sheen={mode === 'pip' && !capabilities.reducedMotion}\r
          sheenMode="impulse"\r
          delayFrames={resolvedDelay + 6}\r
          borderRadius={theme.layout.radiusLg}\r
          padding={insetPad}\r
          borderColor={accentColor ? toRgba(accentColor, 0.34) : undefined}\r
          style={{\r
            width: '100%',\r
            height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,\r
            boxSizing: 'border-box',\r
          }}\r
        >\r
          {innerContent}\r
        </GlassSurface>\r
      );\r
    }\r
\r
    const isCard = resolvedSurface === 'card';\r
    return (\r
      <div\r
        style={{\r
          width: '100%',\r
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,\r
          borderRadius: theme.layout.radiusLg,\r
          backgroundColor: isCard\r
            ? theme.colors.surface\r
            : theme.colors.surfaceElevated,\r
          border: \`1px solid \${isCard ? theme.colors.border : theme.colors.borderSubtle}\`,\r
          boxShadow:\r
            isCard && !isAcademicInkTheme\r
              ? theme.effects.elevationShadows[mode === 'pip' ? 'lg' : 'sm']\r
              : undefined,\r
          padding: insetPad,\r
          boxSizing: 'border-box',\r
          display: 'flex',\r
          flexDirection: 'column',\r
        }}\r
      >\r
        {innerContent}\r
      </div>\r
    );\r
  };\r
\r
  const animatedInset =\r
    animateInset && !capabilities.reducedMotion ? (\r
      <ScalePop\r
        delayFrames={resolvedDelay + 6}\r
        durationFrames={resolvedDuration}\r
        fromScale={0.93}\r
        fromOpacity={0}\r
        springPreset="snappy"\r
        style={{\r
          width: '100%',\r
          height: mode === 'marginalia' && !stage.isPortrait ? '100%' : undefined,\r
          display: 'flex',\r
        }}\r
      >\r
        {renderInsetInner()}\r
      </ScalePop>\r
    ) : (\r
      renderInsetInner()\r
    );\r
\r
  if (mode === 'pip') {\r
    const defaultPct =\r
      stage.orientation === 'portrait'\r
        ? 46\r
        : stage.orientation === 'square'\r
          ? 36\r
          : 30;\r
    const effectivePipPct = clampLayoutValue(\r
      pipWidthPct ?? defaultPct,\r
      18,\r
      65\r
    );\r
    const scaledMargin = Math.round(pipMarginPx * uiScale);\r
\r
    const isTop = pipCorner === 'top-left' || pipCorner === 'top-right';\r
    const isLeft = pipCorner === 'top-left' || pipCorner === 'bottom-left';\r
\r
    const topOffset = isTop ? safeInsets.top + scaledMargin : undefined;\r
    const bottomOffset = !isTop ? safeInsets.bottom + scaledMargin : undefined;\r
    const leftOffset = isLeft ? safeInsets.left + scaledMargin : undefined;\r
    const rightOffset = !isLeft ? safeInsets.right + scaledMargin : undefined;\r
    const maxPipWidthPx = Math.max(\r
      180,\r
      stage.width - safeInsets.left - safeInsets.right - scaledMargin * 2\r
    );\r
\r
    return (\r
      <div\r
        data-focus-frame="true"\r
        data-focus-mode="pip"\r
        data-focus-pip-corner={pipCorner}\r
        data-focus-inset-surface={resolvedSurface}\r
        style={{\r
          position: 'relative',\r
          width: '100%',\r
          height: '100%',\r
          display: 'flex',\r
          flexDirection: 'column',\r
          fontFamily: theme.typography.fontFamily,\r
          boxSizing: 'border-box',\r
          ...style,\r
        }}\r
      >\r
        {header && (\r
          <div\r
            data-focus-header="true"\r
            style={{\r
              position: 'relative',\r
              zIndex: STAGE_Z_LAYERS.hud,\r
              paddingTop: safeInsets.top + Math.round(16 * uiScale),\r
              paddingRight: safeInsets.right + Math.round(24 * uiScale),\r
              paddingLeft: safeInsets.left + Math.round(24 * uiScale),\r
              flexShrink: 0,\r
            }}\r
          >\r
            {header}\r
          </div>\r
        )}\r
\r
        <div\r
          data-focus-primary="true"\r
          style={{\r
            position: 'relative',\r
            flex: '1 1 0%',\r
            minHeight: 0,\r
            width: '100%',\r
            height: '100%',\r
            display: 'flex',\r
            alignItems: 'center',\r
            justifyContent: 'center',\r
          }}\r
        >\r
          {primary}\r
        </div>\r
\r
        <div\r
          data-focus-pip="true"\r
          data-focus-pip-top={topOffset !== undefined ? String(topOffset) : undefined}\r
          data-focus-pip-bottom={bottomOffset !== undefined ? String(bottomOffset) : undefined}\r
          data-focus-pip-left={leftOffset !== undefined ? String(leftOffset) : undefined}\r
          data-focus-pip-right={rightOffset !== undefined ? String(rightOffset) : undefined}\r
          style={{\r
            position: 'absolute',\r
            zIndex: STAGE_Z_LAYERS.hud,\r
            top: topOffset,\r
            bottom: bottomOffset,\r
            left: leftOffset,\r
            right: rightOffset,\r
            width: \`\${effectivePipPct.toFixed(1)}%\`,\r
            maxWidth: maxPipWidthPx,\r
            boxSizing: 'border-box',\r
          }}\r
        >\r
          {animatedInset}\r
        </div>\r
      </div>\r
    );\r
  }\r
\r
  // 'marginalia' mode (Tufte / MIT 70/30 rail, reflows to stacked on portrait)\r
  const isStacked = stage.orientation === 'portrait';\r
  const clampedRatio = clampLayoutValue(\r
    stage.orientation === 'square'\r
      ? Math.max(0.32, marginaliaRatio)\r
      : marginaliaRatio,\r
    0.22,\r
    0.42\r
  );\r
  const resolvedGap = gap ?? Math.round((isStacked ? 20 : 28) * uiScale);\r
\r
  const primaryPane = (\r
    <div\r
      key="primary"\r
      data-focus-primary="true"\r
      style={{\r
        flex: isStacked ? '0 0 auto' : 1 - clampedRatio,\r
        minWidth: 0,\r
        minHeight: 0,\r
        width: isStacked ? '100%' : undefined,\r
        display: 'flex',\r
        flexDirection: 'column',\r
        justifyContent: 'center',\r
      }}\r
    >\r
      {primary}\r
    </div>\r
  );\r
\r
  const dividerHairline = (\r
    <div\r
      key="rail-divider"\r
      aria-hidden="true"\r
      data-focus-marginalia-divider="true"\r
      style={\r
        isStacked\r
          ? {\r
              height: 1,\r
              width: '100%',\r
              backgroundColor: theme.colors.borderSubtle,\r
              flexShrink: 0,\r
            }\r
          : {\r
              width: 1,\r
              alignSelf: 'stretch',\r
              backgroundColor: theme.colors.borderSubtle,\r
              flexShrink: 0,\r
            }\r
      }\r
    />\r
  );\r
\r
  const insetPane = (\r
    <div\r
      key="inset"\r
      data-focus-marginalia="true"\r
      data-focus-inset-surface={resolvedSurface}\r
      style={{\r
        flex: isStacked ? '0 0 auto' : clampedRatio,\r
        minWidth: 0,\r
        minHeight: 0,\r
        width: isStacked ? '100%' : undefined,\r
        display: 'flex',\r
        flexDirection: 'column',\r
        justifyContent: 'center',\r
      }}\r
    >\r
      {animatedInset}\r
    </div>\r
  );\r
\r
  const orderedPanes =\r
    !isStacked && marginaliaSide === 'left'\r
      ? [insetPane, dividerHairline, primaryPane]\r
      : [primaryPane, dividerHairline, insetPane];\r
\r
  return (\r
    <div\r
      data-focus-frame="true"\r
      data-focus-mode="marginalia"\r
      data-focus-direction={isStacked ? 'column' : 'row'}\r
      data-focus-marginalia-side={marginaliaSide}\r
      style={{\r
        position: 'relative',\r
        width: '100%',\r
        height: '100%',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: Math.round(resolvedGap * 0.75),\r
        paddingTop: padding + safeInsets.top,\r
        paddingRight: padding + safeInsets.right,\r
        paddingBottom: padding + safeInsets.bottom,\r
        paddingLeft: padding + safeInsets.left,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        ...style,\r
      }}\r
    >\r
      {header && (\r
        <div data-focus-header="true" style={{width: '100%', flexShrink: 0}}>\r
          {header}\r
        </div>\r
      )}\r
      <div\r
        style={{\r
          flex: '1 1 0%',\r
          minHeight: 0,\r
          minWidth: 0,\r
          width: '100%',\r
          display: 'flex',\r
          flexDirection: isStacked ? 'column' : 'row',\r
          alignItems: isStacked ? 'stretch' : 'stretch',\r
          justifyContent: 'center',\r
          gap: Math.round(resolvedGap * 0.65),\r
        }}\r
      >\r
        {orderedPanes}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};