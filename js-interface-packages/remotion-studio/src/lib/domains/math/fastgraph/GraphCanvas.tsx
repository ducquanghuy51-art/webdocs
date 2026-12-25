import React, {createContext, useContext, useMemo} from 'react';
import {
  toRgba,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type GraphNodeState =
  | 'default'
  | 'active'
  | 'visited'
  | 'queued'
  | 'dimmed';

export type GraphEdgeState =
  | 'default'
  | 'active'
  | 'selected'
  | 'rejected'
  | 'dimmed';

export interface GraphNodeData {
  id: string;
  x?: number;
  y?: number;
  label?: string;
  badge?: string;
  color?: string;
  state?: GraphNodeState;
}

export interface GraphEdgeData {
  id?: string;
  from: string;
  to: string;
  weight?: number | string;
  directed?: boolean;
  curveOffset?: number;
  state?: GraphEdgeState;
}

export interface GraphContextValue {
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
  nodeCoords: Map<string, {x: number; y: number}>;
  nodeRadius: number;
}

const GraphContext = createContext<GraphContextValue | null>(null);

export function useGraphCanvas(): GraphContextValue {
  const ctx = useContext(GraphContext);
  if (!ctx) {
    throw new Error('GraphNode and GraphEdge must be used inside <GraphCanvas>.');
  }
  return ctx;
}

export interface GraphCanvasProps {
  /** Node list (coordinates optional — auto-laid out on a circle when omitted). */
  nodes?: GraphNodeData[];
  /** Node radius in SVG pixels (default `24`). */
  nodeRadius?: number;
  width?: number;
  height?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  nodes = [],
  nodeRadius = 24,
  width = 880,
  height = 600,
  children,
  style,
}) => {
  const {nodeCoords, toSvgX, toSvgY} = useMemo(() => {
    const map = new Map<string, {x: number; y: number}>();
    const n = Math.max(1, nodes.length);
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    nodes.forEach((node, idx) => {
      const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
      const x = node.x ?? Math.cos(angle) * 3;
      const y = node.y ?? Math.sin(angle) * 3;
      map.set(node.id, {x, y});
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });

    if (!Number.isFinite(minX)) {
      minX = -4;
      maxX = 4;
      minY = -3;
      maxY = 3;
    }
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const pad = 76;
    const scale = Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    return {
      nodeCoords: map,
      toSvgX: (x: number) => width / 2 + (x - midX) * scale,
      toSvgY: (y: number) => height / 2 - (y - midY) * scale,
    };
  }, [nodes, width, height]);

  return (
    <GraphContext.Provider value={{toSvgX, toSvgY, nodeCoords, nodeRadius}}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label="Graph visualization"
        style={{
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
          ...style,
        }}
      >
        {children}
      </svg>
    </GraphContext.Provider>
  );
};

export interface GraphNodeProps {
  id: string;
  x?: number;
  y?: number;
  label?: string;
  badge?: string;
  color?: string;
  state?: GraphNodeState;
}

export const GraphNode: React.FC<GraphNodeProps> = ({
  id,
  x,
  y,
  label,
  badge,
  color,
  state = 'default',
}) => {
  const theme = useVideoTheme();
  const {toSvgX, toSvgY, nodeCoords, nodeRadius} = useGraphCanvas();
  const pt = nodeCoords.get(id) ?? {x: x ?? 0, y: y ?? 0};
  const sx = toSvgX(x ?? pt.x);
  const sy = toSvgY(y ?? pt.y);

  const tone =
    color ??
    (state === 'active'
      ? theme.colors.tones.warning.ink
      : state === 'visited'
        ? theme.colors.tones.success.ink
        : state === 'queued'
          ? theme.colors.accent
          : theme.colors.textSecondary);

  const opacity = state === 'dimmed' ? 0.35 : 1;
  const fillBg =
    state === 'active' || state === 'visited'
      ? toRgba(tone, 0.24)
      : theme.colors.surfaceElevated;

  return (
    <g opacity={opacity}>
      <circle
        cx={sx}
        cy={sy}
        r={nodeRadius}
        fill={fillBg}
        stroke={tone}
        strokeWidth={state === 'active' ? 3.5 : 2.4}
      />
      <SvgLatex
        latex={label ?? id}
        x={sx}
        y={sy}
        fontSize={20}
        color={theme.colors.textPrimary}
      />
      {badge !== undefined && badge !== '' && (
        <g>
          <rect
            x={sx - 24}
            y={sy - nodeRadius - 24}
            width={48}
            height={18}
            rx={6}
            fill={theme.colors.background}
            stroke={toRgba(tone, 0.6)}
            strokeWidth={1.2}
          />
          <SvgLatex
            latex={badge}
            x={sx}
            y={sy - nodeRadius - 15}
            fontSize={14}
            color={tone}
          />
        </g>
      )}
    </g>
  );
};

export interface GraphEdgeProps {
  from: string;
  to: string;
  weight?: number | string;
  directed?: boolean;
  curveOffset?: number;
  state?: GraphEdgeState;
}

export const GraphEdge: React.FC<GraphEdgeProps> = ({
  from,
  to,
  weight,
  directed = false,
  curveOffset = 0,
  state = 'default',
}) => {
  const theme = useVideoTheme();
  const markerId = useSvgId('graph-edge');
  const {toSvgX, toSvgY, nodeCoords, nodeRadius} = useGraphCanvas();

  const p1 = nodeCoords.get(from) ?? {x: 0, y: 0};
  const p2 = nodeCoords.get(to) ?? {x: 1, y: 0};
  const x1 = toSvgX(p1.x);
  const y1 = toSvgY(p1.y);
  const x2 = toSvgX(p2.x);
  const y2 = toSvgY(p2.y);

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;

  const startX = x1 + ux * nodeRadius;
  const startY = y1 + uy * nodeRadius;
  const endPad = directed ? nodeRadius + 4 : nodeRadius;
  const endX = x2 - ux * endPad;
  const endY = y2 - uy * endPad;

  const ctrlX = (startX + endX) / 2 + nx * curveOffset;
  const ctrlY = (startY + endY) / 2 + ny * curveOffset;
  const pathD =
    Math.abs(curveOffset) > 0.5
      ? `M ${startX.toFixed(2)} ${startY.toFixed(2)} Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`
      : `M ${startX.toFixed(2)} ${startY.toFixed(2)} L ${endX.toFixed(2)} ${endY.toFixed(2)}`;

  const tone =
    state === 'active'
      ? theme.colors.tones.warning.ink
      : state === 'selected'
        ? theme.colors.tones.success.ink
        : state === 'rejected'
          ? theme.colors.tones.danger.ink
          : theme.colors.textSecondary;

  const opacity = state === 'dimmed' ? 0.25 : state === 'rejected' ? 0.45 : 1;
  const strokeW = state === 'active' || state === 'selected' ? 3.4 : 2;
  const labelX = (startX + endX) / 2 + nx * (curveOffset * 0.55 + 14);
  const labelY = (startY + endY) / 2 + ny * (curveOffset * 0.55 + 14);

  return (
    <g opacity={opacity}>
      {directed && (
        <defs>
          <marker
            id={markerId}
            markerWidth="9"
            markerHeight="9"
            refX="7"
            refY="4.5"
            orient="auto"
          >
            <path d="M 1 1 L 7 4.5 L 1 8 z" fill={tone} />
          </marker>
        </defs>
      )}
      <path
        d={pathD}
        fill="none"
        stroke={tone}
        strokeWidth={strokeW}
        strokeDasharray={state === 'rejected' ? '5 5' : undefined}
        markerEnd={directed ? `url(#${markerId})` : undefined}
      />
      {weight !== undefined && (
        <g>
          <circle cx={labelX} cy={labelY} r={12} fill={theme.colors.background} />
          <SvgLatex
            latex={String(weight)}
            x={labelX}
            y={labelY}
            fontSize={16}
            color={tone}
          />
        </g>
      )}
    </g>
  );
};
