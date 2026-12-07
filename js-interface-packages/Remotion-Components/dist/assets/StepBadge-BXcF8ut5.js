var e=`import React from 'react';\r
import {\r
  Fade,\r
  resolveTimingFrames,\r
  SpringSlide,\r
  useMotionProgress,\r
  useSafeVideoConfig,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface StepBadgeProps {\r
  step: number | string;\r
  label: string;\r
  description?: string;\r
  accentColor?: string;\r
  delayFrames?: number;\r
  delaySec?: number;\r
  size?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
export const StepBadge: React.FC<StepBadgeProps> = ({\r
  step,\r
  label,\r
  description,\r
  accentColor,\r
  delayFrames,\r
  delaySec,\r
  size = 64,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const {fps} = useSafeVideoConfig();\r
  const resolvedDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
\r
  const {progress: badgeScale} = useMotionProgress({\r
    delayFrames: resolvedDelay,\r
    easing: 'spring',\r
    damping: 14,\r
    stiffness: 160,\r
  });\r
\r
  const rowStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'row',\r
    alignItems: 'center',\r
    gap: 22,\r
    fontFamily: theme.typography.fontFamily,\r
    ...style,\r
  };\r
\r
  const circleStyle: React.CSSProperties = {\r
    width: size,\r
    height: size,\r
    borderRadius: '50%',\r
    backgroundColor: resolvedAccent,\r
    color: theme.colors.textOnAccent,\r
    fontSize: Math.round(size * 0.45),\r
    fontWeight: 700,\r
    display: 'flex',\r
    alignItems: 'center',\r
    justifyContent: 'center',\r
    flexShrink: 0,\r
    transform: \`scale(\${badgeScale.toFixed(3)})\`,\r
  };\r
\r
  const labelStyle: React.CSSProperties = {\r
    fontSize: theme.typography.subtitleSize,\r
    fontWeight: 700,\r
    color: theme.colors.textPrimary,\r
    lineHeight: 1.2,\r
  };\r
\r
  const descStyle: React.CSSProperties = {\r
    fontSize: Math.round(theme.typography.bodySize * 0.857),\r
    fontWeight: 500,\r
    color: theme.colors.textMuted,\r
    marginTop: 6,\r
    lineHeight: theme.typography.lineHeightRatio,\r
  };\r
\r
  return (\r
    <Fade delayFrames={resolvedDelay} inFrames={12}>\r
      <div style={rowStyle}>\r
        <div style={circleStyle}>{step}</div>\r
        <SpringSlide delayFrames={resolvedDelay + 4} fromX={20} fromY={0} damping={18}>\r
          <div>\r
            <div style={labelStyle}>{label}</div>\r
            {description && <div style={descStyle}>{description}</div>}\r
          </div>\r
        </SpringSlide>\r
      </div>\r
    </Fade>\r
  );\r
};\r
`;export{e as default};