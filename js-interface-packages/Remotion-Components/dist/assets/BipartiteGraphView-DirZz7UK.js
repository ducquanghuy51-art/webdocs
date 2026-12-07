var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {type MotionTimingProps, useSafeFrame, useVideoTheme} from '@lib/core';
import {
  GraphCanvas,
  GraphEdge,
  GraphNode,
  type GraphNodeData,
} from './GraphCanvas';

export interface BipartiteEdgeData {
  id?: string;
  from: string;
  to: string;
  weight?: number | string;
}

export interface BipartiteGraphViewProps extends MotionTimingProps {
  /** Left partition vertices ($U$). */
  leftNodes: Array<{id: string; label?: string}>;
  /** Right partition vertices ($V$). */
  rightNodes: Array<{id: string; label?: string}>;
  edges: BipartiteEdgeData[];
  /** Edge IDs (\`from-to\` or \`edge.id\`) selected in the matching. */
  matchedEdgeIds?: string[];
  /** Edge IDs highlighted on the current augmenting path. */
  augmentingEdgeIds?: string[];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const BipartiteGraphView: React.FC<BipartiteGraphViewProps> = ({
  leftNodes,
  rightNodes,
  edges,
  matchedEdgeIds = [],
  augmentingEdgeIds = [],
  width = 860,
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

  const {positionedNodes, matchedSet, augSet, matchedNodes} = useMemo(() => {
    const layoutColumn = (
      col: Array<{id: string; label?: string}>,
      xCoord: number,
      color: string,
    ): GraphNodeData[] => {
      const n = Math.max(1, col.length);
      return col.map((item, idx) => ({
        id: item.id,
        label: item.label ?? item.id,
        x: xCoord,
        y: (n - 1) / 2 - idx,
        color,
      }));
    };

    const mSet = new Set(matchedEdgeIds);
    const aSet = new Set(augmentingEdgeIds);
    const mNodes = new Set<string>();
    for (const e of edges) {
      const eid = e.id ?? \`\${e.from}-\${e.to}\`;
      if (mSet.has(eid)) {
        mNodes.add(e.from);
        mNodes.add(e.to);
      }
    }

    return {
      positionedNodes: [
        ...layoutColumn(leftNodes, -2.4, theme.colors.accent),
        ...layoutColumn(rightNodes, 2.4, theme.colors.success),
      ],
      matchedSet: mSet,
      augSet: aSet,
      matchedNodes: mNodes,
    };
  }, [leftNodes, rightNodes, edges, matchedEdgeIds, augmentingEdgeIds, theme]);

  return (
    <div style={{opacity: progress, ...style}}>
      <GraphCanvas nodes={positionedNodes} width={width} height={height}>
        {edges.map((edge, idx) => {
          const eid = edge.id ?? \`\${edge.from}-\${edge.to}\`;
          const state = augSet.has(eid)
            ? 'active'
            : matchedSet.has(eid)
              ? 'selected'
              : matchedSet.size > 0
                ? 'dimmed'
                : 'default';
          return (
            <GraphEdge
              key={\`\${eid}-\${idx}\`}
              from={edge.from}
              to={edge.to}
              weight={edge.weight}
              state={state}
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
            color={node.color}
            state={
              matchedNodes.has(node.id)
                ? 'visited'
                : matchedSet.size > 0
                  ? 'default'
                  : 'default'
            }
          />
        ))}
      </GraphCanvas>
    </div>
  );
};
`;export{e as default};