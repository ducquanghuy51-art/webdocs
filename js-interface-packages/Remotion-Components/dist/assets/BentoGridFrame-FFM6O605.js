var e=`import React from 'react';\r
import {\r
  GlassSurface,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  ScalePop,\r
  toRgba,\r
  useRenderCapabilities,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {computeLayoutScale, resolveBentoGridLayout} from '../layoutMath';\r
\r
export type BentoCardSurface = 'card' | 'glass' | 'muted' | 'outline';\r
\r
export interface BentoItem {\r
  id: string;\r
  title?: React.ReactNode;\r
  eyebrow?: React.ReactNode;\r
  badge?: React.ReactNode;\r
  content: React.ReactNode;\r
  footer?: React.ReactNode;\r
  /** Column span on landscape viewports (default \`1\`). */\r
  colSpan?: number;\r
  /** Row span on landscape/square viewports (default \`1\`). */\r
  rowSpan?: number;\r
  /** Card-specific accent color override. */\r
  accentColor?: string;\r
  /** Card-specific surface style override. */\r
  surface?: BentoCardSurface;\r
}\r
\r
export interface BentoGridFrameProps extends MotionTimingProps {\r
  /** Modular Bento cells rendered inside the grid. */\r
  items: BentoItem[];\r
  /** Optional header strip above the Bento grid. */\r
  header?: React.ReactNode;\r
  /** Requested columns on landscape viewports (\`1..4\`, default \`3\`). */\r
  columns?: number;\r
  /** Column count when automatically reflowed onto portrait \`9:16\` stages (\`1 | 2\`, default \`1\`). */\r
  portraitColumns?: 1 | 2;\r
  /** Grid gap in pixels. */\r
  gap?: number;\r
  /** Outer container padding in pixels. */\r
  padding?: number;\r
  /** Default card surface style across items (default \`'card'\`). */\r
  defaultSurface?: BentoCardSurface;\r
  /** Enables staggered entrance animation across cells (default \`true\`). */\r
  animateItems?: boolean;\r
  /** Delay step between cells in frames (default \`5\`). */\r
  staggerFrames?: number;\r
  /** Caps total stagger window in frames for large grids (default \`24\`). */\r
  maxStaggerWindowFrames?: number;\r
  /** Adds \`StageContext.safeInsets\` to outer padding when rendered standalone (default \`false\`). */\r
  respectSafeArea?: boolean;\r
  /** Default accent color across Bento cards. */\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const BentoGridFrame: React.FC<BentoGridFrameProps> = ({\r
  items,\r
  header,\r
  columns = 3,\r
  portraitColumns = 1,\r
  gap,\r
  padding = 0,\r
  defaultSurface = 'card',\r
  animateItems = true,\r
  staggerFrames = 5,\r
  maxStaggerWindowFrames = 24,\r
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
  const gridLayout = resolveBentoGridLayout({\r
    itemCount: items.length,\r
    spans: items,\r
    columns,\r
    portraitColumns,\r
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
  const resolvedGap = gap ?? Math.round((stage.isPortrait ? 18 : 24) * uiScale);\r
  const cardPad = Math.round(theme.layout.panelPadding * (stage.isPortrait ? 0.85 : 0.95));\r
  const eyebrowSize = Math.max(13, Math.round(theme.typography.captionSize * uiScale * 0.88));\r
  const cardTitleSize = Math.max(20, Math.round(theme.typography.subtitleSize * typeScale * 0.72));\r
  const footerSize = Math.max(14, Math.round(theme.typography.captionSize * uiScale));\r
\r
  const safeInsets = effectiveRespectSafeArea\r
    ? stage.safeInsets\r
    : {top: 0, right: 0, bottom: 0, left: 0};\r
\r
  const totalStaggerSpan =\r
    items.length > 1\r
      ? Math.min(maxStaggerWindowFrames, (items.length - 1) * Math.max(0, staggerFrames))\r
      : 0;\r
\r
  const isAcademicInkTheme = theme.mode === 'light' && theme.layout.radiusLg <= 10;\r
\r
  return (\r
    <div\r
      data-bento-grid-frame="true"\r
      data-bento-columns={gridLayout.columns}\r
      data-bento-orientation={gridLayout.orientation}\r
      style={{\r
        position: 'relative',\r
        width: '100%',\r
        height: '100%',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: Math.round(resolvedGap * 0.85),\r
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
        <div data-bento-header="true" style={{width: '100%', flexShrink: 0}}>\r
          {header}\r
        </div>\r
      )}\r
\r
      <div\r
        data-bento-grid="true"\r
        style={{\r
          flex: '1 1 0%',\r
          minHeight: 0,\r
          width: '100%',\r
          display: 'grid',\r
          gridTemplateColumns: \`repeat(\${gridLayout.columns}, minmax(0, 1fr))\`,\r
          gridAutoRows: stage.isPortrait ? 'minmax(0, auto)' : 'minmax(0, 1fr)',\r
          gap: resolvedGap,\r
        }}\r
      >\r
        {items.map((item, idx) => {\r
          const span = gridLayout.items[idx] ?? {index: idx, colSpan: 1, rowSpan: 1};\r
          const surface = item.surface ?? defaultSurface;\r
          const itemAccent = item.accentColor ?? accentColor ?? theme.colors.accent;\r
          const itemDelay =\r
            items.length > 1\r
              ? resolvedDelay + Math.round((idx / (items.length - 1)) * totalStaggerSpan)\r
              : resolvedDelay;\r
\r
          const cellBody = (\r
            <div\r
              style={{\r
                width: '100%',\r
                height: '100%',\r
                display: 'flex',\r
                flexDirection: 'column',\r
                justifyContent: 'space-between',\r
                gap: Math.round(12 * uiScale),\r
                minHeight: 0,\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              {(item.eyebrow || item.badge || item.title) && (\r
                <div\r
                  style={{\r
                    display: 'flex',\r
                    flexDirection: 'column',\r
                    gap: Math.round(6 * uiScale),\r
                    flexShrink: 0,\r
                  }}\r
                >\r
                  {(item.eyebrow || item.badge) && (\r
                    <div\r
                      style={{\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'space-between',\r
                        gap: 8,\r
                      }}\r
                    >\r
                      {item.eyebrow ? (\r
                        <span\r
                          style={{\r
                            fontSize: eyebrowSize,\r
                            fontWeight: 700,\r
                            letterSpacing: '0.1em',\r
                            textTransform: 'uppercase',\r
                            color: itemAccent,\r
                            lineHeight: 1.2,\r
                          }}\r
                        >\r
                          {item.eyebrow}\r
                        </span>\r
                      ) : (\r
                        <span />\r
                      )}\r
                      {item.badge && <div style={{flexShrink: 0}}>{item.badge}</div>}\r
                    </div>\r
                  )}\r
                  {item.title && (\r
                    <div\r
                      style={{\r
                        fontSize: cardTitleSize,\r
                        fontWeight: 700,\r
                        color: theme.colors.textPrimary,\r
                        lineHeight: 1.22,\r
                      }}\r
                    >\r
                      {item.title}\r
                    </div>\r
                  )}\r
                </div>\r
              )}\r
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
                {item.content}\r
              </div>\r
\r
              {item.footer && (\r
                <div\r
                  style={{\r
                    flexShrink: 0,\r
                    paddingTop: Math.round(10 * uiScale),\r
                    borderTop: \`1px solid \${theme.colors.borderSubtle}\`,\r
                    fontSize: footerSize,\r
                    color: theme.colors.textMuted,\r
                    lineHeight: 1.35,\r
                  }}\r
                >\r
                  {item.footer}\r
                </div>\r
              )}\r
            </div>\r
          );\r
\r
          let cardNode: React.ReactNode;\r
          if (surface === 'glass') {\r
            cardNode = (\r
              <GlassSurface\r
                elevation="md"\r
                rimLight\r
                borderRadius={theme.layout.radiusLg}\r
                padding={cardPad}\r
                borderColor={\r
                  item.accentColor ? toRgba(item.accentColor, 0.32) : undefined\r
                }\r
                style={{\r
                  width: '100%',\r
                  height: '100%',\r
                  boxSizing: 'border-box',\r
                  display: 'flex',\r
                  flexDirection: 'column',\r
                }}\r
              >\r
                {cellBody}\r
              </GlassSurface>\r
            );\r
          } else {\r
            const bgColor =\r
              surface === 'muted'\r
                ? theme.colors.surfaceElevated\r
                : surface === 'outline'\r
                  ? toRgba(theme.colors.surface, 0.35)\r
                  : theme.colors.surface;\r
            const borderColor =\r
              surface === 'outline'\r
                ? toRgba(itemAccent, 0.48)\r
                : item.accentColor\r
                  ? toRgba(item.accentColor, 0.36)\r
                  : surface === 'muted'\r
                    ? theme.colors.borderSubtle\r
                    : theme.colors.border;\r
\r
            cardNode = (\r
              <div\r
                style={{\r
                  width: '100%',\r
                  height: '100%',\r
                  borderRadius: theme.layout.radiusLg,\r
                  backgroundColor: bgColor,\r
                  border: \`\${surface === 'outline' ? Math.max(1.5, theme.layout.strokeThin) : 1}px solid \${borderColor}\`,\r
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
                {cellBody}\r
              </div>\r
            );\r
          }\r
\r
          return (\r
            <div\r
              key={item.id}\r
              data-bento-item={item.id}\r
              data-bento-surface={surface}\r
              data-bento-colspan={span.colSpan}\r
              data-bento-rowspan={span.rowSpan}\r
              style={{\r
                gridColumn: span.colSpan > 1 ? \`span \${span.colSpan}\` : undefined,\r
                gridRow: span.rowSpan > 1 ? \`span \${span.rowSpan}\` : undefined,\r
                minWidth: 0,\r
                minHeight: 0,\r
                display: 'flex',\r
              }}\r
            >\r
              {animateItems && !capabilities.reducedMotion ? (\r
                <ScalePop\r
                  delayFrames={itemDelay}\r
                  durationFrames={resolvedDuration}\r
                  fromScale={0.94}\r
                  fromOpacity={0}\r
                  springPreset="snappy"\r
                  style={{width: '100%', height: '100%', display: 'flex'}}\r
                >\r
                  {cardNode}\r
                </ScalePop>\r
              ) : (\r
                cardNode\r
              )}\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};