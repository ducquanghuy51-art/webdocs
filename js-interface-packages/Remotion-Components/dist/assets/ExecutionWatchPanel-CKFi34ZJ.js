var e=`import React from 'react';\r
import {Latex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
\r
export interface WatchVariable {\r
  name: string;\r
  latexName?: string;\r
  value: string | number | boolean | null;\r
  type?: string;\r
  changed?: boolean;\r
}\r
\r
export interface ArrayPointer {\r
  name: string;\r
  index: number;\r
  color?: string;\r
}\r
\r
export interface ArrayWatchState {\r
  name?: string;\r
  values: Array<string | number>;\r
  pointers?: ArrayPointer[];\r
  highlightedIndices?: number[];\r
  sortedIndices?: number[];\r
}\r
\r
export interface CallStackFrame {\r
  id?: string;\r
  fn: string;\r
  args?: string;\r
  state?: 'active' | 'waiting' | 'returning';\r
  returnValue?: string | number;\r
}\r
\r
export interface ExecutionSnapshot {\r
  startFrame: number;\r
  label?: string;\r
  line?: number;\r
  variables?: WatchVariable[];\r
  arrayState?: ArrayWatchState;\r
  callStack?: CallStackFrame[];\r
}\r
\r
export interface ExecutionWatchPanelProps {\r
  title?: string;\r
  snapshots?: ExecutionSnapshot[];\r
  variables?: WatchVariable[];\r
  arrayState?: ArrayWatchState;\r
  callStack?: CallStackFrame[];\r
  width?: number | string;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
const colorWithAlpha = (hexOrCss: string, alpha: number, fallback: string): string => {\r
  const hex = hexOrCss.trim().replace('#', '');\r
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {\r
    const r = parseInt(hex.slice(0, 2), 16);\r
    const g = parseInt(hex.slice(2, 4), 16);\r
    const b = parseInt(hex.slice(4, 6), 16);\r
    return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;\r
  }\r
  return fallback;\r
};\r
\r
const formatValue = (val: string | number | boolean | null): string => {\r
  if (val === null) return 'None';\r
  if (typeof val === 'string') return val;\r
  return String(val);\r
};\r
\r
export const ExecutionWatchPanel: React.FC<ExecutionWatchPanelProps> = ({\r
  title = 'Execution State',\r
  snapshots,\r
  variables,\r
  arrayState,\r
  callStack,\r
  width = 580,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  let activeSnapshot: ExecutionSnapshot | undefined;\r
  let prevSnapshot: ExecutionSnapshot | undefined;\r
  let stepProgress = 1;\r
\r
  if (snapshots && snapshots.length > 0) {\r
    const sorted = [...snapshots].sort((a, b) => a.startFrame - b.startFrame);\r
    let activeIdx = 0;\r
    for (let i = 0; i < sorted.length; i += 1) {\r
      if (frame >= sorted[i].startFrame) {\r
        activeIdx = i;\r
      }\r
    }\r
    activeSnapshot = sorted[activeIdx];\r
    prevSnapshot = activeIdx > 0 ? sorted[activeIdx - 1] : undefined;\r
    if (activeIdx > 0) {\r
      stepProgress = spring({\r
        frame: Math.max(0, frame - activeSnapshot.startFrame),\r
        fps,\r
        config: {damping: 20, stiffness: 150},\r
      });\r
    }\r
  }\r
\r
  const resolvedVars = activeSnapshot?.variables ?? variables;\r
  const resolvedArray = activeSnapshot?.arrayState ?? arrayState;\r
  const resolvedStack = activeSnapshot?.callStack ?? callStack;\r
\r
  const prevVarsMap = new Map<string, WatchVariable>(\r
    (prevSnapshot?.variables ?? []).map((v) => [v.name, v])\r
  );\r
  const prevPointersMap = new Map<string, number>(\r
    (prevSnapshot?.arrayState?.pointers ?? []).map((p) => [p.name, p.index])\r
  );\r
\r
  const cellWidth = 56;\r
  const cellGap = 8;\r
\r
  const accentGlowBg = colorWithAlpha(\r
    resolvedAccent,\r
    theme.mode === 'light' ? 0.14 : 0.2,\r
    theme.colors.accentSoft\r
  );\r
  const successGlowBg = colorWithAlpha(\r
    theme.colors.success,\r
    theme.mode === 'light' ? 0.14 : 0.18,\r
    'rgba(52, 211, 153, 0.18)'\r
  );\r
  const warningGlowBg = colorWithAlpha(\r
    theme.colors.warning,\r
    theme.mode === 'light' ? 0.16 : 0.2,\r
    'rgba(251, 191, 36, 0.2)'\r
  );\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label="Execution memory and call stack watch panel"\r
      style={{\r
        width,\r
        maxWidth: '100%',\r
        backgroundColor: theme.colors.surfaceCode,\r
        border: \`1px solid \${theme.colors.border}\`,\r
        borderRadius: 14,\r
        fontFamily: theme.typography.fontFamily,\r
        boxSizing: 'border-box',\r
        overflow: 'hidden',\r
        ...style,\r
      }}\r
    >\r
      {/* Header */}\r
      <div\r
        style={{\r
          display: 'flex',\r
          flexDirection: 'row',\r
          alignItems: 'center',\r
          justifyContent: 'space-between',\r
          padding: '12px 20px',\r
          backgroundColor: theme.colors.surfaceCodeHeader,\r
          borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
        }}\r
      >\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
          <span\r
            style={{\r
              width: 9,\r
              height: 9,\r
              borderRadius: '50%',\r
              backgroundColor: resolvedAccent,\r
            }}\r
          />\r
          <span style={{fontSize: 17, fontWeight: 700, color: theme.colors.textPrimary}}>\r
            {title}\r
          </span>\r
        </div>\r
\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8}}>\r
          {activeSnapshot?.line !== undefined && (\r
            <span\r
              style={{\r
                fontSize: 13,\r
                fontWeight: 600,\r
                fontFamily: theme.typography.monoFamily,\r
                padding: '2px 8px',\r
                borderRadius: 6,\r
                backgroundColor: accentGlowBg,\r
                color: resolvedAccent,\r
              }}\r
            >\r
              Line {activeSnapshot.line}\r
            </span>\r
          )}\r
          {activeSnapshot?.label && (\r
            <span style={{fontSize: 14, color: theme.colors.textSecondary, fontWeight: 500}}>\r
              {activeSnapshot.label}\r
            </span>\r
          )}\r
        </div>\r
      </div>\r
\r
      <div style={{padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 18}}>\r
        {/* 1. Variables Watch */}\r
        {resolvedVars && resolvedVars.length > 0 && (\r
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>\r
            <span\r
              style={{\r
                fontSize: 13,\r
                fontWeight: 700,\r
                letterSpacing: '0.06em',\r
                textTransform: 'uppercase',\r
                color: theme.colors.textMuted,\r
              }}\r
            >\r
              Variables\r
            </span>\r
            <div\r
              style={{\r
                display: 'grid',\r
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',\r
                gap: 10,\r
              }}\r
            >\r
              {resolvedVars.map((v) => {\r
                const prevVar = prevVarsMap.get(v.name);\r
                const isChanged =\r
                  v.changed ??\r
                  (prevVar !== undefined && formatValue(prevVar.value) !== formatValue(v.value));\r
                const pulseOpacity = isChanged\r
                  ? interpolate(stepProgress, [0, 0.4, 1], [0.55, 1, 0.9])\r
                  : 1;\r
\r
                return (\r
                  <div\r
                    key={v.name}\r
                    style={{\r
                      padding: '10px 12px',\r
                      borderRadius: 10,\r
                      backgroundColor: isChanged ? warningGlowBg : theme.colors.surface,\r
                      border: \`1.5px solid \${\r
                        isChanged ? theme.colors.warning : theme.colors.borderSubtle\r
                      }\`,\r
                      display: 'flex',\r
                      flexDirection: 'row',\r
                      alignItems: 'center',\r
                      justifyContent: 'space-between',\r
                      gap: 10,\r
                      opacity: pulseOpacity,\r
                    }}\r
                  >\r
                    <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>\r
                      {v.latexName ? (\r
                        <Latex\r
                          latex={v.latexName}\r
                          fontSize={17}\r
                          color={theme.colors.textSecondary}\r
                        />\r
                      ) : (\r
                        <span\r
                          style={{\r
                            fontFamily: theme.typography.monoFamily,\r
                            fontSize: 16,\r
                            fontWeight: 600,\r
                            color: theme.colors.textSecondary,\r
                          }}\r
                        >\r
                          {v.name}\r
                        </span>\r
                      )}\r
                      {v.type && (\r
                        <span\r
                          style={{\r
                            fontSize: 12,\r
                            fontFamily: theme.typography.monoFamily,\r
                            color: theme.colors.textMuted,\r
                          }}\r
                        >\r
                          {v.type}\r
                        </span>\r
                      )}\r
                    </div>\r
                    <span\r
                      style={{\r
                        fontFamily: theme.typography.monoFamily,\r
                        fontSize: 19,\r
                        fontWeight: 700,\r
                        color: isChanged ? theme.colors.warning : theme.colors.textPrimary,\r
                        fontVariantNumeric: 'tabular-nums',\r
                      }}\r
                    >\r
                      {formatValue(v.value)}\r
                    </span>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          </div>\r
        )}\r
\r
        {/* 2. Array Pointer Strip */}\r
        {resolvedArray && resolvedArray.values.length > 0 && (\r
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>\r
            <span\r
              style={{\r
                fontSize: 13,\r
                fontWeight: 700,\r
                letterSpacing: '0.06em',\r
                textTransform: 'uppercase',\r
                color: theme.colors.textMuted,\r
              }}\r
            >\r
              {resolvedArray.name ? \`Array: \${resolvedArray.name}\` : 'Array'}\r
            </span>\r
\r
            <div\r
              style={{\r
                position: 'relative',\r
                paddingTop: resolvedArray.pointers && resolvedArray.pointers.length > 0 ? 34 : 4,\r
                paddingBottom: 24,\r
              }}\r
            >\r
              {/* Animated sliding pointers */}\r
              {resolvedArray.pointers &&\r
                resolvedArray.pointers.map((ptr, pIdx) => {\r
                  const prevIdx = prevPointersMap.get(ptr.name) ?? ptr.index;\r
                  const interpIdx = interpolate(stepProgress, [0, 1], [prevIdx, ptr.index]);\r
                  const ptrColor = ptr.color ?? resolvedAccent;\r
                  const centerX = interpIdx * (cellWidth + cellGap) + cellWidth / 2;\r
\r
                  // Slight vertical stagger if two pointers share the same cell\r
                  const overlappingBefore = (resolvedArray.pointers ?? [])\r
                    .slice(0, pIdx)\r
                    .filter((other) => other.index === ptr.index).length;\r
                  const topY = Math.max(0, 4 - overlappingBefore * 16);\r
\r
                  return (\r
                    <div\r
                      key={\`ptr-\${ptr.name}\`}\r
                      style={{\r
                        position: 'absolute',\r
                        left: centerX,\r
                        top: topY,\r
                        transform: 'translateX(-50%)',\r
                        display: 'flex',\r
                        flexDirection: 'column',\r
                        alignItems: 'center',\r
                        pointerEvents: 'none',\r
                        zIndex: 2 + pIdx,\r
                      }}\r
                    >\r
                      <span\r
                        style={{\r
                          padding: '1px 7px',\r
                          borderRadius: 5,\r
                          backgroundColor: ptrColor,\r
                          color: theme.colors.textOnAccent,\r
                          fontFamily: theme.typography.monoFamily,\r
                          fontSize: 13,\r
                          fontWeight: 700,\r
                          lineHeight: '18px',\r
                        }}\r
                      >\r
                        {ptr.name}\r
                      </span>\r
                      <svg width={10} height={8} viewBox="0 0 10 8" aria-hidden="true">\r
                        <polygon points="5,8 0,0 10,0" fill={ptrColor} />\r
                      </svg>\r
                    </div>\r
                  );\r
                })}\r
\r
              {/* Array cells */}\r
              <div style={{display: 'flex', flexDirection: 'row', gap: cellGap}}>\r
                {resolvedArray.values.map((val, idx) => {\r
                  const isHighlighted = (resolvedArray.highlightedIndices ?? []).includes(idx);\r
                  const isSorted = (resolvedArray.sortedIndices ?? []).includes(idx);\r
                  const bg = isSorted\r
                    ? successGlowBg\r
                    : isHighlighted\r
                      ? accentGlowBg\r
                      : theme.colors.surface;\r
                  const borderColor = isSorted\r
                    ? theme.colors.success\r
                    : isHighlighted\r
                      ? resolvedAccent\r
                      : theme.colors.border;\r
\r
                  return (\r
                    <div\r
                      key={\`cell-\${idx}\`}\r
                      style={{\r
                        position: 'relative',\r
                        width: cellWidth,\r
                        height: 48,\r
                        borderRadius: 8,\r
                        backgroundColor: bg,\r
                        border: \`1.5px solid \${borderColor}\`,\r
                        display: 'flex',\r
                        alignItems: 'center',\r
                        justifyContent: 'center',\r
                        fontFamily: theme.typography.monoFamily,\r
                        fontSize: 19,\r
                        fontWeight: 700,\r
                        color: theme.colors.textPrimary,\r
                        fontVariantNumeric: 'tabular-nums',\r
                        boxSizing: 'border-box',\r
                        flexShrink: 0,\r
                      }}\r
                    >\r
                      <span>{String(val)}</span>\r
                      <span\r
                        style={{\r
                          position: 'absolute',\r
                          bottom: -21,\r
                          fontSize: 12,\r
                          fontWeight: 500,\r
                          color: theme.colors.textMuted,\r
                        }}\r
                      >\r
                        [{idx}]\r
                      </span>\r
                    </div>\r
                  );\r
                })}\r
              </div>\r
            </div>\r
          </div>\r
        )}\r
\r
        {/* 3. Call Stack */}\r
        {resolvedStack && resolvedStack.length > 0 && (\r
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>\r
            <span\r
              style={{\r
                fontSize: 13,\r
                fontWeight: 700,\r
                letterSpacing: '0.06em',\r
                textTransform: 'uppercase',\r
                color: theme.colors.textMuted,\r
              }}\r
            >\r
              Call Stack\r
            </span>\r
            <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 7}}>\r
              {resolvedStack.map((sf, sIdx) => {\r
                const isTop = sIdx === resolvedStack.length - 1;\r
                const frameState = sf.state ?? (isTop ? 'active' : 'waiting');\r
                const isReturning = frameState === 'returning';\r
                const frameBorder = isReturning\r
                  ? theme.colors.success\r
                  : frameState === 'active'\r
                    ? resolvedAccent\r
                    : theme.colors.borderSubtle;\r
                const frameBg = isReturning\r
                  ? successGlowBg\r
                  : frameState === 'active'\r
                    ? accentGlowBg\r
                    : theme.colors.surface;\r
\r
                const slideY =\r
                  isTop && prevSnapshot\r
                    ? interpolate(stepProgress, [0, 1], [8, 0])\r
                    : 0;\r
\r
                return (\r
                  <div\r
                    key={sf.id ?? \`\${sf.fn}-\${sf.args ?? ''}-\${sIdx}\`}\r
                    style={{\r
                      padding: '9px 14px',\r
                      borderRadius: 8,\r
                      backgroundColor: frameBg,\r
                      border: \`1.5px solid \${frameBorder}\`,\r
                      display: 'flex',\r
                      flexDirection: 'row',\r
                      alignItems: 'center',\r
                      justifyContent: 'space-between',\r
                      fontFamily: theme.typography.monoFamily,\r
                      fontSize: 16,\r
                      transform: \`translateY(\${slideY}px)\`,\r
                      opacity: frameState === 'waiting' ? 0.72 : 1,\r
                    }}\r
                  >\r
                    <span\r
                      style={{\r
                        color: theme.colors.textPrimary,\r
                        fontWeight: frameState === 'waiting' ? 500 : 700,\r
                      }}\r
                    >\r
                      {sf.fn}({sf.args ?? ''})\r
                    </span>\r
                    <span\r
                      style={{\r
                        fontSize: 13,\r
                        fontWeight: 700,\r
                        color: isReturning\r
                          ? theme.colors.success\r
                          : frameState === 'active'\r
                            ? resolvedAccent\r
                            : theme.colors.textMuted,\r
                      }}\r
                    >\r
                      {isReturning && sf.returnValue !== undefined\r
                        ? \`=> \${String(sf.returnValue)}\`\r
                        : frameState}\r
                    </span>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          </div>\r
        )}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};