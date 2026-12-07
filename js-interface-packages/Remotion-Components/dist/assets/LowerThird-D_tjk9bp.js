var e=`import React from 'react';\r
import {\r
  Fade,\r
  resolveTimingFrames,\r
  SpringSlide,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface LowerThirdProps {\r
  heading: string;\r
  subheading?: string;\r
  position?: 'bottom-left' | 'bottom-right';\r
  accentColor?: string;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  outFrames?: number;\r
  totalFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const LowerThird: React.FC<LowerThirdProps> = ({\r
  heading,\r
  subheading,\r
  position = 'bottom-left',\r
  accentColor,\r
  delayFrames,\r
  delaySec,\r
  outFrames = 0,\r
  totalFrames,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const {fps, durationInFrames} = useSafeVideoConfig();\r
  const stage = useStageContext();\r
  const isLeft = position === 'bottom-left';\r
  const resolvedTotal = totalFrames ?? durationInFrames;\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
\r
  const anchorStyle: React.CSSProperties = {\r
    position: 'absolute',\r
    bottom: Math.max(Math.round(stage.height * 0.08), stage.safeInsets.bottom),\r
    left: isLeft\r
      ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.left)\r
      : undefined,\r
    right: !isLeft\r
      ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.right)\r
      : undefined,\r
    fontFamily: theme.typography.fontFamily,\r
    zIndex: stage.zLayers.hud,\r
    ...style,\r
  };\r
\r
  const cardStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'row',\r
    alignItems: 'stretch',\r
    gap: 18,\r
    backgroundColor: theme.colors.surfaceOverlay,\r
    border: \`1px solid \${theme.colors.border}\`,\r
    borderRadius: theme.layout.radiusMd,\r
    padding: \`\${Math.round(theme.layout.panelPadding * 0.65)}px \${theme.layout.panelPadding}px\`,\r
  };\r
\r
  const barStyle: React.CSSProperties = {\r
    width: Math.max(4, Math.round(theme.layout.strokeBold + 1)),\r
    borderRadius: Math.max(2, Math.round(theme.layout.radiusSm * 0.5)),\r
    backgroundColor: resolvedAccent,\r
    flexShrink: 0,\r
  };\r
\r
  const textStackStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'column',\r
    gap: 4,\r
    textAlign: isLeft ? 'left' : 'right',\r
  };\r
\r
  const headingStyle: React.CSSProperties = {\r
    fontSize: Math.round(theme.typography.headingSize * 0.607),\r
    fontWeight: 700,\r
    color: theme.colors.textPrimary,\r
    lineHeight: 1.2,\r
  };\r
\r
  const subheadingStyle: React.CSSProperties = {\r
    fontSize: theme.typography.labelSize,\r
    fontWeight: 500,\r
    color: theme.colors.textMuted,\r
    lineHeight: 1.3,\r
  };\r
\r
  return (\r
    <div style={anchorStyle}>\r
      <Fade\r
        delayFrames={resolvedDelay}\r
        inFrames={14}\r
        outFrames={outFrames}\r
        totalFrames={resolvedTotal}\r
      >\r
        <SpringSlide\r
          delayFrames={resolvedDelay}\r
          fromX={isLeft ? -48 : 48}\r
          fromY={0}\r
          damping={18}\r
          stiffness={130}\r
        >\r
          <div style={cardStyle}>\r
            {isLeft && <div style={barStyle} />}\r
            <div style={textStackStyle}>\r
              <div style={headingStyle}>{heading}</div>\r
              {subheading && <div style={subheadingStyle}>{subheading}</div>}\r
            </div>\r
            {!isLeft && <div style={barStyle} />}\r
          </div>\r
        </SpringSlide>\r
      </Fade>\r
    </div>\r
  );\r
};\r
`;export{e as default};