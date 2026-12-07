var e=`import React, {useMemo} from 'react';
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

export interface TreeHierarchyViewProps extends MotionTimingProps {
  nodes: Array<{id: string; label?: string; badge?: string}>;
  edges: Array<{from: string; to: string; id?: string}>;
  /** Root vertex ID for top-down BFS layering. */
  rootId: string;
  /** Highlighted node IDs (e.g. centroid, LCA). */
  highlightNodeIds?: string[];
  /** Highlighted edge IDs (e.g. tree diameter path). */
  highlightEdgeIds?: string[];
  /** Optional Prüfer code footer badge. */
  pruferCode?: Array<string | number>;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const TreeHierarchyView: React.FC<TreeHierarchyViewProps> = ({
  nodes,
  edges,
  rootId,
  highlightNodeIds = [],
  highlightEdgeIds = [],
  pruferCode,
  width = 880,
  height = 540,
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

  const positionedNodes = useMemo<GraphNodeData[]>(() => {
    const adj = new Map<string, string[]>();
    for (const n of nodes) adj.set(n.id, []);
    for (const e of edges) {
      adj.get(e.from)?.push(e.to);
      adj.get(e.to)?.push(e.from);
    }

    const levels = new Map<number, string[]>();
    const visited = new Set<string>();
    const queue: Array<{id: string; depth: number}> = [{id: rootId, depth: 0}];
    visited.add(rootId);

    while (queue.length > 0) {
      const {id, depth} = queue.shift()!;
      const bucket = levels.get(depth) ?? [];
      bucket.push(id);
      levels.set(depth, bucket);
      for (const nb of adj.get(id) ?? []) {
        if (!visited.has(nb)) {
          visited.add(nb);
          queue.push({id: nb, depth: depth + 1});
        }
      }
    }

    // Add any disconnected nodes at bottom level
    const maxDepth = Math.max(0, ...levels.keys());
    for (const n of nodes) {
      if (!visited.has(n.id)) {
        const bucket = levels.get(maxDepth + 1) ?? [];
        bucket.push(n.id);
        levels.set(maxDepth + 1, bucket);
      }
    }

    const totalLevels = Math.max(1, levels.size);
    const metaById = new Map(nodes.map((n) => [n.id, n]));
    const out: GraphNodeData[] = [];

    for (const [depth, ids] of levels.entries()) {
      const count = ids.length;
      ids.forEach((id, idx) => {
        const meta = metaById.get(id);
        out.push({
          id,
          label: meta?.label ?? id,
          badge: meta?.badge,
          x: (idx - (count - 1) / 2) * 1.8,
          y: (totalLevels - 1) / 2 - depth * 1.4,
        });
      });
    }
    return out;
  }, [nodes, edges, rootId]);

  const hiNodes = new Set(highlightNodeIds);
  const hiEdges = new Set(highlightEdgeIds);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        opacity: progress,
        ...style,
      }}
    >
      <GraphCanvas nodes={positionedNodes} width={width} height={height}>
        {edges.map((edge, idx) => {
          const eid = edge.id ?? \`\${edge.from}-\${edge.to}\`;
          const revEid = \`\${edge.to}-\${edge.from}\`;
          const isHi = hiEdges.has(eid) || hiEdges.has(revEid);
          return (
            <GraphEdge
              key={\`\${eid}-\${idx}\`}
              from={edge.from}
              to={edge.to}
              state={isHi ? 'selected' : 'default'}
            />
          );
        })}

        {positionedNodes.map((node) => (
          <GraphNode
            key={node.id}
            id={node.id}
            x={node.x}
            y={node.y}
            label={node.label}
            badge={node.badge}
            state={
              hiNodes.has(node.id)
                ? 'active'
                : node.id === rootId
                  ? 'visited'
                  : 'default'
            }
          />
        ))}
      </GraphCanvas>

      {pruferCode && (
        <div
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: toRgba(theme.colors.surfaceElevated, 0.9),
            border: \`1px solid \${toRgba(theme.colors.border, 0.85)}\`,
            fontFamily: theme.typography.monoFamily,
            fontSize: 16,
            color: theme.colors.accent,
          }}
        >
          Prüfer: [{pruferCode.join(', ')}]
        </div>
      )}
    </div>
  );
};
`;export{e as default};