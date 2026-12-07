var e=`import React from 'react';\r
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
import {interpolate, spring} from 'remotion';\r
\r
export type FileTreeStatus = 'added' | 'modified' | 'deleted' | 'active';\r
\r
export interface FileTreeNode {\r
  name: string;\r
  path?: string;\r
  kind: 'folder' | 'file';\r
  status?: FileTreeStatus;\r
  badge?: string;\r
  description?: string;\r
  expanded?: boolean;\r
  expandAtFrame?: number;\r
  children?: FileTreeNode[];\r
}\r
\r
export interface FileTreeActiveStep {\r
  path: string;\r
  startFrame: number;\r
}\r
\r
export interface FileTreeExplorerProps {\r
  title?: string;\r
  nodes: FileTreeNode[];\r
  activePath?: string;\r
  activeSteps?: FileTreeActiveStep[];\r
  delayFrames?: number;\r
  staggerFrames?: number;\r
  width?: number | string;\r
  rowHeight?: number;\r
  fontSize?: number;\r
  showIndentGuides?: boolean;\r
  accentColor?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface FlattenedTreeItem {\r
  node: FileTreeNode;\r
  fullPath: string;\r
  depth: number;\r
  isExpanded: boolean;\r
  appearFrame: number;\r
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
const getFileColor = (\r
  filename: string,\r
  colors: {accent: string; warning: string; success: string; danger: string; textMuted: string}\r
): string => {\r
  const lower = filename.toLowerCase();\r
  if (lower.endsWith('.py')) return colors.accent;\r
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return colors.danger;\r
  if (lower.endsWith('.css') || lower.endsWith('.scss')) return colors.accent;\r
  if (lower.endsWith('.js') || lower.endsWith('.jsx') || lower.endsWith('.json')) return colors.warning;\r
  if (lower.endsWith('.ts') || lower.endsWith('.tsx')) return colors.accent;\r
  if (lower.endsWith('.sql')) return colors.success;\r
  if (lower.endsWith('.cpp') || lower.endsWith('.hpp') || lower.endsWith('.h')) return colors.accent;\r
  return colors.textMuted;\r
};\r
\r
const flattenNodes = (\r
  nodes: FileTreeNode[],\r
  frame: number,\r
  delayFrames: number,\r
  staggerFrames: number,\r
  parentPath = '',\r
  depth = 0,\r
  counter = {idx: 0},\r
  parentAppearFrame = delayFrames\r
): FlattenedTreeItem[] => {\r
  const result: FlattenedTreeItem[] = [];\r
  for (const node of nodes) {\r
    const fullPath = node.path ?? (parentPath ? \`\${parentPath}/\${node.name}\` : node.name);\r
    const isExpanded =\r
      node.kind === 'folder'\r
        ? node.expandAtFrame !== undefined\r
          ? frame >= node.expandAtFrame\r
          : node.expanded ?? true\r
        : false;\r
    const appearFrame = Math.max(parentAppearFrame, delayFrames + counter.idx * staggerFrames);\r
    counter.idx += 1;\r
\r
    result.push({\r
      node,\r
      fullPath,\r
      depth,\r
      isExpanded,\r
      appearFrame,\r
    });\r
\r
    if (node.kind === 'folder' && isExpanded && node.children && node.children.length > 0) {\r
      const childBaseFrame =\r
        node.expandAtFrame !== undefined ? Math.max(appearFrame, node.expandAtFrame) : appearFrame;\r
      result.push(\r
        ...flattenNodes(\r
          node.children,\r
          frame,\r
          delayFrames,\r
          staggerFrames,\r
          fullPath,\r
          depth + 1,\r
          counter,\r
          childBaseFrame\r
        )\r
      );\r
    }\r
  }\r
  return result;\r
};\r
\r
export const FileTreeExplorer: React.FC<FileTreeExplorerProps> = ({\r
  title = 'PROJECT EXPLORER',\r
  nodes,\r
  activePath,\r
  activeSteps,\r
  delayFrames = 0,\r
  staggerFrames = 3,\r
  width = 480,\r
  rowHeight = 40,\r
  fontSize = 18,\r
  showIndentGuides = true,\r
  accentColor,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const resolvedAccent = accentColor ?? theme.colors.accent;\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const items = flattenNodes(nodes, frame, delayFrames, staggerFrames);\r
\r
  // Resolve active path across timeline steps or static activePath\r
  let currentActivePath = activePath;\r
  let prevActivePath = activePath;\r
  let stepProgress = 1;\r
\r
  if (activeSteps && activeSteps.length > 0) {\r
    const sorted = [...activeSteps].sort((a, b) => a.startFrame - b.startFrame);\r
    let activeIdx = 0;\r
    for (let i = 0; i < sorted.length; i += 1) {\r
      if (frame >= sorted[i].startFrame) {\r
        activeIdx = i;\r
      }\r
    }\r
    currentActivePath = sorted[activeIdx].path;\r
    prevActivePath = activeIdx > 0 ? sorted[activeIdx - 1].path : currentActivePath;\r
    if (activeIdx > 0) {\r
      stepProgress = spring({\r
        frame: Math.max(0, frame - sorted[activeIdx].startFrame),\r
        fps,\r
        config: {damping: 20, stiffness: 150},\r
      });\r
    }\r
  }\r
\r
  const targetRowIdx = currentActivePath\r
    ? items.findIndex((it) => it.fullPath === currentActivePath)\r
    : -1;\r
  const prevRowIdx = prevActivePath\r
    ? items.findIndex((it) => it.fullPath === prevActivePath)\r
    : targetRowIdx;\r
\r
  const activeBarRowIdx =\r
    targetRowIdx >= 0\r
      ? interpolate(\r
          stepProgress,\r
          [0, 1],\r
          [prevRowIdx >= 0 ? prevRowIdx : targetRowIdx, targetRowIdx]\r
        )\r
      : -1;\r
\r
  const paddingTop = 10;\r
  const paddingBottom = 12;\r
  const indentPx = 22;\r
\r
  const activeRowBg = colorWithAlpha(\r
    resolvedAccent,\r
    theme.mode === 'light' ? 0.14 : 0.2,\r
    theme.colors.accentSoft\r
  );\r
\r
  const getStatusMeta = (\r
    status?: FileTreeStatus,\r
    badge?: string\r
  ): {label: string; color: string; bg: string} | null => {\r
    if (!status && !badge) return null;\r
    if (status === 'added') {\r
      return {\r
        label: badge ?? 'A',\r
        color: theme.colors.success,\r
        bg: colorWithAlpha(theme.colors.success, 0.18, 'rgba(52, 211, 153, 0.18)'),\r
      };\r
    }\r
    if (status === 'modified') {\r
      return {\r
        label: badge ?? 'M',\r
        color: theme.colors.warning,\r
        bg: colorWithAlpha(theme.colors.warning, 0.18, 'rgba(251, 191, 36, 0.18)'),\r
      };\r
    }\r
    if (status === 'deleted') {\r
      return {\r
        label: badge ?? 'D',\r
        color: theme.colors.danger,\r
        bg: colorWithAlpha(theme.colors.danger, 0.18, 'rgba(248, 113, 113, 0.18)'),\r
      };\r
    }\r
    return {\r
      label: badge ?? 'ACTIVE',\r
      color: resolvedAccent,\r
      bg: activeRowBg,\r
    };\r
  };\r
\r
  return (\r
    <div\r
      role="tree"\r
      aria-label="Project file tree explorer"\r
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
      {/* Explorer Header */}\r
      <div\r
        style={{\r
          padding: '12px 18px',\r
          backgroundColor: theme.colors.surfaceCodeHeader,\r
          borderBottom: \`1px solid \${theme.colors.borderSubtle}\`,\r
          display: 'flex',\r
          flexDirection: 'row',\r
          alignItems: 'center',\r
          justifyContent: 'space-between',\r
        }}\r
      >\r
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>\r
          <svg width={17} height={17} viewBox="0 0 24 24" aria-hidden="true">\r
            <path\r
              d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"\r
              fill="none"\r
              stroke={resolvedAccent}\r
              strokeWidth={2}\r
              strokeLinejoin="round"\r
            />\r
          </svg>\r
          <span\r
            style={{\r
              fontSize: 14,\r
              fontWeight: 700,\r
              letterSpacing: '0.07em',\r
              color: theme.colors.textSecondary,\r
            }}\r
          >\r
            {title}\r
          </span>\r
        </div>\r
        <span\r
          style={{\r
            fontSize: 12,\r
            fontFamily: theme.typography.monoFamily,\r
            color: theme.colors.textMuted,\r
          }}\r
        >\r
          {items.length} items\r
        </span>\r
      </div>\r
\r
      {/* Tree rows */}\r
      <div\r
        style={{\r
          position: 'relative',\r
          paddingTop,\r
          paddingBottom,\r
        }}\r
      >\r
        {activeBarRowIdx >= 0 && (\r
          <div\r
            style={{\r
              position: 'absolute',\r
              left: 0,\r
              right: 0,\r
              top: paddingTop + activeBarRowIdx * rowHeight,\r
              height: rowHeight,\r
              backgroundColor: activeRowBg,\r
              borderLeft: \`4px solid \${resolvedAccent}\`,\r
              pointerEvents: 'none',\r
            }}\r
          />\r
        )}\r
\r
        {items.map((item, idx) => {\r
          const {node, fullPath, depth, isExpanded, appearFrame} = item;\r
          const isActive = fullPath === currentActivePath || node.status === 'active';\r
          const isDeleted = node.status === 'deleted';\r
          const local = Math.max(0, frame - appearFrame);\r
          const itemOpacity =\r
            frame < appearFrame\r
              ? 0\r
              : interpolate(local, [0, 8], [0, isDeleted ? 0.65 : 1], {\r
                  extrapolateLeft: 'clamp',\r
                  extrapolateRight: 'clamp',\r
                });\r
\r
          const statusMeta = getStatusMeta(node.status, node.badge);\r
          const fileIconColor = getFileColor(node.name, theme.colors);\r
\r
          return (\r
            <div\r
              key={fullPath}\r
              role="treeitem"\r
              aria-selected={isActive}\r
              aria-expanded={node.kind === 'folder' ? isExpanded : undefined}\r
              style={{\r
                position: 'relative',\r
                height: rowHeight,\r
                paddingLeft: 16 + depth * indentPx,\r
                paddingRight: 16,\r
                display: 'flex',\r
                flexDirection: 'row',\r
                alignItems: 'center',\r
                justifyContent: 'space-between',\r
                gap: 10,\r
                opacity: itemOpacity,\r
                boxSizing: 'border-box',\r
              }}\r
            >\r
              {/* Indentation guide lines */}\r
              {showIndentGuides &&\r
                depth > 0 &&\r
                Array.from({length: depth}, (_, gIdx) => (\r
                  <span\r
                    key={\`ft-ig-\${gIdx}\`}\r
                    aria-hidden="true"\r
                    style={{\r
                      position: 'absolute',\r
                      left: 16 + gIdx * indentPx + 7,\r
                      top: 0,\r
                      bottom: 0,\r
                      width: 1,\r
                      backgroundColor: theme.colors.borderSubtle,\r
                      pointerEvents: 'none',\r
                    }}\r
                  />\r
                ))}\r
\r
              <div\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'row',\r
                  alignItems: 'center',\r
                  gap: 8,\r
                  minWidth: 0,\r
                  flex: 1,\r
                }}\r
              >\r
                {node.kind === 'folder' ? (\r
                  <>\r
                    <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">\r
                      {isExpanded ? (\r
                        <polyline\r
                          points="4 6 8 10 12 6"\r
                          fill="none"\r
                          stroke={theme.colors.textMuted}\r
                          strokeWidth={2}\r
                          strokeLinecap="round"\r
                          strokeLinejoin="round"\r
                        />\r
                      ) : (\r
                        <polyline\r
                          points="6 4 10 8 6 12"\r
                          fill="none"\r
                          stroke={theme.colors.textMuted}\r
                          strokeWidth={2}\r
                          strokeLinecap="round"\r
                          strokeLinejoin="round"\r
                        />\r
                      )}\r
                    </svg>\r
                    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">\r
                      <path\r
                        d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"\r
                        fill={colorWithAlpha(theme.colors.warning, 0.22, 'rgba(251, 191, 36, 0.22)')}\r
                        stroke={theme.colors.warning}\r
                        strokeWidth={1.8}\r
                      />\r
                    </svg>\r
                  </>\r
                ) : (\r
                  <>\r
                    <span style={{width: 14, flexShrink: 0}} />\r
                    <svg width={16} height={16} viewBox="0 0 24 24" aria-hidden="true">\r
                      <path\r
                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"\r
                        fill="none"\r
                        stroke={fileIconColor}\r
                        strokeWidth={2}\r
                        strokeLinejoin="round"\r
                      />\r
                      <polyline\r
                        points="14 2 14 8 20 8"\r
                        fill="none"\r
                        stroke={fileIconColor}\r
                        strokeWidth={2}\r
                        strokeLinejoin="round"\r
                      />\r
                    </svg>\r
                  </>\r
                )}\r
\r
                <span\r
                  style={{\r
                    fontFamily: theme.typography.monoFamily,\r
                    fontSize,\r
                    fontWeight: node.kind === 'folder' || isActive ? 700 : 500,\r
                    color: isActive\r
                      ? theme.colors.textPrimary\r
                      : isDeleted\r
                        ? theme.colors.danger\r
                        : theme.colors.textSecondary,\r
                    textDecoration: isDeleted ? 'line-through' : 'none',\r
                    overflow: 'hidden',\r
                    textOverflow: 'ellipsis',\r
                    whiteSpace: 'nowrap',\r
                  }}\r
                >\r
                  {node.name}\r
                </span>\r
\r
                {node.description && (\r
                  <span\r
                    style={{\r
                      fontSize: Math.max(13, fontSize - 4),\r
                      color: theme.colors.textMuted,\r
                      whiteSpace: 'nowrap',\r
                      overflow: 'hidden',\r
                      textOverflow: 'ellipsis',\r
                    }}\r
                  >\r
                    — {node.description}\r
                  </span>\r
                )}\r
              </div>\r
\r
              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0}}>\r
                {statusMeta && (\r
                  <span\r
                    style={{\r
                      fontSize: 12,\r
                      fontWeight: 700,\r
                      fontFamily: theme.typography.monoFamily,\r
                      color: statusMeta.color,\r
                      backgroundColor: statusMeta.bg,\r
                      padding: '1px 7px',\r
                      borderRadius: 5,\r
                    }}\r
                  >\r
                    {statusMeta.label}\r
                  </span>\r
                )}\r
                {isActive && (\r
                  <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true">\r
                    <path\r
                      d="M13 8H4M8 4L4 8l4 4"\r
                      fill="none"\r
                      stroke={resolvedAccent}\r
                      strokeWidth={2.2}\r
                      strokeLinecap="round"\r
                      strokeLinejoin="round"\r
                    />\r
                  </svg>\r
                )}\r
              </div>\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};