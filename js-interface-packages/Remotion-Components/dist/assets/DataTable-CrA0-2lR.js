var e=`import React from 'react';\r
import {Fade, SpringSlide, useVideoTheme} from '@lib/core';\r
\r
export interface DataTableColumn {\r
  key: string;\r
  label: React.ReactNode;\r
  align?: 'left' | 'center' | 'right';\r
  width?: number | string;\r
}\r
\r
export interface DataTableProps {\r
  columns: DataTableColumn[];\r
  rows: Array<Record<string, React.ReactNode>>;\r
  highlightRow?: number;\r
  highlightCol?: string;\r
  /** Stagger interval between rows in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  rowStaggerFrames?: number;\r
  delayFrames?: number;\r
  accentColor?: string;\r
  width?: number | string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const DataTable: React.FC<DataTableProps> = ({\r
  columns,\r
  rows,\r
  highlightRow,\r
  highlightCol,\r
  staggerFrames,\r
  rowStaggerFrames = 5,\r
  delayFrames = 0,\r
  accentColor,\r
  width = 1120,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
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
  const headerRowStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'row',\r
    alignItems: 'center',\r
    backgroundColor: theme.colors.surfaceElevated,\r
    borderBottom: \`1px solid \${theme.colors.border}\`,\r
  };\r
\r
  const baseCellStyle: React.CSSProperties = {\r
    padding: '18px 24px',\r
    fontSize: Math.round(theme.typography.bodySize * 0.857),\r
    fontVariantNumeric: 'tabular-nums',\r
    boxSizing: 'border-box',\r
    overflow: 'hidden',\r
    textOverflow: 'ellipsis',\r
    whiteSpace: 'nowrap',\r
  };\r
\r
  return (\r
    <div style={wrapperStyle}>\r
      {/* Table Header */}\r
      <Fade delayFrames={delayFrames} inFrames={12}>\r
        <div style={headerRowStyle}>\r
          {columns.map((col) => {\r
            const isHighlightedCol = highlightCol === col.key;\r
            return (\r
              <div\r
                key={col.key}\r
                style={{\r
                  ...baseCellStyle,\r
                  flex: col.width ? undefined : 1,\r
                  width: col.width,\r
                  textAlign: col.align ?? 'left',\r
                  fontWeight: 700,\r
                  color: isHighlightedCol ? resolvedAccent : theme.colors.textPrimary,\r
                }}\r
              >\r
                {col.label}\r
              </div>\r
            );\r
          })}\r
        </div>\r
      </Fade>\r
\r
      {/* Staggered Rows */}\r
      <div>\r
        {rows.map((row, rowIdx) => {\r
          const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;\r
          const isHighlightedRow = highlightRow === rowIdx;\r
\r
          return (\r
            <Fade key={\`row-\${rowIdx}\`} delayFrames={rowDelay} inFrames={12}>\r
              <SpringSlide delayFrames={rowDelay} fromY={14} damping={20} stiffness={130}>\r
                <div\r
                  style={{\r
                    display: 'flex',\r
                    flexDirection: 'row',\r
                    alignItems: 'center',\r
                    backgroundColor: isHighlightedRow\r
                      ? theme.colors.accentSoft\r
                      : 'transparent',\r
                    borderBottom:\r
                      rowIdx < rows.length - 1\r
                        ? \`1px solid \${theme.colors.borderSubtle}\`\r
                        : 'none',\r
                  }}\r
                >\r
                  {columns.map((col) => {\r
                    const isHighlightedCell =\r
                      isHighlightedRow || highlightCol === col.key;\r
                    return (\r
                      <div\r
                        key={\`\${rowIdx}-\${col.key}\`}\r
                        style={{\r
                          ...baseCellStyle,\r
                          flex: col.width ? undefined : 1,\r
                          width: col.width,\r
                          textAlign: col.align ?? 'left',\r
                          fontWeight: isHighlightedCell ? 600 : 400,\r
                          color: isHighlightedCell\r
                            ? theme.colors.textPrimary\r
                            : theme.colors.textSecondary,\r
                        }}\r
                      >\r
                        {row[col.key]}\r
                      </div>\r
                    );\r
                  })}\r
                </div>\r
              </SpringSlide>\r
            </Fade>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};