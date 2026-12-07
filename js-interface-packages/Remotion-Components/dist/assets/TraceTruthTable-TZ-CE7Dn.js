var e=`import React from 'react';\r
import {Fade, SpringSlide, toRgba, useSafeFrame, useVideoTheme} from '@lib/core';\r
\r
export type TraceCellState = 'read' | 'write' | 'compare' | 'match' | 'muted';\r
\r
export interface TraceColumnGroup {\r
  label: React.ReactNode;\r
  colSpan: number;\r
  accent?: 'input' | 'output' | 'neutral';\r
}\r
\r
export interface TraceTableColumn {\r
  key: string;\r
  label: React.ReactNode;\r
  align?: 'left' | 'center' | 'right';\r
  width?: number | string;\r
  role?: 'step' | 'input' | 'output' | 'pointer' | 'state';\r
}\r
\r
export interface TraceTableRow {\r
  stepLabel?: React.ReactNode;\r
  values: Record<string, React.ReactNode>;\r
  cellStates?: Record<string, TraceCellState>;\r
  rowState?: 'normal' | 'highlight' | 'match' | 'error';\r
  note?: React.ReactNode;\r
}\r
\r
export interface TraceTruthTableProps {\r
  mode?: 'trace' | 'truth';\r
  title?: React.ReactNode;\r
  subtitle?: React.ReactNode;\r
  columnGroups?: TraceColumnGroup[];\r
  columns: TraceTableColumn[];\r
  rows: TraceTableRow[];\r
  /** Explicit step index to focus; when omitted in trace mode, advances automatically over frames. */\r
  activeStep?: number;\r
  framesPerStep?: number;\r
  delayFrames?: number;\r
  /** Stagger interval between rows in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  rowStaggerFrames?: number;\r
  progressiveReveal?: boolean;\r
  showStepColumn?: boolean;\r
  stepColumnLabel?: React.ReactNode;\r
  showLegend?: boolean;\r
  width?: number | string;\r
  compact?: boolean;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const TraceTruthTable: React.FC<TraceTruthTableProps> = ({\r
  mode = 'trace',\r
  title,\r
  subtitle,\r
  columnGroups,\r
  columns,\r
  rows,\r
  activeStep,\r
  framesPerStep = 22,\r
  delayFrames = 0,\r
  staggerFrames,\r
  rowStaggerFrames = 4,\r
  progressiveReveal,\r
  showStepColumn = mode === 'trace',\r
  stepColumnLabel = 'Bước',\r
  showLegend = mode === 'trace',\r
  width = 1160,\r
  compact = false,\r
  ariaLabel,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;\r
\r
  const resolvedAria =\r
    ariaLabel ??\r
    (mode === 'truth' ? 'Logic truth table' : 'Algorithm execution trace table');\r
\r
  const isProgressive = progressiveReveal ?? mode === 'trace';\r
  const totalRows = rows.length;\r
  const elapsed = Math.max(0, frame - delayFrames);\r
  const computedActiveStep =\r
    activeStep !== undefined\r
      ? Math.max(-1, Math.min(totalRows - 1, activeStep))\r
      : mode === 'trace' && totalRows > 0\r
        ? Math.min(totalRows - 1, Math.floor(elapsed / Math.max(1, framesPerStep)))\r
        : -1;\r
\r
  const cellPad = compact ? '10px 14px' : '14px 18px';\r
  const fontSize = Math.round(theme.typography.bodySize * (compact ? 0.78 : 0.84));\r
\r
  const getCellPalette = (state?: TraceCellState) => {\r
    if (state === 'write') {\r
      return {\r
        bg: theme.mode === 'dark' ? 'rgba(56, 189, 248, 0.22)' : 'rgba(2, 132, 199, 0.16)',\r
        border: theme.colors.accent,\r
        color: theme.colors.textPrimary,\r
      };\r
    }\r
    if (state === 'read') {\r
      return {\r
        bg: theme.mode === 'dark' ? 'rgba(251, 191, 36, 0.2)' : 'rgba(217, 119, 6, 0.15)',\r
        border: theme.colors.warning,\r
        color: theme.colors.textPrimary,\r
      };\r
    }\r
    if (state === 'compare') {\r
      const compareColor = theme.colors.seriesPalette[1] ?? theme.colors.accent;\r
      return {\r
        bg: toRgba(compareColor, theme.mode === 'dark' ? 0.22 : 0.14, theme.colors.accentSoft),\r
        border: compareColor,\r
        color: theme.colors.textPrimary,\r
      };\r
    }\r
    if (state === 'match') {\r
      return {\r
        bg: theme.mode === 'dark' ? 'rgba(52, 211, 153, 0.24)' : 'rgba(5, 150, 105, 0.16)',\r
        border: theme.colors.success,\r
        color: theme.colors.textPrimary,\r
      };\r
    }\r
    if (state === 'muted') {\r
      return {\r
        bg: 'transparent',\r
        border: 'transparent',\r
        color: theme.colors.textMuted,\r
      };\r
    }\r
    return null;\r
  };\r
\r
  const activeRowNote =\r
    mode === 'trace' && computedActiveStep >= 0 && rows[computedActiveStep]?.note\r
      ? rows[computedActiveStep].note\r
      : null;\r
\r
  const getColumnWidthStyle = (colWidth?: number | string): React.CSSProperties =>\r
    colWidth !== undefined ? {width: colWidth, flex: '0 0 auto'} : {flex: 1, minWidth: 0};\r
\r
  return (\r
    <div\r
      aria-label={resolvedAria}\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: theme.colors.surfaceOverlay,\r
        border: \`1px solid \${theme.colors.border}\`,\r
        borderRadius: 14,\r
        overflow: 'hidden',\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        ...style,\r
      }}\r
    >\r
      {/* Title & Legend Header */}\r
      {(title || subtitle || showLegend) && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexWrap: 'wrap',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            gap: 16,\r
            padding: '16px 22px',\r
            backgroundColor: theme.colors.surfaceElevated,\r
            borderBottom: \`1px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>\r
            {title && (\r
              <div\r
                style={{\r
                  fontSize: Math.round(theme.typography.bodySize * 0.92),\r
                  fontWeight: 700,\r
                  color: theme.colors.textPrimary,\r
                }}\r
              >\r
                {title}\r
              </div>\r
            )}\r
            {subtitle && (\r
              <div\r
                style={{\r
                  fontSize: Math.round(theme.typography.bodySize * 0.72),\r
                  color: theme.colors.textSecondary,\r
                }}\r
              >\r
                {subtitle}\r
              </div>\r
            )}\r
          </div>\r
\r
          {showLegend && (\r
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center'}}>\r
              {(\r
                [\r
                  {state: 'read', label: 'Đọc (Read)'},\r
                  {state: 'write', label: 'Ghi (Write)'},\r
                  {state: 'compare', label: 'So sánh'},\r
                  {state: 'match', label: 'Kết quả'},\r
                ] as const\r
              ).map((item) => {\r
                const pal = getCellPalette(item.state)!;\r
                return (\r
                  <div\r
                    key={item.state}\r
                    style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 16}}\r
                  >\r
                    <span\r
                      style={{\r
                        display: 'inline-block',\r
                        width: 14,\r
                        height: 14,\r
                        borderRadius: 4,\r
                        backgroundColor: pal.bg,\r
                        border: \`2px solid \${pal.border}\`,\r
                      }}\r
                    />\r
                    <span style={{color: theme.colors.textSecondary, fontWeight: 600}}>\r
                      {item.label}\r
                    </span>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          )}\r
        </div>\r
      )}\r
\r
      {/* Optional Column Groups Row */}\r
      {columnGroups && columnGroups.length > 0 && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            backgroundColor: theme.colors.surfaceElevated,\r
            borderBottom: \`1px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          {showStepColumn && (\r
            <div\r
              style={{\r
                width: 112,\r
                flex: '0 0 auto',\r
                padding: '10px 14px',\r
                borderRight: \`1px solid \${theme.colors.border}\`,\r
                boxSizing: 'border-box',\r
              }}\r
            />\r
          )}\r
          {columnGroups.map((grp, gIdx) => {\r
            const grpAccent =\r
              grp.accent === 'input'\r
                ? theme.colors.accent\r
                : grp.accent === 'output'\r
                  ? theme.colors.success\r
                  : theme.colors.textSecondary;\r
            return (\r
              <div\r
                key={\`cgrp-\${gIdx}\`}\r
                style={{\r
                  flex: grp.colSpan,\r
                  padding: '10px 14px',\r
                  textAlign: 'center',\r
                  fontSize: Math.round(fontSize * 0.88),\r
                  fontWeight: 700,\r
                  letterSpacing: '0.03em',\r
                  color: grpAccent,\r
                  borderRight:\r
                    gIdx < columnGroups.length - 1\r
                      ? \`1px solid \${theme.colors.border}\`\r
                      : 'none',\r
                  boxSizing: 'border-box',\r
                }}\r
              >\r
                {grp.label}\r
              </div>\r
            );\r
          })}\r
        </div>\r
      )}\r
\r
      {/* Column Headers */}\r
      <Fade delayFrames={delayFrames} inFrames={10}>\r
        <div\r
          style={{\r
            display: 'flex',\r
            flexDirection: 'row',\r
            alignItems: 'center',\r
            backgroundColor: theme.colors.surfaceElevated,\r
            borderBottom: \`2px solid \${theme.colors.border}\`,\r
          }}\r
        >\r
          {showStepColumn && (\r
            <div\r
              style={{\r
                width: 112,\r
                flex: '0 0 auto',\r
                padding: cellPad,\r
                fontSize,\r
                fontWeight: 700,\r
                color: theme.colors.textMuted,\r
                borderRight: \`1px solid \${theme.colors.borderSubtle}\`,\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              {stepColumnLabel}\r
            </div>\r
          )}\r
          {columns.map((col, cIdx) => {\r
            const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;\r
            const isOutputBoundary =\r
              mode === 'truth' && prevCol?.role === 'input' && col.role === 'output';\r
            const roleColor =\r
              col.role === 'output'\r
                ? theme.colors.success\r
                : col.role === 'pointer'\r
                  ? theme.colors.warning\r
                  : theme.colors.textPrimary;\r
            return (\r
              <div\r
                key={col.key}\r
                style={{\r
                  ...getColumnWidthStyle(col.width),\r
                  padding: cellPad,\r
                  textAlign: col.align ?? (mode === 'truth' ? 'center' : 'center'),\r
                  fontSize,\r
                  fontWeight: 700,\r
                  color: roleColor,\r
                  fontFamily:\r
                    col.role === 'pointer'\r
                      ? theme.typography.monoFamily\r
                      : theme.typography.fontFamily,\r
                  borderLeft: isOutputBoundary\r
                    ? \`2px solid \${theme.colors.border}\`\r
                    : cIdx > 0\r
                      ? \`1px solid \${theme.colors.borderSubtle}\`\r
                      : 'none',\r
                  boxSizing: 'border-box',\r
                }}\r
              >\r
                {col.label}\r
              </div>\r
            );\r
          })}\r
        </div>\r
      </Fade>\r
\r
      {/* Rows */}\r
      <div>\r
        {rows.map((row, rIdx) => {\r
          const stepDelay =\r
            mode === 'trace' && isProgressive\r
              ? delayFrames + rIdx * (activeStep !== undefined ? resolvedStagger : framesPerStep)\r
              : delayFrames + 4 + rIdx * resolvedStagger;\r
          const isVisible = frame >= stepDelay || !isProgressive;\r
          const isActiveStep = mode === 'trace' && computedActiveStep === rIdx;\r
\r
          const rowBg =\r
            row.rowState === 'match'\r
              ? theme.mode === 'dark'\r
                ? 'rgba(52, 211, 153, 0.14)'\r
                : 'rgba(5, 150, 105, 0.10)'\r
              : row.rowState === 'error'\r
                ? theme.mode === 'dark'\r
                  ? 'rgba(248, 113, 113, 0.14)'\r
                  : 'rgba(220, 38, 38, 0.10)'\r
                : isActiveStep || row.rowState === 'highlight'\r
                  ? theme.colors.accentSoft\r
                  : rIdx % 2 === 1\r
                    ? theme.mode === 'dark'\r
                      ? 'rgba(255,255,255,0.02)'\r
                      : 'rgba(15,23,42,0.02)'\r
                    : 'transparent';\r
\r
          return (\r
            <Fade\r
              key={\`tr-\${rIdx}\`}\r
              delayFrames={isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger}\r
              inFrames={10}\r
            >\r
              <SpringSlide\r
                delayFrames={isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger}\r
                fromY={10}\r
                damping={20}\r
                stiffness={140}\r
              >\r
                <div\r
                  style={{\r
                    display: 'flex',\r
                    flexDirection: 'row',\r
                    alignItems: 'stretch',\r
                    backgroundColor: rowBg,\r
                    opacity: isVisible ? 1 : 0,\r
                    borderBottom:\r
                      rIdx < rows.length - 1\r
                        ? \`1px solid \${theme.colors.borderSubtle}\`\r
                        : 'none',\r
                    borderLeft: isActiveStep\r
                      ? \`4px solid \${theme.colors.accent}\`\r
                      : '4px solid transparent',\r
                  }}\r
                >\r
                  {showStepColumn && (\r
                    <div\r
                      style={{\r
                        width: 108,\r
                        flex: '0 0 auto',\r
                        padding: cellPad,\r
                        fontSize: Math.round(fontSize * 0.92),\r
                        fontWeight: isActiveStep ? 700 : 600,\r
                        color: isActiveStep ? theme.colors.accent : theme.colors.textMuted,\r
                        borderRight: \`1px solid \${theme.colors.borderSubtle}\`,\r
                        fontVariantNumeric: 'tabular-nums',\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        boxSizing: 'border-box',\r
                      }}\r
                    >\r
                      {row.stepLabel ?? \`#\${rIdx + 1}\`}\r
                    </div>\r
                  )}\r
\r
                  {columns.map((col, cIdx) => {\r
                    const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;\r
                    const isOutputBoundary =\r
                      mode === 'truth' && prevCol?.role === 'input' && col.role === 'output';\r
                    const cellState = row.cellStates?.[col.key];\r
                    const cellPalette = getCellPalette(cellState);\r
\r
                    return (\r
                      <div\r
                        key={\`tc-\${rIdx}-\${col.key}\`}\r
                        style={{\r
                          ...getColumnWidthStyle(col.width),\r
                          padding: cellPad,\r
                          textAlign: col.align ?? 'center',\r
                          fontSize,\r
                          fontWeight:\r
                            cellPalette || isActiveStep || col.role === 'output' ? 600 : 400,\r
                          fontFamily:\r
                            col.role === 'pointer' || col.role === 'state'\r
                              ? theme.typography.monoFamily\r
                              : theme.typography.fontFamily,\r
                          fontVariantNumeric: 'tabular-nums',\r
                          color: cellPalette\r
                            ? cellPalette.color\r
                            : isActiveStep\r
                              ? theme.colors.textPrimary\r
                              : theme.colors.textSecondary,\r
                          backgroundColor: cellPalette ? cellPalette.bg : 'transparent',\r
                          boxShadow: cellPalette\r
                            ? \`inset 0 0 0 2px \${cellPalette.border}\`\r
                            : undefined,\r
                          borderLeft: isOutputBoundary\r
                            ? \`2px solid \${theme.colors.border}\`\r
                            : cIdx > 0\r
                              ? \`1px solid \${theme.colors.borderSubtle}\`\r
                              : 'none',\r
                          display: 'flex',\r
                          alignItems: 'center',\r
                          justifyContent:\r
                            col.align === 'left'\r
                              ? 'flex-start'\r
                              : col.align === 'right'\r
                                ? 'flex-end'\r
                                : 'center',\r
                          wordBreak: 'break-word',\r
                          boxSizing: 'border-box',\r
                        }}\r
                      >\r
                        {row.values[col.key]}\r
                      </div>\r
                    );\r
                  })}\r
                </div>\r
              </SpringSlide>\r
            </Fade>\r
          );\r
        })}\r
      </div>\r
\r
      {/* Synchronized Step Explanation Banner */}\r
      {activeRowNote && (\r
        <div\r
          style={{\r
            padding: '12px 22px',\r
            backgroundColor: theme.colors.surfaceElevated,\r
            borderTop: \`1px solid \${theme.colors.border}\`,\r
            display: 'flex',\r
            alignItems: 'center',\r
            gap: 12,\r
            fontSize: Math.round(fontSize * 0.9),\r
            color: theme.colors.textPrimary,\r
          }}\r
        >\r
          <span\r
            style={{\r
              padding: '3px 10px',\r
              borderRadius: 6,\r
              backgroundColor: theme.colors.accentSoft,\r
              color: theme.colors.accent,\r
              fontWeight: 700,\r
              fontSize: Math.round(fontSize * 0.8),\r
              fontVariantNumeric: 'tabular-nums',\r
            }}\r
          >\r
            {rows[computedActiveStep]?.stepLabel ?? \`Bước \${computedActiveStep + 1}\`}\r
          </span>\r
          <div style={{color: theme.colors.textSecondary}}>{activeRowNote}</div>\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
`;export{e as default};