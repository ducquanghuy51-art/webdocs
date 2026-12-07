var e=`import React from 'react';\r
import {\r
  Fade,\r
  GlassSurface,\r
  MaskedRise,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  ScalePop,\r
  toRgba,\r
  useRenderCapabilities,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {clampLayoutValue, computeLayoutScale} from '../layoutMath';\r
\r
export type ComparisonTone =\r
  | 'neutral'\r
  | 'accent'\r
  | 'positive'\r
  | 'negative'\r
  | 'warning';\r
\r
export type ComparisonConnector = 'vs' | 'arrow' | 'neq' | 'line' | 'none';\r
export type ComparisonSurface = 'card' | 'glass' | 'subtle';\r
\r
export interface ComparisonColumn {\r
  id: string;\r
  title: React.ReactNode;\r
  badge?: React.ReactNode;\r
  tone?: ComparisonTone;\r
  accentColor?: string;\r
  content: React.ReactNode;\r
  summary?: React.ReactNode;\r
}\r
\r
export interface ComparisonFrameProps extends MotionTimingProps {\r
  /** 2 or 3 parallel columns to compare (e.g. Before/After or Method A vs B). */\r
  columns: ComparisonColumn[];\r
  /** Optional shared header strip above the columns. */\r
  header?: React.ReactNode;\r
  /** Optional shared footer strip below the columns. */\r
  footer?: React.ReactNode;\r
  /** Connector motif placed between adjacent columns (default \`'vs'\`). */\r
  connector?: ComparisonConnector;\r
  /** Card surface style for comparison columns (default \`'card'\`). */\r
  surface?: ComparisonSurface;\r
  /** Space between columns in pixels. */\r
  gap?: number;\r
  /** Outer padding in pixels. */\r
  padding?: number;\r
  /** Animates columns and connector badge sequentially (default \`true\`). */\r
  animateColumns?: boolean;\r
  /** Delay step between adjacent columns in frames (default \`8\`). */\r
  staggerFrames?: number;\r
  /** Adds \`StageContext.safeInsets\` padding around the frame (default \`false\`). */\r
  respectSafeArea?: boolean;\r
  /** Default accent color override when column tone is \`'accent'\`. */\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const ComparisonFrame: React.FC<ComparisonFrameProps> = ({\r
  columns,\r
  header,\r
  footer,\r
  connector = 'vs',\r
  surface = 'card',\r
  gap,\r
  padding = 0,\r
  animateColumns = true,\r
  staggerFrames = 8,\r
  respectSafeArea,\r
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
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== 'none';\r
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
  const isHorizontal =\r
    stage.orientation === 'landscape' ||\r
    (stage.orientation === 'square' && columns.length <= 2);\r
\r
  const resolvedGap = gap ?? Math.round((isHorizontal ? 28 : 20) * uiScale);\r
  const cardPad = Math.round(theme.layout.panelPadding * (isHorizontal ? 1 : 0.85));\r
  const titleSize = Math.max(22, Math.round(theme.typography.subtitleSize * typeScale * 0.78));\r
  const badgeSize = Math.max(13, Math.round(theme.typography.captionSize * uiScale * 0.88));\r
  const summarySize = Math.max(15, Math.round(theme.typography.captionSize * uiScale * 0.96));\r
\r
  const safeInsets = effectiveRespectSafeArea\r
    ? stage.safeInsets\r
    : {top: 0, right: 0, bottom: 0, left: 0};\r
  const isAcademicInkTheme = theme.mode === 'light' && theme.layout.radiusLg <= 10;\r
\r
  const resolveToneColor = (\r
    tone: ComparisonTone = 'neutral',\r
    colAccent?: string\r
  ): string => {\r
    if (colAccent) return colAccent;\r
    switch (tone) {\r
      case 'positive':\r
        return theme.colors.success;\r
      case 'negative':\r
        return theme.colors.danger;\r
      case 'warning':\r
        return theme.colors.warning;\r
      case 'accent':\r
        return accentColor ?? theme.colors.accent;\r
      case 'neutral':\r
      default:\r
        return theme.colors.textSecondary;\r
    }\r
  };\r
\r
  const getConnectorSymbol = (): string | null => {\r
    if (connector === 'vs') return 'VS';\r
    if (connector === 'arrow') return isHorizontal ? '→' : '↓';\r
    if (connector === 'neq') return '≠';\r
    return null;\r
  };\r
\r
  const connectorSymbol = getConnectorSymbol();\r
\r
  const renderConnector = (idx: number): React.ReactNode => {\r
    if (connector === 'none') return null;\r
\r
    const connectorSize = Math.round(48 * clampLayoutValue(uiScale, 0.72, 1.15));\r
    const badgeDelay = resolvedDelay + idx * staggerFrames + Math.round(staggerFrames * 0.5);\r
    const pillAccent = accentColor ?? theme.colors.accent;\r
\r
    const axisLineStyle: React.CSSProperties = isHorizontal\r
      ? {\r
          width: 1,\r
          flex: '1 1 0%',\r
          minHeight: 16,\r
          background: \`linear-gradient(180deg, transparent, \${theme.colors.border}, transparent)\`,\r
        }\r
      : {\r
          height: 1,\r
          flex: '1 1 0%',\r
          minWidth: 16,\r
          background: \`linear-gradient(90deg, transparent, \${theme.colors.border}, transparent)\`,\r
        };\r
\r
    const innerBadge = connectorSymbol ? (\r
      <div\r
        data-comparison-connector-symbol={connectorSymbol}\r
        style={{\r
          minWidth: connectorSize,\r
          height: connectorSize,\r
          padding: \`0 \${Math.round(10 * uiScale)}px\`,\r
          borderRadius: 999,\r
          backgroundColor: theme.colors.surfaceElevated,\r
          border: \`\${Math.max(1.5, theme.layout.strokeThin)}px solid \${toRgba(pillAccent, 0.56)}\`,\r
          boxShadow: !isAcademicInkTheme ? theme.effects.elevationShadows.sm : undefined,\r
          color: pillAccent,\r
          fontFamily: theme.typography.monoFamily,\r
          fontSize: Math.max(16, Math.round(connectorSize * 0.38)),\r
          fontWeight: 800,\r
          display: 'flex',\r
          alignItems: 'center',\r
          justifyContent: 'center',\r
          flexShrink: 0,\r
          boxSizing: 'border-box',\r
        }}\r
      >\r
        {connectorSymbol}\r
      </div>\r
    ) : null;\r
\r
    return (\r
      <div\r
        key={\`connector-\${idx}\`}\r
        aria-hidden="true"\r
        data-comparison-connector={connector}\r
        data-comparison-connector-orientation={isHorizontal ? 'horizontal' : 'vertical'}\r
        style={{\r
          display: 'flex',\r
          flexDirection: isHorizontal ? 'column' : 'row',\r
          alignItems: 'center',\r
          justifyContent: 'center',\r
          gap: Math.round(10 * uiScale),\r
          flexShrink: 0,\r
          alignSelf: 'stretch',\r
        }}\r
      >\r
        <div style={axisLineStyle} />\r
        {innerBadge &&\r
          (animateColumns && !capabilities.reducedMotion ? (\r
            <ScalePop\r
              delayFrames={badgeDelay}\r
              durationFrames={14}\r
              fromScale={0.72}\r
              fromOpacity={0}\r
              springPreset="snappy"\r
            >\r
              {innerBadge}\r
            </ScalePop>\r
          ) : (\r
            innerBadge\r
          ))}\r
        <div style={axisLineStyle} />\r
      </div>\r
    );\r
  };\r
\r
  return (\r
    <div\r
      data-comparison-frame="true"\r
      data-comparison-direction={isHorizontal ? 'row' : 'column'}\r
      data-comparison-count={columns.length}\r
      style={{\r
        position: 'relative',\r
        width: '100%',\r
        height: '100%',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: Math.round(resolvedGap * 0.8),\r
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
        <div data-comparison-header="true" style={{width: '100%', flexShrink: 0}}>\r
          {header}\r
        </div>\r
      )}\r
\r
      <div\r
        style={{\r
          flex: '1 1 0%',\r
          minHeight: 0,\r
          minWidth: 0,\r
          width: '100%',\r
          display: 'flex',\r
          flexDirection: isHorizontal ? 'row' : 'column',\r
          alignItems: isHorizontal ? 'stretch' : 'stretch',\r
          justifyContent: 'center',\r
          gap: connector === 'none' ? resolvedGap : Math.round(resolvedGap * 0.55),\r
        }}\r
      >\r
        {columns.map((col, idx) => {\r
          const tone = col.tone ?? 'neutral';\r
          const toneColor = resolveToneColor(tone, col.accentColor);\r
          const colDelay = resolvedDelay + idx * staggerFrames;\r
          const borderAccent =\r
            tone === 'neutral' && !col.accentColor\r
              ? theme.colors.border\r
              : toRgba(toneColor, 0.44);\r
\r
          const colBody = (\r
            <div\r
              style={{\r
                width: '100%',\r
                height: '100%',\r
                display: 'flex',\r
                flexDirection: 'column',\r
                justifyContent: 'space-between',\r
                gap: Math.round(16 * uiScale),\r
                minHeight: 0,\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              <div\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'column',\r
                  gap: Math.round(8 * uiScale),\r
                  paddingBottom: Math.round(12 * uiScale),\r
                  borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
                  flexShrink: 0,\r
                }}\r
              >\r
                {col.badge && (\r
                  <div\r
                    style={{\r
                      alignSelf: 'flex-start',\r
                      padding: \`\${Math.round(4 * uiScale)}px \${Math.round(10 * uiScale)}px\`,\r
                      borderRadius: theme.layout.radiusSm,\r
                      backgroundColor: toRgba(toneColor, 0.14),\r
                      border: \`1px solid \${toRgba(toneColor, 0.42)}\`,\r
                      color: toneColor,\r
                      fontSize: badgeSize,\r
                      fontWeight: 700,\r
                      letterSpacing: '0.06em',\r
                      textTransform: 'uppercase',\r
                    }}\r
                  >\r
                    {col.badge}\r
                  </div>\r
                )}\r
                <div\r
                  style={{\r
                    fontSize: titleSize,\r
                    fontWeight: 700,\r
                    color: theme.colors.textPrimary,\r
                    lineHeight: 1.22,\r
                  }}\r
                >\r
                  {col.title}\r
                </div>\r
              </div>\r
\r
              <div\r
                style={{\r
                  flex: '1 1 0%',\r
                  minHeight: 0,\r
                  display: 'flex',\r
                  flexDirection: 'column',\r
                  justifyContent: 'center',\r
                }}\r
              >\r
                {col.content}\r
              </div>\r
\r
              {col.summary && (\r
                <div\r
                  style={{\r
                    flexShrink: 0,\r
                    paddingTop: Math.round(10 * uiScale),\r
                    borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
                    fontSize: summarySize,\r
                    fontWeight: 600,\r
                    color: tone === 'neutral' ? theme.colors.textSecondary : toneColor,\r
                    lineHeight: 1.35,\r
                  }}\r
                >\r
                  {col.summary}\r
                </div>\r
              )}\r
            </div>\r
          );\r
\r
          const surfaceCard =\r
            surface === 'glass' ? (\r
              <GlassSurface\r
                elevation="md"\r
                rimLight\r
                borderRadius={theme.layout.radiusLg}\r
                padding={cardPad}\r
                borderColor={borderAccent}\r
                style={{\r
                  width: '100%',\r
                  height: '100%',\r
                  boxSizing: 'border-box',\r
                  borderTop: \`\${Math.max(3, Math.round(theme.layout.strokeBold))}px solid \${toneColor}\`,\r
                }}\r
              >\r
                {colBody}\r
              </GlassSurface>\r
            ) : (\r
              <div\r
                style={{\r
                  width: '100%',\r
                  height: '100%',\r
                  borderRadius: theme.layout.radiusLg,\r
                  backgroundColor:\r
                    surface === 'subtle'\r
                      ? theme.colors.surfaceElevated\r
                      : theme.colors.surface,\r
                  border: \`1px solid \${borderAccent}\`,\r
                  borderTop: \`\${Math.max(3, Math.round(theme.layout.strokeBold))}px solid \${toneColor}\`,\r
                  boxShadow:\r
                    surface === 'card' && !isAcademicInkTheme\r
                      ? theme.effects.elevationShadows.sm\r
                      : undefined,\r
                  padding: cardPad,\r
                  boxSizing: 'border-box',\r
                  display: 'flex',\r
                  flexDirection: 'column',\r
                }}\r
              >\r
                {colBody}\r
              </div>\r
            );\r
\r
          const wrappedColumn = (\r
            <div\r
              key={col.id}\r
              data-comparison-column={col.id}\r
              data-comparison-tone={tone}\r
              style={{\r
                flex: isHorizontal ? '1 1 0%' : '0 0 auto',\r
                minWidth: 0,\r
                minHeight: 0,\r
                width: isHorizontal ? 'auto' : '100%',\r
                display: 'flex',\r
              }}\r
            >\r
              {animateColumns && !capabilities.reducedMotion ? (\r
                <Fade\r
                  delayFrames={colDelay}\r
                  inFrames={resolvedDuration}\r
                  style={{width: '100%', height: '100%', display: 'flex'}}\r
                >\r
                  <MaskedRise\r
                    delayFrames={colDelay}\r
                    durationFrames={resolvedDuration}\r
                    distancePct={22}\r
                    overflowPadding="0.12em"\r
                    style={{width: '100%', height: '100%', display: 'flex'}}\r
                  >\r
                    <div style={{width: '100%', height: '100%', display: 'flex'}}>\r
                      {surfaceCard}\r
                    </div>\r
                  </MaskedRise>\r
                </Fade>\r
              ) : (\r
                surfaceCard\r
              )}\r
            </div>\r
          );\r
\r
          if (idx < columns.length - 1) {\r
            return (\r
              <React.Fragment key={\`pair-\${col.id}\`}>\r
                {wrappedColumn}\r
                {renderConnector(idx)}\r
              </React.Fragment>\r
            );\r
          }\r
          return wrappedColumn;\r
        })}\r
      </div>\r
\r
      {footer && (\r
        <div data-comparison-footer="true" style={{width: '100%', flexShrink: 0}}>\r
          {footer}\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};