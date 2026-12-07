var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  GraphCanvas,
  GraphEdge,
  GraphNode,
  type GraphNodeData,
} from './GraphCanvas';

export interface FlowEdgeData {
  id?: string;
  from: string;
  to: string;
  flow: number;
  capacity: number;
  curveOffset?: number;
}

export interface FlowNetworkViewProps extends MotionTimingProps {
  nodes: GraphNodeData[];
  edges: FlowEdgeData[];
  /** Edge IDs (\`from-to\` or \`edge.id\`) belonging to the active augmenting path. */
  augmentingEdgeIds?: string[];
  /** Optional min-cut source-side node IDs ($S$). */
  sourceCutIds?: string[];
  /** Optional min-cut sink-side node IDs ($T$). */
  sinkCutIds?: string[];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const FlowNetworkView: React.FC<FlowNetworkViewProps> = ({
  nodes,
  edges,
  augmentingEdgeIds = [],
  sourceCutIds = [],
  sinkCutIds = [],
  width = 880,
  height = 560,
  delayFrames = 0,
  durationFrames = 30,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const augSet = new Set(augmentingEdgeIds);
  const sSet = new Set(sourceCutIds);
  const tSet = new Set(sinkCutIds);

  return (
    <div style={{opacity: progress, ...style}}>
      <GraphCanvas nodes={nodes} width={width} height={height}>
        {edges.map((edge, idx) => {
          const eid = edge.id ?? \`\${edge.from}-\${edge.to}\`;
          const isAug = augSet.has(eid);
          const isSaturated = edge.flow >= edge.capacity && edge.capacity > 0;
          const state = isAug
            ? 'active'
            : isSaturated
              ? 'selected'
              : edge.flow === 0
                ? 'dimmed'
                : 'default';

          return (
            <GraphEdge
              key={\`\${eid}-\${idx}\`}
              from={edge.from}
              to={edge.to}
              weight={\`\${edge.flow}/\${edge.capacity}\`}
              directed
              curveOffset={edge.curveOffset}
              state={state}
            />
          );
        })}

        {nodes.map((node) => {
          const cutColor = sSet.has(node.id)
            ? theme.colors.accent
            : tSet.has(node.id)
              ? theme.colors.warning
              : node.color;
          const cutBadge = sSet.has(node.id)
            ? 'S'
            : tSet.has(node.id)
              ? 'T'
              : node.badge;
          return (
            <GraphNode
              key={node.id}
              id={node.id}
              x={node.x}
              y={node.y}
              label={node.label}
              badge={cutBadge}
              color={cutColor ?? toRgba(theme.colors.accent, 0.9)}
              state={node.state}
            />
          );
        })}
      </GraphCanvas>
    </div>
  );
};
`;export{e as default};