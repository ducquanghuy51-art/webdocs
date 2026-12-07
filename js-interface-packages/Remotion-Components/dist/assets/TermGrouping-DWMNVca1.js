var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {Latex, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export interface TermGroupItem {\r
  id: string;\r
  latex: string;\r
  operatorBefore?: string;\r
  annotation?: string;\r
  annotationMath?: string;\r
  position?: 'bottom' | 'top';\r
  color?: string;\r
  highlight?: boolean;\r
  delayFrames?: number;\r
}\r
\r
export interface TermGroupingProps {\r
  groups: TermGroupItem[];\r
  fontSize?: number;\r
  staggerFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
const HorizontalCurlyBrace: React.FC<{\r
  color: string;\r
  flipTop?: boolean;\r
}> = ({color, flipTop = false}) => {\r
  const path = flipTop\r
    ? 'M 2 22 Q 2 10 18 10 L 86 10 Q 100 10 100 2 Q 100 10 114 10 L 182 10 Q 198 10 198 22'\r
    : 'M 2 2 Q 2 14 18 14 L 86 14 Q 100 14 100 22 Q 100 14 114 14 L 182 14 Q 198 14 198 2';\r
\r
  return (\r
    <svg\r
      width="100%"\r
      height={24}\r
      viewBox="0 0 200 24"\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      style={{display: 'block', maxWidth: '100%', height: 'auto', overflow: 'visible'}}\r
    >\r
      <path\r
        d={path}\r
        fill="none"\r
        stroke={color}\r
        strokeWidth={2.5}\r
        strokeLinecap="round"\r
        vectorEffect="non-scaling-stroke"\r
      />\r
    </svg>\r
  );\r
};\r
\r
export const TermGrouping: React.FC<TermGroupingProps> = ({\r
  groups,\r
  fontSize = 38,\r
  staggerFrames = 20,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  return (\r
    <div\r
      style={{\r
        display: 'flex',\r
        flexDirection: 'row',\r
        alignItems: 'center',\r
        justifyContent: 'center',\r
        flexWrap: 'wrap',\r
        gap: 14,\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {groups.map((item, idx) => {\r
        const delay = item.delayFrames ?? idx * staggerFrames;\r
        const localFrame = frame - delay;\r
        const braceProgress = interpolate(localFrame, [0, 18], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
\r
        const accentColor = item.color ?? theme.colors.accent;\r
        const hasAnnotation = Boolean(item.annotation || item.annotationMath);\r
        const isTop = item.position === 'top';\r
\r
        const annotationBlock = hasAnnotation && (\r
          <div\r
            style={{\r
              display: 'flex',\r
              flexDirection: 'column',\r
              alignItems: 'center',\r
              gap: 4,\r
              opacity: braceProgress,\r
            }}\r
          >\r
            {!isTop && <HorizontalCurlyBrace color={accentColor} />}\r
            <div\r
              style={{\r
                display: 'flex',\r
                alignItems: 'center',\r
                gap: 6,\r
                fontSize: Math.max(18, Math.round(fontSize * 0.56)),\r
                fontWeight: 600,\r
                color: accentColor,\r
                whiteSpace: 'nowrap',\r
              }}\r
            >\r
              {item.annotation && <span>{item.annotation}</span>}\r
              {item.annotationMath && (\r
                <Latex\r
                  latex={item.annotationMath}\r
                  fontSize={Math.max(18, Math.round(fontSize * 0.58))}\r
                  color={accentColor}\r
                />\r
              )}\r
            </div>\r
            {isTop && <HorizontalCurlyBrace color={accentColor} flipTop />}\r
          </div>\r
        );\r
\r
        return (\r
          <React.Fragment key={item.id}>\r
            {item.operatorBefore && (\r
              <Latex\r
                latex={item.operatorBefore}\r
                fontSize={fontSize}\r
                color={theme.colors.textSecondary}\r
              />\r
            )}\r
            <div\r
              style={{\r
                display: 'flex',\r
                flexDirection: 'column',\r
                alignItems: 'center',\r
                gap: 6,\r
              }}\r
            >\r
              {isTop && annotationBlock}\r
              <div\r
                style={{\r
                  padding: item.highlight ? '6px 14px' : '4px 6px',\r
                  borderRadius: 10,\r
                  backgroundColor: item.highlight ? theme.colors.accentSoft : 'transparent',\r
                }}\r
              >\r
                <Latex\r
                  latex={item.latex}\r
                  fontSize={fontSize}\r
                  color={item.highlight || hasAnnotation ? accentColor : theme.colors.textPrimary}\r
                />\r
              </div>\r
              {!isTop && annotationBlock}\r
            </div>\r
          </React.Fragment>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};