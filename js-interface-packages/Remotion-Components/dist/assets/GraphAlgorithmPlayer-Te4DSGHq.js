var e=`import React from 'react';
import {toRgba, useSafeFrame, useVideoTheme} from '@lib/core';
import {
  GraphCanvas,
  GraphEdge,
  type GraphEdgeData,
  type GraphEdgeState,
  GraphNode,
  type GraphNodeData,
  type GraphNodeState,
} from './GraphCanvas';

export interface GraphAlgorithmStep {
  activeNodeIds?: string[];
  visitedNodeIds?: string[];
  queuedNodeIds?: string[];
  activeEdgeIds?: string[];
  selectedEdgeIds?: string[];
  rejectedEdgeIds?: string[];
  nodeBadges?: Record<string, string>;
  caption?: string;
}

export interface GraphAlgorithmPlayerProps {
  nodes: GraphNodeData[];
  edges: GraphEdgeData[];
  steps: GraphAlgorithmStep[];
  /** Frames per algorithm step (default \`32\`). */
  stepFrames?: number;
  delayFrames?: number;
  directed?: boolean;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const GraphAlgorithmPlayer: React.FC<GraphAlgorithmPlayerProps> = ({
  nodes,
  edges,
  steps,
  stepFrames = 32,
  delayFrames = 0,
  directed = false,
  width = 880,
  height = 560,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = Math.max(0, frame - delayFrames);
  const stepIdx =
    steps.length > 0
      ? Math.min(steps.length - 1, Math.floor(localFrame / Math.max(1, stepFrames)))
      : 0;
  const currentStep = steps[stepIdx] ?? {};

  const activeNodes = new Set(currentStep.activeNodeIds ?? []);
  const visitedNodes = new Set(currentStep.visitedNodeIds ?? []);
  const queuedNodes = new Set(currentStep.queuedNodeIds ?? []);
  const activeEdges = new Set(currentStep.activeEdgeIds ?? []);
  const selectedEdges = new Set(currentStep.selectedEdgeIds ?? []);
  const rejectedEdges = new Set(currentStep.rejectedEdgeIds ?? []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        ...style,
      }}
    >
      <GraphCanvas nodes={nodes} width={width} height={height}>
        {edges.map((edge, idx) => {
          const eid = edge.id ?? \`\${edge.from}-\${edge.to}\`;
          const state: GraphEdgeState = activeEdges.has(eid)
            ? 'active'
            : selectedEdges.has(eid)
              ? 'selected'
              : rejectedEdges.has(eid)
                ? 'rejected'
                : edge.state ?? 'default';
          return (
            <GraphEdge
              key={\`\${eid}-\${idx}\`}
              from={edge.from}
              to={edge.to}
              weight={edge.weight}
              directed={edge.directed ?? directed}
              curveOffset={edge.curveOffset}
              state={state}
            />
          );
        })}

        {nodes.map((node) => {
          const state: GraphNodeState = activeNodes.has(node.id)
            ? 'active'
            : visitedNodes.has(node.id)
              ? 'visited'
              : queuedNodes.has(node.id)
                ? 'queued'
                : node.state ?? 'default';
          const badge = currentStep.nodeBadges?.[node.id] ?? node.badge;
          return (
            <GraphNode
              key={node.id}
              id={node.id}
              x={node.x}
              y={node.y}
              label={node.label}
              badge={badge}
              color={node.color}
              state={state}
            />
          );
        })}
      </GraphCanvas>

      {currentStep.caption && (
        <div
          style={{
            padding: '8px 16px',
            borderRadius: theme.layout.radiusMd,
            backgroundColor: toRgba(theme.colors.surfaceElevated, 0.9),
            border: \`1px solid \${toRgba(theme.colors.border, 0.8)}\`,
            color: theme.colors.textPrimary,
            fontFamily: theme.typography.fontFamily,
            fontSize: 20,
            fontWeight: 500,
          }}
        >
          {currentStep.caption}
        </div>
      )}
    </div>
  );
};
`;export{e as default};