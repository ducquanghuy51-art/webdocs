import React from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {interpolate, spring} from 'remotion';

export type FileTreeStatus = 'added' | 'modified' | 'deleted' | 'active';

export interface FileTreeNode {
  name: string;
  path?: string;
  kind: 'folder' | 'file';
  status?: FileTreeStatus;
  badge?: string;
  description?: string;
  expanded?: boolean;
  expandAtFrame?: number;
  children?: FileTreeNode[];
}

export interface FileTreeActiveStep {
  path: string;
  startFrame: number;
}

export interface FileTreeExplorerProps {
  title?: string;
  nodes: FileTreeNode[];
  activePath?: string;
  activeSteps?: FileTreeActiveStep[];
  delayFrames?: number;
  staggerFrames?: number;
  width?: number | string;
  rowHeight?: number;
  fontSize?: number;
  showIndentGuides?: boolean;
  accentColor?: string;
  style?: React.CSSProperties;
}

interface FlattenedTreeItem {
  node: FileTreeNode;
  fullPath: string;
  depth: number;
  isExpanded: boolean;
  appearFrame: number;
}

const colorWithAlpha = (hexOrCss: string, alpha: number, fallback: string): string => {
  const hex = hexOrCss.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return fallback;
};

const getFileColor = (
  filename: string,
  colors: {accent: string; warning: string; success: string; danger: string; textMuted: string}
): string => {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.py')) return colors.accent;
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return colors.danger;
  if (lower.endsWith('.css') || lower.endsWith('.scss')) return colors.accent;
  if (lower.endsWith('.js') || lower.endsWith('.jsx') || lower.endsWith('.json')) return colors.warning;
  if (lower.endsWith('.ts') || lower.endsWith('.tsx')) return colors.accent;
  if (lower.endsWith('.sql')) return colors.success;
  if (lower.endsWith('.cpp') || lower.endsWith('.hpp') || lower.endsWith('.h')) return colors.accent;
  return colors.textMuted;
};

const flattenNodes = (
  nodes: FileTreeNode[],
  frame: number,
  delayFrames: number,
  staggerFrames: number,
  parentPath = '',
  depth = 0,
  counter = {idx: 0},
  parentAppearFrame = delayFrames
): FlattenedTreeItem[] => {
  const result: FlattenedTreeItem[] = [];
  for (const node of nodes) {
    const fullPath = node.path ?? (parentPath ? `${parentPath}/${node.name}` : node.name);
    const isExpanded =
      node.kind === 'folder'
        ? node.expandAtFrame !== undefined
          ? frame >= node.expandAtFrame
          : node.expanded ?? true
        : false;
    const appearFrame = Math.max(parentAppearFrame, delayFrames + counter.idx * staggerFrames);
    counter.idx += 1;

    result.push({
      node,
      fullPath,
      depth,
      isExpanded,
      appearFrame,
    });

    if (node.kind === 'folder' && isExpanded && node.children && node.children.length > 0) {
      const childBaseFrame =
        node.expandAtFrame !== undefined ? Math.max(appearFrame, node.expandAtFrame) : appearFrame;
      result.push(
        ...flattenNodes(
          node.children,
          frame,
          delayFrames,
          staggerFrames,
          fullPath,
          depth + 1,
          counter,
          childBaseFrame
        )
      );
    }
  }
  return result;
};

export const FileTreeExplorer: React.FC<FileTreeExplorerProps> = ({
  title = 'PROJECT EXPLORER',
  nodes,
  activePath,
  activeSteps,
  delayFrames = 0,
  staggerFrames = 3,
  width = 480,
  rowHeight = 40,
  fontSize = 18,
  showIndentGuides = true,
  accentColor,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const items = flattenNodes(nodes, frame, delayFrames, staggerFrames);

  // Resolve active path across timeline steps or static activePath
  let currentActivePath = activePath;
  let prevActivePath = activePath;
  let stepProgress = 1;

  if (activeSteps && activeSteps.length > 0) {
    const sorted = [...activeSteps].sort((a, b) => a.startFrame - b.startFrame);
    let activeIdx = 0;
    for (let i = 0; i < sorted.length; i += 1) {
      if (frame >= sorted[i].startFrame) {
        activeIdx = i;
      }
    }
    currentActivePath = sorted[activeIdx].path;
    prevActivePath = activeIdx > 0 ? sorted[activeIdx - 1].path : currentActivePath;
    if (activeIdx > 0) {
      stepProgress = spring({
        frame: Math.max(0, frame - sorted[activeIdx].startFrame),
        fps,
        config: {damping: 20, stiffness: 150},
      });
    }
  }

  const targetRowIdx = currentActivePath
    ? items.findIndex((it) => it.fullPath === currentActivePath)
    : -1;
  const prevRowIdx = prevActivePath
    ? items.findIndex((it) => it.fullPath === prevActivePath)
    : targetRowIdx;

  const activeBarRowIdx =
    targetRowIdx >= 0
      ? interpolate(
          stepProgress,
          [0, 1],
          [prevRowIdx >= 0 ? prevRowIdx : targetRowIdx, targetRowIdx]
        )
      : -1;

  const paddingTop = 10;
  const paddingBottom = 12;
  const indentPx = 22;

  const activeRowBg = colorWithAlpha(
    resolvedAccent,
    theme.mode === 'light' ? 0.14 : 0.2,
    theme.colors.accentSoft
  );

  const getStatusMeta = (
    status?: FileTreeStatus,
    badge?: string
  ): {label: string; color: string; bg: string} | null => {
    if (!status && !badge) return null;
    if (status === 'added') {
      return {
        label: badge ?? 'A',
        color: theme.colors.success,
        bg: colorWithAlpha(theme.colors.success, 0.18, 'rgba(52, 211, 153, 0.18)'),
      };
    }
    if (status === 'modified') {
      return {
        label: badge ?? 'M',
        color: theme.colors.warning,
        bg: colorWithAlpha(theme.colors.warning, 0.18, 'rgba(251, 191, 36, 0.18)'),
      };
    }
    if (status === 'deleted') {
      return {
        label: badge ?? 'D',
        color: theme.colors.danger,
        bg: colorWithAlpha(theme.colors.danger, 0.18, 'rgba(248, 113, 113, 0.18)'),
      };
    }
    return {
      label: badge ?? 'ACTIVE',
      color: resolvedAccent,
      bg: activeRowBg,
    };
  };

  return (
    <div
      role="tree"
      aria-label="Project file tree explorer"
      style={{
        width,
        maxWidth: '100%',
        backgroundColor: theme.colors.surfaceCode,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Explorer Header */}
      <div
        style={{
          padding: '12px 18px',
          backgroundColor: theme.colors.surfaceCodeHeader,
          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <svg width={17} height={17} viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
              fill="none"
              stroke={resolvedAccent}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.07em',
              color: theme.colors.textSecondary,
            }}
          >
            {title}
          </span>
        </div>
        <span
          style={{
            fontSize: 12,
            fontFamily: theme.typography.monoFamily,
            color: theme.colors.textMuted,
          }}
        >
          {items.length} items
        </span>
      </div>

      {/* Tree rows */}
      <div
        style={{
          position: 'relative',
          paddingTop,
          paddingBottom,
        }}
      >
        {activeBarRowIdx >= 0 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: paddingTop + activeBarRowIdx * rowHeight,
              height: rowHeight,
              backgroundColor: activeRowBg,
              borderLeft: `4px solid ${resolvedAccent}`,
              pointerEvents: 'none',
            }}
          />
        )}

        {items.map((item, idx) => {
          const {node, fullPath, depth, isExpanded, appearFrame} = item;
          const isActive = fullPath === currentActivePath || node.status === 'active';
          const isDeleted = node.status === 'deleted';
          const local = Math.max(0, frame - appearFrame);
          const itemOpacity =
            frame < appearFrame
              ? 0
              : interpolate(local, [0, 8], [0, isDeleted ? 0.65 : 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

          const statusMeta = getStatusMeta(node.status, node.badge);
          const fileIconColor = getFileColor(node.name, theme.colors);

          return (
            <div
              key={fullPath}
              role="treeitem"
              aria-selected={isActive}
              aria-expanded={node.kind === 'folder' ? isExpanded : undefined}
              style={{
                position: 'relative',
                height: rowHeight,
                paddingLeft: 16 + depth * indentPx,
                paddingRight: 16,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                opacity: itemOpacity,
                boxSizing: 'border-box',
              }}
            >
              {/* Indentation guide lines */}
              {showIndentGuides &&
                depth > 0 &&
                Array.from({length: depth}, (_, gIdx) => (
                  <span
                    key={`ft-ig-${gIdx}`}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 16 + gIdx * indentPx + 7,
                      top: 0,
                      bottom: 0,
                      width: 1,
                      backgroundColor: theme.colors.borderSubtle,
                      pointerEvents: 'none',
                    }}
                  />
                ))}

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {node.kind === 'folder' ? (
                  <>
                    <svg width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">
                      {isExpanded ? (
                        <polyline
                          points="4 6 8 10 12 6"
                          fill="none"
                          stroke={theme.colors.textMuted}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <polyline
                          points="6 4 10 8 6 12"
                          fill="none"
                          stroke={theme.colors.textMuted}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
                        fill={colorWithAlpha(theme.colors.warning, 0.22, 'rgba(251, 191, 36, 0.22)')}
                        stroke={theme.colors.warning}
                        strokeWidth={1.8}
                      />
                    </svg>
                  </>
                ) : (
                  <>
                    <span style={{width: 14, flexShrink: 0}} />
                    <svg width={16} height={16} viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                        fill="none"
                        stroke={fileIconColor}
                        strokeWidth={2}
                        strokeLinejoin="round"
                      />
                      <polyline
                        points="14 2 14 8 20 8"
                        fill="none"
                        stroke={fileIconColor}
                        strokeWidth={2}
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}

                <span
                  style={{
                    fontFamily: theme.typography.monoFamily,
                    fontSize,
                    fontWeight: node.kind === 'folder' || isActive ? 700 : 500,
                    color: isActive
                      ? theme.colors.textPrimary
                      : isDeleted
                        ? theme.colors.danger
                        : theme.colors.textSecondary,
                    textDecoration: isDeleted ? 'line-through' : 'none',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {node.name}
                </span>

                {node.description && (
                  <span
                    style={{
                      fontSize: Math.max(13, fontSize - 4),
                      color: theme.colors.textMuted,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    — {node.description}
                  </span>
                )}
              </div>

              <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0}}>
                {statusMeta && (
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      fontFamily: theme.typography.monoFamily,
                      color: statusMeta.color,
                      backgroundColor: statusMeta.bg,
                      padding: '1px 7px',
                      borderRadius: 5,
                    }}
                  >
                    {statusMeta.label}
                  </span>
                )}
                {isActive && (
                  <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true">
                    <path
                      d="M13 8H4M8 4L4 8l4 4"
                      fill="none"
                      stroke={resolvedAccent}
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
