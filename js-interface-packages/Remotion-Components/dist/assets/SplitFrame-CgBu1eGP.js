var e=`import React from 'react';\r
import {AbsoluteFill} from 'remotion';\r
import {\r
  Fade,\r
  GlassSurface,\r
  MaskedRise,\r
  type MotionTimingProps,\r
  resolveTimingFrames,\r
  toRgba,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {computeSplitLayoutMetrics} from '../layoutMath';\r
\r
export type SplitDividerVariant = 'none' | 'hairline' | 'gradient';\r
export type SplitPaneSurface = 'none' | 'subtle' | 'card' | 'glass';\r
export type SplitVerticalAlign = 'center' | 'start' | 'stretch';\r
export type SplitPaneAlign = 'center' | 'start' | 'end';\r
\r
export interface SplitFrameProps extends MotionTimingProps {\r
  /** Primary visual, diagram, or code pane. */\r
  left: React.ReactNode;\r
  /** Secondary explanation, derivation, or formula pane. */\r
  right: React.ReactNode;\r
  /** Optional shared header strip spanning above both panes. */\r
  header?: React.ReactNode;\r
  /** Optional shared footer strip spanning below both panes. */\r
  footer?: React.ReactNode;\r
  /** Horizontal flex ratio between \`[left, right]\` panes (default \`[1.3, 1]\`). */\r
  ratio?: [number, number];\r
  /** Optional height ratio when stacked vertically on portrait (\`undefined\` uses intrinsic height sizing). */\r
  portraitRatio?: [number, number];\r
  /** Space between panes in pixels (defaults to \`64\` landscape, \`36\` portrait). */\r
  gap?: number;\r
  /** Outer padding in pixels. */\r
  padding?: number;\r
  /** Explicit stack direction override (\`portrait\` -> \`'column'\`, otherwise \`'row'\`). */\r
  direction?: 'row' | 'column';\r
  /** Swaps visual & DOM order (\`right\` first, \`left\` second) when stacked vertically on portrait. */\r
  swapOnPortrait?: boolean;\r
  /** Visual divider rendered cleanly between the two panes (default \`'none'\`). */\r
  divider?: SplitDividerVariant;\r
  /** Optional container surface wrapping each pane (default \`'none'\`). */\r
  paneSurface?: SplitPaneSurface;\r
  /** Cross-axis alignment across the split row (default \`'center'\`). */\r
  verticalAlign?: SplitVerticalAlign;\r
  /** Horizontal alignment inside the \`left\` pane (default \`'center'\`). */\r
  leftAlign?: SplitPaneAlign;\r
  /** Horizontal alignment inside the \`right\` pane (default \`'start'\` in row, \`'center'\` in column). */\r
  rightAlign?: SplitPaneAlign;\r
  /** Staggers entrance reveal across panes by \`staggerFrames\` (default \`false\`). */\r
  animatePanes?: boolean;\r
  /** Delay stagger in frames between first and second pane when \`animatePanes\` is enabled (default \`8\`). */\r
  staggerFrames?: number;\r
  /** Adds \`StageContext.safeInsets\` to outer padding (default \`false\`). */\r
  respectSafeArea?: boolean;\r
  /** Optional accent tint for gradient dividers and elevated borders. */\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const mapFlexAlign = (align: SplitPaneAlign | SplitVerticalAlign): string => {\r
  if (align === 'start') return 'flex-start';\r
  if (align === 'end') return 'flex-end';\r
  if (align === 'stretch') return 'stretch';\r
  return 'center';\r
};\r
\r
export const SplitFrame: React.FC<SplitFrameProps> = ({\r
  left,\r
  right,\r
  header,\r
  footer,\r
  ratio = [1.3, 1],\r
  portraitRatio,\r
  gap,\r
  padding,\r
  direction,\r
  swapOnPortrait = false,\r
  divider = 'none',\r
  paneSurface = 'none',\r
  verticalAlign = 'center',\r
  leftAlign = 'center',\r
  rightAlign,\r
  animatePanes = false,\r
  staggerFrames = 8,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  respectSafeArea,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const {fps, isStatic} = useSafeVideoConfig();\r
  const stage = useStageContext();\r
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== 'none';\r
\r
  const metrics = computeSplitLayoutMetrics({\r
    width: stage.width,\r
    height: stage.height,\r
    orientation: stage.orientation,\r
    safeInsets: stage.safeInsets,\r
    ratio,\r
    portraitRatio,\r
    direction,\r
    swapOnPortrait,\r
    respectSafeArea: effectiveRespectSafeArea,\r
    gap,\r
    padding,\r
    panelPadding: theme.layout.panelPadding,\r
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
  const resolvedRightAlign: SplitPaneAlign =\r
    rightAlign ?? (metrics.isHorizontal ? 'start' : 'center');\r
  const resolvedAccent = accentColor ?? theme.colors.border;\r
\r
  const containerStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'column',\r
    alignItems: 'stretch',\r
    justifyContent: header || footer ? 'space-between' : 'center',\r
    paddingTop: metrics.padding.top,\r
    paddingRight: metrics.padding.right,\r
    paddingBottom: metrics.padding.bottom,\r
    paddingLeft: metrics.padding.left,\r
    gap: header || footer ? Math.round(metrics.gap * 0.55) : 0,\r
    fontFamily: theme.typography.fontFamily,\r
    boxSizing: 'border-box',\r
    ...style,\r
  };\r
\r
  const panesRowStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: metrics.isHorizontal ? 'row' : 'column',\r
    flex: header || footer ? '1 1 auto' : '0 1 auto',\r
    minHeight: 0,\r
    minWidth: 0,\r
    width: '100%',\r
    alignItems: metrics.isHorizontal ? mapFlexAlign(verticalAlign) : 'stretch',\r
    justifyContent: 'center',\r
    gap: divider === 'none' ? metrics.gap : Math.round(metrics.gap * 0.5),\r
  };\r
\r
  const wrapPaneContent = (\r
    node: React.ReactNode,\r
    paneKey: 'left' | 'right',\r
    paneAlign: SplitPaneAlign,\r
    orderIdx: number\r
  ): React.ReactNode => {\r
    const flexVal = paneKey === 'left' ? metrics.leftFlex : metrics.rightFlex;\r
    const basePaneStyle: React.CSSProperties = {\r
      flex: flexVal,\r
      display: 'flex',\r
      flexDirection: 'column',\r
      alignItems: mapFlexAlign(paneAlign),\r
      justifyContent: 'center',\r
      minWidth: 0,\r
      minHeight: 0,\r
      width: metrics.isHorizontal ? 'auto' : '100%',\r
    };\r
\r
    let surfaceInner: React.ReactNode = node;\r
\r
    if (paneSurface === 'glass') {\r
      surfaceInner = (\r
        <GlassSurface\r
          elevation="md"\r
          rimLight\r
          borderRadius={theme.layout.radiusLg}\r
          padding={theme.layout.panelPadding}\r
          borderColor={accentColor ? toRgba(accentColor, 0.28) : undefined}\r
          style={{\r
            width: '100%',\r
            height: verticalAlign === 'stretch' && metrics.isHorizontal ? '100%' : undefined,\r
            display: 'flex',\r
            flexDirection: 'column',\r
            alignItems: mapFlexAlign(paneAlign),\r
            justifyContent: 'center',\r
            boxSizing: 'border-box',\r
          }}\r
        >\r
          {node}\r
        </GlassSurface>\r
      );\r
    } else if (paneSurface === 'card' || paneSurface === 'subtle') {\r
      const isCard = paneSurface === 'card';\r
      surfaceInner = (\r
        <div\r
          style={{\r
            width: '100%',\r
            height: verticalAlign === 'stretch' && metrics.isHorizontal ? '100%' : undefined,\r
            borderRadius: theme.layout.radiusLg,\r
            backgroundColor: isCard\r
              ? theme.colors.surface\r
              : theme.colors.surfaceElevated,\r
            border: \`1px solid \${isCard ? theme.colors.border : theme.colors.borderSubtle}\`,\r
            boxShadow: isCard ? theme.effects.elevationShadows.sm : undefined,\r
            padding: isCard\r
              ? theme.layout.panelPadding\r
              : Math.round(theme.layout.panelPadding * 0.85),\r
            display: 'flex',\r
            flexDirection: 'column',\r
            alignItems: mapFlexAlign(paneAlign),\r
            justifyContent: 'center',\r
            boxSizing: 'border-box',\r
          }}\r
        >\r
          {node}\r
        </div>\r
      );\r
    }\r
\r
    const animatedInner = animatePanes ? (\r
      <Fade\r
        delayFrames={resolvedDelay + orderIdx * staggerFrames}\r
        inFrames={resolvedDuration}\r
        style={{width: '100%', display: 'flex', justifyContent: mapFlexAlign(paneAlign)}}\r
      >\r
        <MaskedRise\r
          delayFrames={resolvedDelay + orderIdx * staggerFrames}\r
          durationFrames={resolvedDuration}\r
          distancePct={24}\r
          overflowPadding="0.12em"\r
          style={{width: '100%'}}\r
        >\r
          <div\r
            style={{\r
              width: '100%',\r
              display: 'flex',\r
              flexDirection: 'column',\r
              alignItems: mapFlexAlign(paneAlign),\r
              justifyContent: 'center',\r
            }}\r
          >\r
            {surfaceInner}\r
          </div>\r
        </MaskedRise>\r
      </Fade>\r
    ) : (\r
      surfaceInner\r
    );\r
\r
    return (\r
      <div\r
        key={paneKey}\r
        data-split-pane={paneKey}\r
        data-split-surface={paneSurface}\r
        style={basePaneStyle}\r
      >\r
        {animatedInner}\r
      </div>\r
    );\r
  };\r
\r
  const renderDivider = (): React.ReactNode => {\r
    if (divider === 'none') return null;\r
\r
    const isGradient = divider === 'gradient';\r
    const background = isGradient\r
      ? metrics.isHorizontal\r
        ? \`linear-gradient(180deg, transparent 0%, \${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)\`\r
        : \`linear-gradient(90deg, transparent 0%, \${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)\`\r
      : theme.colors.border;\r
\r
    return (\r
      <div\r
        aria-hidden="true"\r
        data-split-divider={divider}\r
        style={\r
          metrics.isHorizontal\r
            ? {\r
                width: Math.max(1, Math.round(theme.layout.strokeThin)),\r
                alignSelf: 'stretch',\r
                minHeight: 80,\r
                background,\r
                flexShrink: 0,\r
              }\r
            : {\r
                height: Math.max(1, Math.round(theme.layout.strokeThin)),\r
                width: '100%',\r
                background,\r
                flexShrink: 0,\r
              }\r
        }\r
      />\r
    );\r
  };\r
\r
  const firstKey = metrics.paneOrder[0];\r
  const secondKey = metrics.paneOrder[1];\r
\r
  const firstPane = wrapPaneContent(\r
    firstKey === 'left' ? left : right,\r
    firstKey,\r
    firstKey === 'left' ? leftAlign : resolvedRightAlign,\r
    0\r
  );\r
  const secondPane = wrapPaneContent(\r
    secondKey === 'left' ? left : right,\r
    secondKey,\r
    secondKey === 'left' ? leftAlign : resolvedRightAlign,\r
    1\r
  );\r
\r
  const innerContent = (\r
    <>\r
      {header && (\r
        <div\r
          data-split-header="true"\r
          style={{width: '100%', flexShrink: 0}}\r
        >\r
          {animatePanes ? (\r
            <Fade delayFrames={resolvedDelay} inFrames={Math.max(10, resolvedDuration - 4)}>\r
              {header}\r
            </Fade>\r
          ) : (\r
            header\r
          )}\r
        </div>\r
      )}\r
      <div\r
        data-split-direction={metrics.isHorizontal ? 'row' : 'column'}\r
        data-split-vertical-sizing={metrics.verticalSizing}\r
        data-split-order={metrics.paneOrder.join(',')}\r
        style={panesRowStyle}\r
      >\r
        {firstPane}\r
        {renderDivider()}\r
        {secondPane}\r
      </div>\r
      {footer && (\r
        <div\r
          data-split-footer="true"\r
          style={{width: '100%', flexShrink: 0}}\r
        >\r
          {animatePanes ? (\r
            <Fade delayFrames={resolvedDelay + staggerFrames} inFrames={Math.max(10, resolvedDuration - 4)}>\r
              {footer}\r
            </Fade>\r
          ) : (\r
            footer\r
          )}\r
        </div>\r
      )}\r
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
          boxSizing: 'border-box',\r
          ...containerStyle,\r
        }}\r
      >\r
        {innerContent}\r
      </div>\r
    );\r
  }\r
\r
  return <AbsoluteFill style={containerStyle}>{innerContent}</AbsoluteFill>;\r
};\r
`;export{e as default};