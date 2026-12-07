var e=`import React from 'react';\r
import {ClipWipe, Fade, useVideoTheme} from '@lib/core';\r
\r
export interface CalloutBoxProps {\r
  label?: string;\r
  children: React.ReactNode;\r
  accentColor?: string;\r
  backgroundColor?: string;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  wipeDurationFrames?: number;\r
  wipeDurationSec?: number;\r
  width?: number | string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const CalloutBox: React.FC<CalloutBoxProps> = ({\r
  label,\r
  children,\r
  accentColor,\r
  backgroundColor,\r
  delayFrames,\r
  delaySec,\r
  wipeDurationFrames = 26,\r
  wipeDurationSec,\r
  width = '100%',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const resolvedBg = backgroundColor ?? theme.colors.surfaceOverlay;\r
\r
  const boxStyle: React.CSSProperties = {\r
    width,\r
    backgroundColor: resolvedBg,\r
    borderLeft: \`\${theme.layout.strokeBold}px solid \${resolvedAccent}\`,\r
    borderTop: \`1px solid \${theme.colors.border}\`,\r
    borderRight: \`1px solid \${theme.colors.border}\`,\r
    borderBottom: \`1px solid \${theme.colors.border}\`,\r
    borderRadius: theme.layout.radiusMd,\r
    padding: \`\${Math.round(theme.layout.panelPadding * 0.85)}px \${theme.layout.panelPadding}px\`,\r
    fontFamily: theme.typography.fontFamily,\r
    display: 'flex',\r
    flexDirection: 'column',\r
    gap: 10,\r
    boxSizing: 'border-box',\r
    ...style,\r
  };\r
\r
  const labelStyle: React.CSSProperties = {\r
    fontSize: theme.typography.labelSize,\r
    fontWeight: 700,\r
    letterSpacing: '0.02em',\r
    color: resolvedAccent,\r
  };\r
\r
  const bodyStyle: React.CSSProperties = {\r
    fontSize: Math.round(theme.typography.bodySize * 1.071),\r
    fontWeight: 500,\r
    lineHeight: theme.typography.lineHeightRatio,\r
    color: theme.colors.textPrimary,\r
  };\r
\r
  return (\r
    <Fade delayFrames={delayFrames} delaySec={delaySec} inFrames={12}>\r
      <ClipWipe\r
        direction="ltr"\r
        delayFrames={delayFrames}\r
        delaySec={delaySec}\r
        durationFrames={wipeDurationSec !== undefined ? undefined : wipeDurationFrames}\r
        durationSec={wipeDurationSec}\r
      >\r
        <div style={boxStyle}>\r
          {label && <div style={labelStyle}>{label}</div>}\r
          <div style={bodyStyle}>{children}</div>\r
        </div>\r
      </ClipWipe>\r
    </Fade>\r
  );\r
};\r
`;export{e as default};