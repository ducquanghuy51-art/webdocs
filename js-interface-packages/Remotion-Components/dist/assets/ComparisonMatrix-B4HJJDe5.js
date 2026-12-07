var e=`import React from 'react';\r
import {Fade, SpringSlide, useVideoTheme} from '@lib/core';\r
\r
export interface ComparisonItem {\r
  feature: string;\r
  values: Array<boolean | string>;\r
}\r
\r
export interface ComparisonMatrixProps {\r
  headers: string[];\r
  items: ComparisonItem[];\r
  highlightColumn?: number;\r
  /** Stagger interval between rows in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  rowStaggerFrames?: number;\r
  delayFrames?: number;\r
  width?: number | string;\r
  style?: React.CSSProperties;\r
}\r
\r
const TickIcon: React.FC<{color: string; bgColor: string}> = ({color, bgColor}) => (\r
  <svg\r
    width={28}\r
    height={28}\r
    viewBox="0 0 28 28"\r
    aria-hidden="true"\r
    style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
  >\r
    <circle cx={14} cy={14} r={12} fill={bgColor} />\r
    <path\r
      d="M 8.5 14.5 L 12.2 18.2 L 19.5 10.2"\r
      fill="none"\r
      stroke={color}\r
      strokeWidth={2.8}\r
      strokeLinecap="round"\r
      strokeLinejoin="round"\r
    />\r
  </svg>\r
);\r
\r
const CrossIcon: React.FC<{color: string; bgColor: string}> = ({color, bgColor}) => (\r
  <svg\r
    width={28}\r
    height={28}\r
    viewBox="0 0 28 28"\r
    aria-hidden="true"\r
    style={{display: 'block', maxWidth: '100%', height: 'auto'}}\r
  >\r
    <circle cx={14} cy={14} r={12} fill={bgColor} />\r
    <path\r
      d="M 10 10 L 18 18 M 18 10 L 10 18"\r
      fill="none"\r
      stroke={color}\r
      strokeWidth={2.5}\r
      strokeLinecap="round"\r
    />\r
  </svg>\r
);\r
\r
export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({\r
  headers,\r
  items,\r
  highlightColumn,\r
  staggerFrames,\r
  rowStaggerFrames = 5,\r
  delayFrames = 0,\r
  width = 1120,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;\r
\r
  const wrapperStyle: React.CSSProperties = {\r
    width,\r
    backgroundColor: theme.colors.surfaceOverlay,\r
    border: \`1px solid \${theme.colors.border}\`,\r
    borderRadius: 12,\r
    overflow: 'hidden',\r
    fontFamily: theme.typography.fontFamily,\r
    ...style,\r
  };\r
\r
  const baseCellSize = Math.round(theme.typography.bodySize * 0.857);\r
  const valueCellSize = Math.round(theme.typography.bodySize * 0.786);\r
\r
  return (\r
    <div style={wrapperStyle}>\r
      <Fade delayFrames={delayFrames} inFrames={12}>\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            backgroundColor: theme.colors.surfaceElevated,\r
            borderBottom: \`1px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          <div\r
            style={{\r
              flex: 1.6,\r
              padding: '20px 26px',\r
              fontSize: baseCellSize,\r
              fontWeight: 700,\r
              color: theme.colors.textMuted,\r
            }}\r
          >\r
            Capability\r
          </div>\r
          {headers.map((header, idx) => (\r
            <div\r
              key={\`cm-h-\${idx}\`}\r
              style={{\r
                flex: 1,\r
                padding: '20px 22px',\r
                fontSize: baseCellSize,\r
                fontWeight: 700,\r
                textAlign: 'center',\r
                color:\r
                  highlightColumn === idx\r
                    ? theme.colors.accent\r
                    : theme.colors.textPrimary,\r
              }}\r
            >\r
              {header}\r
            </div>\r
          ))}\r
        </div>\r
      </Fade>\r
\r
      {items.map((item, rowIdx) => {\r
        const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;\r
        return (\r
          <Fade key={\`cm-r-\${rowIdx}\`} delayFrames={rowDelay} inFrames={12}>\r
            <SpringSlide delayFrames={rowDelay} fromY={12} damping={20} stiffness={130}>\r
              <div\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  borderBottom:\r
                    rowIdx < items.length - 1\r
                      ? \`1px solid \${theme.colors.borderSubtle}\`\r
                      : 'none',\r
                }}\r
              >\r
                <div\r
                  style={{\r
                    flex: 1.6,\r
                    padding: '18px 26px',\r
                    fontSize: baseCellSize,\r
                    fontWeight: 500,\r
                    color: theme.colors.textPrimary,\r
                  }}\r
                >\r
                  {item.feature}\r
                </div>\r
                {item.values.map((val, cIdx) => (\r
                  <div\r
                    key={\`cm-c-\${rowIdx}-\${cIdx}\`}\r
                    style={{\r
                      flex: 1,\r
                      padding: '18px 22px',\r
                      display: 'flex',\r
                      alignItems: 'center',\r
                      justifyContent: 'center',\r
                      backgroundColor:\r
                        highlightColumn === cIdx\r
                          ? theme.colors.accentSoft\r
                          : 'transparent',\r
                      fontSize: valueCellSize,\r
                      fontWeight: 600,\r
                      color: theme.colors.textSecondary,\r
                      fontVariantNumeric: 'tabular-nums',\r
                    }}\r
                  >\r
                    {typeof val === 'boolean' ? (\r
                      val ? (\r
                        <TickIcon\r
                          color={theme.colors.success}\r
                          bgColor={theme.colors.borderSubtle}\r
                        />\r
                      ) : (\r
                        <CrossIcon\r
                          color={theme.colors.textMuted}\r
                          bgColor={theme.colors.borderSubtle}\r
                        />\r
                      )\r
                    ) : (\r
                      val\r
                    )}\r
                  </div>\r
                ))}\r
              </div>\r
            </SpringSlide>\r
          </Fade>\r
        );\r
      })}\r
    </div>\r
  );\r
};\r
`;export{e as default};