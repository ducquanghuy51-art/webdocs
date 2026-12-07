var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {Fade, Latex, SpringSlide, useSafeFrame, useVideoTheme} from '@lib/core';\r
import {useCodeContext} from './CodeContext';\r
\r
export interface CodeAnnotationProps {\r
  targetLine?: number;\r
  targetRange?: [number, number];\r
  side?: 'right' | 'left' | 'bottom' | 'inline-below';\r
  maxWidth?: number;\r
  text: string;\r
  latex?: string;\r
  lineHeight?: number;\r
  paddingTop?: number;\r
  headerHeight?: number;\r
  accentColor?: string;\r
  delayFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const CodeAnnotation: React.FC<CodeAnnotationProps> = ({\r
  targetLine,\r
  targetRange,\r
  side = 'right',\r
  maxWidth,\r
  text,\r
  latex,\r
  lineHeight,\r
  paddingTop,\r
  headerHeight = 0,\r
  accentColor,\r
  delayFrames = 0,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const codeCtx = useCodeContext();\r
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;\r
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;\r
  const resolvedAccent = accentColor ?? theme.colors.warning;\r
\r
  const frame = useSafeFrame();\r
  const arrowProgress = interpolate(frame - delayFrames, [0, 18], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const startLine = targetRange ? Math.min(targetRange[0], targetRange[1]) : (targetLine ?? 1);\r
  const endLine = targetRange ? Math.max(targetRange[0], targetRange[1]) : (targetLine ?? 1);\r
  const isRange = Boolean(targetRange && endLine > startLine);\r
  const centerLine = (startLine + endLine) / 2;\r
\r
  const targetY = headerHeight + resolvedPaddingTop + (centerLine - 0.5) * resolvedLineHeight;\r
  const rangeSpanHeight = Math.max(48, (endLine - startLine + 1) * resolvedLineHeight);\r
\r
  const isBottomLayout = side === 'bottom' || side === 'inline-below';\r
  const effectiveMaxWidth = maxWidth ?? (isBottomLayout ? 540 : undefined);\r
\r
  const calloutCard = (\r
    <div\r
      style={{\r
        backgroundColor: theme.colors.surfaceOverlay,\r
        border: \`1.5px solid \${resolvedAccent}\`,\r
        borderRadius: 10,\r
        padding: '12px 20px',\r
        display: 'flex',\r
        flexDirection: 'column',\r
        gap: 6,\r
        maxWidth: effectiveMaxWidth,\r
        whiteSpace: effectiveMaxWidth ? 'normal' : 'nowrap',\r
        lineHeight: 1.35,\r
      }}\r
    >\r
      <span style={{fontSize: 22, fontWeight: 600, color: theme.colors.textPrimary}}>{text}</span>\r
      {latex && <Latex latex={latex} fontSize={22} color={resolvedAccent} />}\r
    </div>\r
  );\r
\r
  if (isBottomLayout) {\r
    const bottomY = headerHeight + resolvedPaddingTop + endLine * resolvedLineHeight + 6;\r
    return (\r
      <div\r
        style={{\r
          position: 'absolute',\r
          left: 68,\r
          top: bottomY,\r
          display: 'flex',\r
          flexDirection: 'column',\r
          alignItems: 'flex-start',\r
          gap: 4,\r
          pointerEvents: 'none',\r
          fontFamily: theme.typography.fontFamily,\r
          zIndex: 4,\r
          ...style,\r
        }}\r
      >\r
        <svg\r
          width={36}\r
          height={32}\r
          viewBox="0 0 36 32"\r
          aria-hidden="true"\r
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
        >\r
          <path\r
            d="M 18 30 L 18 10"\r
            fill="none"\r
            stroke={resolvedAccent}\r
            strokeWidth={3.5}\r
            strokeLinecap="round"\r
            strokeDasharray={24}\r
            strokeDashoffset={24 * (1 - arrowProgress)}\r
          />\r
          <polygon points="18,2 10,14 26,14" fill={resolvedAccent} opacity={arrowProgress} />\r
        </svg>\r
        <Fade delayFrames={delayFrames + 6} inFrames={14}>\r
          <SpringSlide delayFrames={delayFrames + 6} fromX={0} fromY={12}>\r
            {calloutCard}\r
          </SpringSlide>\r
        </Fade>\r
      </div>\r
    );\r
  }\r
\r
  const isLeft = side === 'left';\r
  const braceSvgWidth = 72;\r
  const braceH = rangeSpanHeight;\r
  const midY = braceH / 2;\r
  const topPad = 6;\r
  const botPad = braceH - 6;\r
\r
  // Curly bracket path pointing toward the callout (left->right for side='right', mirrored for side='left')\r
  const rightBracePath = \`M 8 \${topPad} Q 22 \${topPad} 22 \${Math.min(midY - 6, topPad + 16)} L 22 \${Math.max(topPad + 16, midY - 8)} Q 22 \${midY} 34 \${midY} Q 22 \${midY} 22 \${Math.min(botPad - 16, midY + 8)} L 22 \${Math.max(midY + 6, botPad - 16)} Q 22 \${botPad} 8 \${botPad}\`;\r
  const leftBracePath = \`M 64 \${topPad} Q 50 \${topPad} 50 \${Math.min(midY - 6, topPad + 16)} L 50 \${Math.max(topPad + 16, midY - 8)} Q 50 \${midY} 38 \${midY} Q 50 \${midY} 50 \${Math.min(botPad - 16, midY + 8)} L 50 \${Math.max(midY + 6, botPad - 16)} Q 50 \${botPad} 64 \${botPad}\`;\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        ...(isLeft\r
          ? {right: '100%', marginRight: 14, flexDirection: 'row-reverse' as const}\r
          : {left: '100%', marginLeft: 14, flexDirection: 'row' as const}),\r
        top: targetY,\r
        transform: 'translateY(-50%)',\r
        display: 'flex',\r
        alignItems: 'center',\r
        gap: 14,\r
        pointerEvents: 'none',\r
        fontFamily: theme.typography.fontFamily,\r
        zIndex: 4,\r
        ...style,\r
      }}\r
    >\r
      {isRange ? (\r
        <svg\r
          width={braceSvgWidth}\r
          height={braceH}\r
          viewBox={\`0 0 \${braceSvgWidth} \${braceH}\`}\r
          aria-hidden="true"\r
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
        >\r
          <path\r
            d={isLeft ? leftBracePath : rightBracePath}\r
            fill="none"\r
            stroke={resolvedAccent}\r
            strokeWidth={3}\r
            strokeLinecap="round"\r
            strokeLinejoin="round"\r
            strokeDasharray={braceH * 2}\r
            strokeDashoffset={braceH * 2 * (1 - arrowProgress)}\r
          />\r
          <path\r
            d={isLeft ? \`M 38 \${midY} L 6 \${midY}\` : \`M 34 \${midY} L 66 \${midY}\`}\r
            fill="none"\r
            stroke={resolvedAccent}\r
            strokeWidth={3}\r
            strokeLinecap="round"\r
            strokeDasharray={36}\r
            strokeDashoffset={36 * (1 - arrowProgress)}\r
          />\r
        </svg>\r
      ) : (\r
        <svg\r
          width={88}\r
          height={56}\r
          viewBox="0 0 88 56"\r
          aria-hidden="true"\r
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
        >\r
          <path\r
            d={isLeft ? 'M 4 28 Q 40 28 76 28' : 'M 84 28 Q 48 28 12 28'}\r
            fill="none"\r
            stroke={resolvedAccent}\r
            strokeWidth={3.5}\r
            strokeLinecap="round"\r
            strokeDasharray={76}\r
            strokeDashoffset={76 * (1 - arrowProgress)}\r
          />\r
          <polygon\r
            points={isLeft ? '84,28 70,20 70,36' : '4,28 18,20 18,36'}\r
            fill={resolvedAccent}\r
            opacity={arrowProgress}\r
          />\r
        </svg>\r
      )}\r
\r
      <Fade delayFrames={delayFrames + 6} inFrames={14}>\r
        <SpringSlide delayFrames={delayFrames + 6} fromX={isLeft ? -18 : 18} fromY={0}>\r
          {calloutCard}\r
        </SpringSlide>\r
      </Fade>\r
    </div>\r
  );\r
};\r
`;export{e as default};