var e=`import React from 'react';\r
import {Fade, Latex, SpringSlide, useVideoTheme} from '@lib/core';\r
\r
export interface FormulaRevealProps {\r
  latex: string;\r
  displayMode?: boolean;\r
  caption?: React.ReactNode;\r
  delayFrames?: number;\r
  captionDelayFrames?: number;\r
  accentColor?: string;\r
  boxed?: boolean;\r
  boxPadding?: string | number;\r
  fontSize?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const FormulaReveal: React.FC<FormulaRevealProps> = ({\r
  latex,\r
  displayMode = true,\r
  caption,\r
  delayFrames = 0,\r
  captionDelayFrames,\r
  accentColor,\r
  boxed = false,\r
  boxPadding = '20px 32px',\r
  fontSize,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const resolvedCaptionDelay = captionDelayFrames ?? delayFrames;\r
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.headingSize * 1.07);\r
\r
  const containerStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'column',\r
    alignItems: 'flex-start',\r
    gap: 20,\r
    fontFamily: theme.typography.fontFamily,\r
  };\r
\r
  const captionStyle: React.CSSProperties = {\r
    fontSize: Math.round(theme.typography.bodySize * 1.143),\r
    fontWeight: 500,\r
    color: theme.colors.textMuted,\r
    display: 'flex',\r
    alignItems: 'center',\r
    flexWrap: 'wrap',\r
    gap: 8,\r
  };\r
\r
  const boxStyle: React.CSSProperties = boxed\r
    ? {\r
        padding: boxPadding,\r
        borderRadius: 14,\r
        border: \`2px solid \${resolvedAccent}\`,\r
        backgroundColor: theme.colors.surface,\r
      }\r
    : {};\r
\r
  return (\r
    <div style={{...containerStyle, ...style}}>\r
      {caption && (\r
        <Fade delayFrames={resolvedCaptionDelay} inFrames={16}>\r
          <div style={captionStyle}>{caption}</div>\r
        </Fade>\r
      )}\r
      <Fade delayFrames={delayFrames} inFrames={18}>\r
        <SpringSlide delayFrames={delayFrames} fromY={20} damping={18} stiffness={120}>\r
          <div style={boxStyle}>\r
            <Latex\r
              latex={latex}\r
              displayMode={displayMode}\r
              fontSize={resolvedFontSize}\r
              color={resolvedAccent}\r
            />\r
          </div>\r
        </SpringSlide>\r
      </Fade>\r
    </div>\r
  );\r
};\r
`;export{e as default};