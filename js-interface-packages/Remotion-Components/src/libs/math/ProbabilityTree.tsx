import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';

export interface ProbabilityNode {
  id: string;
  label: string;
  edgeLabel?: string;
  terminalLabel?: string;
  highlight?: boolean;
  color?: string;
  children?: ProbabilityNode[];
}

export interface ProbabilityTreeProps {
  rootLabel?: string;
  branches: ProbabilityNode[];
  orientation?: 'horizontal' | 'vertical';
  width?: number;
  height?: number;
  delayFrames?: number;
  /** Stagger interval between tree depth levels in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  levelStaggerFrames?: number;
  style?: React.CSSProperties;
}

interface PositionedNode {
  id: string;
  label: string;
  edgeLabel?: string;
  terminalLabel?: string;
  highlight: boolean;
  color?: string;
  depth: number;
  x: number;
  y: number;
  parentId?: string;
  parentX?: number;
  parentY?: number;
}

const countLeaves = (node: ProbabilityNode): number => {
  if (!node.children || node.children.length === 0) {
    return 1;
  }
  return node.children.reduce((acc, child) => acc + countLeaves(child), 0);
};

const getMaxDepth = (nodes: ProbabilityNode[], currentDepth = 1): number => {
  let maxD = currentDepth;
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      maxD = Math.max(maxD, getMaxDepth(n.children, currentDepth + 1));
    }
  }
  return maxD;
};

const hasAnyTerminalLabel = (nodes: ProbabilityNode[]): boolean => {
  for (const n of nodes) {
    if (n.terminalLabel) return true;
    if (n.children && hasAnyTerminalLabel(n.children)) return true;
  }
  return false;
};

export const ProbabilityTree: React.FC<ProbabilityTreeProps> = ({
  rootLabel = '\\Omega',
  branches,
  orientation = 'horizontal',
  width = 1120,
  height = 640,
  delayFrames = 0,
  staggerFrames,
  levelStaggerFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const resolvedStagger = staggerFrames ?? levelStaggerFrames;

  const {nodes, edges} = useMemo(() => {
    const virtualRoot: ProbabilityNode = {
      id: '__root__',
      label: rootLabel,
      children: branches,
    };

    const totalLeaves = Math.max(1, countLeaves(virtualRoot));
    const maxDepth = Math.max(1, getMaxDepth(branches, 1));
    const hasTerminals = hasAnyTerminalLabel(branches);

    const padXStart = orientation === 'horizontal' ? 76 : 64;
    const padXEnd = orientation === 'horizontal' ? (hasTerminals ? 260 : 88) : 64;
    const padYStart = orientation === 'horizontal' ? 56 : 64;
    const padYEnd = orientation === 'horizontal' ? 56 : hasTerminals ? 110 : 64;

    const spanMain =
      orientation === 'horizontal'
        ? Math.max(120, width - padXStart - padXEnd)
        : Math.max(120, height - padYStart - padYEnd);
    const spanCross =
      orientation === 'horizontal'
        ? Math.max(120, height - padYStart - padYEnd)
        : Math.max(120, width - padXStart - padXEnd);

    const positioned: PositionedNode[] = [];
    let leafCursor = 0;

    const placeNode = (
      node: ProbabilityNode,
      depth: number,
      parentCoord?: {id: string; x: number; y: number}
    ): {x: number; y: number} => {
      const mainPos = (depth / maxDepth) * spanMain;
      let crossPos = 0;

      if (!node.children || node.children.length === 0) {
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);
        crossPos = slot * spanCross;
        leafCursor++;
      } else {
        const childCoords = node.children.map((ch) => placeNode(ch, depth + 1));
        crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        if (orientation === 'horizontal') {
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;
        } else {
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        }
      }

      const x = orientation === 'horizontal' ? padXStart + mainPos : padXStart + crossPos;
      const y = orientation === 'horizontal' ? padYStart + crossPos : padYStart + mainPos;

      // Record node (edges will be wired in second pass or directly via returned coord)
      positioned.push({
        id: node.id,
        label: node.label,
        edgeLabel: node.edgeLabel,
        terminalLabel: node.terminalLabel,
        highlight: Boolean(node.highlight),
        color: node.color,
        depth,
        x,
        y,
        parentId: parentCoord?.id,
      });

      return {x, y};
    };

    // Place with two clean steps: compute coords bottom-up then collect parent links
    const coordMap = new Map<string, {x: number; y: number}>();
    const computeCoords = (node: ProbabilityNode, depth: number): {x: number; y: number} => {
      const mainPos = (depth / maxDepth) * spanMain;
      let crossPos = 0;

      if (!node.children || node.children.length === 0) {
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);
        crossPos = slot * spanCross;
        leafCursor++;
      } else {
        const childCoords = node.children.map((ch) => computeCoords(ch, depth + 1));
        if (orientation === 'horizontal') {
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;
        } else {
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        }
      }

      const x = orientation === 'horizontal' ? padXStart + mainPos : padXStart + crossPos;
      const y = orientation === 'horizontal' ? padYStart + crossPos : padYStart + mainPos;
      coordMap.set(node.id, {x, y});
      return {x, y};
    };

    leafCursor = 0;
    positioned.length = 0;
    computeCoords(virtualRoot, 0);

    const outNodes: PositionedNode[] = [];
    const outEdges: PositionedNode[] = [];

    const collect = (node: ProbabilityNode, depth: number, parentId?: string) => {
      const pt = coordMap.get(node.id)!;
      const pPt = parentId ? coordMap.get(parentId) : undefined;
      const item: PositionedNode = {
        id: node.id,
        label: node.label,
        edgeLabel: node.edgeLabel,
        terminalLabel: node.terminalLabel,
        highlight: Boolean(node.highlight),
        color: node.color,
        depth,
        x: pt.x,
        y: pt.y,
        parentId,
        parentX: pPt?.x,
        parentY: pPt?.y,
      };
      outNodes.push(item);
      if (parentId) {
        outEdges.push(item);
      }
      if (node.children) {
        for (const ch of node.children) {
          collect(ch, depth + 1, node.id);
        }
      }
    };

    collect(virtualRoot, 0);
    // Keep unused placeNode suppressed by calling only collect
    void placeNode;

    return {nodes: outNodes, edges: outEdges};
  }, [rootLabel, branches, orientation, width, height]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Probability tree"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Branches */}
      {edges.map((edge) => {
        if (edge.parentX === undefined || edge.parentY === undefined) {
          return null;
        }
        const levelDelay = delayFrames + (edge.depth - 1) * resolvedStagger;
        const p = interpolate(frame - levelDelay, [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (p <= 0.01) {
          return null;
        }

        const cx = edge.parentX + (edge.x - edge.parentX) * p;
        const cy = edge.parentY + (edge.y - edge.parentY) * p;
        const strokeColor =
          edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.axis);

        const midX = (edge.parentX + edge.x) / 2;
        const midY = (edge.parentY + edge.y) / 2;
        const dx = edge.x - edge.parentX;
        const dy = edge.y - edge.parentY;
        const len = Math.hypot(dx, dy) || 1;
        // Offset edge label slightly above branch
        let nx = -dy / len;
        let ny = dx / len;
        if (ny > 0) {
          nx = -nx;
          ny = -ny;
        }

        return (
          <g key={`edge-${edge.id}`}>
            <line
              x1={edge.parentX}
              y1={edge.parentY}
              x2={cx}
              y2={cy}
              stroke={strokeColor}
              strokeWidth={edge.highlight ? 4 : 2.5}
              strokeLinecap="round"
            />
            {edge.edgeLabel && (
              <SvgLatex
                latex={edge.edgeLabel}
                x={midX + nx * 18}
                y={midY + ny * 18}
                fontSize={20}
                color={edge.highlight ? theme.colors.accent : theme.colors.textSecondary}
                opacity={p}
                halo
              />
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => {
        const nodeDelay =
          node.depth === 0 ? delayFrames : delayFrames + (node.depth - 1) * resolvedStagger + 8;
        const p = interpolate(frame - nodeDelay, [0, 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (p <= 0.01) {
          return null;
        }

        const accentColor =
          node.color ?? (node.highlight ? theme.colors.accent : theme.colors.axis);
        const nodeRadius = 24;

        return (
          <g key={`node-${node.id}`} opacity={p}>
            <circle
              cx={node.x}
              cy={node.y}
              r={nodeRadius}
              fill={node.highlight ? theme.colors.surfaceElevated : theme.colors.surface}
              stroke={accentColor}
              strokeWidth={node.highlight ? 3.2 : 2.2}
            />
            <SvgLatex
              latex={node.label}
              x={node.x}
              y={node.y}
              fontSize={21}
              color={node.highlight ? theme.colors.accent : theme.colors.textPrimary}
              boxWidth={48}
              boxHeight={40}
            />
            {node.terminalLabel && (
              <SvgLatex
                latex={node.terminalLabel}
                x={
                  orientation === 'horizontal'
                    ? node.x + nodeRadius + 16
                    : node.x
                }
                y={
                  orientation === 'horizontal'
                    ? node.y
                    : node.y + nodeRadius + 26
                }
                fontSize={21}
                color={node.highlight ? theme.colors.accent : theme.colors.textSecondary}
                anchor={orientation === 'horizontal' ? 'start' : 'center'}
                boxWidth={230}
                boxHeight={44}
                halo
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};
